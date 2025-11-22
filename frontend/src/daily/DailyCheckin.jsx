import React, { useState } from "react";

export default function DailyCheckin() {
  const [streak, setStreak] = useState(0);
  function claim() {
    setStreak(s => s + 1);
    alert(`Claimed day ${streak + 1}`);
  }
  return (
    <div className="daily-page">
      <h3>Daily Check-in</h3>
      <div>Streak: Day {streak + 1} / 7</div>
      <button onClick={claim}>Claim</button>
    </div>
  );
}

