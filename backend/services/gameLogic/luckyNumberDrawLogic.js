// luckyNumberDrawLogic.js
// Lottery logic based on two-digit guess
// Input: { guess (0-99), drawNumber (optional) , stake, prizeTable(optional) }
// Output: { success, drawNumber, guess, won, payout, prizeTier }

function draw({ guess = 0, drawNumber = null, stake = 10000, prizeTable = null }) {
  if (drawNumber == null) drawNumber = Math.floor(Math.random() * 100);
  const normalizedGuess = Number(guess) % 100;
  const won = normalizedGuess === drawNumber;
  // prize table default
  const prize = prizeTable ? (won ? prizeTable[0] || stake*10 : 0) : (won ? stake * 10 + Math.floor(Math.random() * 90000) : 0);
  return { success:true, game:"LuckyNumberDraw", drawNumber, guess: normalizedGuess, won, payout: prize };
}

module.exports = { draw };

