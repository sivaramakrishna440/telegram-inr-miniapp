// airdropRoutes.js
const express = require("express");
const router = express.Router();
const airdropController = require("../controllers/airdropController");

// get eligibility
router.get("/:userId", airdropController.getAirdrop);

// admin-claim simulation: credit airdrop to user
router.post("/:userId/credit", airdropController.creditAirdrop);

module.exports = router;

