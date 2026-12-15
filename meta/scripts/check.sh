#!/usr/bin/env bash

#
# Health-check for this repository.
#
# Only backups belonging to paths this repo manages are considered.
#

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
. "$script_dir/libs/common.sh"
. "$script_dir/libs/managed.sh"

leftovers=()

consider() {
    local dst="$1" f

    for f in "$dst".bak "$dst".bak.*; do
        if [ -e "$f" ] || [ -L "$f" ]; then
            leftovers+=("$(show "$f")  (linked target: $(show "$dst"))")
        fi
    done
}

while IFS= read -r -d '' src; do
    rel="${src#"$repo"/}"
    consider "$home/$rel"
done < <(find_managed "$repo")

if [ "${#leftovers[@]}" -gt 0 ]; then
    report_items \
        "warning: ${#leftovers[@]} backup file(s) still need to be checked then deleted" \
        0 "${leftovers[@]}"
fi

link_problems=()

check_link() {
    local src="$1" dst="$2" target rel

    rel="${src#"$repo"/}"

    if [ "$dst" -ef "$src" ]; then
        return 0
    fi

    if [ ! -e "$dst" ] && [ ! -L "$dst" ]; then
        link_problems+=("$(show "$dst") is missing (expected $rel)")
        return 0
    fi

    if [ -L "$dst" ] && [ ! -e "$dst" ]; then
        return 0
    fi

    if [ -L "$dst" ]; then
        target="$(readlink "$dst")"
        link_problems+=("$(show "$dst") -> $(show "$target") does not end at $rel")
    else
        link_problems+=("$(show "$dst") is not a symlink (expected $rel)")
    fi
}

while IFS= read -r -d '' src; do
    rel="${src#"$repo"/}"
    check_link "$src" "$home/$rel"
done < <(find_managed "$repo")

if [ "${#link_problems[@]}" -gt 0 ]; then
    report_items \
        "warning: ${#link_problems[@]} link(s) do not resolve to this repository" \
        0 "${link_problems[@]}"
fi

# Managed locations must not contain dangling symlinks, including links whose source file was
# removed from the repo.

scan_dirs=("$home")
while IFS= read -r -d '' src; do
    rel="${src#"$repo"/}"

    case "$rel" in
        */*) scan_dirs+=("$home/${rel%/*}") ;;
        *)   scan_dirs+=("$home") ;;
    esac
done < <(find_managed "$repo")

dangling=()
while IFS= read -r dir; do
    [ -d "$dir" ] || continue
    while IFS= read -r -d '' link; do
        [ -e "$link" ] || dangling+=("$(show "$link") -> $(show "$(readlink "$link")")")
    done < <(find "$dir" -maxdepth 1 -type l -print0 2>/dev/null)
done < <(printf '%s\n' "${scan_dirs[@]}" | sort -u)

for root in "${roots[@]}"; do
    [ -d "$home/$root" ] || continue

    while IFS= read -r -d '' link; do
        if [ -e "$link" ]; then
            continue
        fi

        target="$(readlink "$link")"
        case "$target" in
            "$repo"/*) dangling+=("$(show "$link") -> $(show "$target")") ;;
        esac
    done < <(find "$home/$root" -maxdepth 4 \
        \( -name .git -o -name node_modules \) -prune -o -type l -print0 2>/dev/null)
done

if [ "${#dangling[@]}" -gt 0 ]; then
    report_items "warning: ${#dangling[@]} dangling symlink(s)" 1 "${dangling[@]}"
fi

# The local main branch should contain every commit on origin/main.

main_sha="$(git -C "$repo" rev-parse --verify --quiet refs/heads/main 2>/dev/null || true)"
remote_sha="$(GIT_TERMINAL_PROMPT=0 git -C "$repo" ls-remote --heads origin main 2>/dev/null \
    | cut -f1)" || true

if [ -z "$main_sha" ]; then
    warn "no main branch in $(show "$repo")"
elif [ -z "$remote_sha" ]; then
    warn "could not read main from origin (network or credentials?)"
elif [ "$remote_sha" = "$main_sha" ]; then
    :
elif ! git -C "$repo" cat-file -e "$remote_sha^{commit}" 2>/dev/null; then
    warn "local repository not up-to-date (${remote_sha:0:12}); fetch, then fast-forward."
else
    ahead="$(git -C "$repo" rev-list --count "$remote_sha..main")"
    behind="$(git -C "$repo" rev-list --count "main..$remote_sha")"

    if [ "$behind" -eq 0 ]; then
        printf 'info: local repository is ahead of origin/main by %s\n' "$ahead"
    elif [ "$ahead" -eq 0 ]; then
        warn "local repository is behind origin/main by $behind; fast-forward it:"
        git -C "$repo" log --oneline -n 10 "main..$remote_sha" | sed 's/^/  /' >&2
    else
        note="local main has diverged from origin/main (ahead $ahead, behind $behind);"
        note+=" pull, then rebase."
        warn "$note"
        git -C "$repo" log --oneline -n 10 "main..$remote_sha" | sed 's/^/  /' >&2
    fi
fi

# Remind the user to commit any uncommitted changes before upgrading.

dirty="$(git -C "$repo" status --porcelain 2>/dev/null || true)"
if [ -n "$dirty" ]; then
    warn "$(printf '%d uncommitted change(s) in %s:' \
        "$(printf '%s\n' "$dirty" | wc -l | tr -d ' ')" "$(show "$repo")")"
    printf '%s\n' "$dirty" | sed 's/^/  /' >&2
fi

# stashes mean a previous upgrade did not finish; the repo should have none.

stashes="$(git -C "$repo" stash list 2>/dev/null || true)"
if [ -n "$stashes" ]; then
    warn "$(printf '%d stash(es) in this repository (an upgrade may have failed):' \
        "$(printf '%s\n' "$stashes" | wc -l | tr -d ' ')")"
    printf '%s\n' "$stashes" | sed 's/^/  /' >&2
fi

exit 0
