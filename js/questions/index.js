import { SEASON } from '../config.js';
import { createRng, rotate } from '../core/rng.js';
import { diffDays } from '../core/time.js';
import { build } from './build.js';
import { BOSS_MATH, MATH } from './math.js';
import { BIOLOGY, BOSS_SCIENCE, CHEMISTRY, PHYSICS } from './science.js';
import { BIO_BANK, CHEM_BANK, PHYS_BANK } from './bank-fen.js';
import { SOCIAL_BANK, TURKISH_BANK } from './bank-sozel.js';
import { mentalMath, STATEMENTS } from './statements.js';

const ONLY_MATH = MATH.filter((g) => g.topic.startsWith('mat.'));
const ONLY_GEO = MATH.filter((g) => g.topic.startsWith('geo.'));
const BOSSES = [...BOSS_MATH, ...BOSS_SCIENCE];
const BOLT_LENGTH = 60;

const dayNumber = (date) => Math.max(0, diffDays(SEASON.start, date) + 60);

function fromBank([topic, diff, q, choices, why], r) {
  const opts = r.shuffle(choices);
  return { topic, diff, q, opts, ans: opts.indexOf(choices[0]), why };
}

/**
 * Günün 10 sorusu; aynı tarihte herkes için aynıdır.
 * @param {string} date
 * @returns {{topic: string, diff: number, q: string, opts: string[], ans: number, why: string}[]}
 */
export function dailyQuiz(date) {
  const day = dayNumber(date);
  const r = createRng(`quiz:${date}`);
  const make = (list, name, position) => build(r, rotate(list, name, position));
  const bank = (list, name, position) => fromBank(rotate(list, name, position), r);
  const odd = day % 2 === 1;
  const half = Math.floor(day / 2);
  const questions = [
    make(ONLY_MATH, 'mat', day * 3), make(ONLY_MATH, 'mat', day * 3 + 1), make(ONLY_MATH, 'mat', day * 3 + 2),
    make(ONLY_GEO, 'geo', day),
    make(PHYSICS, 'fiz', day),
    odd ? bank(PHYS_BANK, 'fizb', half) : make(PHYSICS, 'fiz2', half),
    odd ? make(CHEMISTRY, 'kim', half) : bank(CHEM_BANK, 'kimb', half),
    bank(BIO_BANK, 'biob', day),
    odd ? make(BIOLOGY, 'bio', half) : make(CHEMISTRY, 'kim2', half),
    odd ? bank(TURKISH_BANK, 'tr', half) : bank(SOCIAL_BANK, 'sos', half),
  ];
  // Kolaydan zora sıralamak ilk dakikada morali bozmaz.
  return r.shuffle(questions).sort((a, b) => a.diff - b.diff);
}

export const dailyBoss = (date) =>
  build(createRng(`boss:${date}`), rotate(BOSSES, 'boss', dayNumber(date)));

/** @returns {{text: string, truth: boolean}[]} 60 saniyelik tur için ifade listesi */
export function dailyBolt(date) {
  const r = createRng(`bolt:${date}`);
  const facts = r.shuffle(STATEMENTS);
  return Array.from({ length: BOLT_LENGTH }, (_, i) => (i % 3 === 2 ? mentalMath(r) : facts[i]))
    .map(([text, truth]) => ({ text, truth }));
}

export const ALL_GENERATORS = [...MATH, ...PHYSICS, ...CHEMISTRY, ...BIOLOGY, ...BOSSES];
export const ALL_BANKS = [...BIO_BANK, ...CHEM_BANK, ...PHYS_BANK, ...TURKISH_BANK, ...SOCIAL_BANK];
