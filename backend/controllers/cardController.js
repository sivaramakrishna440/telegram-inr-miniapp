// cardController.js
const CardModel = require("../models/Card");
const User = require("../models/User");
const { costAtLevel, pphAtLevel } = require("../services/cardService");

function listCards(req, res) {
  try {
    const cards = CardModel.getAllCards();
    res.json(cards);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function getCard(req, res) {
  try {
    const id = Number(req.params.id);
    const card = CardModel.getCardById(id);
    res.json(card);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function buyCard(req, res) {
  try {
    const id = Number(req.params.id);
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: "userId required" });
    const card = CardModel.getCardById(id);
    const user = User.getUserById(userId);
    if (!card || !user) return res.status(404).json({ error: "not found" });
    const baseCost = card.baseCost;
    if (user.balance < baseCost) return res.status(400).json({ error: "insufficient balance" });
    User.updateBalance(userId, -baseCost);
    const uc = CardModel.addUserCard(userId, id);
    res.json({ success: true, card: uc });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function upgradeCard(req, res) {
  try {
    const id = Number(req.params.id);
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: "userId required" });
    const user = User.getUserById(userId);
    const cardRow = CardModel.upgradeUserCard(userId, id);
    // compute next cost and pph and deduct balance
    const nextCost = costAtLevel(cardRow.baseCost, cardRow.level);
    if (user.balance < nextCost) return res.status(400).json({ error: "insufficient balance for upgrade" });
    User.updateBalance(userId, -nextCost);
    res.json({ success: true, upgraded: cardRow });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { listCards, getCard, buyCard, upgradeCard };

