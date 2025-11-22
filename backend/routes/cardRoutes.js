// cardRoutes.js
const express = require("express");
const router = express.Router();
const cardController = require("../controllers/cardController");

router.get("/", cardController.listCards);
router.get("/:id", cardController.getCard);
router.post("/:id/buy", cardController.buyCard);
router.post("/:id/upgrade", cardController.upgradeCard);

module.exports = router;

