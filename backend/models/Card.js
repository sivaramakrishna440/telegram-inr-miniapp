// Card.js
const dbModule = require("../config/db");
const { costAtLevel, pphAtLevel, LEVEL_UP_MINUTES } = require("../services/cardService");

function getAllCards() {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM cards ORDER BY id").all();
}

function getCardById(id) {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM cards WHERE id = ?").get(id);
}

function getUserCards(userId) {
  const db = dbModule.getDB();
  return db.prepare("SELECT uc.*, c.name, c.basePPH, c.baseCost, c.category, c.image FROM user_cards uc JOIN cards c ON uc.card_id = c.id WHERE uc.user_id = ?").all(userId);
}

function addUserCard(userId, cardId) {
  const db = dbModule.getDB();
  const now = Date.now();
  db.prepare("INSERT INTO user_cards (user_id, card_id, level, added_at) VALUES (?, ?, 1, ?)").run(userId, cardId, now);
  return db.prepare("SELECT * FROM user_cards WHERE user_id = ? AND card_id = ?").get(userId, cardId);
}

function upgradeUserCard(userId, cardId) {
  // increase level by 1 up to 10, and return updated row
  const db = dbModule.getDB();
  const row = db.prepare("SELECT * FROM user_cards WHERE user_id = ? AND card_id = ?").get(userId, cardId);
  if (!row) throw new Error("Card not owned");
  if (row.level >= 10) throw new Error("Max level reached");
  const newLevel = row.level + 1;
  db.prepare("UPDATE user_cards SET level = ? WHERE id = ?").run(newLevel, row.id);
  return db.prepare("SELECT uc.*, c.baseCost, c.basePPH FROM user_cards uc JOIN cards c ON uc.card_id = c.id WHERE uc.id = ?").get(row.id);
}

module.exports = { getAllCards, getCardById, getUserCards, addUserCard, upgradeUserCard };

