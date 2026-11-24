#!/bin/bash
# Render all six shorts to out/*.mp4 (H.264, 1080x1920, 30fps),
# then normalize audio to -14 LUFS / -1.5 dBTP (social-platform loudness).
set -e
cd "$(dirname "$0")/.."
mkdir -p out/raw
IDS=${*:-"SpyCoffeeHeist SpyDisarm SpyPen KidsBananaPeel KidsCookieCat KidsBurpRocket"}
for id in $IDS; do
  npx remotion render "$id" "out/raw/$id.mp4" --codec=h264 --crf=20 --concurrency=4 --log=error
  ffmpeg -y -loglevel error -i "out/raw/$id.mp4" -c:v copy \
    -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 "out/$id.mp4"
  echo "rendered $id"
done
