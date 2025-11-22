// trafficDashLogic.js
// Simple dodge-scroller outcome calculator
// Input: {obstacles: [{x,time}], actions: [{time, cmd}] or simplified {taps: [...]} , durationMs, difficultyMultiplier, baseReward}
// Output: { success, score, reward, distance, collisions }

function simulateRun({ durationMs = 30000, tapTimes = [], obstacleTimes = [], speed = 1, playerReactionMs = 100, baseReward = 15000 }) {
  // Simplified simulation:
  // obstacles appear at given times; if a tap occurs within window [obsTime - reactionWindow, obsTime + reactionWindow] -> avoided
  const reactionWindow = 350; // ms tolerance
  let avoided = 0;
  let collided = 0;
  const details = [];
  for (let i = 0; i < obstacleTimes.length; i++) {
    const t = obstacleTimes[i];
    // find if any tap in window
    const hitIdx = tapTimes.findIndex(tp => Math.abs(tp - t) <= reactionWindow);
    if (hitIdx !== -1) {
      avoided++;
      details.push({ obstacleTime: t, avoided: true, tap: tapTimes[hitIdx] });
      // remove that tap so it isn't reused
      tapTimes.splice(hitIdx, 1);
    } else {
      collided++;
      details.push({ obstacleTime: t, avoided: false });
    }
  }
  const obstaclesCount = obstacleTimes.length;
  const score = Math.max(0, Math.round((avoided / Math.max(1, obstaclesCount)) * 1000 - collided * 50));
  const reward = Math.round(baseReward * (0.3 + (avoided / Math.max(1, obstaclesCount)) * 0.7));
  return { score, reward, avoided, collided, obstacles: obstaclesCount, details };
}

function play(params = {}) {
  // params: {durationMs, tapTimes, obstacleTimes, baseReward}
  return Object.assign({ success: true, game: "TrafficDash" }, simulateRun(params));
}

module.exports = { play };

