// socialRoutes.js
const express = require("express");
const router = express.Router();
const socialController = require("../controllers/socialController");

// set join status (POST { userId, platform, joined })
router.post("/set", socialController.setStatus);

// fetch statuses for user
router.get("/:userId", socialController.getStatuses);

module.exports = router;

