/**
 * bot.js — Lối vào thay thế cho panel hosting tìm "bot.js" (Pterodactyl, VPS panel…).
 * Kiểm tra nhanh kho dữ liệu rồi nạp index.js. Chạy: node bot.js  (tương đương node index.js)
 */
const database = require('./database');
database.healthCheck();
require('./index.js');
