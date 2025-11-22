// dailyRoutes.js
const express = require("express");
const router = express.Router();
const dailyController = require("../controllers/dailyController");

// get today's puzzle
router.get("/puzzle", dailyController.getPuzzle);

// submit answer
router.post("/puzzle/submit", dailyController.submitAnswer);

// daily checkin
router.post("/checkin", dailyController.checkin);

module.exports = router;

