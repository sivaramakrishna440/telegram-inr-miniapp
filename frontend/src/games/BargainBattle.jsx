import React, { useEffect, useState } from "react";

/**
 * BargainBattle - single-player rapid math quiz (PvP stub)
 * - generates quick "deal" problems; player answers as fast as possible
 * - scoring based on correctness + speed
 */

function randomDeal() {
  const a = Math.floor(Math.random() * 90) + 10;
  const b = Math.floor(Math.random() * 20) + 1;
  const type = Math.random() < 0.5 ? "discount" : "bundle";
  if (type === "discount") {
    const discount = Math.floor(Math.random() * 50) + 1; // %
    return { text: `${a}₹ item with ${discount}% off. Final price?`, answer: Math.round(a * (100 - discount) / 100) };
  } else {
    const units = Math.floor(Math.random() * 3) + 2;
    return { text: `${units} × ${b}₹ each. Total?`, answer: units * b };
  }
}

export default function BargainBattle() {
  const [problem, setProblem] = useState(randomDeal());
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [timeStart, setTimeStart] = useState(null);

  useEffect(() => {
    setTimeStart(Date.now());
  }, [problem]);

  function submit() {
    const time = (Date.now() - timeStart) / 1000;
    if (Number(input) === problem.answer) {
      const pts = Math.max(5, Math.round(100 / (1 + time)));
      setScore(s => s + pts);
      setProblem(randomDeal());
      setInput("");
    } else {
      setScore(s => Math.max(0, s - 3));
      setInput("");
    }
  }

  return (
    <div className="game-screen">
      <h3>Bargain Battle</h3>
      <p>Calculate the best deal fast.</p>

      <div style={{ marginTop: 12 }}>
        <div style={{ background: "#111", padding: 12, borderRadius: 8 }}>{problem.text}</div>
        <div style={{ marginTop: 8 }}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Answer" />
          <button onClick={submit}>Submit</button>
        </div>
        <div style={{ marginTop: 8 }}>Score: {score}</div>
      </div>
    </div>
  );
}

