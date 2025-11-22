import React, { useEffect, useState } from "react";
import { cards as cardsData } from "../data/cardsData";
import CardItem from "../components/CardItem";

export default function Mine() {
  const [cards, setCards] = useState([]);
  const [owned, setOwned] = useState({}); // { cardId: level }

  useEffect(() => {
    setCards(cardsData);
  }, []);

  function handleBuy(card) {
    // stub: reduce balance & add to owned
    setOwned(prev => ({ ...prev, [card.id]: 1 }));
    alert(`Bought ${card.name} at cost ₹${card.baseCost}`);
  }

  function handleUpgrade(card) {
    setOwned(prev => ({ ...prev, [card.id]: (prev[card.id] || 1) + 1 }));
    alert(`Upgraded ${card.name}`);
  }

  return (
    <div className="page mine-page">
      <h2>Mine - Your Cards</h2>
      <div className="cards-grid">
        {cards.map(c => (
          <CardItem
            key={c.id}
            card={c}
            onBuy={handleBuy}
            onUpgrade={handleUpgrade}
            ownerLevel={owned[c.id] || 0}
          />
        ))}
      </div>
    </div>
  );
}

