// Airdrop.js
const dbModule = require("../config/db");

function getAirdropRecord(userId) {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM airdrop_records WHERE user_id = ?").get(userId);
}

function setEligibility(userId, eligible = 1) {
  const db = dbModule.getDB();
  const rec = getAirdropRecord(userId);
  if (rec) {
    db.prepare("UPDATE airdrop_records SET eligible = ? WHERE id = ?").run(eligible, rec.id);
    return getAirdropRecord(userId);
  } else {
    db.prepare("INSERT INTO airdrop_records (user_id, eligible, credited) VALUES (?, ?, 0)").run(userId, eligible);
    return getAirdropRecord(userId);
  }
}

function creditAirdrop(userId) {
  const db = dbModule.getDB();
  const now = Date.now();
  const rec = getAirdropRecord(userId);
  if (!rec) throw new Error("No airdrop record");
  db.prepare("UPDATE airdrop_records SET credited = 1, credited_at = ? WHERE id = ?").run(now, rec.id);
  return getAirdropRecord(userId);
}

module.exports = { getAirdropRecord, setEligibility, creditAirdrop };

