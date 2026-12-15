#!/usr/bin/env bash

#
# Fast-forward this checkout.
#

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
. "$script_dir/libs/common.sh"

printf 'updating existing checkout at %s\n' "$(show "$repo")"
git -C "$repo" fetch --prune origin
git -C "$repo" pull --ff-only
printf 'done: %s\n' "$(show "$repo")"
