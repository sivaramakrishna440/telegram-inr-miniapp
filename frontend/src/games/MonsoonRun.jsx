import React, { useState } from "react";

/**
 * MonsoonRun - resource allocation simulation
 * - allocate budget to assets (shop, warehouse, farm)
 * - random monsoon severity reduces assets; final preserved cash is score
 */

export default function MonsoonRun() {
  const [funds, setFunds] = useState(100000);
  const [alloc, setAlloc] = useState({ shop: 20000, warehouse: 40000, farm: 40000 });
  const [result, setResult] = useState(null);

  function runSimulation() {
    const severity = Math.random(); // 0..1
    // asset survival chance proportional to allocation fraction
    const shopSurv = Math.random() < (alloc.shop / funds) * (1.5 - severity);
    const warehouseSurv = Math.random() < (alloc.warehouse / funds) * (1.6 - severity);
    const farmSurv = Math.random() < (alloc.farm / funds) * (1.4 - severity);
    let preserved = 0;
    if (shopSurv) preserved += alloc.shop * (0.8 + Math.random() * 0.2);
    if (warehouseSurv) preserved += alloc.warehouse * (0.85 + Math.random() * 0.15);
    if (farmSurv) preserved += alloc.farm * (0.5 + Math.random() * 0.6);
    preserved = Math.round(preserved);
    setResult({ severity: severity.toFixed(2), preserved });
  }

  return (
    <div className="game-screen">
      <h3>Monsoon Run</h3>
      <p>Allocate your INR to protect assets before the monsoon hits.</p>

      <div style={{ marginTop: 12 }}>
        <div>Funds: ₹{funds}</div>
        {["shop","warehouse","farm"].map(k => (
          <div key={k} style={{ marginTop: 8 }}>
            <div>{k}: ₹{alloc[k]}</div>
            <input type="range" min="0" max={funds} value={alloc[k]} onChange={(e) => {
              const v = Number(e.target.value);
              const otherTotal = funds - v;
              // keep others proportional
              const others = Object.keys(alloc).filter(x => x !== k);
              const newAlloc = { ...alloc, [k]: v };
              setAlloc(newAlloc);
            }} />
          </div>
        ))}

        <div style={{ marginTop: 8 }}>
          <button onClick={runSimulation}>Run Monsoon</button>
        </div>

        {result && <div style={{ marginTop: 12 }}>
          Severity: {result.severity} — Preserved: ₹{result.preserved}
        </div>}
      </div>
    </div>
  );
}

