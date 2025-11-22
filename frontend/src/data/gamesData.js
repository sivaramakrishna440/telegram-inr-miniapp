// gamesData.js
// 15 Earn games with fixed baseline entryFee (INR tokens) and energyCost.
// Stock Sense notes: uses real-time market data on backend (admin-adjustable)

const games = [
  {
    id: 1,
    name: "Chai Tap Master",
    entryFee: 10000,
    energyCost: 1,
    thumbnail: "/images/games/chai_tap_master.png",
    description: "Tap/timing rhythm game — brew the perfect cup of chai."
  },
  {
    id: 2,
    name: "Traffic Dash",
    entryFee: 15000,
    energyCost: 1,
    thumbnail: "/images/games/traffic_dash.png",
    description: "Side-scroller dodge the traffic on a busy Indian street."
  },
  {
    id: 3,
    name: "Bargain Battle",
    entryFee: 20000,
    energyCost: 1,
    thumbnail: "/images/games/bargain_battle.png",
    description: "PvP rapid-fire math + deal calculation battle."
  },
  {
    id: 4,
    name: "Quick Connect",
    entryFee: 12000,
    energyCost: 1,
    thumbnail: "/images/games/quick_connect.png",
    description: "Memory matching pairs of notes / cultural icons."
  },
  {
    id: 5,
    name: "Tuk-Tuk Racer",
    entryFee: 30000,
    energyCost: 2,
    thumbnail: "/images/games/tuk_tuk_racer.png",
    description: "High-speed tap-to-accelerate short track racer."
  },
  {
    id: 6,
    name: "Logistics Puzzle",
    entryFee: 25000,
    energyCost: 2,
    thumbnail: "/images/games/logistics_puzzle.png",
    description: "Tetris-style packing puzzle for delivery crates."
  },
  {
    id: 7,
    name: "Stock Sense",
    entryFee: 50000,
    energyCost: 3,
    thumbnail: "/images/games/stock_sense.png",
    description: "Predict up/down on currency/crypto/Indian indices. Uses real-time market feeds on backend."
  },
  {
    id: 8,
    name: "Startup Pitch Battle",
    entryFee: 40000,
    energyCost: 3,
    thumbnail: "/images/games/startup_pitch_battle.png",
    description: "Semi-passive bracket PvP using card stats as 'startup' attributes."
  },
  {
    id: 9,
    name: "Landlord Layout",
    entryFee: 18000,
    energyCost: 1,
    thumbnail: "/images/games/landlord_layout.png",
    description: "Hex tile-match property game; connect 3 for profit."
  },
  {
    id: 10,
    name: "Monsoon Run",
    entryFee: 16000,
    energyCost: 1,
    thumbnail: "/images/games/monsoon_run.png",
    description: "Resource allocation to protect assets from simulated monsoon floods."
  },
  {
    id: 11,
    name: "Lucky Number Draw",
    entryFee: 10000,
    energyCost: 0,
    thumbnail: "/images/games/lucky_number_draw.png",
    description: "Daily lottery draw tied to an external market index's last two digits."
  },
  {
    id: 12,
    name: "Referral Wheel",
    entryFee: 0,
    energyCost: 0,
    thumbnail: "/images/games/referral_wheel.png",
    description: "Daily free spin available per 5 active referrals."
  },
  {
    id: 13,
    name: "Venture Capital",
    entryFee: 50000,
    energyCost: 3,
    thumbnail: "/images/games/venture_capital.png",
    description: "Time-lock INR for 1/3/7 days with randomized success chance & APY."
  },
  {
    id: 14,
    name: "Daily Trivia",
    entryFee: 5000,
    energyCost: 0,
    thumbnail: "/images/games/daily_trivia.png",
    description: "Five-question daily trivia on India / business / culture."
  },
  {
    id: 15,
    name: "Bribe Guard",
    entryFee: 8000,
    energyCost: 0,
    thumbnail: "/images/games/bribe_guard.png",
    description: "Timed tap defense to protect passive INR from 'tax collector'."
  }
];

export default games;

