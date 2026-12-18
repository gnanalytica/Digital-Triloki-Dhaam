#!/usr/bin/env bash
set -euo pipefail

: "${SOURCE_ROOT:?SOURCE_ROOT must point to the OneDrive website folder}"
: "${DESTINATION_ROOT:?DESTINATION_ROOT must point to web/public/website}"
RCLONE_BIN="${RCLONE_BIN:-rclone}"
SOURCE_ROOT="${SOURCE_ROOT%/}"

folders=(gallery flyers hindi-lessons hindu-basics hindi-curriculum hindi-basics-books hindu-dharma-books donations)

# Check every source folder before changing any destination.
for folder in "${folders[@]}"; do
  "$RCLONE_BIN" lsf "$SOURCE_ROOT/$folder" --max-depth 1 >/dev/null
done

for folder in "${folders[@]}"; do
  case "$folder" in
    gallery) extensions='{jpg,jpeg,png}' ;;
    flyers) extensions='{jpg,jpeg}' ;;
    hindi-lessons|hindu-basics) extensions='{pdf,jpg,jpeg,png}' ;;
    donations) extensions='{json,jpg,jpeg,png}' ;;
    *) extensions='pdf' ;;
  esac
  "$RCLONE_BIN" sync "$SOURCE_ROOT/$folder" "$DESTINATION_ROOT/$folder" \
    --max-depth 1 --ignore-case \
    --filter '- /.*' --filter "+ /*.$extensions" --filter '- **'
done
