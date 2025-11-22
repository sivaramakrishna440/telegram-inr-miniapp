import React from "react";
import { useNavigate } from "react-router-dom";

export default function DailyFeature() {
  const nav = useNavigate();
  return (
    <div className="daily-features">
      <div className="daily-btn" onClick={() => nav("/home#checkin")}>
        <img src="/public/images/daily/daily_checkin.png" alt="checkin" /> Daily Check-in
      </div>
      <div className="daily-btn" onClick={() => nav("/home#combo")}>
        <img src="/public/images/daily/daily_combo.png" alt="combo" /> Daily Combo
      </div>
      <div className="daily-btn" onClick={() => nav("/home#decipher")}>
        <img src="/public/images/daily/daily_decipher.png" alt="decipher" /> Daily Decipher
      </div>
    </div>
  );
}

