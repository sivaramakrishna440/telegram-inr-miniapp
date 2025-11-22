// SocialStatus.js
const dbModule = require("../config/db");

function setStatus(userId, platform, joined = 1) {
  const db = dbModule.getDB();
  const now = Date.now();
  const existing = db.prepare("SELECT * FROM social_status WHERE user_id = ? AND platform = ?").get(userId, platform);
  if (existing) {
    if (joined) {
      db.prepare("UPDATE social_status SET joined = 1, joined_at = ?, left_at = NULL WHERE id = ?").run(now, existing.id);
    } else {
      db.prepare("UPDATE social_status SET joined = 0, left_at = ? WHERE id = ?").run(now, existing.id);
    }
    return db.prepare("SELECT * FROM social_status WHERE id = ?").get(existing.id);
  } else {
    db.prepare("INSERT INTO social_status (user_id, platform, joined, joined_at) VALUES (?, ?, ?, ?)").run(userId, platform, joined ? now : null, now);
    return db.prepare("SELECT * FROM social_status WHERE user_id = ? AND platform = ?").get(userId, platform);
  }
}

function getStatusesForUser(userId) {
  const db = dbModule.getDB();
  return db.prepare("SELECT * FROM social_status WHERE user_id = ?").all(userId);
}

module.exports = { setStatus, getStatusesForUser };

