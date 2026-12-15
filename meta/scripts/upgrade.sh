#!/usr/bin/env bash

#
# Best-effort upgrade of this repository.
#

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
. "$script_dir/libs/common.sh"

log_file="${DOTFILES_UPGRADE_LOG:?DOTFILES_UPGRADE_LOG must be set by the base dotfiles upgrade.sh}"

# Start every upgrade with a fresh log so the file never grows without bound.

rm -f "$log_file"

branch="$(git -C "$repo" symbolic-ref --quiet --short HEAD || true)"
if [ -z "$branch" ]; then
    error "not on a branch; nothing to upgrade"

    exit 1
fi

stash_sha=

reapply_stash() {
    if [ -z "$stash_sha" ]; then
        return 0
    fi

    if ! git -C "$repo" stash list --format='%H' | grep -qx "$stash_sha"; then
        stash_sha=

        return 0
    fi

    log "reapplying stash $stash_sha"
    if git -C "$repo" stash pop >>"$log_file" 2>&1; then
        stash_sha=

        return 0
    fi

    warn "could not reapply stash $stash_sha; it is still in git stash"

    return 1
}

on_signal() {
    warn "interrupted; see $log_file"

    if [ -d "$repo/.git/rebase-merge" ] || [ -d "$repo/.git/rebase-apply" ]; then
        warn "rebase in progress; stash left for manual recovery"
    else
        reapply_stash || true
    fi

    exit 130
}
trap on_signal INT TERM HUP

log "upgrade start: $repo on $branch"

if [ -n "$(git -C "$repo" stash list)" ]; then
    error "a stash already exists; resolve it before upgrading"

    exit 1
fi

# 1. Fetch first: this is safe with local changes and tells us whether there is anything to do at
#    all.

if ! git -C "$repo" fetch --prune origin >>"$log_file" 2>&1; then
    error "fetch failed; see $log_file"

    exit 1
fi

log "fetched origin"

if ! git -C "$repo" rev-parse --verify --quiet "origin/$branch" >/dev/null; then
    warn "origin/$branch does not exist; skipping repository update"
else
    if git -C "$repo" merge-base --is-ancestor "origin/$branch" HEAD; then
        log "already up to date with origin/$branch"
    else
        # 2. The branch is behind or has diverged. Keep local tracked changes out of the way before
        #    rebasing.

        if [ -n "$(git -C "$repo" status --porcelain --untracked-files=no)" ]; then
            log "stashing local tracked changes"

            git -C "$repo" stash push \
                --message "upgrade $(date -u +%Y%m%dT%H%M%SZ)" >>"$log_file" 2>&1
            stash_sha="$(git -C "$repo" rev-parse --verify refs/stash)"

            log "stashed as $stash_sha"
        else
            log "no tracked changes to stash"
        fi

        if [ -n "$(git -C "$repo" status --porcelain --untracked-files=normal \
            | grep '^??' || true)" ]; then
            log "leaving untracked files in place"
        fi

        # 3. Move the branch onto the remote without merging.

        log "rebasing onto origin/$branch"

        if ! git -C "$repo" rebase "origin/$branch" >>"$log_file" 2>&1; then
            error "rebase failed; restoring local changes (see $log_file)"
            git -C "$repo" rebase --abort >>"$log_file" 2>&1 || true
            reapply_stash || true
            exit 1
        fi

        log "rebase complete"

        # 4. Put the local changes back.

        if ! reapply_stash; then
            error "upgrade finished, but local changes are still stashed"
            exit 1
        fi

        log "upgrade done"
    fi
fi
