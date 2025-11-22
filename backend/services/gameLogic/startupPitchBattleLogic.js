// startupPitchBattleLogic.js
// Simulated PvP match using three selected card levels. Pure logic: compute win probability and simulate.
// Input: { cardLevels: [l1,l2,l3], aiLevelAverage(optional), randomnessFactor, stake(optional) }
// Output: { success, winProbability, won, reward, details }

function computePower(levels = []) {
  // levels 1..10, power increases non-linearly
  return levels.reduce((s, l) => s + Math.pow(1.15, l) * l, 0);
}

function play({ cardLevels = [1,1,1], aiAvg = 15, randomnessFactor = 0.2, stake = 40000, baseReward = 40000 }) {
  const playerPower = computePower(cardLevels);
  const aiPower = aiAvg + Math.random() * 20;
  const prob = Math.min(0.98, Math.max(0.02, playerPower / (playerPower + aiPower)));
  // apply slight randomness
  const probAdj = prob * (1 - randomnessFactor) + Math.random() * randomnessFactor;
  const won = Math.random() < probAdj;
  const reward = won ? Math.round(baseReward * (0.6 + probAdj)) : 0;
  return { success: true, game: "StartupPitchBattle", playerPower, aiPower, winProbability: +probAdj.toFixed(3), won, reward, cardLevels };
}

module.exports = { play };

