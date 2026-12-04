function countLettersInWord(word) {
  const counts = {};
  for (const ch of word.toUpperCase()) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  return counts;
}

function contractIsMet(word, contract) {
  const upper = word.toUpperCase();
  if (contract.kind === 'minLength') return upper.length >= contract.arg;
  if (contract.kind === 'startsWith') return upper.startsWith(contract.arg);
  if (contract.kind === 'contains') return upper.includes(contract.arg);
  if (contract.kind === 'endsWith') return upper.endsWith(contract.arg);
  if (contract.kind === 'noRepeat') return new Set(upper.split('')).size === upper.length;
  return false;
}

function missingBankLetters(word, bank) {
  const needed = countLettersInWord(word);
  const missing = [];
  for (const letter of Object.keys(needed)) {
    const have = bank[letter] || 0;
    if (needed[letter] > have) {
      missing.push(letter + ' (need ' + needed[letter] + ', have ' + have + ')');
    }
  }
  return missing;
}

function letterPointsForWord(word) {
  let total = 0;
  const parts = [];
  for (const ch of word.toUpperCase()) {
    const value = LETTER_VALUES[ch] || 0;
    total += value;
    parts.push(ch + value);
  }
  return { total: total, detail: parts.join(' + ') };
}

function vowelCountInWord(word) {
  let count = 0;
  for (const ch of word.toUpperCase()) {
    if (VOWEL_SET.has(ch)) count += 1;
  }
  return count;
}

function scoreValidWord(word, roundNumber) {
  const letters = letterPointsForWord(word);
  const lengthBonus = Math.max(0, word.length - 3) * 4;
  const vowels = vowelCountInWord(word);
  const rent = vowels * roundNumber;
  const total = letters.total + lengthBonus + CONTRACT_BONUS - rent;
  return {
    letterPoints: letters.total,
    letterDetail: letters.detail,
    lengthBonus: lengthBonus,
    contractBonus: CONTRACT_BONUS,
    vowelCount: vowels,
    rent: rent,
    total: total
  };
}

function checkSubmittedWord(rawWord, contract, bank, roundNumber) {
  const word = rawWord.trim().toUpperCase();
  const lines = [];
  let valid = true;
  if (!/^[A-Z]+$/.test(word) || word.length < 3) {
    lines.push({ ok: false, text: 'Word must be at least 3 letters, A-Z only.' });
    return { valid: false, word: word, lines: lines, score: null };
  }
  const inDictionary = isDictionaryWord(word);
  lines.push({ ok: inDictionary, text: inDictionary ? '"' + word + '" is in the dictionary.' : '"' + word + '" is not in the dictionary.' });
  if (!inDictionary) valid = false;
  const meetsContract = contractIsMet(word, contract);
  lines.push({ ok: meetsContract, text: meetsContract ? 'Contract met: ' + contract.label + '.' : 'Contract missed: ' + contract.label + '.' });
  if (!meetsContract) valid = false;
  const missing = missingBankLetters(word, bank);
  const bankOk = missing.length === 0;
  lines.push({ ok: bankOk, text: bankOk ? 'Every letter is still in your bank.' : 'Bank is short on: ' + missing.join(', ') + '.' });
  if (!bankOk) valid = false;
  if (!valid) return { valid: false, word: word, lines: lines, score: null };
  const score = scoreValidWord(word, roundNumber);
  lines.push({ ok: true, text: 'Letter points: ' + score.letterDetail + ' = ' + score.letterPoints });
  lines.push({ ok: true, text: 'Length bonus: +' + score.lengthBonus + ' (' + word.length + ' letters)' });
  lines.push({ ok: true, text: 'Contract bonus: +' + score.contractBonus });
  lines.push({ ok: score.rent === 0, text: 'Vowel rent: -' + score.rent + ' (' + score.vowelCount + ' vowels x round ' + roundNumber + ')' });
  lines.push({ ok: true, text: 'Round total: ' + score.total + ' points' });
  return { valid: true, word: word, lines: lines, score: score };
}

function spendWordFromBank(word, bank) {
  for (const ch of word.toUpperCase()) {
    bank[ch] = (bank[ch] || 0) - 1;
  }
}

function lettersLeftInBank(bank) {
  const left = [];
  for (const letter of ALPHABET) {
    if ((bank[letter] || 0) > 0) left.push(letter + 'x' + bank[letter]);
  }
  return left;
}

function bankUsesLeft(bank) {
  let total = 0;
  for (const letter of ALPHABET) total += bank[letter] || 0;
  return total;
}
