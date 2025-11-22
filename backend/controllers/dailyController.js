// dailyController.js
const DailyPuzzle = require("../models/DailyPuzzle");
const db = require("../config/db");

function getPuzzle(req, res) {
  try {
    const p = DailyPuzzle.getLatestPuzzle();
    res.json({ puzzle: p ? p.puzzle : null, generated_at: p ? p.generated_at : null });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function submitAnswer(req, res) {
  try {
    const { answer } = req.body;
    const p = DailyPuzzle.getLatestPuzzle();
    if (!p) return res.status(404).json({ error: "no puzzle" });
    const ok = String(answer).trim().toLowerCase() === String(p.answer).trim().toLowerCase();
    res.json({ correct: ok });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function checkin(req, res) {
  try {
    const { userId } = req.body;
    // Naive checkin: award fixed daily reward, ensure 1/day can be enforced with storage
    const dbConn = db.getDB();
    const today = Math.floor(Date.now() / (24 * 3600 * 1000));
    const row = dbConn.prepare("SELECT * FROM leaderboard WHERE user_id = ?").get(userId);
    // For demo: increment points for checkin
    if (!row) {
      dbConn.prepare("INSERT INTO leaderboard (user_id, points, updated_at) VALUES (?, ?, ?)").run(userId, 10, Date.now());
    } else {
      dbConn.prepare("UPDATE leaderboard SET points = points + 10, updated_at = ? WHERE id = ?").run(Date.now(), row.id);
    }
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

module.exports = { getPuzzle, submitAnswer, checkin };

