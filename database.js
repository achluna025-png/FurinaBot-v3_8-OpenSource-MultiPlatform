/**
 * database.js
 * ★Furina✦Fontaine✩⋆｡°  —  Lớp truy cập dữ liệu (Database Layer)
 * Dev: @furinahii.de.fontaine1310
 *
 * HDSD: Bot này KHÔNG dùng database ngoài (MySQL/Mongo...) — toàn bộ dữ liệu
 * được lưu trong 1 file JSON duy nhất tại data/db.json để dễ host trên các
 * nền tảng free (Replit, Railway, VPS nhỏ...) mà không cần cài thêm gì.
 *
 * File này KHÔNG thay thế core/chest.js (nơi xử lý dữ liệu theo guild,
 * dùng bởi economyCore, levelCore, ticketCore...). Thay vào đó, database.js
 * đóng vai trò lớp truy cập chung (facade) cho:
 *   1. Re-export các hàm guild settings sẵn có trong core/chest.js,
 *      để các module mới có thể `require('../database')` thay vì phải nhớ
 *      đường dẫn sâu tới core/storage.
 *   2. Cung cấp API tổng quát (get/set/delete theo "collection") cho dữ liệu
 *      KHÔNG gắn với guild cụ thể — ví dụ thống kê toàn bot, cache global,
 *      blacklist người dùng xuyên server, v.v. — mà không cần sửa cấu trúc
 *      db.json hiện tại (guildId -> settings).
 *
 * Toàn bộ dữ liệu vẫn nằm trong data/db.json, dưới khóa nội bộ "_global".
 */

const fs = require('fs');
const path = require('path');
const config = require('./config');
const logger = require('./core/chronicle');
const {
  getGuildSettings,
  saveGuildSettings,
  DEFAULT_GUILD_SETTINGS
} = require('./core/chest');

const DB_PATH = path.join(__dirname, config.dataFile);

// ---------- Đọc/ghi trực tiếp file JSON (dùng nội bộ cho phần "_global") ----------
function readRaw() {
  try {
    if (!fs.existsSync(DB_PATH)) return {};
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch (err) {
    logger.error('database.readRaw', err);
    return {};
  }
}

function writeRaw(data) {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    logger.error('database.writeRaw', err);
    return false;
  }
}

function ensureGlobalBucket(data) {
  if (!data._global || typeof data._global !== 'object') data._global = {};
  return data;
}

/**
 * Lấy 1 "collection" dữ liệu toàn cục (không thuộc guild nào), ví dụ:
 *   database.getCollection('userBlacklist')  -> { '123456789012345678': true }
 */
function getCollection(name) {
  const data = ensureGlobalBucket(readRaw());
  return data._global[name] || {};
}

/**
 * Ghi đè 1 "collection" dữ liệu toàn cục.
 */
function setCollection(name, value) {
  const data = ensureGlobalBucket(readRaw());
  data._global[name] = value;
  return writeRaw(data);
}

/**
 * Lấy 1 giá trị theo key trong 1 collection toàn cục.
 */
function get(collection, key, fallback = null) {
  const bucket = getCollection(collection);
  return key in bucket ? bucket[key] : fallback;
}

/**
 * Ghi 1 giá trị theo key trong 1 collection toàn cục.
 */
function set(collection, key, value) {
  const bucket = getCollection(collection);
  bucket[key] = value;
  return setCollection(collection, bucket);
}

/**
 * Xoá 1 key khỏi collection toàn cục.
 */
function del(collection, key) {
  const bucket = getCollection(collection);
  delete bucket[key];
  return setCollection(collection, bucket);
}

/**
 * Kiểm tra kết nối "database" (thực chất là kiểm tra file db.json đọc/ghi
 * được bình thường). Gọi hàm này lúc khởi động bot để bắt lỗi sớm nếu ổ đĩa
 * bị full hoặc thiếu quyền ghi, thay vì để lỗi rơi vãi khi người dùng dùng lệnh.
 */
function healthCheck() {
  try {
    const data = readRaw();
    const ok = writeRaw(ensureGlobalBucket(data));
    if (ok) logger.info('🗄️  database.js: đọc/ghi data/db.json bình thường.');
    return ok;
  } catch (err) {
    logger.error('database.healthCheck', err);
    return false;
  }
}

module.exports = {
  // ----- Guild settings (re-export từ core/chest.js) -----
  getGuildSettings,
  saveGuildSettings,
  DEFAULT_GUILD_SETTINGS,

  // ----- API tổng quát cho dữ liệu không gắn với guild -----
  getCollection,
  setCollection,
  get,
  set,
  delete: del,

  // ----- Tiện ích -----
  healthCheck,
  path: DB_PATH
};
