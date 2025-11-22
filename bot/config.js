// bot/config.js
module.exports = {
  BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || "<8281543730:AAFNBnbJswsQ_mi4u4RVJzj7EKaRviGHjZI>",
  ADMIN_CHAT_ID: process.env.ADMIN_CHAT_ID || "<1397718050>",
  BACKEND_API_BASE: process.env.BACKEND_API_BASE || "http://localhost:4000/api",
  DB_PATH: process.env.BOT_DB_PATH || "./database/db.sqlite",
  INTRO_SLIDES: [
    "./bot/assets/intro_slide1.png",
    "./bot/assets/intro_slide2.png",
    "./bot/assets/intro_slide3.png"
  ],
  LAUNCH_CMD: "/launch_app" // command to launch the mini-app or trigger
};

