function escapeHtmlText(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderLetterBank(state, onLetterClick) {
  const grid = document.getElementById('bank-grid');
  grid.innerHTML = '';
  for (const letter of ALPHABET) {
    const left = state.bank[letter] || 0;
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile' + (VOWEL_SET.has(letter) ? ' vowel' : '') + (left === 0 ? ' spent' : '');
    tile.disabled = left === 0 || state.phase !== 'play';
    tile.innerHTML = '<span class="tile-letter">' + letter + '</span><span class="tile-meta">' +
      LETTER_VALUES[letter] + ' pts &middot; ' + left + ' left</span>';
    tile.addEventListener('click', function () { onLetterClick(letter); });
    grid.appendChild(tile);
  }
}

function renderContractCard(state) {
  const el = document.getElementById('contract-card');
  if (state.phase === 'end') {
    el.innerHTML = '<div class="contract-kicker">Game over</div><div class="contract-text">All 10 contracts settled.</div>';
    return;
  }
  const contract = CONTRACTS[state.round - 1];
  el.innerHTML = '<div class="contract-kicker">Round ' + state.round + ' of ' + TOTAL_ROUNDS +
    ' &middot; contract</div><div class="contract-text">' + escapeHtmlText(contract.label) + '</div>' +
    '<div class="contract-note">Vowel rent this round: ' + state.round + ' per vowel. Contract bonus: +' + CONTRACT_BONUS + '.</div>';
}

function renderScoreStrip(state) {
  const el = document.getElementById('score-strip');
  el.innerHTML = '<span>Score <strong>' + state.score + '</strong> / ' + WIN_TARGET + ' to win</span>' +
    '<span>Round <strong>' + Math.min(state.round, TOTAL_ROUNDS) + '</strong> / ' + TOTAL_ROUNDS + '</span>' +
    '<span>Letters left <strong>' + bankUsesLeft(state.bank) + '</strong></span>';
}

function renderFeedbackPanel(state) {
  const el = document.getElementById('feedback');
  if (!state.lastLines || state.lastLines.length === 0) {
    el.innerHTML = '<div class="feedback-title">Feedback</div><p class="feedback-empty">Play a word and every check and scoring line shows here.</p>';
    return;
  }
  let html = '<div class="feedback-title">' + escapeHtmlText(state.lastTitle) + '</div><ul class="feedback-lines">';
  for (const line of state.lastLines) {
    html += '<li class="' + (line.ok ? 'ok' : 'bad') + '">' + (line.ok ? '&#10003; ' : '&#10007; ') + escapeHtmlText(line.text) + '</li>';
  }
  html += '</ul>';
  el.innerHTML = html;
}

function renderPlayedWords(state) {
  const el = document.getElementById('played-words');
  if (state.played.length === 0) {
    el.innerHTML = '<span class="played-empty">No words played yet.</span>';
    return;
  }
  el.innerHTML = state.played.map(function (entry) {
    return '<span class="played-chip">' + escapeHtmlText(entry.word) + ' <b>' + entry.total + '</b></span>';
  }).join(' ');
}

function renderEndScreen(state) {
  const panel = document.getElementById('end-panel');
  if (state.phase !== 'end') {
    panel.style.display = 'none';
    return;
  }
  panel.style.display = 'block';
  const won = state.score >= WIN_TARGET;
  const best = state.played.reduce(function (top, entry) {
    return (!top || entry.total > top.total) ? entry : top;
  }, null);
  const left = lettersLeftInBank(state.bank);
  document.getElementById('end-title').textContent = won ? 'You beat the alphabet!' : 'The alphabet wins this time.';
  document.getElementById('end-detail').innerHTML =
    '<p>Final score: <strong>' + state.score + '</strong> (target ' + WIN_TARGET + ')</p>' +
    '<p>Best word: <strong>' + (best ? escapeHtmlText(best.word) + ' (' + best.total + ' points)' : 'none') + '</strong></p>' +
    '<p>Letters left unspent: <strong>' + bankUsesLeft(state.bank) + '</strong>' +
    (left.length ? ' (' + escapeHtmlText(left.join(', ')) + ')' : '') + '</p>';
}

function renderWholeGame(state, onLetterClick) {
  document.body.className = state.phase === 'end' ? 'phase-end' : '';
  renderScoreStrip(state);
  renderContractCard(state);
  renderLetterBank(state, onLetterClick);
  renderFeedbackPanel(state);
  renderPlayedWords(state);
  renderEndScreen(state);
  const startPanel = document.getElementById('start-panel');
  startPanel.style.display = state.phase === 'start' ? 'block' : 'none';
  const playPanel = document.getElementById('play-panel');
  playPanel.style.display = state.phase === 'start' ? 'none' : 'block';
}
