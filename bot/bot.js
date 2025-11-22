// bot/bot.js
const TelegramBot = require("node-telegram-bot-api");
const config = require("./config");
const startHandler = require("./handlers/startHandler");
const joinCheckHandler = require("./handlers/joinCheckHandler");
const notifyHandler = require("./handlers/notifyHandler");
const adminHandler = require("./handlers/adminHandler");

if (!config.BOT_TOKEN || config.BOT_TOKEN.startsWith("<")) {
  console.error("Please set BOT_TOKEN in bot/config.js or env");
  process.exit(1);
}

const bot = new TelegramBot(config.BOT_TOKEN, { polling: true });

// Wire handlers
bot.onText(/\/start/, async (msg) => startHandler(bot, msg));
bot.onText(new RegExp(`^${config.LAUNCH_CMD}`), async (msg) => startHandler(bot, msg, { launch: true }));
bot.on("callback_query", (cq) => joinCheckHandler(bot, cq));
bot.onText(/\/notify (.+)/, (msg, match) => notifyHandler(bot, msg, match && match[1]));
bot.onText(/\/admin (.+)/, (msg, match) => adminHandler(bot, msg, match && match[1]));

// graceful
process.on("SIGINT", () => {
  console.log("Stopping bot...");
  process.exit();
});

console.log("Telegram bot started");
module.exports = bot;

