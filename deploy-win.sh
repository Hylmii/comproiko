#!/usr/bin/env bash
# Windows-friendly deploy: works in Git Bash (no rsync needed).
# Uses tar over SSH to upload, then builds + restarts pm2 on the server.
#
# Usage: ./deploy-win.sh [target-name]   (default: company-profile)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET_DIR="${1:-${TARGET_DIR:-company-profile}}"
SSH_USER="ikodioxlapo"
SSH_HOST="${SSH_HOST:-100.88.113.126}"
SSH_PORT="7420"
APP_PORT="3002"

echo "==> Project dir : $SCRIPT_DIR"
echo "==> Remote      : ${SSH_USER}@${SSH_HOST}:~/${TARGET_DIR}"
echo "==> App port    : ${APP_PORT}"

cd "$SCRIPT_DIR"

echo "==> Ensuring remote dir exists..."
ssh -p "$SSH_PORT" "${SSH_USER}@${SSH_HOST}" "mkdir -p ~/${TARGET_DIR}"

echo "==> Uploading source (tar over ssh)..."
tar --exclude='./node_modules' \
    --exclude='./.git' \
    --exclude='./.next' \
    --exclude='./dist' \
    --exclude='./.env.local' \
    -czf - . \
  | ssh -p "$SSH_PORT" "${SSH_USER}@${SSH_HOST}" \
      "cd ~/${TARGET_DIR} && tar -xzf - "

echo "==> Building + restarting on server..."
ssh -p "$SSH_PORT" "${SSH_USER}@${SSH_HOST}" bash -s <<EOF
set -e
cd ~/${TARGET_DIR}
npm install
npm run build
PM2_NAME="${TARGET_DIR}"
pm2 delete "\$PM2_NAME" 2>/dev/null || true
pm2 start npm --name "\$PM2_NAME" -- start -- -p ${APP_PORT}
pm2 save
echo "==> Deployment complete!"
EOF
