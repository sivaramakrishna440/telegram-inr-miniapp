// adminHandler.js - admin commands e.g., credit user balance
const config = require("../config");
const axios = require("axios");

module.exports = async function adminHandler(bot, msg, argString) {
  const chatId = msg.chat.id;
  if (String(chatId) !== String(config.ADMIN_CHAT_ID)) {
    return bot.sendMessage(chatId, "Unauthorized. Only admin can use /admin");
  }
  if (!argString) return bot.sendMessage(chatId, "Usage: /admin credit <userId> <amount>");
  const parts = argString.split(" ").filter(Boolean);
  const cmd = parts[0];
  try {
    if (cmd === "credit") {
      const userId = parts[1];
      const amount = Number(parts[2] || 0);
      if (!userId || !amount) return bot.sendMessage(chatId, "Usage: /admin credit <userId> <amount>");
      // call backend
      await axios.post(`${config.BACKEND_API_BASE}/users/${userId}/balance`, { delta: amount });
      await bot.sendMessage(chatId, `Credited ₹${amount} to ${userId}`);
    } else {
      await bot.sendMessage(chatId, "Unknown admin command");
    }
  } catch (e) {
    console.error("adminHandler error", e);
    await bot.sendMessage(chatId, `Error: ${e.message}`);
  }
};

