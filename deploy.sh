#!/bin/bash

echo " Starting deployment..."

# Allow passing target folder as first arg or via TARGET_DIR env var
# usage: ./deploy.sh [target-name]
TARGET_DIR=${1:-${TARGET_DIR:-my-turbo-repo}}

echo " Remote target directory: ~/${TARGET_DIR}"

# Upload ke server
rsync -avz --progress \
  -e "ssh -p 7420" \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude '.next' \
  --exclude 'dist' \
  --exclude '.env.local' \
  --delete \
  ./ ikodioxlapo@100.80.65.24:~/${TARGET_DIR}/

echo " Building on server..."

# Build dan restart di server (sesuaikan nama proses pm2 dengan target folder)
ssh -p 7420 ikodioxlapo@100.80.65.24 << EOF
cd ~/${TARGET_DIR}
npm install
npm run build
# use the target dir as pm2 process name so multi-deploy possible
PM2_NAME="${TARGET_DIR}"
pm2 delete "$PM2_NAME" 2>/dev/null || true
pm2 start npm --name "$PM2_NAME" -- start -- -p 3002
pm2 save
echo " Deployment complete!"
EOF