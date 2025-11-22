import React, { useState } from "react";

export default function DailyDecipher() {
  const [input, setInput] = useState("");
  function submit() {
    // stub – check Morse solution on backend
    alert("Submitted decipher attempt (UI stub)");
  }
  return (
    <div className="daily-page">
      <h3>Daily Decipher</h3>
      <p>Morse-style puzzle. Enter code below:</p>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="... --- ..." />
      <button onClick={submit}>Submit</button>
    </div>
  );
}

