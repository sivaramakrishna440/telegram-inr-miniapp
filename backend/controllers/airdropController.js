// airdropController.js
const Airdrop = require("../models/Airdrop");
const User = require("../models/User");

function getAirdrop(req, res) {
  try {
    const userId = req.params.userId;
    const rec = Airdrop.getAirdropRecord(userId);
    res.json(rec || { eligible: 0, credited: 0 });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function creditAirdrop(req, res) {
  try {
    const userId = req.params.userId;
    // mark credited and credit balance (demo fixed amount)
    Airdrop.creditAirdrop(userId);
    User.updateBalance(userId, 1000000); // demo amount
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

module.exports = { getAirdrop, creditAirdrop };

