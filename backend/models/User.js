// User.js - simple model helpers, uses db directly
const { v4: uuidv4 } = require("uuid");
const dbModule = require("../config/db");

function createUser({ telegram_id, username, nation }) {
  const db = dbModule.getDB();
  const id = uuidv4();
  const now = Date.now();
  const stmt = db.prepare(`INSERT INTO users (id, telegram_id, username, nation, created_at) VALUES (?, ?, ?, ?, ?)`);
  stmt.run(id, telegram_id, username || null, nation || null, now);
  return getUserById(id);
}

function getUserByTelegramId(telegram_id) {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM users WHERE telegram_id = ?").get(telegram_id);
}

function getUserById(id) {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
}

function updateBalance(userId, delta) {
  const db = dbModule.getDB();
  db.prepare("UPDATE users SET balance = balance + ? WHERE id = ?").run(delta, userId);
  return getUserById(userId);
}

function setTotalPPH(userId, totalPph) {
  const db = dbModule.getDB();
  db.prepare("UPDATE users SET total_pph = ? WHERE id = ?").run(totalPph, userId);
  return getUserById(userId);
}

module.exports = { createUser, getUserByTelegramId, getUserById, updateBalance, setTotalPPH };

