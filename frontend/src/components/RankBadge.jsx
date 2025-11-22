import React from "react";

export default function RankBadge({ rank }) {
  if (!rank) return null;
  return (
    <div className="rank-badge">
      <img src={`/public/images/ranks/${rank.image || "rank_10_Bronze_Adventure.png"}`} alt={rank.name} />
      <div className="rank-name">{rank.name}</div>
    </div>
  );
}

