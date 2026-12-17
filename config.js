/**
 * config.js — Cấu hình trung tâm của bot (thương hiệu · owner · Astral Team · màu · bảo mật · AI · TTS · web).
 */
const fs = require('fs');
const path = require('path');
const envPath = fs.existsSync(path.join(__dirname, '.env'))
  ? path.join(__dirname, '.env')
  : path.join(__dirname, 'env.txt');
require('dotenv').config({ path: envPath });

const parseIds = (raw) => [...new Set(
  String(raw || '')
    .split(/[\s,;]+/)
    .map((x) => x.replace(/\D/g, ''))
    .filter((x) => /^\d{15,22}$/.test(x))
)];
const hasEnvOwner = Boolean((process.env.OWNER_ID || process.env.OWNER_IDS || '').trim());
const OWNER_IDS = hasEnvOwner
  ? parseIds(`${process.env.OWNER_ID || ''} ${process.env.OWNER_IDS || ''}`)
  : ['000000000000000000'];
const OWNER_ID = OWNER_IDS[0] || '000000000000000000';
const hasEnvStaff = Boolean(process.env.ADMIN_IDS !== undefined || process.env.STAFF_IDS !== undefined);
const ADMIN_IDS = hasEnvStaff
  ? parseIds(`${process.env.ADMIN_IDS || ''} ${process.env.STAFF_IDS || ''}`)
  : ['000000000000000000', '000000000000000000', '000000000000000000'];

module.exports = {
  token: process.env.DISCORD_TOKEN || '',
  defaultPrefix: process.env.DEFAULT_PREFIX || '?',
  defaultLang: process.env.DEFAULT_LANG || 'vi',

  // ===== Thương hiệu =====
  botName: '★Furina✦Fontaine✩⋆｡°',
  devHandle: '@your_discord_username',
  get devCredit() { return `Dev: ${this.devHandle}`; },
  version: '3.8',
  createdAt: '2026-09-13',
  createdAtVN: '13/09/2026',
  originalCredit: 'Dev: @your_discord_username · Astral Team',
  get footer() { return `${this.botName} | ${this.devCredit} | v${this.version}`; },

  // ===== Owner, Astral Team & Links =====
  ownerId: OWNER_ID,
  ownerIds: OWNER_IDS,
  adminIds: ADMIN_IDS,
  isOwner(id) { return OWNER_IDS.includes(String(id)); },
  isAdmin(id) { return ADMIN_IDS.includes(String(id)); },
  isOwnerOrAdmin(id) { return this.isOwner(id) || this.isAdmin(id); },
  ownerTag: 'your_discord_username',
  staffTeam: [
    { id: '000000000000000000', name: 'cinderella', tag: 'nishimura6317', role: 'Astral Team Manager' },
    { id: '000000000000000000', name: 'ntuongvy', tag: 'bimatacc_123', role: 'Astral Team Manager' },
    { id: '000000000000000000', name: 'zzslep', tag: 'zzslep', role: 'Astral Team Manager' }
  ],
  facebook: 'https://www.facebook.com/anhduong2208',
  supportServer: 'https://discord.gg/9UyBuBvmKx',
  supportEmail: 'contactastralteam@gmail.com',
  websiteUrl: process.env.WEBSITE_URL || 'https://furinanabot.wispbyte.org',
  privacyUrl: process.env.PRIVACY_URL || 'https://privacy-policy-furinanabot.wisp.uno',
  termsUrl: process.env.TERMS_URL || 'https://terms-of-service-furinanabot.freesrv.com',
  // Ưu tiên PORT / SERVER_PORT do hosting cấp, không ép cứng port khác
  dashboardPort: [process.env.PORT, process.env.SERVER_PORT, process.env.WEB_PORT, process.env.APP_PORT, process.env.DASHBOARD_PORT].map((v) => Number(v)).find((n) => Number.isInteger(n) && n > 0 && n <= 65535) || 12431,
  applicationId: process.env.APPLICATION_ID || '000000000000000000',
  appLink: 'https://discord.com/oauth2/authorize?client_id=1548665970619453460&integration_type=1&scope=applications.commands',
  get installUrl() {
    return `https://discord.com/oauth2/authorize?client_id=${this.applicationId}&integration_type=1&scope=applications.commands`;
  },
  get inviteUrl() {
    return `https://discord.com/oauth2/authorize?client_id=${this.applicationId}&permissions=8&scope=bot%20applications.commands`;
  },

  // ===== Bảng màu Furina =====
  colors: {
    primary: 0x5AB4E5, hydro: 0x5AB4E5, deep: 0x1B3A6B, gold: 0xE8C46A,
    success: 0x4FD1B5, error: 0xE5566D, warning: 0xF2C14E, info: 0x6FB7F0,
    nuke: 0x8B1A2B, ai: 0x7AA8FF, owner: 0xE8C46A, love: 0xF277B2
  },

  // ===== Anti-Nuke & Anti-Raid (Mặc định 5 lần / 5 giây, tối đa 5 lần) =====
  antinukeMaxLimit: 5,
  antinukeDefaultActions: 5,
  antinukeDefaultWindowSeconds: 5,
  defaultAntinukePunishment: 'strip_roles',
  antiraidDefaultJoins: 5,
  antiraidDefaultWindowSeconds: 5,

  // ===== Anti-Spam =====
  antispamDefaultMaxMessages: 5,
  antispamDefaultPerSeconds: 5,
  antispamMuteSeconds: 60,
  linkRegex: /(https?:\/\/\S+|discord\.gg\/\S+|www\.\S+)/i,

  // ===== Sentinel — Anti-DDoS =====
  sentinel: {
    windowMs: 10_000,
    warnAt: 6,
    blockAt: 10,
    blockLadderMs: [10 * 60_000, 60 * 60_000, 24 * 3600_000, 0],
    strikeDecayMs: 6 * 3600_000,
    globalPerSecond: 40,
    noticeCooldownMs: 30_000,
    warnText: 'Bạn đang gửi lệnh quá nhanh. Hệ thống đã ghi lại **ID tin nhắn · ID server · ID người dùng** của bạn. Nếu tiếp tục, bạn sẽ bị **chặn sử dụng bot**.',
    blockText: 'Bạn đã bị **chặn sử dụng bot** do spam lệnh. Bằng chứng đã được lưu vào nhật ký hệ thống.'
  },

  // ===== Economy / Level =====
  checkinRewardBase: 100000, checkinStreakBonus: 0,
  checkinCooldownMs: 24 * 60 * 60 * 1000, checkinStreakBreakMs: 48 * 60 * 60 * 1000,
  xpPerMessageMin: 10, xpPerMessageMax: 20, xpMessageCooldownMs: 60 * 1000,

  // ===== AI (BYOK) =====
  aiMaxHistoryTurns: 6,
  aiStrikeLimit: 3,
  aiPersona: process.env.AI_PERSONA || 'Furina',
  aiCallName: process.env.AI_CALL_NAME || 'Cậu',

  // ===== Voice TTS =====
  tts: {
    fishApiKey: process.env.FISH_API_KEY || process.env.FISH_AUDIO_API_KEY || '',
    fishModel: process.env.FISH_MODEL || 's3-pro',
    fishFurinaId: process.env.FISH_FURINA_ID || 'bd08be872bc440918674af072944ba12',
    furinaVoiceUrl: process.env.FURINA_VOICE_URL || '',
    voicevoxUrl: process.env.VOICEVOX_URL || '',
    defaultVoice: process.env.TTS_DEFAULT_VOICE || 'furina',
    questKey: process.env.TTS_QUEST_KEY || '',
    useQuest: process.env.TTS_USE_QUEST !== '0',
    useGoogleFallback: false,
    maxChars: 180, timeoutMs: 35_000,
    voices: {
      furina:      { id: 8, fishId: process.env.FISH_FURINA_ID || 'bd08be872bc440918674af072944ba12', name: 'Furina de Fontaine', label: 'Furina — giọng Thủy Thần (Fish Audio / VOICEVOX)', credit: 'Furina AI Voice' },
      furinajp:    { id: 8, fishId: '8795630c7fcb4d81b2e928452ecd226b', name: 'Furina (Genshin)', label: 'Furina Genshin Impact (Fish Audio)', credit: 'Furina AI Voice' },
      tsumugi:     { id: 8, name: '春日部つむぎ', label: 'Tsumugi — gái học đường năng động', credit: 'VOICEVOX:春日部つむぎ' },
      metan:       { id: 0, name: '四国めたん', label: 'Metan — ngọt ngào (あまあま)', credit: 'VOICEVOX:四国めたん' },
      metantsun:   { id: 6, name: '四国めたん', label: 'Metan — tsundere (ツンツン)', credit: 'VOICEVOX:四国めたん' },
      metannormal: { id: 2, name: '四国めたん', label: 'Metan — bình thường', credit: 'VOICEVOX:四国めたん' },
      zunda:       { id: 3, name: 'ずんだもん', label: 'Zundamon — giọng loli dễ thương', credit: 'VOICEVOX:ずんだもん' }
    }
  },

  // ===== Money Rain =====
  moneyRainMin: 5_000, moneyRainMax: 50_000,
  moneyRainCheckEveryMs: 5 * 60 * 1000, moneyRainChancePercent: 30, moneyRainClaimTimeoutMs: 3 * 60 * 1000,

  // ===== Đường dẫn =====
  dataFile: 'data/db.json',
  logsDir: 'logs',
  dataDir: 'data',
  assetsDir: path.join(__dirname, 'assets')
};
