const WINNING_PLAYTHROUGH = ['QUIZ', 'SAX', 'ARM', 'ODE', 'WEB', 'JOVIAL', 'CUP', 'INK', 'HOT', 'GUY'];

function newGameState() {
  return {
    phase: 'start',
    round: 1,
    score: 0,
    bank: freshLetterBank(),
    played: [],
    lastLines: [],
    lastTitle: 'Feedback'
  };
}

let gameState = newGameState();

function appendLetterToInput(letter) {
  const input = document.getElementById('word-input');
  input.value = (input.value + letter).toUpperCase();
  input.focus();
}

function refreshScreen() {
  renderWholeGame(gameState, appendLetterToInput);
}

function startNewGame() {
  gameState = newGameState();
  gameState.phase = 'play';
  document.getElementById('word-input').value = '';
  refreshScreen();
  document.getElementById('word-input').focus();
}

function finishRoundIfDone() {
  if (gameState.round > TOTAL_ROUNDS) {
    gameState.phase = 'end';
  }
}

function submitCurrentWord() {
  if (gameState.phase !== 'play') return;
  const input = document.getElementById('word-input');
  const contract = CONTRACTS[gameState.round - 1];
  const result = checkSubmittedWord(input.value, contract, gameState.bank, gameState.round);
  gameState.lastLines = result.lines;
  if (!result.valid) {
    gameState.lastTitle = 'Not scored - fix the crosses and try again';
    refreshScreen();
    input.focus();
    input.select();
    return;
  }
  spendWordFromBank(result.word, gameState.bank);
  gameState.score += result.score.total;
  gameState.played.push({ word: result.word, total: result.score.total, round: gameState.round });
  gameState.lastTitle = 'Round ' + gameState.round + ' scored: ' + result.word;
  gameState.round += 1;
  input.value = '';
  finishRoundIfDone();
  refreshScreen();
  if (gameState.phase === 'play') input.focus();
}

function skipCurrentRound() {
  if (gameState.phase !== 'play') return;
  gameState.lastLines = [{ ok: false, text: 'Round ' + gameState.round + ' skipped for 0 points. No letters spent.' }];
  gameState.lastTitle = 'Round skipped';
  gameState.round += 1;
  document.getElementById('word-input').value = '';
  finishRoundIfDone();
  refreshScreen();
}

function playFixedWords(words) {
  for (const word of words) {
    const contract = CONTRACTS[gameState.round - 1];
    const result = checkSubmittedWord(word, contract, gameState.bank, gameState.round);
    if (!result.valid) return false;
    spendWordFromBank(result.word, gameState.bank);
    gameState.score += result.score.total;
    gameState.played.push({ word: result.word, total: result.score.total, round: gameState.round });
    gameState.lastLines = result.lines;
    gameState.lastTitle = 'Round ' + gameState.round + ' scored: ' + result.word;
    gameState.round += 1;
  }
  finishRoundIfDone();
  return true;
}

function applyShotState(shot) {
  if (shot === 'play') {
    gameState.phase = 'play';
    playFixedWords(WINNING_PLAYTHROUGH.slice(0, 4));
    document.getElementById('word-input').value = 'WEB';
  } else if (shot === 'end') {
    gameState.phase = 'play';
    playFixedWords(WINNING_PLAYTHROUGH);
  }
}

function wireUpControls() {
  document.getElementById('start-button').addEventListener('click', startNewGame);
  document.getElementById('submit-button').addEventListener('click', submitCurrentWord);
  document.getElementById('skip-button').addEventListener('click', skipCurrentRound);
  document.getElementById('again-button').addEventListener('click', startNewGame);
  document.getElementById('word-input').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') submitCurrentWord();
  });
}

function bootGame() {
  wireUpControls();
  const params = new URLSearchParams(window.location.search);
  applyShotState(params.get('shot') || '');
  refreshScreen();
}

document.addEventListener('DOMContentLoaded', bootGame);
