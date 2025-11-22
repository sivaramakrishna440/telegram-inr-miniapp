// notifyHandler.js - admin-level broadcast for announcements (simple)
const config = require("../config");

module.exports = async function notifyHandler(bot, msg, text) {
  const chatId = msg.chat.id;
  if (String(chatId) !== String(config.ADMIN_CHAT_ID)) {
    return bot.sendMessage(chatId, "Unauthorized. Only admin can use /notify");
  }
  if (!text) return bot.sendMessage(chatId, "Usage: /notify <message>");
  // For demo: store or broadcast - here we'll just echo to admin
  await bot.sendMessage(chatId, `Broadcast sent: ${text}`);
  // You could load all users from DB and send messages -- caution: Telegram spam rules; better to use channels.
};

