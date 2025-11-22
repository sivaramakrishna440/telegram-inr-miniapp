// DailyPuzzle.js
const dbModule = require("../config/db");

function getLatestPuzzle() {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM daily_puzzles ORDER BY generated_at DESC LIMIT 1").get();
}

function addPuzzle({ puzzle, answer }) {
  const db = dbModule.getDB();
  const now = Date.now();
  db.prepare("INSERT INTO daily_puzzles (puzzle, answer, generated_at) VALUES (?, ?, ?)").run(puzzle, answer, now);
  return getLatestPuzzle();
}

module.exports = { getLatestPuzzle, addPuzzle };

