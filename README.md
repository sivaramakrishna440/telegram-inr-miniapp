# INR Telegram MiniApp 💰

A full-stack Telegram MiniApp ecosystem combining gamified finance, social engagement, and crypto-powered rewards — designed for Telegram’s WebApp platform.

---

## 🚀 Features

### 🎮 Mini Games (15 Included)
Earn INR Coins by playing:
- Chai Tap Master
- Traffic Dash
- Bargain Battle
- Quick Connect
- Tuk Tuk Racer
- Logistics Puzzle
- Stock Sense
- Startup Pitch Battle
- Landlord Layout
- Monsoon Run
- Lucky Number Draw
- Referral Wheel
- Venture Capital
- Daily Trivia
- Bribe Guard

Each game’s logic is modular in `/backend/services/gameLogic`.

---

## 🧩 App Modules

### 🖥️ Frontend
**Folder:** `/frontend`  
Built with React + Tailwind CSS + Telegram WebApp SDK.  
Handles UI for:
- Home / Mine / Earn / Profile / Airdrop pages  
- Game interface (each game in `/frontend/src/games/`)  
- Daily check-ins, combos, and decipher challenges  
- Leaderboards, social boosts, and reward popups  

### ⚙️ Backend
**Folder:** `/backend`  
Powered by Express.js + Node.js with modular architecture.  
Features:
- JWT Auth (Telegram Login)
- REST API routes for users, cards, games, daily rewards, socials, and airdrops
- Game service logic in `/services/gameLogic`
- CronJobs for daily generator and loyalty claim
- Morse-based puzzle utility

### 🤖 Telegram Bot
**Folder:** `/bot`  
Implements Telegram Bot API handlers:
- `/start` (intro slides)
- `/join` verification
- `/notify` push updates
- `/admin` control tools

### 🗄️ Database
**Folder:** `/database`  
Uses **SQLite** for lightweight development and portability.

- **Migrations:** schema setup for `users`, `cards`, `games`, `daily_puzzles`, and `social` tables
- **Seeds:** default data for cards, games, and ranks
- **Database file:** `db.sqlite` (auto-generated after migration)

### 🧰 Scripts
**Folder:** `/scripts`
Automation tools:
- `start-dev.sh` → start backend + frontend in dev mode  
- `deploy.sh` → production deployment setup  
- `generate-daily-decipher.sh` → daily puzzle generator  
- `fetch-market-data.sh` → fetch crypto & INR token market data  

---

## 🏗️ Installation

### 1️⃣ Clone the repo
```bash
git clone https://github.com/yourusername/inr-telegram-miniapp.git
cd inr-telegram-miniapp

