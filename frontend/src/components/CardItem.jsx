import React from "react";

export default function CardItem({ card, onBuy, onUpgrade, ownerLevel = 0 }) {
  const { name, baseCost, basePPH, image } = card;
  return (
    <div className="card-item">
      <div className="card-img-wrap">
        <img src={image} alt={name} />
      </div>
      <div className="card-meta">
        <div className="card-name">{name}</div>
        <div className="card-pph">PPH: {basePPH}</div>
        <div className="card-level">LV: {ownerLevel || 1}</div>
        <div className="card-cost">Cost: ₹ {baseCost}</div>
        <div className="card-actions">
          <button onClick={() => onBuy(card)}>Buy</button>
          <button onClick={() => onUpgrade(card)}>Upgrade</button>
        </div>
      </div>
    </div>
  );
}

