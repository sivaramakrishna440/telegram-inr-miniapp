// socialService.js - simple wrapper around SocialStatus model
const Social = require("../models/SocialStatus");

function set(userId, platform, joined) {
  return Social.setStatus(userId, platform, joined ? 1 : 0);
}

function list(userId) {
  return Social.getStatusesForUser(userId);
}

module.exports = { set, list };

