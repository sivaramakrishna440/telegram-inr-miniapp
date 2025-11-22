import React, { useEffect, useState } from "react";

/**
 * BribeGuard - timed tap defense
 * - shield must be tapped repeatedly to keep meter high while "tax collector" drains.
 */

export default function BribeGuard() {
  const [meter, setMeter] = useState(50); // 0..100
  const [running, setRunning] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    let t;
    if (running) {
      t = setInterval(() => {
        setMeter(m => Math.max(0, m - 2)); // drains
      }, 300);
    }
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (meter <= 0 && running) {
      setRunning(false);
      setMsg("Tax collector succeeded — you lost passive earnings.");
    } else if (meter >= 100) {
      setRunning(false);
      setMsg("Defended successfully!");
    }
  }, [meter, running]);

  function start() {
    setMeter(50);
    setMsg("");
    setRunning(true);
  }

  function tap() {
    if (!running) return;
    setMeter(m => Math.min(100, m + 6));
  }

  return (
    <div className="game-screen">
      <h3>Bribe Guard</h3>
      <p>Tap to hold the shield and defend your passive INR earning.</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={start} disabled={running}>Start Defense</button>
        <button onClick={tap} disabled={!running} style={{ marginLeft: 8 }}>Tap Shield</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <div style={{ width: 280, background: "#222", height: 16, borderRadius: 8 }}>
          <div style={{ width: `${meter}%`, height: 16, background: "#4caf50", borderRadius: 8 }} />
        </div>
        <div style={{ marginTop: 8 }}>Meter: {Math.round(meter)}%</div>
        <div style={{ marginTop: 8, color: "#ffb300" }}>{msg}</div>
      </div>
    </div>
  );
}

