// tukTukRacerLogic.js
// Tap-to-advance racing simulation vs AI
// Input: {taps: [timestamps], durationMs, aiSeed(optional), baseReward}
// Output: { success, playerProgress, aiProgress, winner, laps?, score, reward }

function simulateRace({ taps = [], maxTimeMs = 30000, baseReward = 30000, aiAggression = 1.0 }) {
  // convert taps into total player power
  const totalTaps = taps.length;
  // player power = taps * random factor
  const playerPower = totalTaps * (1 + Math.random() * 0.5);
  // AI power is random base scaled by aggression
  const aiPower = (10 + Math.random() * 40) * aiAggression;
  const playerProgress = Math.min(100, Math.round((playerPower / (playerPower + aiPower)) * 120));
  const aiProgress = Math.min(100, Math.round((aiPower / (playerPower + aiPower)) * 120));
  let winner = null;
  if (playerProgress >= aiProgress) winner = "player";
  else winner = "ai";
  const score = Math.round((playerProgress - aiProgress) * 10 + totalTaps * 2);
  const reward = Math.max(0, Math.round(baseReward * (0.2 + Math.max(0, playerProgress - aiProgress) / 200)));
  return { playerProgress, aiProgress, winner, score, reward, totalTaps };
}

function play(params = {}) {
  return Object.assign({ success: true, game: "TukTukRacer" }, simulateRace(params));
}

module.exports = { play };

