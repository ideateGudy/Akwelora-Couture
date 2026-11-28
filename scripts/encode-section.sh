#!/usr/bin/env bash
set -euo pipefail

RAW="${1:-reference/section-raw.mp4}"
if [ ! -f "$RAW" ]; then
  echo "Error: raw video not found at '$RAW'" >&2
  exit 1
fi

mkdir -p public/videos public/images

OUT_DESKTOP="public/videos/section.mp4"
OUT_MOBILE="public/videos/section-mobile.mp4"
POSTER_START="public/images/section-poster.jpg"
POSTER_END="public/images/section-poster-end.jpg"

MAX_DESKTOP_BYTES=$((12 * 1024 * 1024))
MAX_MOBILE_BYTES=$((5 * 1024 * 1024))

encode_intra() {
  local input="$1"
  local width="$2"
  local crf="$3"
  local output="$4"

  ffmpeg -y -i "$input" -an \
    -vf "fps=30,scale=${width}:-2" \
    -c:v libx264 -preset slow -crf "$crf" \
    -g 1 -keyint_min 1 -sc_threshold 0 -bf 0 \
    -x264-params keyint=1:min-keyint=1:scenecut=0 \
    -pix_fmt yuv420p -movflags +faststart \
    "$output"
}

verify_intra_and_budget() {
  local file="$1"
  local max_bytes="$2"
  local size
  size=$(wc -c < "$file")

  if [ "$size" -gt "$max_bytes" ]; then
    echo "Budget exceeded for $file: ${size} bytes > ${max_bytes} bytes" >&2
    return 1
  fi

  local non_i
  non_i=$(ffprobe -v error -select_streams v:0 -show_entries frame=pict_type -of csv=p=0 "$file" | tr -d '\r,' | grep -v '^I$' || true)
  if [ -n "$non_i" ]; then
    echo "Error: non-I frames detected in $file:" >&2
    ffprobe -v error -select_streams v:0 -show_entries frame=pict_type -of csv=p=0 "$file" | tr -d '\r,' | sort | uniq -c >&2
    exit 1
  fi

  echo "Verified $file: ${size} bytes (budget <= ${max_bytes}), 100% I-frames:"
  ffprobe -v error -select_streams v:0 -show_entries frame=pict_type -of csv=p=0 "$file" | tr -d '\r,' | sort | uniq -c
}

# Desktop (<= 12 MB), stepping CRF if needed without removing keyframe flags
for crf in 26 28 30 32; do
  encode_intra "$RAW" 1600 "$crf" "$OUT_DESKTOP"
  if verify_intra_and_budget "$OUT_DESKTOP" "$MAX_DESKTOP_BYTES"; then
    break
  fi
  if [ "$crf" -eq 32 ]; then
    echo "Error: unable to fit $OUT_DESKTOP within 12 MB budget." >&2
    exit 1
  fi
done

# Mobile (<= 5 MB), stepping CRF if needed without removing keyframe flags
for crf in 28 30 32 34; do
  encode_intra "$RAW" 1080 "$crf" "$OUT_MOBILE"
  if verify_intra_and_budget "$OUT_MOBILE" "$MAX_MOBILE_BYTES"; then
    break
  fi
  if [ "$crf" -eq 34 ]; then
    echo "Error: unable to fit $OUT_MOBILE within 5 MB budget." >&2
    exit 1
  fi
done

# Extract first-frame and last-frame posters
ffmpeg -y -i "$OUT_DESKTOP" -vframes 1 -q:v 2 "$POSTER_START"
ffmpeg -y -sseof -0.1 -i "$OUT_DESKTOP" -update 1 -frames:v 1 -q:v 2 "$POSTER_END"

echo "Section video pipeline complete."
