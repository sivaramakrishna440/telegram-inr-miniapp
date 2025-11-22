import React, { useEffect, useRef, useState } from "react";

/**
 * TrafficDash - simple side-scroller dodge simulation
 * - player is at fixed x position and can jump to avoid obstacles
 * - obstacles appear periodically and move left; collision ends round
 */

export default function TrafficDash() {
  const [playerY, setPlayerY] = useState(0); // 0 = ground, 1 = jumping
  const [obstacles, setObstacles] = useState([]); // each: {x}
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const stepRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    stepRef.current = setInterval(() => {
      setObstacles(prev => {
        const next = prev.map(o => ({ x: o.x - 6 })).filter(o => o.x > -50);
        // spawn randomly
        if (Math.random() < 0.12) next.push({ x: 300 });
        return next;
      });
      // gravity/jump logic
      setPlayerY(y => (y > 0 ? Math.max(0, y - 1) : 0));
      setScore(s => s + 1);
    }, 80);
    return () => clearInterval(stepRef.current);
  }, [running]);

  useEffect(() => {
    // collision detection
    const collision = obstacles.some(o => o.x < 60 && o.x > 20 && playerY === 0);
    if (collision && running) {
      setRunning(false);
      alert(`Crashed! Score: ${score}`);
    }
  }, [obstacles, playerY, running, score]);

  function jump() {
    if (!running) return;
    if (playerY === 0) setPlayerY(3); // jump height ticks
  }

  function start() {
    setObstacles([]);
    setScore(0);
    setPlayerY(0);
    setRunning(true);
  }

  function stop() {
    setRunning(false);
  }

  return (
    <div className="game-screen">
      <h3>Traffic Dash</h3>
      <p>Dodge cars on the busy street — tap to jump.</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={start} disabled={running}>Start</button>
        <button onClick={stop} disabled={!running}>Stop</button>
        <div style={{ marginTop: 12 }}>Score: {score}</div>
      </div>

      <div style={{ marginTop: 16, position: "relative", width: 320, height: 160, background: "#07121a", borderRadius: 8, overflow: "hidden" }}>
        {/* ground */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 20, background: "#333" }} />
        {/* player */}
        <div style={{
          position: "absolute", left: 40, bottom: 20 + playerY * 22,
          width: 36, height: 36, background: "#ffb300", borderRadius: 6
        }} />
        {/* obstacles */}
        {obstacles.map((o, i) => (
          <div key={i} style={{
            position: "absolute",
            left: o.x,
            bottom: 20,
            width: 40, height: 30, background: "#c62828", borderRadius: 4
          }} />
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={jump} style={{ padding: "10px 20px" }}>JUMP</button>
      </div>
    </div>
  );
}

