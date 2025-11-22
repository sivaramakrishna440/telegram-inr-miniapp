// bribeGuardLogic.js
// Timed tapping defense: keep meter above threshold
// Input: { taps: [timestamps], drainRatePerSec, boostPerTap, durationSec, baseReward }
// Output: { success, finalMeter, defended(Boolean), score, reward, details }

function simulateDefense({ taps = [], drainRatePerSec = 6, boostPerTap = 8, durationSec = 15, baseReward = 8000 }) {
  // simulate timeline in ms steps of 200ms
  let meter = 50; // 0..100
  const dt = 200;
  const endTime = durationSec * 1000;
  const tapSet = new Set(taps.map(t=>Math.round(t))); // ms timestamps
  let score = 0;
  const details = [];
  for (let t = 0; t <= endTime; t += dt) {
    // drain
    meter = Math.max(0, meter - drainRatePerSec * (dt/1000));
    // if any taps occurred in [t, t+dt)
    const tapOccur = taps.some(tp => tp >= t && tp < t + dt);
    if (tapOccur) {
      meter = Math.min(100, meter + boostPerTap * (tapOccur ? 1 : 0));
      score += 10;
      details.push({ time: t, tap: true, meter: Math.round(meter) });
    } else {
      details.push({ time: t, tap: false, meter: Math.round(meter) });
    }
    if (meter <= 0) { break; }
    if (meter >= 100) { break; }
  }
  const defended = meter >= 60;
  const reward = defended ? Math.round(baseReward * (0.6 + (meter/100)*0.6)) : Math.round(baseReward * 0.15);
  return { success:true, game:"BribeGuard", finalMeter: Math.round(meter), defended, score, reward, details };
}

module.exports = { play: simulateDefense };

