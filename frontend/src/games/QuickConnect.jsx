import React, { useEffect, useState } from "react";

/**
 * QuickConnect - memory match pairs mini-game
 * - 8 pairs (4x4) grid for demo
 */

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ICONS = ["🍵", "🚕", "🌳", "📚", "💡", "🎯", "📱", "🧩"];

export default function QuickConnect() {
  const [deck, setDeck] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [matches, setMatches] = useState(0);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const pair = [...ICONS, ...ICONS];
    setDeck(shuffle(pair.map((v, i) => ({ id: i, icon: v }))));
  }, []);

  function flip(i) {
    if (blocked) return;
    if (revealed.includes(i)) return;
    const next = [...revealed, i];
    setRevealed(next);
    if (next.length === 2) {
      setBlocked(true);
      setTimeout(() => {
        const [a, b] = next;
        if (deck[a].icon === deck[b].icon) {
          setMatches(m => m + 1);
          // mark matched by setting icon to null (visual)
          setDeck(prev => prev.map((d, idx) => (idx === a || idx === b ? { ...d, matched: true } : d)));
        }
        setRevealed([]);
        setBlocked(false);
      }, 700);
    }
  }

  return (
    <div className="game-screen">
      <h3>Quick Connect</h3>
      <p>Match pairs of icons.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 60px)", gap: 8, marginTop: 12 }}>
        {deck.map((c, i) => (
          <button key={c.id} onClick={() => flip(i)} style={{ height: 60, fontSize: 22, borderRadius: 8 }}>
            {c.matched ? "✔️" : (revealed.includes(i) ? c.icon : "❔")}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>Matches: {matches} / {ICONS.length}</div>
    </div>
  );
}

