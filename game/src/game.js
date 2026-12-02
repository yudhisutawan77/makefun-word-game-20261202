// Vowel Thief — the rules, kept apart from anything on screen.
// One game is 8 rounds. Each round the thief shows a word with every vowel
// stolen (its consonant skeleton) and one clue. The player has 3 guesses.
// A guess is scored letter by letter, Wordle-style: a letter in the right
// place is "hit", a letter in the word but in the wrong place is "near",
// anything else is "miss". Revealing one stolen vowel costs 15 points.

import { VOWELS, pickRoundWords } from './words.js';

export const GUESSES_PER_WORD = 3;
export const REVEAL_COST = 15;
export const POINTS_BY_GUESS = [100, 70, 40];
export const STREAK_BONUS = 10;

/** Score one letter of a guess against the target, Wordle-style. */
export function scoreGuess(guess, target) {
  const marks = new Array(target.length).fill('miss');
  const remaining = {};
  for (let i = 0; i < target.length; i++) {
    if (guess[i] === target[i]) {
      marks[i] = 'hit';
    } else {
      remaining[target[i]] = (remaining[target[i]] || 0) + 1;
    }
  }
  for (let i = 0; i < target.length; i++) {
    if (marks[i] === 'hit') continue;
    const ch = guess[i];
    if (remaining[ch] > 0) {
      marks[i] = 'near';
      remaining[ch]--;
    }
  }
  return marks;
}

/** A fresh game: 8 words, score 0, round 0. */
export function newGame(random = Math.random) {
  return {
    words: pickRoundWords(random),
    roundIndex: 0,
    score: 0,
    solved: 0,
    streak: 0,
    bestStreak: 0,
    guesses: [],
    revealed: new Set(),
    results: [], // one true/false per finished round, in order
    status: 'playing', // 'playing' | 'round-over' | 'game-over'
    lastResult: null, // 'solved' | 'failed' | null
  };
}

export function currentWord(state) {
  return state.words[state.roundIndex];
}

export function targetOf(state) {
  return currentWord(state).word;
}

/** Is this guess even allowed? Letters only, exactly the target's length. */
export function guessProblem(state, guess) {
  const target = targetOf(state);
  if (state.status !== 'playing') return 'This round is over.';
  if (guess.length !== target.length) return `The word has ${target.length} letters.`;
  if (!/^[A-Z]+$/.test(guess)) return 'Letters only, please.';
  return null;
}

/** Apply one guess. Returns { ok, problem } — the state is updated in place. */
export function applyGuess(state, guess) {
  const problem = guessProblem(state, guess);
  if (problem) return { ok: false, problem };
  const target = targetOf(state);
  const marks = scoreGuess(guess, target);
  state.guesses.push({ text: guess, marks });
  if (guess === target) {
    const guessNumber = state.guesses.length;
    const base = POINTS_BY_GUESS[guessNumber - 1];
    const revealPenalty = state.revealed.size * REVEAL_COST;
    const streakBonus = state.streak * STREAK_BONUS;
    state.score += Math.max(0, base - revealPenalty + streakBonus);
    state.solved++;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.results.push(true);
    state.status = 'round-over';
    state.lastResult = 'solved';
    return { ok: true, solved: true, marks };
  }
  if (state.guesses.length >= GUESSES_PER_WORD) {
    state.streak = 0;
    state.results.push(false);
    state.status = 'round-over';
    state.lastResult = 'failed';
    return { ok: true, solved: false, marks };
  }
  return { ok: true, solved: false, marks };
}

/** Reveal one stolen vowel, left to right. Costs points at solve time. */
export function revealVowel(state) {
  if (state.status !== 'playing') return null;
  const target = targetOf(state);
  for (let i = 0; i < target.length; i++) {
    if (VOWELS.has(target[i]) && !state.revealed.has(i)) {
      state.revealed.add(i);
      return i;
    }
  }
  return null;
}

export function vowelsLeft(state) {
  const target = targetOf(state);
  let left = 0;
  for (let i = 0; i < target.length; i++) {
    if (VOWELS.has(target[i]) && !state.revealed.has(i)) left++;
  }
  return left;
}

/** Move to the next round, or end the game after the last word. */
export function nextRound(state) {
  if (state.roundIndex + 1 >= state.words.length) {
    state.status = 'game-over';
    return false;
  }
  state.roundIndex++;
  state.guesses = [];
  state.revealed = new Set();
  state.status = 'playing';
  state.lastResult = null;
  return true;
}

export function guessesLeft(state) {
  return GUESSES_PER_WORD - state.guesses.length;
}
