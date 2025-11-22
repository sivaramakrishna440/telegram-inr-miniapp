import React, { useEffect, useState } from "react";

/**
 * StartupPitchBattle - simulated PvP bracket using virtual card stats
 * - For demo: you pick 3 card "levels" (mock) and it simulates a match vs AI using weighted random
 */

function simulateMatch(playerPower, aiPower) {
  const roll = Math.random() * (playerPower + aiPower);
  return roll <= playerPower;
}

export default function StartupPitchBattle() {
  const [p1, setP1] = useState(10);
  const [p2, setP2] = useState(10);
  const [p3, setP3] = useState(10);
  const [result, setResult] = useState(null);

  function fight() {
    const playerPower = p1 + p2 + p3 + Math.random() * 10;
    const aiPower = 30 + Math.random() * 20;
    const win = simulateMatch(playerPower, aiPower);
    setResult(win ? "You Win the Pitch!" : "You Lose the Pitch.");
  }

  return (
    <div className="game-screen">
      <h3>Startup Pitch Battle</h3>
      <p>Select 3 cards (levels) to power your startup pitch.</p>

      <div style={{ marginTop: 12 }}>
        <label>Card A level: <input type="range" min="1" max="10" value={p1} onChange={(e) => setP1(Number(e.target.value))} /></label>
        <div>Level {p1}</div>

        <label>Card B level: <input type="range" min="1" max="10" value={p2} onChange={(e) => setP2(Number(e.target.value))} /></label>
        <div>Level {p2}</div>

        <label>Card C level: <input type="range" min="1" max="10" value={p3} onChange={(e) => setP3(Number(e.target.value))} /></label>
        <div>Level {p3}</div>

        <div style={{ marginTop: 8 }}>
          <button onClick={fight}>Start Pitch</button>
        </div>

        {result && <div style={{ marginTop: 12, fontWeight: 700 }}>{result}</div>}
      </div>
    </div>
  );
}

