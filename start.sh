#!/usr/bin/env bash
set -e
if [ ! -f .env ]; then
  cp .env.example .env
  echo "[!] Đã tạo file .env từ .env.example. Vui lòng điền DISCORD_TOKEN rồi chạy lại!"
  exit 1
fi
if [ ! -d node_modules ]; then
  npm install --omit=dev
fi
node index.js
