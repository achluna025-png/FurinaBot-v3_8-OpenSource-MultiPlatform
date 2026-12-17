@echo off
title Furina Fontaine Discord Bot v3.8
if not exist .env (
  copy .env.example .env
  echo [!] Da tao file .env tu .env.example. Hay dien DISCORD_TOKEN vao .env roi chay lai!
  pause
  exit /b 1
)
if not exist node_modules (
  call npm install --omit=dev
)
node index.js
pause
