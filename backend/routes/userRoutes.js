// userRoutes.js
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// create or get user via telegram id
router.post("/login", userController.loginOrCreate);

// get profile
router.get("/:id", userController.getProfile);

// update balance (debug / admin)
router.post("/:id/balance", userController.adjustBalance);

// get user cards
router.get("/:id/cards", userController.getUserCards);

module.exports = router;

