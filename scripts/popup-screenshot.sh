#!/usr/bin/env bash
# Renders docs/popup.png from src/popup.html with headless Chrome.
# A stub chrome.storage API is injected so the popup shows its "on" state.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
tmp="src/.popup-screenshot.html"
trap 'rm -f "$tmp"' EXIT

stub='<script>window.chrome={runtime:{getManifest:()=>({}),id:"x"},storage:{sync:{get:async d=>({...d,enabled:true}),set:async()=>{}}}};</script>'
sed "s#<script src=\"popup.js\"></script>#${stub}<script src=\"popup.js\"></script>#" src/popup.html > "$tmp"

mkdir -p docs
"$CHROME" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
  --virtual-time-budget=3000 --window-size=280,235 \
  --screenshot="$PWD/docs/popup.png" "file://$PWD/$tmp" 2>/dev/null
echo "wrote docs/popup.png"
