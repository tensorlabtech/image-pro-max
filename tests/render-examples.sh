#!/usr/bin/env bash
# Render every style's example with the sample brand (TensorLab) and run the checker on it.
# Exits 1 if an example fails to render or the checker reports a FAIL. Images go to results/.
# Set BRAND to another brand folder to render them all with that brand instead.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SK="$ROOT/skills/image-pro-max"
BRAND="${BRAND:-$SK/brand/tensorlab}"
OUT="$ROOT/results"
mkdir -p "$OUT"
bad=0
while read -r style name format; do
  [ -z "$style" ] && continue
  dir="$OUT/$style"; mkdir -p "$dir"
  cp "$SK/styles/$style/examples/$name.html" "$dir/image.html"
  if ! (cd "$dir" && python3 "$SK/scripts/render.py" image.html --format "$format" --brand "$BRAND" > render.log 2>&1); then
    echo "NO RENDER $style"; sed 's/^/    /' "$dir/render.log"; bad=1; continue
  fi
  if python3 "$SK/scripts/check.py" "$dir/image.png" > "$dir/check.txt"; then
    echo "PASS      $style ($(grep -c 'WARN' "$dir/check.txt") warnings)"
  else
    echo "FAIL      $style"; grep 'FAIL' "$dir/check.txt" | sed 's/^/    /'; bad=1
  fi
done < "$ROOT/tests/examples.txt"
exit $bad
