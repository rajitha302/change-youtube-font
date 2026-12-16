#!/usr/bin/env bash
# Renders src/icons/icon-<size>.png from scripts/icon.html with headless Chrome,
# then re-renders the store promo tile, which uses the 128px icon.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
shot() { # <html> <out.png> <width> <height> [transparent]
  local bg=() out="$2"
  [[ "$out" == /* ]] || out="$PWD/$out"
  [[ "${5:-}" == transparent ]] && bg=(--default-background-color=00000000)
  "$CHROME" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --virtual-time-budget=8000 ${bg[@]+"${bg[@]}"} --window-size="$3,$4" \
    --screenshot="$out" "file://$PWD/$1" 2>/dev/null
}

mkdir -p src/icons
# Render once at high resolution, then downscale for crisp small sizes.
master="$(mktemp -d)/icon-512.png"
shot scripts/icon.html "$master" 512 512 transparent
for size in 16 32 48 128; do
  sips -z "$size" "$size" "$master" --out "src/icons/icon-$size.png" >/dev/null
  echo "wrote src/icons/icon-$size.png"
done
shot store/promo-small.html store/promo-440x280.png 440 280
echo "wrote store/promo-440x280.png"
