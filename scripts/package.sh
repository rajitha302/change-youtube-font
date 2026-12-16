#!/usr/bin/env bash
# Builds dist/change-youtube-font-<version>.zip for upload to the Chrome Web Store.
set -euo pipefail
cd "$(dirname "$0")/.."

node --test tests/*.test.mjs
version=$(node -p "require('./src/manifest.json').version")
mkdir -p dist
out="dist/change-youtube-font-${version}.zip"
rm -f "$out"
(cd src && zip -qr -X "../$out" . -x '.*')
echo "Built $out"
