// seed_games.js
const Database = require("better-sqlite3");
const path = require("path");
const db = new Database(path.resolve(__dirname, "..", "db.sqlite"));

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
for (const g of games) insert.run(g.id, g.name, g.entryFee, g.energyCost, g.thumbnail);

console.log("Seeded games:", games.length);
db.close();

