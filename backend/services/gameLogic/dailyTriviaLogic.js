// dailyTriviaLogic.js
// Quiz evaluation: 5 questions
// Input: { questions: [{id,answerIndex}] (if not provided, default questions used), responses: [index,...] }
// Output: { success, correctCount, total, score, reward, details }

const DEFAULT_QUESTIONS = [
  { id: "q1", q: "Which river is called the 'Ganga' in India?", choices: ["Ganges","Yamuna","Narmada","Godavari"], answerIndex: 0 },
  { id: "q2", q: "What is NIFTY a market index for?", choices: ["Indian stocks","Cryptocurrency","Gold","Commodities"], answerIndex: 0 },
  { id: "q3", q: "Who wrote the Indian national anthem?", choices: ["Rabindranath Tagore","Bankim Chandra","Kazi Nazrul","Subramania Bharati"], answerIndex: 0 },
  { id: "q4", q: "Which festival marks the arrival of spring in India?", choices: ["Holi","Diwali","Eid","Christmas"], answerIndex: 0 },
  { id: "q5", q: "Which is the currency code for Indian Rupee?", choices: ["INR","IND","RUP","IRP"], answerIndex: 0 }
];

function evaluate({ questions = null, responses = [], baseReward = 5000 }) {
  const qs = Array.isArray(questions) && questions.length ? questions : DEFAULT_QUESTIONS;
  let correct = 0;
  const details = [];
  for (let i = 0; i < qs.length; i++) {
    const r = responses[i];
    const isCorrect = r === qs[i].answerIndex;
    if (isCorrect) correct++;
    details.push({ questionId: qs[i].id, correct: isCorrect, given: r, expected: qs[i].answerIndex });
  }
  const score = correct * 100;
  const reward = Math.round(baseReward * (correct / qs.length));
  return { success:true, game:"DailyTrivia", correct, total: qs.length, score, reward, details };
}

module.exports = { evaluate, play: evaluate };

