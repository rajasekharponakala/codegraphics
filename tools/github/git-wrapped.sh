#!/usr/bin/env bash
# Fetches a user's GitHub Wrapped data from git-wrapped.com's JSON API (the data its slides are
# drawn from: daily contribution calendar, stars, languages) and prints the slide numbers:
# total, active days, longest streak, best month, best single day, busiest weekday.
# The site's own slides animate their counters from 0, so screenshots of them are unreliable.
#
#   tools/github/git-wrapped.sh <github-user> [year=2026] > wrapped.json
set -euo pipefail
U="$1"; Y="${2:-2026}"
J=$(mktemp); trap 'rm -f "$J"' EXIT
curl -s "https://git-wrapped.com/api/github/wrapped?username=$U&year=$Y" > "$J"
cat "$J"
python3 -c '
import json, sys, collections
d = json.load(open(sys.argv[1])); c = d["calendar"]
best = cur = 0; start = span = None
for x in c:
    if x["count"]:
        cur += 1; start = start if cur > 1 else x["date"]
        if cur > best: best, span = cur, (start, x["date"])
    else: cur = 0
months = collections.Counter(); days = collections.Counter()
for x in c: months[x["date"][:7]] += x["count"]; days[x["weekday"]] += x["count"]
top = max(c, key=lambda x: x["count"])
wd = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]
print("total", sum(x["count"] for x in c), "| active days", sum(1 for x in c if x["count"]),
      "| streak", best, span, "| best month", months.most_common(1)[0], "| best day", top["date"], top["count"],
      "| busiest weekday", wd[days.most_common(1)[0][0]], days.most_common(1)[0][1],
      "| stars", d.get("stars"), "| languages", [l["name"] for l in d.get("languages", [])], file=sys.stderr)' "$J"
