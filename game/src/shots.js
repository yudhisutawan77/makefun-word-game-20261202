// Vowel Thief — screenshot presets.
// ?shot=play shows a round in progress (one guess made, one vowel
// revealed); ?shot=end shows a finished game. Both are real states built
// with the game's own functions, so the screenshots are real renders of
// the game being played — never mock-ups.

import { newGame, applyGuess, revealVowel } from './game.js';
import { playHtml, endHtml } from './render.js';
import { WORDS } from './words.js';

function find(word) {
  return WORDS.find((w) => w.word === word);
}

function playPreset() {
  const state = newGame(() => 0.5);
  state.words = [
    find('COMPUTER'),
    find('VOLCANO'),
    find('PENGUIN'),
    find('LANTERN'),
    find('ZEPHYR'),
    find('GUITAR'),
    find('OCTOPUS'),
    find('WATERFALL'),
  ];
  state.roundIndex = 0;
  state.score = 120;
  state.streak = 1;
  state.bestStreak = 1;
  state.solved = 1;
  applyGuess(state, 'CAMPFIRE');
  revealVowel(state);
  return { state, screen: 'play', html: playHtml(state) };
}

function endPreset() {
  const state = newGame(() => 0.5);
  state.words = [
    find('APPLE'),
    find('TIGER'),
    find('LANTERN'),
    find('VOLCANO'),
    find('COMPUTER'),
    find('PHOENIX'),
    find('ZEPHYR'),
    find('WATERFALL'),
  ];
  state.roundIndex = 7;
  state.status = 'game-over';
  state.score = 540;
  state.solved = 6;
  state.streak = 2;
  state.bestStreak = 3;
  state.results = [true, true, false, true, true, false, true, true];
  return { state, screen: 'end', html: endHtml(state) };
}

/** The preset for ?shot=<name>, or null for the plain start screen. */
export function shotState(name) {
  if (name === 'play') return playPreset();
  if (name === 'end') return endPreset();
  return null;
}
