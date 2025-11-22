import React from "react";
import games from "../data/gamesData";
import { useNavigate } from "react-router-dom";

export default function Earn() {
  const nav = useNavigate();
  return (
    <div className="page earn-page">
      <h2>Earn - Games</h2>
      <div className="games-grid">
        {games.map(g => (
          <div key={g.id} className="game-tile" onClick={() => nav(`/earn/game/${g.id}`)}>
            <img src={g.thumbnail} alt={g.name} />
            <div className="game-name">{g.name}</div>
            <div className="game-fee">₹{g.entryFee}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

