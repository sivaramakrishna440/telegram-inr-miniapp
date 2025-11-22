import React, { useState } from "react";

/**
 * ReferralWheel - free spin wheel demo for referrals
 * - spin to get a reward
 */

const REWARDS = [0, 5000, 10000, 20000, 3000, 0, 15000, 7000];

export default function ReferralWheel() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  function spin() {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    const outcomeIndex = Math.floor(Math.random() * REWARDS.length);
    setTimeout(() => {
      setSpinning(false);
      setResult(REWARDS[outcomeIndex]);
    }, 1600 + Math.random() * 1000);
  }

  return (
    <div className="game-screen">
      <h3>Referral Wheel</h3>
      <p>Daily free spin for referral milestones (demo).</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={spin} disabled={spinning}>Spin Wheel</button>
        <div style={{ marginTop: 12 }}>
          {spinning ? "Spinning..." : (result == null ? "You haven't spun yet" : `You won ₹${result}`)}
        </div>
      </div>
    </div>
  );
}

