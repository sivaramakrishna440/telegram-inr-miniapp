// monthlyLoyaltyClaim.js - demo: will run monthly and credit long-term members
const cron = require("node-cron");
const dbModule = require("../../config/db");
const User = require("../../models/User");

function monthlyLoyalty() {
  const db = dbModule.getDB();
  // very naive: credit users who have leaderboard points > X or airdrop eligible
  const rows = db.prepare("SELECT u.id FROM users u JOIN leaderboard l ON u.id = l.user_id WHERE l.points > ?").all(1000);
  rows.forEach(r => {
    User.updateBalance(r.id, 100000); // credit small loyalty
  });
  console.log("Monthly loyalty processed for", rows.length, "users");
}

function scheduleMonthly() {
  // run 1st of every month at 03:00 IST
  return cron.schedule("0 3 1 * *", monthlyLoyalty, { scheduled: true, timezone: "Asia/Kolkata" });
}

module.exports = { monthlyLoyalty, scheduleMonthly };

