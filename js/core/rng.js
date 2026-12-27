// Tohumlu rastgelelik: aynı gün herkes aynı soruları görür, sunucu gerekmez.

function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * @param {string} seed
 * @returns {{next: () => number, int: (a: number, b: number) => number, pick: <T>(xs: T[]) => T, shuffle: <T>(xs: T[]) => T[]}}
 */
export function createRng(seed) {
  let state = hashSeed(seed);
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (a, b) => a + Math.floor(next() * (b - a + 1));
  const pick = (xs) => xs[int(0, xs.length - 1)];
  const shuffle = (xs) => {
    const out = [...xs];
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = int(0, i);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  return { next, int, pick, shuffle };
}

const decks = new WeakMap();
function deckOf(list, seed) {
  const known = decks.get(list) ?? new Map();
  decks.set(list, known);
  if (!known.has(seed)) known.set(seed, createRng(seed).shuffle(list));
  return known.get(seed);
}

/**
 * Listeden gün sırasına göre seçer; liste bitmeden aynı öğe tekrar gelmez.
 * @template T
 * @param {T[]} list @param {string} name @param {number} position
 * @returns {T}
 */
export function rotate(list, name, position) {
  const cycle = Math.floor(position / list.length);
  return deckOf(list, `${name}:${cycle}`)[position % list.length];
}
