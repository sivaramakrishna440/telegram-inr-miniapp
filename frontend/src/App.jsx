import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Mine from "./pages/Mine";
import Earn from "./pages/Earn";
import Profile from "./pages/Profile";
import Airdrop from "./pages/Airdrop";
import BottomNav from "./components/BottomNav";
import BalanceHeader from "./components/BalanceHeader";
import "./styles/components.css";

export default function App() {
  const [balance, setBalance] = useState(0);
  const [pph, setPph] = useState(0);
  const [user, setUser] = useState({ id: null, name: "Guest" });

  return (
    <Router>
      <div className="app-shell">
        <BalanceHeader balance={balance} pph={pph} user={user} />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home setBalance={setBalance} setPph={setPph} />} />
            <Route path="/mine" element={<Mine />} />
            <Route path="/earn" element={<Earn />} />
            <Route path="/profile/*" element={<Profile />} />
            <Route path="/airdrop" element={<Airdrop />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </Router>
  );
}

