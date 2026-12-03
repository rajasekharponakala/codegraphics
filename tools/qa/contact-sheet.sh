#!/usr/bin/env bash
# Snapshots a built HyperFrames composition at chosen times and tiles the frames into one
# image, to check layout, overflow and timing at a glance before a full render. Every video in
# this repo was checked this way.
#
#   tools/qa/contact-sheet.sh <build-dir> <out.jpg> <t1> [t2 ...]
#   tools/qa/contact-sheet.sh hyperframes/github-2026/build/github-sep-dec-2026 sheet.jpg 0 8.5 22 60
#
# Tiles are 360 px wide, up to 6 per row; the last row is padded with black.
set -euo pipefail
B="$(cd "$1" && pwd)"; OUT="$2"; shift 2
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
n=0
for t in "$@"; do
  (cd "$B" && npx hyperframes snapshot -o "$TMP/s$n" --at "$t" --no-end >/dev/null 2>&1)
  cp "$TMP/s$n"/frame-*.png "$TMP/$n.png"; n=$((n + 1))
done
cols=$(( n < 6 ? n : 6 )); rows=$(( (n + cols - 1) / cols ))
w=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$TMP/0.png")
H=$(( 360 * ${w#*,} / ${w%,*} ))
inputs=(); filt=""
for i in $(seq 0 $((cols * rows - 1))); do
  if [ "$i" -lt "$n" ]; then inputs+=(-i "$TMP/$i.png"); filt+="[$i]scale=360:$H[v$i];"
  else inputs+=(-f lavfi -i "color=black:s=360x$H:d=1"); filt+="[$i]null[v$i];"; fi
done
for i in $(seq 0 $((cols * rows - 1))); do filt+="[v$i]"; done
ffmpeg -loglevel error -y "${inputs[@]}" -filter_complex "${filt}xstack=inputs=$((cols * rows)):grid=${cols}x${rows}" -frames:v 1 "$OUT"
echo "$OUT: $n frames"
