import React, { useEffect, useState } from "react";

/**
 * TukTukRacer - tap to accelerate progress against AI
 * - player taps to move forward; AI advances automatically.
 */

export default function TukTukRacer() {
  const [player, setPlayer] = useState(0); // 0..100
  const [ai, setAi] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    let t;
    if (running) {
      t = setInterval(() => {
        setAi(a => Math.min(100, a + Math.random() * 3 + 1));
        setPlayer(p => Math.min(100, p + 0)); // player moves only by tapping
      }, 200);
    }
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (!running) return;
    if (player >= 100 || ai >= 100) {
      setRunning(false);
      if (player >= 100 && player >= ai) setResult("You win!");
      else setResult("You lose!");
    }
  }, [player, ai, running]);

  function start() {
    setPlayer(0);
    setAi(0);
    setResult(null);
    setRunning(true);
  }

  function tap() {
    if (!running) return;
    setPlayer(p => Math.min(100, p + (Math.random() * 6 + 4)));
  }

  return (
    <div className="game-screen">
      <h3>Tuk-Tuk Racer</h3>
      <p>Tap to accelerate your tuk-tuk to the finish line!</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={start} disabled={running}>Start Race</button>
        <button onClick={tap} disabled={!running} style={{ marginLeft: 8 }}>TAP</button>
      </div>

      <div style={{ marginTop: 16 }}>
        <div>Player: {Math.round(player)}%</div>
        <div style={{ width: "100%", background: "#222", height: 12, borderRadius: 6, marginTop: 4 }}>
          <div style={{ width: `${player}%`, height: 12, background: "#ffb300", borderRadius: 6 }} />
        </div>

        <div style={{ marginTop: 8 }}>AI: {Math.round(ai)}%</div>
        <div style={{ width: "100%", background: "#222", height: 12, borderRadius: 6, marginTop: 4 }}>
          <div style={{ width: `${ai}%`, height: 12, background: "#e53935", borderRadius: 6 }} />
        </div>

        {result && <div style={{ marginTop: 12, fontWeight: 700 }}>{result}</div>}
      </div>
    </div>
  );
}

