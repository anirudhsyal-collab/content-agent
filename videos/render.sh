#!/bin/bash
# Render the six LinkedIn loop videos: headless Chrome frames -> ffmpeg MP4 (1080x1350, 24fps, ~3.4s).
# Usage: bash render.sh            # all six
#        bash render.sh 3          # just video 3
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FPS=24; DUR=3.4; FRAMES=81   # 81 frames ≈ 3.375s
PROFILE="$(mktemp -d /tmp/li-render-XXXX)"
mkdir -p "$DIR/mp4"
only="${1:-}"
for f in "$DIR"/video-*.html; do
  base="$(basename "$f" .html)"
  n="$(echo "$base" | sed -E 's/video-([0-9]+).*/\1/')"
  [ -n "$only" ] && [ "$n" != "$only" ] && continue
  fr="$DIR/frames/$base"; rm -rf "$fr"; mkdir -p "$fr"
  echo "== $base"
  for i in $(seq 0 $((FRAMES-1))); do
    t=$(echo "$i $FPS" | awk '{printf "%.4f", $1/$2}')
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --user-data-dir="$PROFILE" --window-size=1080,1350 \
      --screenshot="$fr/$(printf '%03d' "$i").png" \
      "file://$f?t=$t" >/dev/null 2>&1
  done
  ffmpeg -y -framerate $FPS -i "$fr/%03d.png" -c:v libx264 -pix_fmt yuv420p -crf 18 \
    -vf "scale=1080:1350" -movflags +faststart "$DIR/mp4/$base.mp4" >/dev/null 2>&1
  echo "   -> mp4/$base.mp4 ($(du -h "$DIR/mp4/$base.mp4" | cut -f1 | tr -d ' '))"
done
rm -rf "$PROFILE"
echo "Done."
