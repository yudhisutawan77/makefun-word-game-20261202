// Vowel Thief — everything the player sees, as HTML strings.
// Three screens: the start screen (rules + the twist), the play screen
// (clue, skeleton, guesses, feedback) and the end screen (final score).
// Colours are the feedback language: green = right letter, right place;
// amber = in the word, wrong place; grey = not in the word at all.

import { skeletonOf } from './words.js';
import { GUESSES_PER_WORD, REVEAL_COST, guessesLeft, vowelsLeft } from './game.js';

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

function tile(ch, kind) {
  const shown = ch === '' ? '&nbsp;' : ch;
  return `<span class="tile ${kind}">${shown}</span>`;
}

/** The skeleton row: consonants shown, stolen vowels blank, revealed vowels purple. */
export function skeletonHtml(state) {
  const word = state.words[state.roundIndex].word;
  const skel = skeletonOf(word);
  return `<div class="tiles" aria-label="Word skeleton">${skel
    .map((ch, i) => {
      if (ch !== '') return tile(ch, 'given');
      if (state.revealed.has(i)) return tile(word[i], 'recovered');
      return tile('', 'stolen');
    })
    .join('')}</div>`;
}

/** One past guess, coloured letter by letter. */
function guessRowHtml(guess) {
  return `<div class="tiles guess-row">${[...guess.text]
    .map((ch, i) => tile(ch, guess.marks[i]))
    .join('')}</div>`;
}

function keyboardHtml() {
  return `<div class="keyboard">${KEY_ROWS.map(
    (row) => `<div class="key-row">${[...row]
      .map((ch) => `<button type="button" class="key" data-key="${ch}">${ch}</button>`)
      .join('')}</div>`,
  ).join('')}<div class="key-row"><button type="button" class="key wide" data-key="BACK">⌫</button><button type="button" class="key wide" data-key="ENTER">GUESS ↵</button></div></div>`;
}

// ---- Start screen: the rules and the twist, all on one screen ----

export function startHtml() {
  return `
  <section class="card start">
    <p class="kicker">A WORD GAME WITH A TWIST</p>
    <h1>VOWEL<br>THIEF</h1>
    <p class="tagline">Somebody stole every vowel from the word.<br>Steal it back — one guess at a time.</p>
    <div class="demo-tiles"><span class="tile given">C</span><span class="tile stolen">&nbsp;</span><span class="tile given">M</span><span class="tile given">P</span><span class="tile stolen">&nbsp;</span><span class="tile given">T</span><span class="tile stolen">&nbsp;</span><span class="tile given">R</span></div>
    <p class="demo-caption">C _ M P _ T _ R &nbsp;→&nbsp; <b>COMPUTER</b></p>
    <ol class="howto">
      <li><b>Read the clue</b> and the consonant skeleton — the vowels are gone.</li>
      <li><b>Type the whole word</b> and press GUESS. You get ${GUESSES_PER_WORD} guesses per word.</li>
      <li><b>Read the colours:</b> <span class="sw hit">green</span> = right letter, right place · <span class="sw near">amber</span> = in the word, wrong place · <span class="sw miss">grey</span> = not in the word.</li>
      <li><b>Stuck?</b> Reveal a stolen vowel for ${REVEAL_COST} points — or risk a guess.</li>
    </ol>
    <p class="meta">8 words · 2 easy, 3 medium, 3 hard · 100 points for a first-guess solve · streaks pay +10</p>
    <button type="button" class="big-btn" id="start-btn">▶&nbsp; Start playing</button>
    <p class="hint">Keyboard or mouse — type letters, Enter to guess, Backspace to fix.</p>
  </section>`;
}

// ---- Play screen ----

export function playHtml(state) {
  const entry = state.words[state.roundIndex];
  const left = guessesLeft(state);
  const canReveal = state.status === 'playing' && vowelsLeft(state) > 0;
  const message = state.status === 'round-over'
    ? (state.lastResult === 'solved'
      ? `🎉 You got it — ${entry.word}! ${entry.clue}`
      : `😖 Out of guesses — the word was ${entry.word}.`)
    : `Guesses left: ${left} · Stolen vowels still hidden: ${vowelsLeft(state)}`;
  return `
  <section class="card play">
    <header class="topbar">
      <span class="brand">🕵️ VOWEL THIEF</span>
      <span class="pill">Word ${state.roundIndex + 1} / ${state.words.length}</span>
      <span class="pill score">★ ${state.score}</span>
      <span class="pill">🔥 streak ${state.streak}</span>
    </header>
    <p class="tier">Difficulty: <b>${entry.tier}</b></p>
    <p class="clue">“${entry.clue}”</p>
    ${skeletonHtml(state)}
    <div class="history">${state.guesses.map(guessRowHtml).join('')}</div>
    <p class="message" id="message">${message}</p>
    ${state.status === 'playing' ? `
      <div class="input-row">
        <input id="guess-input" type="text" autocomplete="off" autocapitalize="characters"
          maxlength="${entry.word.length}" placeholder="${'·'.repeat(entry.word.length)}"
          aria-label="Your guess, ${entry.word.length} letters">
        <button type="button" class="big-btn small" id="guess-btn">GUESS</button>
      </div>
      ${keyboardHtml()}
      <button type="button" class="reveal-btn" id="reveal-btn" ${canReveal ? '' : 'disabled'}>
        🔍 Reveal a stolen vowel (−${REVEAL_COST} pts)${canReveal ? '' : ' — none left'}
      </button>` : `
      <button type="button" class="big-btn" id="next-btn">
        ${state.roundIndex + 1 >= state.words.length ? 'See my final score 🏆' : 'Next word →'}
      </button>`}
  </section>`;
}

// ---- End screen ----

export function endHtml(state) {
  const rows = state.words.map((entry, i) => {
    const won = state.results[i];
    const mark = won === true
      ? '<span class="end-mark yes">✓ solved</span>'
      : won === false
        ? '<span class="end-mark no">✗ missed</span>'
        : '';
    return `<li><span class="end-word">${entry.word}</span><span class="end-clue">${entry.clue}</span>${mark}</li>`;
  }).join('');
  const verdict = state.solved === state.words.length
    ? '🏆 Perfect heist — every vowel recovered!'
    : state.solved >= 6
      ? '🥇 Master thief — the vowels never stood a chance.'
      : state.solved >= 4
        ? '🥈 Good haul — a few vowels got away.'
        : '🕵️ The thief escaped this time — try again!';
  return `
  <section class="card end">
    <p class="kicker">THE HEIST IS OVER</p>
    <h1>${state.score} <span class="pts">points</span></h1>
    <p class="tagline">${verdict}</p>
    <p class="meta">Words solved: <b>${state.solved} / ${state.words.length}</b> · Best streak: <b>${state.bestStreak}</b></p>
    <ul class="recap">${rows}</ul>
    <button type="button" class="big-btn" id="again-btn">↻&nbsp; Play again</button>
    <p class="hint">Same thief, new words — 8 fresh words every game.</p>
  </section>`;
}
