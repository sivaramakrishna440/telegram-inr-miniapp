import React, { useState } from "react";

export default function Boost() {
  const [uses, setUses] = useState(0);
  const cooldown = 3 * 60 * 60; // 3 hours in seconds (UI only)
  function claimBoost() {
    if (uses >= 3) { alert("No boosts left today"); return; }
    setUses(u => u + 1);
    alert("Boost applied (UI stub)");
  }
  return (
    <div className="tab boost">
      <h3>Boosts</h3>
      <p>Claim up to 3 boosts per day. Each boost has 3h cooldown.</p>
      <button onClick={claimBoost}>Claim Boost ({3 - uses} left)</button>
      <div className="history">
        <h4>History</h4>
        <p>(UI stub) shows last boost times.</p>
      </div>
    </div>
  );
}

