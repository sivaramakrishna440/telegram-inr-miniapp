// cardsData.js
// Contains the exact 70 card NAMES (as you provided).
// basePPH is mapped linearly from 10,000 -> 100,000 across the 70 cards.
// baseCost is correlated to basePPH and mapped linearly from 50,000 -> 500,000.
// This guarantees deterministic, reproducible starting values (not random).

const CARD_NAMES = [
  "Equitable Pay Platform","Universal Access Policy","Farmer Resource Kit","Micro-Lending for Women","Disability Inclusion Tech","Child Wellness Program","Basic Income Simulation","Elder Care Network","Mental Health Helpline","Anti-Discrimination Charter","Cooperative Farming Guild","Safe Water Initiative","Skill Development Academy","Global Volunteer Recruitment","Fair Trade Certification","Refugee Support Digital Hub","Nutrition Education Series","Maternity Leave Standard",
  "Smart Contract Audit","KYC Transparency Protocol","Decentralized Legal Aid","Data Privacy Fortress","Anti-Scam Awareness Module","Global Regulatory Watchdog","Blockchain Ethics Policy","Digital Voting Pilot","Wallet Security Education","Cross-Border Compliance","Open-Source Contribution","Taxes & Reporting Guide","Whistleblower Protection","Two-Factor Authentication","Consumer Dispute Center","Asset Tokenization Primer","DeFi Education Hub",
  "Global Reforestation Initiative","Carbon Neutral Operations","Forest Reserve Expansion","Wildlife Corridor Mapping","Renewable Energy Switch","Sustainable Sourcing Mandate","Biodiversity Index Tracker","E-Waste Collection Drive","Rainwater Harvesting Guide","Zero-Plastic Pledge","Insect & Bee Protection","Ocean Health Research Grant","Geothermal Energy Study","Permafrost Preservation","Desert Greening Initiative","Green Infrastructure Fund","Pollution Monitoring Sensors",
  "Global Health Day Campaign","Anti-Misinformation Lab","Mobile Education Units","Community Leader Workshop","Interactive Learning Modules","Public Speaking Training","Social Media Campaign Blitz","Youth Ambassador Program","Language Localization Team","Global Partnership Forum","Infographic Design Team","Remote Access Infrastructure","Media Ethics Guidelines","Success Story Library","Citizen Science Platform","Crisis Communication Plan","Gamified Learning App","Global Science & Future Standards"
];

// Configuration (you told these ranges earlier)
const PPH_MIN = 10000;    // lowest base PPH
const PPH_MAX = 100000;   // highest base PPH
const COST_MIN = 50000;   // lowest base cost
const COST_MAX = 500000;  // highest base cost

const LEVEL_UP_MINUTES = [5, 10, 30, 60, 180, 360, 720, 900, 1080, 1320]; // lv1..lv10

function computeBasePPH(index, total) {
  if (total <= 1) return PPH_MIN;
  const step = (PPH_MAX - PPH_MIN) / (total - 1);
  return Math.round(PPH_MIN + Math.round(index * step));
}

function computeBaseCost(pphValue) {
  // Map pphValue in [PPH_MIN, PPH_MAX] to cost in [COST_MIN, COST_MAX]
  if (PPH_MAX === PPH_MIN) return COST_MIN;
  const ratio = (pphValue - PPH_MIN) / (PPH_MAX - PPH_MIN);
  return Math.round(COST_MIN + ratio * (COST_MAX - COST_MIN));
}

function normalizeImagePath(name) {
  // convert to lowercase, replace spaces and punctuation with safe underscores
  return "/images/cards/" + name.toLowerCase()
    .replace(/&/g, "and")
    .replace(/[\/\\]/g, "_")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "") + ".png";
}

const cards = CARD_NAMES.map((name, idx) => {
  const total = CARD_NAMES.length;
  const basePPH = computeBasePPH(idx, total);
  const baseCost = computeBaseCost(basePPH);

  // Determine category based on original grouping (first 18 -> SOCIAL_EQUITY, etc.)
  let category = "PUBLIC_OUTREACH";
  if (idx <= 17) category = "SOCIAL_EQUITY";
  else if (idx <= 34) category = "DIGITAL_GOVERNANCE";
  else if (idx <= 52) category = "PLANET_CARE";

  return {
    id: idx + 1,
    name,
    category,
    basePPH,
    baseCost,
    // path expects public images at /public/images/cards/<file>.png
    image: normalizeImagePath(name)
  };
});

/**
 * Helper: cost at a target level (1..10)
 * next upgrade cost increases by 30% per level as you specified:
 * costAtLevel(baseCost, level) => baseCost * 1.3^(level-1)
 */
export function costAtLevel(baseCost, level) {
  const lvl = Math.max(1, Math.min(10, level));
  return Math.round(baseCost * Math.pow(1.3, lvl - 1));
}

/**
 * Helper: pph at a target level (1..10)
 * pphAtLevel(basePPH, level) => basePPH * 1.3^(level-1)
 */
export function pphAtLevel(basePPH, level) {
  const lvl = Math.max(1, Math.min(10, level));
  return Math.round(basePPH * Math.pow(1.3, lvl - 1));
}

export { cards, LEVEL_UP_MINUTES };
export default cards;

