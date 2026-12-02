// Vowel Thief — the word list.
// Every entry is one word the thief has robbed of its vowels, plus the
// single clue the player gets. Words are grouped by how hard their
// skeleton is to rebuild: short familiar words first, long rare ones last.
// All words and clues below were written for this game.

export const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export const WORDS = [
  // ---- Easy: everyday words, 5-7 letters ----
  { word: 'APPLE', clue: 'A fruit that keeps the doctor away', tier: 'easy' },
  { word: 'OCEAN', clue: 'Most of Earth is covered by it', tier: 'easy' },
  { word: 'PIANO', clue: 'It has 88 keys but opens no doors', tier: 'easy' },
  { word: 'TIGER', clue: 'A striped big cat', tier: 'easy' },
  { word: 'BRIDGE', clue: 'It lets you cross a river', tier: 'easy' },
  { word: 'CANDLE', clue: 'It melts as it lights a dark room', tier: 'easy' },
  { word: 'GUITAR', clue: 'Six strings, played with fingers or a pick', tier: 'easy' },
  { word: 'WINTER', clue: 'The coldest season of the year', tier: 'easy' },
  { word: 'PIRATE', clue: 'Sails the seas hunting for treasure', tier: 'easy' },
  { word: 'BANANA', clue: 'A yellow fruit monkeys love', tier: 'easy' },
  { word: 'CAMERA', clue: 'It captures a moment in a photo', tier: 'easy' },
  { word: 'DESERT', clue: 'A dry place of sand and little rain', tier: 'easy' },
  { word: 'ROCKET', clue: 'It blasts off into space', tier: 'easy' },
  { word: 'GARDEN', clue: 'Where flowers and vegetables grow', tier: 'easy' },
  { word: 'PENGUIN', clue: 'A flightless bird that waddles on ice', tier: 'easy' },
  { word: 'MOUNTAIN', clue: 'Climbers struggle to reach its summit', tier: 'easy' },

  // ---- Medium: longer words, trickier skeletons ----
  { word: 'COMPUTER', clue: 'A machine that follows your instructions', tier: 'medium' },
  { word: 'LANTERN', clue: 'A portable light with a handle', tier: 'medium' },
  { word: 'VOLCANO', clue: 'A mountain that can erupt with lava', tier: 'medium' },
  { word: 'HARVEST', clue: 'Farmers gather their crops at this time', tier: 'medium' },
  { word: 'COMPASS', clue: 'Its needle always points north', tier: 'medium' },
  { word: 'MYSTERY', clue: 'A puzzle nobody has solved yet', tier: 'medium' },
  { word: 'JOURNEY', clue: 'A long trip from one place to another', tier: 'medium' },
  { word: 'ECLIPSE', clue: 'When the moon hides the sun', tier: 'medium' },
  { word: 'BALLOON', clue: 'It floats up when filled with helium', tier: 'medium' },
  { word: 'TORNADO', clue: 'A spinning funnel of wind', tier: 'medium' },
  { word: 'DIAMOND', clue: 'The hardest gemstone, born under pressure', tier: 'medium' },
  { word: 'OCTOPUS', clue: 'Eight arms and three hearts', tier: 'medium' },
  { word: 'LIBRARY', clue: 'A quiet building full of books', tier: 'medium' },
  { word: 'THUNDER', clue: 'The loud sound that follows lightning', tier: 'medium' },
  { word: 'DOLPHIN', clue: 'A clever sea mammal that leaps in waves', tier: 'medium' },
  { word: 'BICYCLE', clue: 'Two wheels, pedals, and no engine', tier: 'medium' },
  { word: 'CASTLE', clue: "A king's stone fortress with towers", tier: 'medium' },

  // ---- Hard: long words, many stolen vowels ----
  { word: 'LABYRINTH', clue: 'A maze you can get lost in', tier: 'hard' },
  { word: 'QUICKSAND', clue: 'Ground that swallows what steps in it', tier: 'hard' },
  { word: 'KALEIDOSCOPE', clue: 'A tube of mirrors that turns light into patterns', tier: 'hard' },
  { word: 'PHOENIX', clue: 'A bird reborn from its own ashes', tier: 'hard' },
  { word: 'ZEPHYR', clue: 'A gentle west wind', tier: 'hard' },
  { word: 'AVALANCHE', clue: 'A wall of snow rushing down a mountain', tier: 'hard' },
  { word: 'SYMPHONY', clue: 'A long piece of music for a full orchestra', tier: 'hard' },
  { word: 'MOSQUITO', clue: 'A tiny insect whose bite itches', tier: 'hard' },
  { word: 'CROCODILE', clue: 'An armoured river hunter with a long snout', tier: 'hard' },
  { word: 'CHAMELEON', clue: 'A lizard that changes colour to hide', tier: 'hard' },
  { word: 'BOOMERANG', clue: 'Throw it and it comes back to you', tier: 'hard' },
  { word: 'SPAGHETTI', clue: 'Long thin pasta, best twirled on a fork', tier: 'hard' },
  { word: 'HURRICANE', clue: 'A storm with a calm eye at its centre', tier: 'hard' },
  { word: 'ASTRONAUT', clue: 'They walk where there is no air', tier: 'hard' },
  { word: 'NIGHTINGALE', clue: 'A small bird famous for its song at night', tier: 'hard' },
  { word: 'WATERFALL', clue: 'A river falling off a cliff', tier: 'hard' },
];

/** The thief's calling card: the word with every vowel replaced by a blank. */
export function skeletonOf(word) {
  return [...word].map((ch) => (VOWELS.has(ch) ? '' : ch));
}

/** How many vowels the thief stole from this word. */
export function stolenCount(word) {
  return [...word].filter((ch) => VOWELS.has(ch)).length;
}

/** Pick 8 words for one game: 2 easy, 3 medium, 3 hard, shuffled. */
export function pickRoundWords(random = Math.random) {
  const byTier = (tier) => WORDS.filter((w) => w.tier === tier);
  const draw = (pool, n) => {
    const copy = [...pool];
    const out = [];
    while (out.length < n && copy.length > 0) {
      out.push(copy.splice(Math.floor(random() * copy.length), 1)[0]);
    }
    return out;
  };
  const picked = [...draw(byTier('easy'), 2), ...draw(byTier('medium'), 3), ...draw(byTier('hard'), 3)];
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return picked;
}
