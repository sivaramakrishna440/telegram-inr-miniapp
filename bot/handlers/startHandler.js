// startHandler.js
const axios = require("axios");
const config = require("../config");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

module.exports = async function startHandler(bot, msg, opts = {}) {
  try {
    const chatId = msg.chat.id;
    // send intro slides if first time or by opt.launch
    if (opts.launch || msg.text === "/start") {
      // show 3 intro slides as media group (if available)
      const slides = config.INTRO_SLIDES.map(p => ({ type: "photo", media: { source: path.resolve(p) } }));
      // send as individual photos (node-telegram-bot-api needs file paths)
      for (const p of config.INTRO_SLIDES) {
        try { await bot.sendPhoto(chatId, p); } catch (e) { /* ignore */ }
      }
    }

    // Check existing user in backend / create user via Telegram id
    const payload = { telegram_id: String(msg.from.id), username: msg.from.username || msg.from.first_name, nation: null };
    try {
      const res = await axios.post(`${config.BACKEND_API_BASE}/users/login`, payload);
      const user = res.data;
      await bot.sendMessage(chatId, `Welcome ${user.username || "player"}! Your starting balance: ₹${user.balance || 0}. PPH: ${user.total_pph || 0}\nTap the launch button to open the Mini App.`);
      // Inline keyboard launch
      await bot.sendMessage(chatId, "Open INR Mini App", {
        reply_markup: { inline_keyboard: [[[{ text: "Launch INR Mini App", callback_data: "LAUNCH_APP" }]]] }
      });
    } catch (err) {
      console.warn("Backend login failed:", err.message);
      await bot.sendMessage(chatId, "Welcome! (Backend unreachable) Tap to get started.");
    }
  } catch (err) {
    console.error("startHandler error:", err);
  }
};

