// referralWheelLogic.js
// Spin wheel - deterministic or random outcome
// Input: {seed(optional), spinId(optional), freeSpin:true/false, customRewards(optional)}
// Output: { success, reward, rewardIndex, prizeName }

const DEFAULT_REWARDS = [0, 3000, 5000, 10000, 15000, 2000, 7000, 12000];

function spin({ seed = null, freeSpin = true, customRewards = null }) {
  const wheel = Array.isArray(customRewards) ? customRewards : DEFAULT_REWARDS;
  // pseudo-random pick: if seed provided, use deterministic; else random
  let idx;
  if (seed != null) {
    // simple xorshift-ish deterministic
    let x = (typeof seed === "number" ? seed : seed.toString().split("").reduce((s,c)=>s+c.charCodeAt(0),0));
    idx = Math.abs((x * 9301 + 49297) % 233280) % wheel.length;
  } else {
    idx = Math.floor(Math.random() * wheel.length);
  }
  return { success:true, game:"ReferralWheel", reward: wheel[idx], rewardIndex: idx, prizeName: `₹${wheel[idx]}` };
}

module.exports = { spin };

