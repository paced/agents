#!/usr/bin/env bash

#
# Link this repository into $HOME.
#
# Every managed file (see the excludes in libs/managed.sh) is symlinked to the same relative path
# under ~/. Existing entries are moved aside to <name>.bak.<ext> (or <name>.bak when the name has no
# extension).
#

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
. "$script_dir/libs/common.sh"
. "$script_dir/libs/managed.sh"
. "$script_dir/libs/linking.sh"

while IFS= read -r -d '' src; do
    rel="${src#"$repo"/}"
    link_file "$src" "$home/$rel"
done < <(find_managed "$repo")
