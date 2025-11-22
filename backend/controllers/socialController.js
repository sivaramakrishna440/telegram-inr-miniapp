// socialController.js
const Social = require("../models/SocialStatus");

function setStatus(req, res) {
  try {
    const { userId, platform, joined } = req.body;
    if (!userId || !platform) return res.status(400).json({ error: "userId & platform required" });
    const record = Social.setStatus(userId, platform, joined ? 1 : 0);
    res.json(record);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function getStatuses(req, res) {
  try {
    const userId = req.params.userId;
    const rows = Social.getStatusesForUser(userId);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

module.exports = { setStatus, getStatuses: getStatuses };

