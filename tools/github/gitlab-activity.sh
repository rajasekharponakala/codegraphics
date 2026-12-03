#!/usr/bin/env bash
# Lists a GitLab user's merge requests and created items since a date, from the public API
# (no token needed for public projects).
#
#   tools/github/gitlab-activity.sh <gitlab-user-id> [since=2026-01-01]
#
# Find the numeric id with: curl -s "https://gitlab.com/api/v4/users?username=<name>"
# Note: /issues?scope=all is refused without a token; created issues show up in the events list.
set -uo pipefail
ID="$1"; SINCE="${2:-2026-01-01}"
echo "== merge requests"
curl -s "https://gitlab.com/api/v4/merge_requests?author_id=$ID&scope=all&created_after=${SINCE}T00:00:00Z&per_page=100" |
  python3 -c 'import json,sys
for x in json.load(sys.stdin): print(x["created_at"][:10], x["state"], x["references"]["full"], "|", x["title"])'
echo "== events (created)"
curl -s "https://gitlab.com/api/v4/users/$ID/events?action=created&after=$SINCE&per_page=100" |
  python3 -c 'import json,sys
for x in json.load(sys.stdin): print(x["created_at"][:10], x.get("target_type"), x.get("target_iid") or "", (x.get("target_title") or ""))'
