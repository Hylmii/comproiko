#!/bin/bash
set -euo pipefail

echo " Starting deployment..."

# Resolve script directory so deploy works no matter where the script is run from
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
echo " Project dir: $SCRIPT_DIR"

# Allow passing target folder as first arg or via TARGET_DIR env var
# usage: ./deploy-alt.sh [target-name]
TARGET_DIR=${1:-${TARGET_DIR:-company-profile}}

echo " Remote target directory: ~/${TARGET_DIR}"

# Upload ke server (gunakan trailing slash pada sumber untuk mengirim isi folder)
rsync -avz --progress \
  -e "ssh -p 7420" \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude '.next' \
  --exclude 'dist' \
  --exclude '.env.local' \
  --delete \
  "$SCRIPT_DIR"/ ikodioxlapo@100.80.65.24:~/${TARGET_DIR}/

echo " Done. Uploaded contents of $SCRIPT_DIR to ikodioxlapo@100.80.65.24:~/${TARGET_DIR}/"
