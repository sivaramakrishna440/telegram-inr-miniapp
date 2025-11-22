// cardService.js - seeds cards/games and helpers
const fs = require("fs");
const path = require("path");
const dbModule = require("../config/db");

// The EXACT 70 card names as per your list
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

function normalizeImagePath(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "_") + ".png";
}

function seedCards(db) {
  const insert = db.prepare("INSERT INTO cards (id, name, category, basePPH, baseCost, image) VALUES (?, ?, ?, ?, ?, ?)");
  CARD_NAMES.forEach((name, idx) => {
    const total = CARD_NAMES.length;
    const pph = computeBasePPH(idx, total);
    const cost = computeBaseCost(pph);
    const category = idx <= 17 ? "SOCIAL_EQUITY" : idx <= 34 ? "DIGITAL_GOVERNANCE" : idx <= 52 ? "PLANET_CARE" : "PUBLIC_OUTREACH";
    insert.run(idx+1, name, category, pph, cost, "/images/cards/" + normalizeImagePath(name));
  });
}

function seedGames(db) {
  const games = [
    { id:1, name:"Chai Tap Master", entryFee:10000, energyCost:1, thumbnail:"/images/games/chai_tap_master.png" },
    { id:2, name:"Traffic Dash", entryFee:15000, energyCost:1, thumbnail:"/images/games/traffic_dash.png" },
    { id:3, name:"Bargain Battle", entryFee:20000, energyCost:1, thumbnail:"/images/games/bargain_battle.png" },
    { id:4, name:"Quick Connect", entryFee:12000, energyCost:1, thumbnail:"/images/games/quick_connect.png" },
    { id:5, name:"Tuk-Tuk Racer", entryFee:30000, energyCost:2, thumbnail:"/images/games/tuk_tuk_racer.png" },
    { id:6, name:"Logistics Puzzle", entryFee:25000, energyCost:2, thumbnail:"/images/games/logistics_puzzle.png" },
    { id:7, name:"Stock Sense", entryFee:50000, energyCost:3, thumbnail:"/images/games/stock_sense.png" },
    { id:8, name:"Startup Pitch Battle", entryFee:40000, energyCost:3, thumbnail:"/images/games/startup_pitch_battle.png" },
    { id:9, name:"Landlord Layout", entryFee:18000, energyCost:1, thumbnail:"/images/games/landlord_layout.png" },
    { id:10, name:"Monsoon Run", entryFee:16000, energyCost:1, thumbnail:"/images/games/monsoon_run.png" },
    { id:11, name:"Lucky Number Draw", entryFee:10000, energyCost:0, thumbnail:"/images/games/lucky_number_draw.png" },
    { id:12, name:"Referral Wheel", entryFee:0, energyCost:0, thumbnail:"/images/games/referral_wheel.png" },
    { id:13, name:"Venture Capital", entryFee:50000, energyCost:3, thumbnail:"/images/games/venture_capital.png" },
    { id:14, name:"Daily Trivia", entryFee:5000, energyCost:0, thumbnail:"/images/games/daily_trivia.png" },
    { id:15, name:"Bribe Guard", entryFee:8000, energyCost:0, thumbnail:"/images/games/bribe_guard.png" }
  ];
  const insert = db.prepare("INSERT OR REPLACE INTO games (id, name, entryFee, energyCost, thumbnail) VALUES (?, ?, ?, ?, ?)");
  games.forEach(g => insert.run(g.id, g.name, g.entryFee, g.energyCost, g.thumbnail));
}

function costAtLevel(baseCost, level) {
  const lvl = Math.max(1, Math.min(10, level));
  return Math.round(baseCost * Math.pow(1.3, lvl - 1));
}
function pphAtLevel(basePph, level) {
  const lvl = Math.max(1, Math.min(10, level));
  return Math.round(basePph * Math.pow(1.3, lvl - 1));
}

module.exports = { seedCards, seedGames, costAtLevel, pphAtLevel, LEVEL_UP_MINUTES: [5,10,30,60,180,360,720,900,1080,1320] };

