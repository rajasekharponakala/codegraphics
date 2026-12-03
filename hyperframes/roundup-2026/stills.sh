#!/usr/bin/env bash
# Builds each 2026 project once and saves one representative frame as stills/<key>.png
# Usage: stills.sh <outdir>   (then convert the PNGs to assets/*.jpg; the brochure and
# GitLab story images come from print/, and pulmonology is taken at 26.5 s)
set -uo pipefail
OUT="$1"; mkdir -p "$OUT"
HF=/home/user/codegraphics/hyperframes
export HYPERFRAMES_PYTHON=/home/user/codegraphics/.venv/bin/python

# key | project dir | build args | build subfolder | fraction of the composition to capture
JOBS=(
  "roots|shorts-roots-of-capitalism|--part 1|01-*|0.30"
  "papers|shorts-papers|--episode 1|ep01-*|0.35"
  "gsr|campaign-gsr864e||gsr864e-*|0.22"
  "poverty|explainer-india-poverty||india-*|0.30"
  "weights|explainer-weight-space|--script script.json|weight-space-programming|0.55"
  "qgpu|explainer-weight-space|--script script-qwengpu.json|qwengpu-*|0.30"
  "masala|explainer-masala-lab||masala-lab-atlas|0.33"
  "workbench|explainer-ai-workbench||ai-workbench-*|0.36"
  "volunteer|explainer-volunteer-compute||volunteer-*|0.42"
  "earlyindians|explainer-early-indians||early-indians-*|0.20"
  "telugudanam|explainer-telugudanam||telugudanam-museum|0.40"
  "findings|explainer-telugu-findings||telugudanam-findings|0.30"
  "pulmonology|explainer-pulmonology||pulmonology-*|0.20"
  "food|explainer-food-politics||plate-and-power|0.62"
)
for job in "${JOBS[@]}"; do
  IFS='|' read -r key dir args sub frac <<<"$job"
  [ -s "$OUT/$key.png" ] && { echo "skip $key"; continue; }
  echo "== $key"
  (cd "$HF/$dir" && node build.mjs $args >/dev/null 2>"$OUT/$key.err") || { echo "BUILD FAIL $key"; tail -3 "$OUT/$key.err"; continue; }
  b=$(ls -d "$HF/$dir"/build/$sub 2>/dev/null | head -1)
  [ -d "$b" ] || { echo "NO BUILD DIR $key"; continue; }
  dur=$(grep -o 'data-composition-id="main" data-start="0" data-duration="[0-9.]*"' "$b/index.html" | grep -o '[0-9.]*"$' | tr -d '"')
  t=$(python3 -c "print(round($dur*$frac,2))")
  (cd "$b" && npx hyperframes snapshot -o "$OUT/tmp-$key" --at "$t" --no-end >/dev/null 2>&1)
  f=$(ls "$OUT/tmp-$key"/frame-*.png 2>/dev/null | head -1)
  [ -n "$f" ] && cp "$f" "$OUT/$key.png" && echo "ok $key @${t}s" || echo "SNAP FAIL $key"
done
