// Günün soruları: tarih → sıra numarası → soru. Aynı gün herkese aynı, sezon boyunca tekrarsız.
import { SEASON } from '../config.js';
import { createRng, rotate } from '../core/rng.js';
import { diffDays } from '../core/time.js';
import { buildAt } from './build.js';
import { BIOLOGY } from './biology.js';
import { boltFacts, boltList } from './bolt.js';
import { BOSSES } from './boss.js';
import { CHEMISTRY } from './chemistry.js';
import { AYT_MATH } from './math-ayt.js';
import { TYT_GEOMETRY, TYT_MATH } from './math-tyt.js';
import { PHYSICS } from './physics.js';
import { parseFacts, premiseGenerator } from './premise.js';
import { TURKISH } from './turkish.js';
import { BIOLOGY_FACTS } from './facts/biology.js';
import { CHEMISTRY_FACTS } from './facts/chemistry.js';
import { PHYSICS_FACTS } from './facts/physics.js';
import { SOCIAL_FACTS } from './facts/social.js';

/** @typedef {{exam: 'TYT'|'AYT', topic: string, diff: number, q: string, opts: string[], ans: number, why: string}} Question */

const isGeometry = (g) => g.topic.startsWith('geo.');
const pools = (list) => list.map(parseFacts);
const FACTS = { bio: pools(BIOLOGY_FACTS), kim: pools(CHEMISTRY_FACTS), fiz: pools(PHYSICS_FACTS), sos: pools(SOCIAL_FACTS) };
export const FACT_POOLS = Object.values(FACTS).flat();
const BOLT_FACTS = boltFacts(FACT_POOLS);

/** Sıra adı → üretici listesi. Listeye yeni üretici eklemek sonraki günlerin sorularını değiştirir. */
const LISTS = {
  ayt: AYT_MATH.filter((g) => !isGeometry(g)),
  tyt: TYT_MATH,
  geo: [...TYT_GEOMETRY, ...AYT_MATH.filter(isGeometry)],
  fiz: PHYSICS, kim: CHEMISTRY, bio: BIOLOGY, boss: BOSSES, tr: TURKISH,
  fizK: FACTS.fiz.map(premiseGenerator), kimK: FACTS.kim.map(premiseGenerator),
  bioK: FACTS.bio.map(premiseGenerator), sosK: FACTS.sos.map(premiseGenerator),
};

const PRESEASON_START = 180;
const PRESEASON_CYCLE = 40;
/** Sezonun kaçıncı günü; sezon öncesi (demo geçmişi) ayrı bir aralık kullanır. */
function dayNumber(date) {
  const day = diffDays(SEASON.start, date);
  return day >= 0 ? day : PRESEASON_START + (-day % PRESEASON_CYCLE);
}

/** Listenin sıradaki sorusu: önce her üretici birer kez, sonra yeni turda yeni sayılarla. */
function pickQuestion(name, position) {
  const list = LISTS[name];
  const generator = rotate(list, name, position);
  return buildAt(generator, `${name}:${list.indexOf(generator)}`, Math.floor(position / list.length));
}

const cache = new Map();
function remember(key, make) {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
}

function makeQuiz(day) {
  const half = Math.floor(day / 2);
  const isOdd = day % 2 === 1;
  const physics = day + half;
  // Kavram sorusu sorulan önceki günler: üçe bölünmeyen günler + çift günler
  const biology = day - Math.ceil(day / 3) + Math.ceil(day / 2);
  const isBioMath = day % 3 === 0;
  const questions = [
    pickQuestion('ayt', day * 2), pickQuestion('ayt', day * 2 + 1), pickQuestion('tyt', day), pickQuestion('geo', day),
    pickQuestion('fiz', physics), isOdd ? pickQuestion('fiz', physics + 1) : pickQuestion('fizK', half),
    pickQuestion('kim', day), isOdd ? pickQuestion('kimK', half) : pickQuestion('bioK', biology),
    isBioMath ? pickQuestion('bio', day / 3) : pickQuestion('bioK', biology + (isOdd ? 0 : 1)),
    isOdd ? pickQuestion('tr', half) : pickQuestion('sosK', half),
  ];
  return createRng(`sıra:${day}`).shuffle(questions).sort((a, b) => a.diff - b.diff);
}

/** Günün 10 sorusu. @param {string} date @returns {Question[]} */
export const dailyQuiz = (date) => remember(`quiz:${date}`, () => makeQuiz(dayNumber(date)));

/** @param {string} date @returns {Question} */
export const dailyBoss = (date) => pickQuestion('boss', dayNumber(date));

/** @returns {{exam: string, subject: string, text: string, truth: boolean}[]} */
export const dailyBolt = (date) => remember(`bolt:${date}`, () => boltList(BOLT_FACTS, dayNumber(date)));

export const ALL_GENERATORS = [...AYT_MATH, ...TYT_MATH, ...TYT_GEOMETRY, ...PHYSICS, ...CHEMISTRY, ...BIOLOGY, ...BOSSES];
export const WRITTEN_GENERATORS = [...TURKISH, ...LISTS.fizK, ...LISTS.kimK, ...LISTS.bioK, ...LISTS.sosK];
