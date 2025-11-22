import React, { useEffect, useRef, useState } from "react";

/**
 * ChaiTapMaster - rhythm tap game stub
 * - shows a sequence of beats, user taps the "brew" button to match timing
 * - scoring based on tolerance (fast/easy demo)
 */

export default function ChaiTapMaster() {
  const BEATS = [1000, 800, 1200, 900, 1100]; // ms intervals between beats (demo pattern)
  const [running, setRunning] = useState(false);
  const [index, setIndex] = useState(0);
  const [lastBeatTime, setLastBeatTime] = useState(0);
  const [score, setScore] = useState(0);
  const startRef = useRef(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let t;
    if (running) {
      setIndex(0);
      setScore(0);
      setLastBeatTime(Date.now());
      t = setInterval(() => {
        setIndex(i => i + 1);
        setLastBeatTime(Date.now());
      }, BEATS[index % BEATS.length]);
    }
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  function start() {
    setRunning(true);
    startRef.current = Date.now();
    setMessage("Get ready! Tap to brew on the beats.");
  }

  function stop() {
    setRunning(false);
    setMessage(`Finished — score ${score}`);
  }

  function onTap() {
    if (!running) {
      setMessage("Press Start first.");
      return;
    }
    const now = Date.now();
    const delta = Math.abs(now - lastBeatTime);
    const tolerance = 250; // ms
    if (delta <= tolerance) {
      setScore(s => s + Math.max(10, 300 - delta));
      setMessage("Perfect!");
    } else if (delta <= tolerance * 2) {
      setScore(s => s + Math.max(5, 200 - delta));
      setMessage("Good");
    } else {
      setMessage("Miss");
    }
  }

  return (
    <div className="game-screen">
      <h3>Chai Tap Master</h3>
      <p>Tap to brew the perfect chai on the beat.</p>

      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <button onClick={start} disabled={running}>Start</button>
        <button onClick={stop} disabled={!running}>Stop</button>
      </div>

      <div style={{ marginTop: 16 }}>
        <div>Score: <strong>{score}</strong></div>
        <div>Beat index: {index % BEATS.length}</div>
        <div style={{ marginTop: 8 }}>
          <button onClick={onTap} style={{ padding: "18px 30px", fontSize: 18 }}>BREW TAP</button>
        </div>
        <div style={{ marginTop: 8, color: "#ffb300" }}>{message}</div>
      </div>
    </div>
  );
}

