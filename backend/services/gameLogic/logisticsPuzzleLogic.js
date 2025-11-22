// logisticsPuzzleLogic.js
// Packing optimization scoring
// Input: {truckSections: N, items: [{w,h,value}], placement: [{sectionIndex, itemIndex...}]}
// For demo, we accept simple allocations and compute fill ratio and value preserved.

function evaluatePacking({ truckCapacities = [100, 100, 100], items = [], placements = [] , baseReward = 25000 }) {
  // placements: array where placements[i] = section index for item i, or null
  const sectionUsed = truckCapacities.map(() => 0);
  let totalValue = 0;
  let preservedValue = 0;
  const details = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    totalValue += item.value || 0;
    const sec = placements[i];
    if (sec == null || sec < 0 || sec >= truckCapacities.length) {
      details.push({ itemIndex: i, placed: false });
      continue;
    }
    if (sectionUsed[sec] + (item.w || 0) <= truckCapacities[sec]) {
      sectionUsed[sec] += item.w || 0;
      preservedValue += item.value || 0;
      details.push({ itemIndex: i, placed: true, section: sec });
    } else {
      details.push({ itemIndex: i, placed: false, section: sec, reason: "capacity" });
    }
  }
  const fillRatio = preservedValue / Math.max(1, totalValue);
  const score = Math.round(fillRatio * 1000 - Object.values(sectionUsed).reduce((a,b)=>a+b,0)/10);
  const reward = Math.round(baseReward * (0.2 + fillRatio * 0.8));
  return { score, reward, totalValue, preservedValue, fillRatio, details, sectionUsed };
}

function play(params={}) {
  return Object.assign({ success:true, game: "LogisticsPuzzle" }, evaluatePacking(params));
}

module.exports = { play };

