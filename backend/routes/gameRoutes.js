// gameRoutes.js
const express = require("express");
const router = express.Router();
const gameController = require("../controllers/gameController");

router.get("/", gameController.listGames);
router.get("/:id", gameController.getGame);
router.post("/:id/play", gameController.playGame); // simulate play & reward (demo)

module.exports = router;

