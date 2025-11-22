import React, { useState } from "react";

export default function Social() {
  const sections = [
    { key: "telegram", name: "Telegram", reward: 100000 },
    { key: "whatsapp", name: "WhatsApp", reward: 100000 },
    { key: "instagram", name: "Instagram", reward: 100000 },
    { key: "threads", name: "Threads", reward: 100000 }
  ];
  const [claimed, setClaimed] = useState({});
  function onFollow(key) {
    // simulate follow + verification
    setClaimed(prev => ({ ...prev, [key]: true }));
    alert(`Verified ${key} — reward claimable once`);
  }
  return (
    <div className="tab social">
      <h3>Social Verification</h3>
      <ul>
        {sections.map(s => (
          <li key={s.key}>
            <span>{s.name}</span>
            <button onClick={() => onFollow(s.key)} disabled={claimed[s.key]}>
              {claimed[s.key] ? "Claimed" : `Follow & Verify (₹${s.reward})`}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

