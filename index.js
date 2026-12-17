/**
 * ✦ ★Furina✦Fontaine✩⋆｡° — Trung Tâm Khởi Động Hệ Thống (Phiên bản 3.8)
 * Nhà phát triển: @furinahii.de.fontaine1310 · Đội ngũ Astral Ascension
 */
const fs = require('fs');
const os = require('os');
if (typeof process.setMaxListeners === 'function') process.setMaxListeners(32);
const path = require('path');
const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');

const config = require('./config');
const logger = require('./core/chronicle');
const { announce } = require('./core/attribution');
const mind = require('./core/mindEngine');
const { patchEmbedBuilderDefaults } = require('./core/stage');
patchEmbedBuilderDefaults();

const C = {
  reset: '\x1b[0m', bold: '\x1b[1m', dim: '\x1b[2m',
  aqua: '\x1b[38;2;56;189;248m', sapphire: '\x1b[38;2;96;165;250m',
  indigo: '\x1b[38;2;129;140;248m', violet: '\x1b[38;2;167;139;250m',
  gold: '\x1b[38;2;245;208;111m', mint: '\x1b[38;2;52;211;153m',
  rose: '\x1b[38;2;244;114;182m', crimson: '\x1b[38;2;248;113;113m',
  pearl: '\x1b[38;2;241;245;249m', slate: '\x1b[38;2;148;163;184m',
  bgOnline: '\x1b[48;2;16;185;129m\x1b[38;2;15;23;42m\x1b[1m',
  bgTag: '\x1b[48;2;56;189;248m\x1b[38;2;15;23;42m\x1b[1m',
  bgGold: '\x1b[48;2;245;208;111m\x1b[38;2;15;23;42m\x1b[1m'
};

function pill(bg, text) {
  return `${bg} ${text} ${C.reset}`;
}

function stageLine(step, total, icon, title, detail, pct) {
  const filled = Math.round((pct / 100) * 10);
  const bar = `${C.aqua}${'●'.repeat(filled)}${C.slate}${'○'.repeat(Math.max(0, 10 - filled))}${C.reset}`;
  const tag = pct >= 100 ? pill(C.bgOnline, 'LIVE') : `${C.indigo}[0${step}/0${total}]${C.reset}`;
  console.log(`  ${C.aqua}│${C.reset}  ${tag} ${icon}  ${C.bold}${C.pearl}${title.padEnd(22)}${C.reset} ${bar} ${C.gold}${String(pct).padStart(3)}%${C.reset}  ${C.slate}${detail}${C.reset}`);
}

const memTotalMb = Math.round(os.totalmem() / (1024 * 1024));
const memUsedMb = memTotalMb - Math.round(os.freemem() / (1024 * 1024));
const cpuModel = ((os.cpus()?.[0]?.model || 'Intel(R) Xeon(R) CPU E5').split('@')[0].trim().replace(/[-\s]+$/, '')).slice(0, 23);
const bootTime = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false });

console.log('');
console.log(`  ${C.aqua}   ___ _   _ ____  ___ _   _    _      ${C.indigo}✦${C.reset}  ${pill(C.bgTag, `v${config.version || '3.8'}`)} ${pill(C.bgGold, 'ASTRAL ENGINE')}`);
console.log(`  ${C.sapphire}  | __| | | |  _ \|_ _| \ | |  /_\     ${C.pearl}${C.bold}${config.botName}${C.reset}`);
console.log(`  ${C.indigo}  | _|| |_| | |_) || ||  \| | / _ \    ${C.slate}Hydro Control Plane · Boot ${bootTime} (UTC+7)${C.reset}`);
console.log(`  ${C.violet}  |_|  \___/|____/|___|_|\__|/_/ \_\   ${C.mint}● SSL Encrypted${C.reset} ${C.dim}·${C.reset} ${C.aqua}Port ${config.dashboardPort}${C.reset}`);
console.log('');
console.log(`  ${C.aqua}╭─${C.reset} ${C.bold}${C.pearl}SYSTEM SNAPSHOT${C.reset} ${C.aqua}${'─'.repeat(58)}╮${C.reset}`);
console.log(`  ${C.aqua}│${C.reset}  ${C.slate}Host   :${C.reset} ${C.pearl}${os.hostname().slice(0, 22).padEnd(22)}${C.reset}  ${C.slate}Node   :${C.reset} ${C.mint}${process.version.padEnd(10)}${C.reset}  ${C.slate}PID    :${C.reset} ${C.aqua}${process.pid}${C.reset}`);
console.log(`  ${C.aqua}│${C.reset}  ${C.slate}CPU    :${C.reset} ${C.pearl}${cpuModel.padEnd(22)}${C.reset}  ${C.slate}Memory :${C.reset} ${C.gold}${(memUsedMb + '/' + memTotalMb + 'MB').padEnd(10)}${C.reset}  ${C.slate}Prefix :${C.reset} ${C.rose}${config.defaultPrefix}${C.reset}`);
console.log(`  ${C.aqua}│${C.reset}  ${C.slate}Web    :${C.reset} ${C.sapphire}${String(config.websiteUrl).slice(0, 58)}${C.reset}`);
console.log(`  ${C.aqua}├─${C.reset} ${C.bold}${C.pearl}BOOT PIPELINE${C.reset} ${C.aqua}${'─'.repeat(60)}┤${C.reset}`);

// Bước 1: Kiểm tra môi trường & khóa kết nối
if (!config.token) {
  console.log(`  ${C.crimson}✖ [01/05] Thiếu mã kết nối DISCORD_TOKEN trong tệp .env!${C.reset}`);
  logger.error('startup', new Error('Thiếu DISCORD_TOKEN. Vui lòng điền vào tệp .env trước khi khởi chạy.'));
  process.exit(1);
}
stageLine(1, 5, '🔑', 'Environment & Auth', `Founder ${config.ownerId}`, 20);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildVoiceStates
  ],
  partials: [Partials.Message, Partials.Channel]
});
client.commands = new Collection();
client.cooldowns = new Collection();

// Bước 2: Nạp toàn bộ lệnh & nhóm tính năng
const modulesDir = path.join(__dirname, 'modules');
const categoryCounts = {};
let loaded = 0, skipped = 0;
for (const category of fs.readdirSync(modulesDir)) {
  const dir = path.join(modulesDir, category);
  if (!fs.statSync(dir).isDirectory()) continue;
  categoryCounts[category] = 0;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.js'))) {
    let command = null;
    try { command = require(path.join(dir, file)); } catch (err) { logger.error(`module:${category}/${file}`, err); skipped++; continue; }
    if (!command?.name || typeof command.execute !== 'function') { skipped++; continue; }
    client.commands.set(command.name, command);
    categoryCounts[category]++; loaded++;
  }
}
const slashCount = [...client.commands.values()].filter((c) => c.slash).length;
stageLine(2, 5, '📦', 'Command Registry', `${loaded} cmds · ${slashCount} slash${skipped ? ` (${skipped} skipped)` : ''}`, 45);

// Bước 3: Kết nối bộ lắng nghe sự kiện Discord
const listenersDir = path.join(__dirname, 'modules' ? 'listeners' : 'listeners');
const eventNames = [];
for (const file of fs.readdirSync(listenersDir).filter((f) => f.endsWith('.js'))) {
  let mod = null;
  try { mod = require(path.join(listenersDir, file)); } catch (err) { logger.error(`listener:${file}`, err); continue; }
  for (const evt of Array.isArray(mod) ? mod : [mod]) {
    if (!evt?.name || typeof evt.execute !== 'function') continue;
    (evt.once ? client.once : client.on).call(client, evt.name, (...args) => evt.execute(...args, client));
    eventNames.push(evt.name);
  }
}
stageLine(3, 5, '⚡', 'Gateway Listeners', `${eventNames.length} events attached`, 70);

// Bước 4: Khởi tạo trí tuệ nhân tạo & lá chắn bảo vệ
const sharedAi = mind.getSharedKeys();
const aiTag = sharedAi.length ? `${sharedAi.length} AI keys` : 'BYOK mode';
const voiceTag = config.tts.fishApiKey ? 'Fish Audio' : 'VOICEVOX';
stageLine(4, 5, '🛡️', 'AI & Security Core', `${aiTag} · ${voiceTag}`, 88);

// Bước 5: Mở cổng Bảng điều khiển Web & kết nối Discord Gateway
try {
  require('./web/server').start(client);
} catch (err) {
  logger.error('web.server.start', err);
}
stageLine(5, 5, '🌐', 'Web SSL & Gateway', `Port ${config.dashboardPort} · Connecting`, 100);
console.log(`  ${C.aqua}╰${'─'.repeat(75)}╯${C.reset}`);
console.log('');

client.on('error', (err) => logger.error('client.error', err));
process.on('unhandledRejection', (err) => logger.error('unhandledRejection', err));
process.on('uncaughtException', (err) => logger.error('uncaughtException', err));

announce(config);
logger.info('🔌 Đang thiết lập kết nối tới Discord Gateway...');
async function loginWithRetry(attempt = 1) {
  try {
    await client.login(config.token);
  } catch (err) {
    logger.error('client.login', err);
    const delayMs = Math.min(30_000, attempt * 5000);
    logger.warn(`⏳ Thử kết nối lại Discord Gateway sau ${delayMs / 1000}s (lần ${attempt})...`);
    setTimeout(() => loginWithRetry(attempt + 1), delayMs);
  }
}
loginWithRetry();
