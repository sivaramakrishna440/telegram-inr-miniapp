// joinCheckHandler.js
// handles inline buttons like LAUNCH_APP or social follow checks
const config = require("../config");
const axios = require("axios");

module.exports = async function joinCheckHandler(bot, callbackQuery) {
  const data = callbackQuery.data;
  const chatId = callbackQuery.message.chat.id;
  const userId = String(callbackQuery.from.id);
  try {
    if (data === "LAUNCH_APP") {
      // send message with quick actions
      await bot.sendMessage(chatId, "Launching INR Mini App… (opens webapp in Telegram webview in production)\nTip: check your balance in /profile");
      // in a real Telegram WebApp integration you'd send a web_app link here.
    } else if (data.startsWith("SOCIAL_")) {
      // SOCIAL_TELEGRAM_JOIN or SOCIAL_WHATSAPP_JOIN etc.
      const parts = data.split("_");
      const platform = parts[1] || "UNKNOWN";
      // call backend to mark joined (demo)
      try {
        await axios.post(`${config.BACKEND_API_BASE}/social/set`, { userId, platform, joined: 1 });
        await bot.answerCallbackQuery(callbackQuery.id, { text: `Thanks — marked as joined ${platform}` });
      } catch (e) {
        await bot.answerCallbackQuery(callbackQuery.id, { text: `Failed to record join: ${e.message}` });
      }
    } else {
      await bot.answerCallbackQuery(callbackQuery.id, { text: "Action received" });
    }
  } catch (e) {
    console.error("joinCheckHandler", e);
  }
};

