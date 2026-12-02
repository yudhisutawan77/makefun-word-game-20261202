![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)
![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yudhisutawan77/makefun-word-game-20261202/rank.svg)
![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yudhisutawan77/makefun-word-game-20261202/reward.svg)

# Vowel Thief — a word game

An entry for the [make.fun bounty "Build a Word Game People Want to Play"](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

**The twist, in one sentence:** somebody stole every vowel from the word — rebuild it from its consonant skeleton and one clue, before your three guesses run out.

## How to play

1. **Read the clue** and the consonant skeleton. The vowels are gone: `C _ M P _ T _ R`.
2. **Type the whole word** and press GUESS (keyboard or the on-screen keys). You get 3 guesses per word.
3. **Read the colours:** green = right letter, right place · amber = in the word, wrong place · grey = not in the word.
4. **Stuck?** Reveal a stolen vowel for 15 points — or risk a guess.

## Scoring

- 8 words per game: 2 easy, 3 medium, 3 hard, drawn from a list of 49.
- Solve on the 1st guess: 100 points · 2nd: 70 · 3rd: 40.
- Each revealed vowel costs 15 points; each consecutive solve adds a +10 streak bonus.

## Run it

No build step, no network. Serve `game/` with any static server and open `index.html`:

```
node serve.ts   # then open http://localhost:8080
```

`main.ts` (Node 22, standard library only) hands the game in: it copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

## Files

- `game/index.html`, `game/style.css` — the page and its look.
- `game/src/main.js` — wiring: screens, keyboard, mouse.
- `game/src/game.js` — the rules: guesses, scoring, vowel reveals.
- `game/src/render.js` — the three screens: start, play, end.
- `game/src/words.js` — the 49 words and their clues.
- `game/src/shots.js` — the `?shot=` presets the screenshots were taken from.
- `screenshots/` — 3 real renders of the game: the start screen, a round in progress, the end of a game.
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit.
