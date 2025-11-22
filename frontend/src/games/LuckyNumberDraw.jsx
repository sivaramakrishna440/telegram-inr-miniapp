import React, { useState } from "react";

/**
 * LuckyNumberDraw - daily lottery using last two digits simulation
 * - user inputs 00..99 and we simulate a draw; winnings are random multiplier
 */

export default function LuckyNumberDraw() {
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);

  function draw() {
    const winning = Math.floor(Math.random() * 100);
    const win = Number(guess) === winning;
    setResult({ winning, win, payout: win ? (10000 + Math.floor(Math.random() * 90000)) : 0 });
  }

  return (
    <div className="game-screen">
      <h3>Lucky Number Draw</h3>
      <p>Pick two digits (00–99). If they match the draw, win the jackpot (demo).</p>

      <div style={{ marginTop: 12 }}>
        <input value={guess} onChange={(e) => setGuess(e.target.value.replace(/\D/g, "").slice(0,2))} placeholder="00" />
        <button onClick={draw} style={{ marginLeft: 8 }}>Enter</button>
      </div>

      {result && <div style={{ marginTop: 12 }}>
        Draw: {String(result.winning).padStart(2,"0")} — {result.win ? `You won ₹${result.payout}` : "No win, try again."}
      </div>}
    </div>
  );
}

