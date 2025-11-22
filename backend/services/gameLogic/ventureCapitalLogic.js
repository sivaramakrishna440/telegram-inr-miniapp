// ventureCapitalLogic.js
// Time-lock investment simulation
// Input: { amount, durationDays (1,3,7), riskProfile (0..1) }
// Output: { success, amount, durationDays, success(Boolean), apy, payout }

function simulateVC({ amount = 50000, durationDays = 3, riskProfile = 0.5 }) {
  // base APY increases with duration and risk
  const baseAPY = 0.05 + (durationDays / 10) * 0.02 + riskProfile * 0.05;
  // success probability increases with amount & duration
  const successProb = Math.min(0.98, 0.4 + Math.log10(Math.max(10, amount))/3 + durationDays/10 - riskProfile*0.1);
  const success = Math.random() < successProb;
  const factor = success ? (1 + baseAPY * (durationDays / 365)) : (0.5 + Math.random() * 0.2);
  const payout = Math.round(amount * factor);
  return { success:true, game:"VentureCapital", amount, durationDays, successOutcome: success, apy: +(baseAPY*100).toFixed(2), payout, successProb: +successProb.toFixed(3) };
}

module.exports = { simulateVC, play: simulateVC };

