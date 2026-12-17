# ★Furina✦Fontaine✩⋆｡° v3.8

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-green.svg)](https://nodejs.org/)
[![Discord.js](https://img.shields.io/badge/discord.js-v14-5865F2.svg)](https://discord.js.org/)

An open-source, multi-platform Discord bot featuring an authentic **Genshin Impact Wish & Gacha System (1.0 → 7.3)**, **Paimon's Bargains Exchange Shop**, cross-server **Mora** economy, interactive mini-games, server moderation, and a real-time Web Dashboard.

## License
This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

## Key Features
- **Authentic Genshin Impact Wish System (1.0 → 7.3)**:
  - In-game 4-tab Wish layout (`1. Character Event`, `2. Character Rerun`, `3. Weapon Epitome Invocation`, `4. Standard Wanderlust Invocation`).
  - Dedicated banners and 5★ signature weapons for all 64 5★ characters (`?wish <character_name>`).
  - Standard Banner (`Wanderlust Invocation`) strictly uses **Acquaint Fate** only.
  - Animated Wish meteor GIFs (`3★ / 4★ / 5★`), official HoYoverse character splash art, and accurate **Stella Fortuna / Masterless Stella Fortuna** constellation duplicate drops (`C1 → C6` element Stella Fortuna, `C6+` Masterless Stella Fortuna).
- **Paimon's Bargains Exchange Shop (`Cửa Hàng Đổi Roll`)**:
  - In-game visual grid to exchange **Masterless Starglitter**, **Masterless Stardust**, **Primogems**, and **Genesis Crystals** into **Intertwined Fate** or **Acquaint Fate**.
- **Developer Portal Emoji Sync (`core/emojiHub.js`)**:
  - Automatically registers and syncs custom Genshin currency, 7 Elemental icons, and Stella Fortuna emojis to your Discord Application Emojis.

## Quick Start (Multi-Platform)

### 1. Local PC (Windows / macOS / Linux)
- **Windows**: Extract the archive and double-click `start.bat` (creates `.env` on first run — fill in `DISCORD_TOKEN` and run again).
- **macOS / Linux**:
  ```bash
  chmod +x start.sh && ./start.sh
  ```

### 2. VPS (Ubuntu / Debian with PM2 or Docker)
- **PM2**:
  ```bash
  sudo apt update && sudo apt install -y nodejs npm python3 python3-pil
  cp .env.example .env && nano .env
  npm install --omit=dev
  npm install -g pm2 && pm2 start ecosystem.config.js && pm2 save
  ```
- **Docker**:
  ```bash
  cp .env.example .env && nano .env
  docker compose up -d --build
  ```

### 3. Replit
1. Import this repository into Replit.
2. Add `DISCORD_TOKEN` and `CLIENT_ID` in Replit **Secrets**.
3. Click **Run** (`.replit` and `replit.nix` are pre-configured).

### 4. Android Termux
```bash
chmod +x termux-setup.sh && ./termux-setup.sh
nano .env   # Add your DISCORD_TOKEN
node index.js
```

## Contributing & Security
- See [CONTRIBUTING.md](CONTRIBUTING.md) for pull request guidelines.
- See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.
