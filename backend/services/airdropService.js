// airdropService.js - eligibility & credit rules
const Airdrop = require("../models/Airdrop");
const Social = require("../models/SocialStatus");
const User = require("../models/User");

function computeEligibility(userId) {
  // demo: eligible if user has any cards AND played at least one game (dummy check)
  const db = require("../config/db").getDB();
  const hasCards = db.prepare("SELECT COUNT(*) c FROM user_cards WHERE user_id = ?").get(userId).c > 0;
  const playedGames = db.prepare("SELECT COUNT(*) c FROM leaderboard WHERE user_id = ?").get(userId).c > 0;
  const eligible = hasCards && playedGames;
  Airdrop.setEligibility(userId, eligible ? 1 : 0);
  return eligible;
}

function credit(userId) {
  Airdrop.creditAirdrop(userId);
  // credit balance
  User.updateBalance(userId, 1000000);
  return true;
}

module.exports = { computeEligibility, credit };

