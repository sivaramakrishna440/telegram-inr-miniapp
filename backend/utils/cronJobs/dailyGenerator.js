// dailyGenerator.js - generates a daily decipher/puzzle and stores it
const cron = require("node-cron");
const DailyPuzzle = require("../../models/DailyPuzzle");
const morse = require("../morse");

function generateDaily() {
  // Simple: pick a random two-word phrase and encode in morse
  const candidates = ["earn daily", "tap coin", "free spin", "claim now", "power up"];
  const phrase = candidates[Math.floor(Math.random() * candidates.length)];
  const code = morse.encode(phrase);
  DailyPuzzle.addPuzzle({ puzzle: code, answer: phrase });
  console.log("Generated daily puzzle:", phrase, code);
}

function scheduleDaily() {
  // run once every day at 00:05
  return cron.schedule("5 0 * * *", generateDaily, { scheduled: true, timezone: "Asia/Kolkata" });
}

module.exports = { generateDaily, scheduleDaily };

