// dailyService.js - wrapper for daily puzzles and validate answers
const DailyPuzzle = require("../models/DailyPuzzle");

function getPuzzle() {
  return DailyPuzzle.getLatestPuzzle();
}

function submitAnswer(answer) {
  const p = DailyPuzzle.getLatestPuzzle();
  if (!p) return false;
  return String(answer).trim().toLowerCase() === String(p.answer).trim().toLowerCase();
}

module.exports = { getPuzzle, submitAnswer };

