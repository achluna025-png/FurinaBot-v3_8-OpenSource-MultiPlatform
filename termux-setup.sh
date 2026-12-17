#!/data/data/com.termux/files/usr/bin/bash
set -e
echo "=== Cài đặt Furina Fontaine Bot trên Android Termux ==="
pkg update -y && pkg upgrade -y
pkg install -y nodejs-lts python python-pillow git
if [ ! -f .env ]; then
  cp .env.example .env
  echo "[!] Hãy chỉnh sửa file .env (nano .env) để điền DISCORD_TOKEN trước khi chạy!"
fi
npm install --omit=dev
echo "✅ Cài đặt hoàn tất! Chạy bot bằng lệnh: node index.js"
