// server.js - entrypoint
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./config/db");
const cronJobs = require("./utils/cronJobs");
const configTelegram = require("./config/telegramAuth"); // placeholder

// Routes
const userRoutes = require("./routes/userRoutes");
const cardRoutes = require("./routes/cardRoutes");
const gameRoutes = require("./routes/gameRoutes");
const dailyRoutes = require("./routes/dailyRoutes");
const socialRoutes = require("./routes/socialRoutes");
const airdropRoutes = require("./routes/airdropRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Mount routes
app.use("/api/users", userRoutes);
app.use("/api/cards", cardRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/daily", dailyRoutes);
app.use("/api/social", socialRoutes);
app.use("/api/airdrop", airdropRoutes);

// health
app.get("/api/health", (req, res) => res.json({ ok: true, now: Date.now() }));

// init DB (creates tables if missing)
db.init();

// start cronjobs
cronJobs.startAll();

// start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});

