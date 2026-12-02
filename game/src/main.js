// Vowel Thief — the wiring: screens, keyboard, mouse, and the ?shot=
// presets the screenshots are taken from (real states of the real game).
import { newGame, applyGuess, revealVowel, nextRound } from './game.js';
import { startHtml, playHtml, endHtml } from './render.js';
import { shotState } from './shots.js';

const app = document.getElementById('app');
let state = null;
let screen = 'start'; // 'start' | 'play' | 'end'

function show(html) {
  app.innerHTML = html;
}

function showPlay() {
  screen = 'play';
  show(playHtml(state));
  const input = document.getElementById('guess-input');
  if (input) input.focus();
}

function currentInput() {
  const input = document.getElementById('guess-input');
  return input ? input.value.toUpperCase().replace(/[^A-Z]/g, '') : '';
}

function submitGuess() {
  if (!state || screen !== 'play' || state.status !== 'playing') return;
  const guess = currentInput();
  const result = applyGuess(state, guess);
  if (!result.ok) {
    const msg = document.getElementById('message');
    if (msg) msg.textContent = `⚠️ ${result.problem}`;
    return;
  }
  showPlay();
  if (state.status === 'round-over') {
    const next = document.getElementById('next-btn');
    if (next) next.focus();
  }
}

function pressKey(key) {
  const input = document.getElementById('guess-input');
  if (!input) return;
  if (key === 'BACK') {
    input.value = input.value.slice(0, -1);
  } else if (key === 'ENTER') {
    submitGuess();
    return;
  } else if (/^[A-Z]$/.test(key) && input.value.length < input.maxLength) {
    input.value += key;
  }
  input.focus();
}

app.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.id === 'start-btn') {
    state = newGame();
    showPlay();
  } else if (target.id === 'guess-btn') {
    submitGuess();
  } else if (target.id === 'reveal-btn') {
    if (state && revealVowel(state) !== null) showPlay();
  } else if (target.id === 'next-btn') {
    if (state && !nextRound(state)) {
      screen = 'end';
      show(endHtml(state));
    } else {
      showPlay();
    }
  } else if (target.id === 'again-btn') {
    state = newGame();
    showPlay();
  } else if (target.dataset.key) {
    pressKey(target.dataset.key);
  }
});

document.addEventListener('keydown', (event) => {
  if (screen !== 'play' || !state || state.status !== 'playing') return;
  if (event.key === 'Enter') {
    event.preventDefault();
    submitGuess();
  } else if (event.key === 'Backspace') {
    pressKey('BACK');
  } else if (/^[a-zA-Z]$/.test(event.key)) {
    pressKey(event.key.toUpperCase());
  }
});

// Screenshot presets: ?shot=start|play|end — the game in a real state,
// used only to take the entry's screenshots.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot === 'play' || shot === 'end') {
  const preset = shotState(shot);
  state = preset.state;
  screen = preset.screen;
  show(preset.html);
} else {
  show(startHtml());
}
