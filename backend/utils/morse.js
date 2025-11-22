// morse.js - basic morse encoding/decoding utility
const MORSE = {
  "A": ".-","B":"-...","C":"-.-.","D":"-..","E":".","F":"..-.","G":"--.","H":"....","I":"..","J":".---","K":"-.-",
  "L":".-..","M":"--","N":"-.","O":"---","P":".--.","Q":"--.-","R":".-.","S":"...","T":"-","U":"..-","V":"...-",
  "W":".--","X":"-..-","Y":"-.--","Z":"--..","0":"-----","1":".----","2":"..---","3":"...--","4":"....-",
  "5":".....","6":"-....","7":"--...","8":"---..","9":"----."
};

function encode(text) {
  return text.toUpperCase().split("").map(c => MORSE[c] || " ").join(" ");
}

function decode(morseText) {
  const inv = Object.fromEntries(Object.entries(MORSE).map(([k,v]) => [v,k]));
  return morseText.split(" ").map(m => inv[m] || "").join("");
}

module.exports = { encode, decode, MORSE };

