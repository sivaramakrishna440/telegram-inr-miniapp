// Game.js
const dbModule = require("../config/db");

function getAllGames() {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM games ORDER BY id").all();
}

function getGameById(id) {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM games WHERE id = ?").get(id);
}

module.exports = { getAllGames, getGameById };

