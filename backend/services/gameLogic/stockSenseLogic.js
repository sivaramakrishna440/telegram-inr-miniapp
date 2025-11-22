// stockSenseLogic.js
// Predict UP/DOWN over a short interval. Uses provided startPrice & endPrice OR simulates.
// Input: { startPrice (optional), endPrice (optional), prediction: "UP"|"DOWN", stake, durationSec (for real world it's 15min but here simulated), realFeed:false }
// Output: { success, startPrice, endPrice, prediction, outcome (win/lose), payout, multiplier }

function simulatePrice(startPrice, volatility = 0.02, steps = 10) {
  let p = startPrice;
  for (let i = 0; i < steps; i++) {
    const change = (Math.random() - 0.5) * volatility * 2 * p;
    p = Math.max(0.0001, p + change);
  }
  return +p.toFixed(2);
}

async function evaluate({ startPrice = null, endPrice = null, prediction = "UP", stake = 10000, durationSec = 15, multiplierWin = 1.9 }) {
  // If startPrice not provided we randomly pick one
  if (!startPrice) startPrice = +(100 + Math.random() * 900).toFixed(2);
  if (!endPrice) {
    // simulate drift depending on duration
    endPrice = simulatePrice(startPrice, 0.03 + Math.min(0.1, durationSec / 300), Math.max(6, Math.round(durationSec / 2)));
  }
  const up = endPrice > startPrice;
  const won = (up && prediction === "UP") || (!up && prediction === "DOWN");
  const payout = won ? Math.round(stake * multiplierWin) : 0;
  return { success: true, game: "StockSense", startPrice, endPrice, prediction, won, payout, multiplierWin };
}

module.exports = { evaluate, simulatePrice };

