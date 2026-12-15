#!/usr/bin/env bash

# files and directories to never link
excludes=(.gitignore AGENTS.md README.md LICENSE renovate.json meta .bin .config/shell/software)

# Names that are never dotfiles, pruned wherever they appear.
prune_names=(.git node_modules out dist build coverage .cache .vite .godot .wrangler)

# Top-level locations under $HOME that managed links can live in and that can disappear from the
# repo.
roots=(.config .agents)

# Print every managed file in REPO, NUL-separated for `while read -r -d ''`.
find_managed() {
    local repo="$1" e n
    local args=(-path "$repo/${excludes[0]}")

    for e in "${excludes[@]:1}"; do
        args+=(-o -path "$repo/$e")
    done

    for n in "${prune_names[@]}"; do
        args+=(-o -name "$n")
    done

    find "$repo" \( "${args[@]}" \) -prune -o -type f -print0
}
