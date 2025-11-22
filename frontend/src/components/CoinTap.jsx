import React, { useState } from "react";

/**
 * CoinTap shows the rank image inside a coin and handles tap animation.
 * In the real app this would call an endpoint to grant tap rewards.
 */
export default function CoinTap() {
  const [tapped, setTapped] = useState(false);

  function handleTap() {
    setTapped(true);
    setTimeout(() => setTapped(false), 350);
    // TODO: call API to register tap reward
  }

  return (
    <button className={`coin-tap ${tapped ? "tap" : ""}`} onClick={handleTap}>
      <div className="coin-inner">
        {/* placeholder rank image (use public images/ranks/*) */}
        <img src="/public/images/ranks/rank_10_Bronze_Adventure.png" alt="rank" />
      </div>
    </button>
  );
}

