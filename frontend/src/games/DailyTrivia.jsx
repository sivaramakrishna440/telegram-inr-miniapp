import React, { useState } from "react";

/**
 * DailyTrivia - 5-question quiz UI local
 * - questions are local; scoring is count of correct answers
 */

const QUESTIONS = [
  { q: "Which river is called the 'Ganga' in India?", a: ["Ganges", "Yamuna", "Narmada", "Godavari"], ans: 0 },
  { q: "What is NIFTY a market index for?", a: ["Indian stocks", "Cryptocurrency", "Gold", "Commodities"], ans: 0 },
  { q: "Who wrote the Indian national anthem?", a: ["Rabindranath Tagore","Bankim Chandra","Kazi Nazrul","Subramania Bharati"], ans: 0 },
  { q: "Which festival marks the arrival of spring in India?", a: ["Holi","Diwali","Eid","Christmas"], ans: 0 },
  { q: "Which is the currency code for Indian Rupee?", a: ["INR","IND","RUP","IRP"], ans: 0 }
];

export default function DailyTrivia() {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  function answer(i) {
    if (done) return;
    if (i === QUESTIONS[idx].ans) setScore(s => s + 1);
    if (idx + 1 >= QUESTIONS.length) setDone(true);
    else setIdx(idx + 1);
  }

  return (
    <div className="game-screen">
      <h3>Daily Trivia</h3>
      <p>Answer 5 quick questions to earn bonus INR.</p>

      {!done ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 700 }}>{QUESTIONS[idx].q}</div>
          <div style={{ marginTop: 8 }}>
            {QUESTIONS[idx].a.map((opt, i) => (
              <div key={i} style={{ marginTop: 6 }}>
                <button onClick={() => answer(i)}>{opt}</button>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10 }}>Progress: {idx + 1} / {QUESTIONS.length}</div>
        </div>
      ) : (
        <div style={{ marginTop: 12 }}>
          <div>Quiz Complete! Score: {score} / {QUESTIONS.length}</div>
        </div>
      )}
    </div>
  );
}

