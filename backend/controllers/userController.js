// userController.js
const User = require("../models/User");
const CardModel = require("../models/Card");

async function loginOrCreate(req, res) {
  try {
    const { telegram_id, username, nation } = req.body;
    if (!telegram_id) return res.status(400).json({ error: "telegram_id required" });
    let user = User.getUserByTelegramId(telegram_id);
    if (!user) user = User.createUser({ telegram_id, username, nation });
    return res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

async function getProfile(req, res) {
  try {
    const id = req.params.id;
    const user = User.getUserById(id);
    if (!user) return res.status(404).json({ error: "not found" });
    return res.json(user);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

async function adjustBalance(req, res) {
  try {
    const id = req.params.id;
    const { delta } = req.body;
    const user = User.updateBalance(id, delta || 0);
    res.json(user);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

async function getUserCards(req, res) {
  try {
    const id = req.params.id;
    const cards = CardModel.getUserCards(id);
    res.json(cards);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

module.exports = { loginOrCreate, getProfile, adjustBalance, getUserCards };

