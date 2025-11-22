import React, { useState } from "react";

/**
 * LandlordLayout - simple 6x6 grid tile matching (connect three)
 * - When player selects a tile, it swaps with neighbor; if 3+ in line matches, they clear.
 * - This is a lightweight demo, not a full match-3 engine.
 */

const TYPES = ["🏠", "🏢", "🏪", "🏬"];

function makeGrid() {
  const g = [];
  for (let r = 0; r < 6; r++) {
    const row = [];
    for (let c = 0; c < 6; c++) row.push(TYPES[Math.floor(Math.random() * TYPES.length)]);
    g.push(row);
  }
  return g;
}

export default function LandlordLayout() {
  const [grid, setGrid] = useState(makeGrid());
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  function clickCell(r, c) {
    if (!selected) {
      setSelected([r, c]);
      return;
    }
    const [sr, sc] = selected;
    // only allow adjacent swaps
    if (Math.abs(sr - r) + Math.abs(sc - c) !== 1) {
      setSelected(null);
      return;
    }
    // swap
    const g = grid.map(row => [...row]);
    [g[sr][sc], g[r][c]] = [g[r][c], g[sr][sc]];
    setGrid(g);
    setSelected(null);
    // simple match detection: check row and column of swapped positions
    let cleared = 0;
    // check row r
    const row = g[r];
    for (let i = 0; i < 4; i++) {
      if (row[i] === row[i+1] && row[i] === row[i+2]) cleared += 3;
    }
    // check col c
    const col = g.map(rr => rr[c]);
    for (let i = 0; i < 4; i++) {
      if (col[i] === col[i+1] && col[i] === col[i+2]) cleared += 3;
    }
    if (cleared) {
      setScore(s => s + cleared * 10);
      // replace cleared tiles randomly (simple)
      for (let rr = 0; rr < 6; rr++) for (let cc = 0; cc < 6; cc++) {
        if (Math.random() < 0.08) g[rr][cc] = TYPES[Math.floor(Math.random() * TYPES.length)];
      }
      setGrid(g);
    } else {
      // revert swap if no match (common match-3 behavior)
      [g[sr][sc], g[r][c]] = [g[r][c], g[sr][sc]];
      setGrid(g);
    }
  }

  return (
    <div className="game-screen">
      <h3>Landlord Layout</h3>
      <p>Swap tiles to connect 3 matching properties and generate profit.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 40px)", gap: 6, marginTop: 12 }}>
        {grid.flatMap((row, r) => row.map((cell, c) => (
          <button
            key={`${r}-${c}`}
            onClick={() => clickCell(r, c)}
            style={{
              width: 40, height: 40, fontSize: 18,
              background: (selected && selected[0] === r && selected[1] === c) ? "#333" : "#0f0f0f",
              borderRadius: 6
            }}>{cell}</button>
        )))}
      </div>

      <div style={{ marginTop: 12 }}>Score: {score}</div>
    </div>
  );
}

