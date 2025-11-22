// seed_cards.js
const Database = require("better-sqlite3");
const path = require("path");
const db = new Database(path.resolve(__dirname, "..", "db.sqlite"));
const CARD_NAMES = [
  "Equitable Pay Platform","Universal Access Policy","Farmer Resource Kit","Micro-Lending for Women","Disability Inclusion Tech","Child Wellness Program","Basic Income Simulation","Elder Care Network","Mental Health Helpline","Anti-Discrimination Charter","Cooperative Farming Guild","Safe Water Initiative","Skill Development Academy","Global Volunteer Recruitment","Fair Trade Certification","Refugee Support Digital Hub","Nutrition Education Series","Maternity Leave Standard",
  "Smart Contract Audit","KYC Transparency Protocol","Decentralized Legal Aid","Data Privacy Fortress","Anti-Scam Awareness Module","Global Regulatory Watchdog","Blockchain Ethics Policy","Digital Voting Pilot","Wallet Security Education","Cross-Border Compliance","Open-Source Contribution","Taxes & Reporting Guide","Whistleblower Protection","Two-Factor Authentication","Consumer Dispute Center","Asset Tokenization Primer","DeFi Education Hub",
  "Global Reforestation Initiative","Carbon Neutral Operations","Forest Reserve Expansion","Wildlife Corridor Mapping","Renewable Energy Switch","Sustainable Sourcing Mandate","Biodiversity Index Tracker","E-Waste Collection Drive","Rainwater Harvesting Guide","Zero-Plastic Pledge","Insect & Bee Protection","Ocean Health Research Grant","Geothermal Energy Study","Permafrost Preservation","Desert Greening Initiative","Green Infrastructure Fund","Pollution Monitoring Sensors",
  "Global Health Day Campaign","Anti-Misinformation Lab","Mobile Education Units","Community Leader Workshop","Interactive Learning Modules","Public Speaking Training","Social Media Campaign Blitz","Youth Ambassador Program","Language Localization Team","Global Partnership Forum","Infographic Design Team","Remote Access Infrastructure","Media Ethics Guidelines","Success Story Library","Citizen Science Platform","Crisis Communication Plan","Gamified Learning App","Global Science & Future Standards"
];

const PPH_MIN = 10000, PPH_MAX = 100000, COST_MIN = 50000, COST_MAX = 500000;
function computeBasePPH(index, total) {
  if (total <= 1) return PPH_MIN;
  const step = (PPH_MAX - PPH_MIN) / (total - 1);
  return Math.round(PPH_MIN + Math.round(index * step));
}
function computeBaseCost(pphValue) {
  const ratio = (pphValue - PPH_MIN) / (PPH_MAX - PPH_MIN);
  return Math.round(COST_MIN + ratio * (COST_MAX - COST_MIN));
}
function imageName(name) {
  return "/images/cards/" + name.toLowerCase().replace(/[^a-z0-9]+/g, "_") + ".png";
}

const total = CARD_NAMES.length;
const insert = db.prepare("INSERT OR REPLACE INTO cards (id, name, category, basePPH, baseCost, image) VALUES (?, ?, ?, ?, ?, ?)");
CARD_NAMES.forEach((name, idx) => {
  const pph = computeBasePPH(idx, total);
  const cost = computeBaseCost(pph);
  const category = idx <= 17 ? "SOCIAL_EQUITY" : idx <= 34 ? "DIGITAL_GOVERNANCE" : idx <= 52 ? "PLANET_CARE" : "PUBLIC_OUTREACH";
  insert.run(idx+1, name, category, pph, cost, imageName(name));
});

console.log("Seeded cards:", total);
db.close();

