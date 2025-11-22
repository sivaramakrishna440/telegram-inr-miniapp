import React, { useEffect, useState } from "react";

/**
 * StockSense - predict UP or DOWN over a short interval.
 * - In production: connect to real market feed (NSE/BSE/crypto).
 * - Here: we simulate a price that drifts and resolves after the chosen duration.
 */

export default function StockSense() {
  const [price, setPrice] = useState(1000);
  const [prediction, setPrediction] = useState(null);
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  useEffect(() => {
    // small drift simulation
    const t = setInterval(() => {
      setPrice(p => +(p + (Math.random() - 0.5) * 6).toFixed(2));
    }, 900);
    return () => clearInterval(t);
  }, []);

  async function placePrediction(dir) {
    setPrediction(dir);
    setStatus("waiting");
    setResult(null);
    // simulate future price after 15 seconds
    const start = price;
    await new Promise(r => setTimeout(r, 7000)); // demo 7s
    // simulate new price
    const end = +(start + (Math.random() - 0.5) * 80).toFixed(2);
    setPrice(end);
    const up = end > start;
    const won = (up && dir === "UP") || (!up && dir === "DOWN");
    setStatus("resolved");
    setResult({ start, end, up, won });
  }

  return (
    <div className="game-screen">
      <h3>Stock Sense</h3>
      <p>Predict whether the asset will go Up or Down (demo simulation).</p>

      <div style={{ marginTop: 12 }}>
        <div>Live (sim): ₹ {price}</div>
        <div style={{ marginTop: 12 }}>
          <button onClick={() => placePrediction("UP")} disabled={status === "waiting"}>Predict UP</button>
          <button onClick={() => placePrediction("DOWN")} disabled={status === "waiting"} style={{ marginLeft: 8 }}>Predict DOWN</button>
        </div>

        <div style={{ marginTop: 12 }}>
          Status: {status}
          {result && (
            <div style={{ marginTop: 8 }}>
              Start: ₹{result.start} — End: ₹{result.end} — Outcome: {result.won ? "WIN" : "LOSE"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

