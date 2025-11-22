import React, { useState } from "react";

/**
 * VentureCapital - time-lock investment demo
 * - choose duration and amount; outcome randomized with APY range
 */

export default function VentureCapital() {
  const [amount, setAmount] = useState(50000);
  const [duration, setDuration] = useState(3); // days (demo)
  const [result, setResult] = useState(null);

  function lock() {
    // simulate outcome: success chance increases with duration
    const baseChance = 0.5 + (duration / 10);
    const success = Math.random() < baseChance;
    const apy = 0.05 + duration * 0.02 + Math.random() * 0.05;
    const payout = success ? Math.round(amount * (1 + apy * (duration / 365))) : Math.round(amount * 0.6);
    setResult({ success, apy: Math.round(apy * 10000) / 100, payout });
  }

  return (
    <div className="game-screen">
      <h3>Venture Capital</h3>
      <p>Lock INR for 1/3/7 days to attempt a high-APY return (demo simulation).</p>

      <div style={{ marginTop: 12 }}>
        <div>Amount: ₹{amount}</div>
        <input type="range" min="10000" max="200000" step="5000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        <div style={{ marginTop: 8 }}>
          <label>Duration:
            <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
              <option value={1}>1 day</option>
              <option value={3}>3 days</option>
              <option value={7}>7 days</option>
            </select>
          </label>
        </div>
        <div style={{ marginTop: 8 }}>
          <button onClick={lock}>Lock Funds</button>
        </div>

        {result && <div style={{ marginTop: 12 }}>
          {result.success ? "Investment successful!" : "Investment failed."} Payout: ₹{result.payout}, APY (est): {result.apy}%
        </div>}
      </div>
    </div>
  );
}

