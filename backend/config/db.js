// db.js - sqlite wrapper using better-sqlite3
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const DB_PATH = path.join(__dirname, "..", "db.sqlite");

let db;

function init() {
  const exists = fs.existsSync(DB_PATH);
  db = new Database(DB_PATH);
  if (!exists) {
    console.log("Creating new SQLite DB at", DB_PATH);
  }
  runMigrations();
}

function runMigrations() {
  // Basic tables: users, cards, user_cards, games, daily_puzzles, social_status, airdrop_records
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      telegram_id TEXT UNIQUE,
      username TEXT,
      nation TEXT,
      balance INTEGER DEFAULT 0,
      total_pph INTEGER DEFAULT 0,
      created_at INTEGER
    );

    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY,
      name TEXT,
      category TEXT,
      basePPH INTEGER,
      baseCost INTEGER,
      image TEXT
    );

    CREATE TABLE IF NOT EXISTS user_cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      card_id INTEGER,
      level INTEGER DEFAULT 1,
      added_at INTEGER,
      FOREIGN KEY(user_id) REFERENCES users(id),
      FOREIGN KEY(card_id) REFERENCES cards(id)
    );

    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY,
      name TEXT,
      entryFee INTEGER,
      energyCost INTEGER,
      thumbnail TEXT
    );

    CREATE TABLE IF NOT EXISTS daily_puzzles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      puzzle TEXT,
      answer TEXT,
      generated_at INTEGER
    );

    CREATE TABLE IF NOT EXISTS social_status (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      platform TEXT,
      joined INTEGER DEFAULT 0,
      joined_at INTEGER,
      left_at INTEGER,
      UNIQUE(user_id, platform),
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS airdrop_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      eligible INTEGER DEFAULT 0,
      credited INTEGER DEFAULT 0,
      credited_at INTEGER,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS leaderboard (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      points INTEGER DEFAULT 0,
      updated_at INTEGER,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );
  `);
  // optionally seed initial cards/games if empty
  const cnt = db.prepare("SELECT COUNT(*) as c FROM cards").get().c;
  if (cnt === 0) {
    console.log("Seeding cards and games...");
    const seedCards = require("../services/cardService").seedCards;
    const seedGames = require("../services/cardService").seedGames;
    seedCards(db);
    seedGames(db);
  }
}

function getDB() {
  if (!db) init();
  return db;
}

module.exports = { init, getDB, DB_PATH };

