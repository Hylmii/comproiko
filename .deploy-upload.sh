#!/bin/bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

REMOTE_HOST="ikodioxlapo@100.88.113.126"
REMOTE_PORT="7420"
REMOTE_DIR="compro-ikodio"

echo ">> Creating remote dir ~/${REMOTE_DIR}"
ssh -p "$REMOTE_PORT" "$REMOTE_HOST" "mkdir -p ~/${REMOTE_DIR}"

echo ">> Creating tarball"
TARBALL="/tmp/${REMOTE_DIR}.tgz"
tar --exclude=node_modules --exclude=.next --exclude=.git --exclude=dist --exclude=.env.local -czf "$TARBALL" .
ls -lh "$TARBALL"

echo ">> Uploading tarball via scp"
scp -P "$REMOTE_PORT" "$TARBALL" "${REMOTE_HOST}:~/${REMOTE_DIR}.tgz"

echo ">> Extracting on remote"
ssh -p "$REMOTE_PORT" "$REMOTE_HOST" "tar -xzf ~/${REMOTE_DIR}.tgz -C ~/${REMOTE_DIR} && rm ~/${REMOTE_DIR}.tgz && ls ~/${REMOTE_DIR} | head -20"

rm -f "$TARBALL"
echo "UPLOAD_DONE"
