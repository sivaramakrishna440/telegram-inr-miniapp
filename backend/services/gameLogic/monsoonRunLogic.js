// monsoonRunLogic.js
// Resource allocation simulation: given allocations & simulated severity, compute preserved value
// Input: {funds, allocations: {shop,warehouse,farm}, seed(optional), baseReward}
// Output: { success, preserved, severity, reward, breakdown }

function simulateMonsoon({ funds = 100000, allocations = { shop:20000, warehouse:40000, farm:40000 }, seed, baseReward = 16000 }) {
  // severity 0..1
  const severity = Math.min(1, Math.max(0, Math.random()));
  const breakdown = {};
  let preserved = 0;
  for (const k of Object.keys(allocations)) {
    const alloc = allocations[k] || 0;
    // survival prob proportional to share and inverse severity
    const share = alloc / Math.max(1, funds);
    const survivalProb = Math.min(0.99, Math.max(0.01, share * (1.8 - severity)));
    const survived = Math.random() < survivalProb;
    const preservedVal = survived ? Math.round(alloc * (0.5 + Math.random()*0.6)) : Math.round(alloc * 0.2);
    breakdown[k] = { alloc, survived, preservedVal, survivalProb: +survivalProb.toFixed(3) };
    preserved += preservedVal;
  }
  const preservedRatio = preserved / Math.max(1, funds);
  const reward = Math.round(baseReward * (0.2 + preservedRatio * 0.8));
  return { success:true, game:"MonsoonRun", preserved, funds, severity: +severity.toFixed(3), reward, breakdown };
}

module.exports = { play: simulateMonsoon };

