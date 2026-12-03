#!/usr/bin/env bash
# Prints the first lines of each cloned repo's README (from collect-repos.sh's workdir), to
# write one-line descriptions for a video. Also flags repos with index.html or .github/ at the root.
#
#   tools/github/readme-summary.sh <workdir>
set -uo pipefail
for d in "$1"/repos/*/; do
  r=$(basename "$d")
  f=$(git -C "$d" ls-tree --name-only HEAD | grep -i '^readme' | head -1)
  txt=$(git -C "$d" show HEAD:"$f" 2>/dev/null | grep -v '^\s*$' | grep -v '^!\[\|^<\|^\[!\|badge' | head -4 | tr '\n' ' ' | cut -c1-260)
  flags=$(git -C "$d" ls-tree --name-only HEAD | grep -E '^(index.html|\.github)$' | tr '\n' ',')
  echo "== $r [$flags] $txt"
done
