#!/bin/bash
set -euo pipefail
DEPLOY_DIR="$(cd "$(dirname "$0")" && pwd)"

echo ">> Install nginx site"
install -m 644 -o root -g root "$DEPLOY_DIR/nginx-ikodio" /etc/nginx/sites-available/ikodio
ln -sf /etc/nginx/sites-available/ikodio /etc/nginx/sites-enabled/ikodio
nginx -t
systemctl reload nginx

echo ">> Install cloudflared config"
cp /etc/cloudflared/config.yml "/etc/cloudflared/config.yml.bak.$(date +%s)"
install -m 644 -o root -g root "$DEPLOY_DIR/cloudflared-config.yml" /etc/cloudflared/config.yml
systemctl restart cloudflared

echo ">> Done."
echo ">> Next, run as user (not sudo):"
echo "   cloudflared tunnel route dns 88a13d52-db7e-4157-b92b-d83ae1daa36c ikodio.com"
echo "   cloudflared tunnel route dns 88a13d52-db7e-4157-b92b-d83ae1daa36c www.ikodio.com"
