// index for cron jobs
const dailyGen = require("./dailyGenerator");
const monthly = require("./monthlyLoyaltyClaim");

function startAll() {
  // For development we may want to generate once on startup too:
  dailyGen.generateDaily();
  dailyGen.scheduleDaily();
  monthly.scheduleMonthly();
  console.log("Cron jobs started");
}

module.exports = { startAll };

