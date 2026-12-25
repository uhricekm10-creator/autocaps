#!/bin/sh
# embeds assets/*.png as data URLs (avoids file:// canvas tainting); output is gitignored
cd "$(dirname "$0")"; { echo "const ASSET={"; for f in assets/*.png; do n=$(basename "$f" .png); echo "'$n':'data:image/png;base64,$(base64 -w0 "$f")',"; done; echo "};"; } > web/assets.js
