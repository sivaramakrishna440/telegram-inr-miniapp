// bargainBattleLogic.js
// Rapid math deal solver scoring
// Input: {problems: [{answer}], responses: [{answer, timeMs}], timeLimitMs, baseReward}
// Output: { success, score, correctCount, reward, details }

function evaluateRound(problems = [], responses = [], timeLimitMs = 8000, baseReward = 20000) {
  let score = 0;
  let correct = 0;
  const details = [];
  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];
    const r = responses[i];
    if (!r) {
      details.push({ index: i, correct: false, reason: "no answer" });
      continue;
    }
    const time = r.timeMs || 0;
    const ans = Number(r.answer);
    if (ans === p.answer && time <= timeLimitMs) {
      correct++;
      // faster -> more points
      const pts = Math.max(10, Math.round(200 - time / 10));
      score += pts;
      details.push({ index: i, correct: true, time, pts });
    } else {
      details.push({ index: i, correct: false, time, given: r.answer });
    }
  }
  const accuracy = correct / Math.max(1, problems.length);
  const reward = Math.round(baseReward * (0.2 + accuracy * 0.8) * Math.min(1.5, 1 + score / 1000));
  return { score, correctCount: correct, total: problems.length, reward, details };
}

function play({ problems = [], responses = [], timeLimitMs = 8000, baseReward = 20000 }) {
  return Object.assign({ success: true, game: "BargainBattle" }, evaluateRound(problems, responses, timeLimitMs, baseReward));
}

module.exports = { play, evaluateRound };

