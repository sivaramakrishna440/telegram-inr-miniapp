// seed_ranks.js
const Database = require("better-sqlite3");
const path = require("path");
const db = new Database(path.resolve(__dirname, "..", "db.sqlite"));

// We'll store ranks in a simple table 'ranks' for UI lookup
db.exec(`CREATE TABLE IF NOT EXISTS ranks (id INTEGER PRIMARY KEY, name TEXT, min_pph INTEGER, image TEXT)`);

const ranks = [
  { id:1, name:"Bronze Adventure", min_pph:0, image:"/images/ranks/rank_10_Bronze_Adventure.png" },
  { id:2, name:"Silver Mechanary", min_pph:10000, image:"/images/ranks/rank_09_Silver_Mechanary.png" },
  { id:3, name:"Gold Inventor", min_pph:50000, image:"/images/ranks/rank_08_Gold_Inventor.png" },
  { id:4, name:"Platinum Strategist", min_pph:250000, image:"/images/ranks/rank_07_Platinum_Strategist.png" },
  { id:5, name:"Diamond Visionary", min_pph:1000000, image:"/images/ranks/rank_06_Diamond_Visionary.png" },
  { id:6, name:"Epic Crusader", min_pph:3000000, image:"/images/ranks/rank_05_Epic_Crusader.png" },
  { id:7, name:"Legendary Impact", min_pph:8000000, image:"/images/ranks/rank_04_Legendary_Impact.png" },
  { id:8, name:"Master Architect", min_pph:15000000, image:"/images/ranks/rank_03_Master_Architect.png" },
  { id:9, name:"Grandmaster Catalyst", min_pph:25000000, image:"/images/ranks/rank_02_Grandmaster_Catalyst.png" },
  { id:10, name:"Mythical Nexus", min_pph:40000000, image:"/images/ranks/rank_01_Mythical_Nexus.png" }
];

const insert = db.prepare("INSERT OR REPLACE INTO ranks (id, name, min_pph, image) VALUES (?, ?, ?, ?)");
ranks.forEach(r => insert.run(r.id, r.name, r.min_pph, r.image));

console.log("Seeded ranks:", ranks.length);
db.close();

