// chaiTapLogic.js
// Rhythm/tap scoring logic
// Input: {pattern: [ms intervals], taps: [timestamp ms offsets relative to start], toleranceMs?, baseReward?}
// Output: { success, score, reward, accuracy, details }

function scoreTapPattern(pattern, taps, toleranceMs = 250) {
  // pattern = [1000, 800, ...] intervals between beats
  // convert pattern to absolute beat times (starting at 0)
  const beats = [];
  let t = 0;
  for (let i = 0; i < pattern.length; i++) {
    t += pattern[i];
    beats.push(t);
  }
  // compare taps to beats greedily
  let score = 0;
  let matched = 0;
  const details = [];
  const usedTaps = new Array(taps.length).fill(false);

  for (let i = 0; i < beats.length; i++) {
    let bestIdx = -1;
    let bestDelta = Infinity;
    for (let j = 0; j < taps.length; j++) {
      if (usedTaps[j]) continue;
      const delta = Math.abs(taps[j] - beats[i]);
      if (delta < bestDelta) {
        bestDelta = delta;
        bestIdx = j;
      }
    }
    if (bestIdx !== -1 && bestDelta <= toleranceMs * 2) {
      usedTaps[bestIdx] = true;
      matched++;
      // scoring: perfect within toleranceMs => +100, within 2*tolerance => +50, else 0
      if (bestDelta <= toleranceMs) score += Math.max(10, Math.round(100 - bestDelta));
      else score += Math.max(5, Math.round(50 - bestDelta));
      details.push({ beatIndex: i, tapIndex: bestIdx, delta: bestDelta });
    } else {
      details.push({ beatIndex: i, tapIndex: null, delta: null });
    }
  }

  return { score, matched, totalBeats: beats.length, details };
}

function play({ pattern = [1000,800,1200,900,1100], taps = [], toleranceMs = 250, baseReward = 10000 }) {
  // defensive
  if (!Array.isArray(pattern)) pattern = [1000,800,1200];
  if (!Array.isArray(taps)) taps = [];

  const res = scoreTapPattern(pattern, taps, toleranceMs);
  // reward scales with accuracy ratio and total score
  const accuracy = res.matched / res.totalBeats;
  const reward = Math.round(baseReward * (0.5 + accuracy * 0.5) * Math.min(1.5, 1 + res.score / 500));
  return {
    success: true,
    game: "ChaiTapMaster",
    score: res.score,
    matchedBeats: res.matched,
    totalBeats: res.totalBeats,
    accuracy,
    reward,
    details: res.details
  };
}

module.exports = { play };

