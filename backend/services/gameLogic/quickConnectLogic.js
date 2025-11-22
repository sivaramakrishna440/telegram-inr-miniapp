// quickConnectLogic.js
// Memory match scoring
// Input: {gridPairs: numberOfPairs, moves: [{pos1,pos2,timeMs}], timeMsTaken, baseReward}
// Output: { success, matches, movesCount, score, reward, details }

function evaluateMemory({ pairs = 8, moves = [], timeMsTaken = 30000, baseReward = 12000 }) {
  // moves contain pairs that turned out to be matches or not (caller should indicate)
  // We'll treat caller-provided moves with property matched: true/false
  let matches = 0;
  let movesCount = moves.length;
  let score = 0;
  const details = [];
  for (let i = 0; i < moves.length; i++) {
    const m = moves[i];
    if (m.matched) {
      matches++;
      score += 100 - Math.min(80, Math.round(m.timeMs / 500));
      details.push({ idx: i, matched: true, timeMs: m.timeMs });
    } else {
      score -= 10;
      details.push({ idx: i, matched: false });
    }
  }
  const completion = matches / pairs;
  const timeFactor = Math.max(0.4, 1 - timeMsTaken / 120000);
  const reward = Math.round(baseReward * (0.2 + completion * 0.8) * timeFactor);
  return { matches, pairs, movesCount, score: Math.max(0, score), reward, details };
}

function play(params = {}) {
  return Object.assign({ success: true, game: "QuickConnect" }, evaluateMemory(params));
}

module.exports = { play };

