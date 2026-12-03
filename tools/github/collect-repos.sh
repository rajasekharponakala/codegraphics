#!/usr/bin/env bash
# Clones a list of public GitHub repos (blobless, no checkout) and writes one TSV row per repo:
#   first-commit-date  repo  commits  commits-by-people  live-site-status
# Used for hyperframes/github-2026 (data/repo-dates.tsv). Needs only anonymous git and curl:
# account-wide GitHub API endpoints were blocked in the session that made the Reel.
#
#   tools/github/collect-repos.sh <github-user> <repo-list.txt> <workdir>
#
# repo-list.txt has one repo name per line (public, non-fork repos you want counted).
# Bot commits (author name ending in [bot]) are counted separately, because a repo with a
# scheduled GitHub Action can have hundreds of them.
set -uo pipefail
USER_="$1"; LIST="$2"; WORK="$3"
mkdir -p "$WORK/repos"
while read -r r; do
  [ -z "$r" ] && continue
  d="$WORK/repos/$r"
  [ -d "$d" ] || GIT_LFS_SKIP_SMUDGE=1 timeout 120 git clone -q --filter=blob:none --no-checkout "https://github.com/$USER_/$r" "$d" 2>/dev/null || { echo "clone failed: $r" >&2; continue; }
  first=$(git -C "$d" log --reverse --format=%ad --date=short | head -1)
  total=$(git -C "$d" rev-list --count HEAD)
  bots=$(git -C "$d" log --format=%an HEAD | grep -c '\[bot\]$')
  site=$(curl -s -o /dev/null -w '%{http_code}' -L --max-time 15 "https://$USER_.github.io/$r/")
  printf '%s\t%s\t%s\t%s\t%s\n' "$first" "$r" "$total" "$((total - bots))" "$site"
done < "$LIST" | sort
