import React, { useState } from "react";

/**
 * LogisticsPuzzle - simplified packing into 3 columns (columns represent truck sections)
 * - you get an array of small blocks of width 1..3 and choose a column to drop them into.
 * - scoring is how balanced and filled columns are.
 */

function randomBlock() {
  return Math.floor(Math.random() * 3) + 1;
}

export default function LogisticsPuzzle() {
  const [columns, setColumns] = useState([[0, 0, 0], [0, 0, 0], [0, 0, 0]]);
  const [next, setNext] = useState(randomBlock());
  const [score, setScore] = useState(0);

  function dropInto(colIdx) {
    setColumns(prev => {
      const copy = prev.map(c => [...c]);
      // push block if a zero slot exists
      const col = copy[colIdx];
      const idx = col.indexOf(0);
      if (idx !== -1) {
        col[idx] = next;
        setNext(randomBlock());
        // compute simple score: +10 for fill, +bonus for balance
        const fillCount = copy.flat().filter(x => x > 0).length;
        setScore(10 * fillCount);
      } else {
        // column full penalty
        setScore(s => Math.max(0, s - 5));
      }
      return copy;
    });
  }

  function reset() {
    setColumns([[0,0,0],[0,0,0],[0,0,0]]);
    setNext(randomBlock());
    setScore(0);
  }

  return (
    <div className="game-screen">
      <h3>Logistics Puzzle</h3>
      <p>Pack crates into the truck's three sections efficiently.</p>

      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        {columns.map((col, i) => (
          <div key={i} style={{ background: "#0f0f0f", padding: 8, borderRadius: 8 }}>
            <div style={{ textAlign: "center", marginBottom: 8 }}>Column {i + 1}</div>
            {col.map((c, idx) => <div key={idx} style={{ width: 72, height: 24, background: c ? "#ffb300" : "#222", marginBottom: 6, borderRadius: 4 }}>{c || ""}</div>)}
            <button onClick={() => dropInto(i)} style={{ marginTop: 6 }}>Drop</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <div>Next block width: {next}</div>
        <div style={{ marginTop: 8 }}>Score: {score}</div>
        <button onClick={reset} style={{ marginTop: 8 }}>Reset</button>
      </div>
    </div>
  );
}

