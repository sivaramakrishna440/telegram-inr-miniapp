import React, { useState } from "react";
import DailyFeature from "../components/DailyFeature";
import RewardPopup from "../components/RewardPopup";

export default function Home({ setBalance, setPph }) {
  const [popup, setPopup] = useState({ show: false, message: "" });

  function onClaimDaily() {
    // placeholder logic
    setPopup({ show: true, message: "You claimed daily reward: ₹10,000" });
    setBalance(b => b + 10000);
  }

  return (
    <div className="page home-page">
      <section className="home-top">
        <h2>Welcome to INR Mini App</h2>
        <DailyFeature />
      </section>

      <section className="home-actions">
        <button className="big-btn" onClick={onClaimDaily}>Claim Daily (once/day)</button>
      </section>

      <section className="home-info">
        <p>Daily Combo and Daily Decipher rotate each day. Check-in to start your streak!</p>
      </section>

      <RewardPopup show={popup.show} message={popup.message} onClose={() => setPopup({ show: false })} />
    </div>
  );
}

