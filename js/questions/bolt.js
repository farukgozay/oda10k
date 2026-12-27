// Yıldırım turu: kavram havuzundan ifadeler ile her gün yeni sayılarla kurulan işlem ifadeleri dönüşümlü gelir.
import { createRng, rotate } from '../core/rng.js';
import { choose, frac, near, poly, until } from './build.js';

const T = String.raw;
const LENGTH = 60;
const FACT_MAX_CHARS = 95;
/** 90 saniyede görülebilecek ifade sayısı; bu kadarı her gün taze seçilir. */
const FRESH_FACTS = 14;
const RESERVE_SHIFT = 180;
const MAX_RETRY = 200;

const inner = (n, d) => frac(n, d).slice(1, -1);
/** Yanlış ifadede doğru değerin yakınındaki tuzak değeri seçer. */
const lie = (r, value, traps) => r.pick([...new Set(traps)].filter((x) => x !== value));
const degrees = (fn, angle) => Math[fn]((angle * Math.PI) / 180);

const ANGLES = [120, 135, 150, 210, 225, 240, 300, 315, 330];
const EXACT = [['', 1], [T`\sqrt2`, Math.SQRT2], [T`\sqrt3`, Math.sqrt(3)]].flatMap(([mark, v]) => [[mark, v], [`-${mark}`, -v]]);
/** k·√2 gibi değerin yazılışı: exactText('-√3', 4) → "-4√3" */
const exactText = (mark, k) => {
  const sign = mark.startsWith('-') ? '-' : '';
  const surd = mark.replace('-', '');
  return `${sign}${k === 1 && surd ? '' : k}${surd}`;
};

/** Her biri [sınav, konu dersi, (r, doğru mu) => metin] */
export const CLAIMS = [
  ['AYT', 'mat', (r, t) => {
    const [b, m, n, k] = [r.pick([2, 3, 5]), r.int(2, 3), r.int(2, 6), r.int(1, 5)]; const sign = r.pick([1, -1]);
    const [x, y] = t ? [n, m] : m === n ? [n + 1, m] : [m, n];
    return T`$\log_{${b ** m}}${b ** n}${sign > 0 ? '+' : '-'}\log_{${b}}${b ** k}$ işleminin sonucu $${inner(x + sign * k * y, y)}$`;
  }],
  ['AYT', 'mat', (r, t) => {
    const [a, b, k] = [r.int(1, 4), r.pick([-5, -4, -3, 2, 3, 5]), r.pick([-2, -1, 2, 3])]; const v = 3 * a * k * k + 2 * b * k;
    return `$f(x)=${poly([a, b, 0, 0])}$ ise $f'(${k})=${t ? v : lie(r, v, [a * k ** 3 + b * k * k, 3 * a * k * k + b * k, -v, v + 2 * k])}$`;
  }],
  ['AYT', 'mat', (r, t) => {
    const [k, a, c] = [r.int(1, 4), r.int(1, 4), r.int(1, 6)]; const v = k * a ** 3 + c * a;
    return T`$\int_0^{${a}}(${3 * k}x^2+${c})\,dx=${t ? v : lie(r, v, [3 * k * a * a + c, v + c, k * a ** 3 + c, 3 * v])}$`;
  }],
  ['AYT', 'mat', (r, t) => {
    const [fn, angle, k] = [r.pick(['sin', 'cos']), r.pick(ANGLES), r.int(1, 9)]; const isRight = ([, v]) => near(v / 2, degrees(fn, angle));
    const [mark] = t ? EXACT.find(isRight) : r.pick(EXACT.filter((x) => !isRight(x)));
    return `$${2 * k}\\${fn}${angle}^\\circ=${exactText(mark, k)}$`;
  }],
  ['AYT', 'mat', (r, t) => {
    const [a, b] = [r.int(2, 19), r.int(2, 19)]; const v = t ? [a, b] : a === b ? [a + 1, b] : [b, a];
    return T`$\lim_{x\to0}\frac{\sin ${a}x}{\tan ${b}x}=${inner(...v)}$`;
  }],
  ['AYT', 'mat', (r, t) => {
    const [s, p] = until(() => [r.int(3, 14), r.int(-7, 12)], ([x, y]) => y !== 0 && x * x > 4 * y); const v = s * s - 2 * p;
    return `$${poly([1, -s, p])}=0$ denkleminin kökleri için $x_1^2+x_2^2=${t ? v : lie(r, v, [s * s, s * s + 2 * p, s * s - p, s * s - 4 * p])}$`;
  }],
  ['AYT', 'mat', (r, t) => {
    const [a, d, n] = [r.int(1, 9), r.int(2, 9), r.int(8, 25)]; const v = a + (n - 1) * d;
    return `$a_1=${a}$, ortak farkı $${d}$ olan aritmetik dizide $a_{${n}}=${t ? v : lie(r, v, [a + n * d, v - d, n * d, v + a])}$`;
  }],
  ['TYT', 'mat', (r, t) => {
    const [m, k] = [10 * r.int(3, 15), r.int(1, 9)]; const v = m * m - k * k;
    return T`$${m - k}\cdot${m + k}=${t ? v : lie(r, v, [v + 2 * k * k, v - 10, v + 10, v + k])}$`;
  }],
  ['TYT', 'mat', (r, t) => {
    const [a, b, p] = [r.int(1, 9), r.int(1, 6), r.pick([3, 5, 7])]; const v = (a + 1) * (b + 1);
    return T`$2^{${a}}\cdot${p}^{${b}}$ sayısının $${t ? v : lie(r, v, [a * b, v + 2, 2 * v, a + b, v - 1])}$ tane pozitif böleni vardır.`;
  }],
  ['TYT', 'mat', (r, t) => {
    const [n, m] = [r.int(6, 15), r.int(4, 12)]; const v = choose(n, 2) + choose(m, 3);
    return T`$\binom{${n}}{2}+\binom{${m}}{3}=${t ? v : lie(r, v, [v + n, v - m, v + choose(n, 2), v + 10, v - 2])}$`;
  }],
  ['TYT', 'mat', (r, t) => {
    const p = 5 * r.int(2, 10); const loss = (p * p) / 100; const text = (x) => String(x).replace('.', ',');
    const price = 20 * r.int(5, 60);
    return `${price} TL'lik ürüne önce %${p} zam, sonra %${p} indirim yapılırsa ${t ? `fiyat %${text(loss)} azalır` : r.pick(['fiyat değişmez', `fiyat %${text(loss)} artar`, `fiyat %${p} azalır`])}.`;
  }],
  ['TYT', 'mat', (r, t) => {
    const [d, k] = [r.pick([7, 9, 11, 13, 17]), r.int(24, 99)];
    return `$${d * k + (t ? 0 : r.int(1, d - 1))}$ sayısı $${d}$ ile tam bölünür.`;
  }],
  ['TYT', 'mat', (r, t) => {
    const [a, n] = [r.pick([2, 3, 7, 8]), r.int(15, 99)]; let v = 1; for (let i = 0; i < n; i += 1) v = (v * a) % 10;
    return `$${a}^{${n}}$ sayısının birler basamağı $${t ? v : lie(r, v, [2, 4, 6, 8, 1, 3, 9, 7].filter((x) => x % 2 === a % 2))}$ olur.`;
  }],
  ['TYT', 'geo', (r, t) => {
    const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]); const side = r.int(2, 20); const v = (n * (n - 3)) / 2;
    return `Kenar uzunluğu ${side} br olan düzgün ${n}-genin ${t ? v : lie(r, v, [n * (n - 3), (n * (n - 1)) / 2, v + n, n - 3])} köşegeni vardır.`;
  }],
  ['TYT', 'geo', (r, t) => {
    const [x, y, z] = r.pick([[8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [5, 12, 13], [12, 35, 37], [11, 60, 61], [16, 63, 65], [28, 45, 53]]); const k = r.int(1, 15);
    return `Dik kenarları $${x * k}$ ve $${y * k}$ olan üçgenin hipotenüsü $${t ? z * k : lie(r, z * k, [z * k + 1, z * k - 1, z * k + 2])}$ olur.`;
  }],
];

const claims = [];
const seenClaims = new Set();
/** Sezonun n. işlem ifadesi; önceki ifadelerle aynı metin çıkmaz. */
function claimAt(n) {
  while (claims.length <= n) {
    const i = claims.length;
    let made;
    for (let retry = 0; retry < MAX_RETRY; retry += 1) {
      const r = createRng(`iddia:${i}:${retry}`);
      const [exam, subject, write] = rotate(CLAIMS, 'iddia', i);
      const truth = r.int(0, 1) === 1;
      made = { exam, subject, text: write(r, truth), truth };
      if (!seenClaims.has(made.text)) break;
    }
    seenClaims.add(made.text);
    claims.push(made);
  }
  return claims[n];
}

/** @param {{exam: string, topic: string, items: {text: string, truth: boolean}[]}[]} pools */
export function boltFacts(pools) {
  return pools.flatMap((p) => p.items.filter((x) => x.text.length <= FACT_MAX_CHARS)
    .map(({ text, truth }) => ({ exam: p.exam, subject: p.topic.split('.')[0], text, truth })));
}

function dailyFacts(facts, day) {
  // Deste hiç yeniden karılmaz: bir ifade ancak bütün deste dönünce geri gelir.
  const deck = createRng('kavram').shuffle(facts);
  return Array.from({ length: LENGTH / 2 }, (_, i) =>
    deck[(day * FRESH_FACTS + i + (i < FRESH_FACTS ? 0 : RESERVE_SHIFT)) % deck.length]);
}

/** @returns {{exam: string, subject: string, text: string, truth: boolean}[]} */
export function boltList(facts, day) {
  return dailyFacts(facts, day).flatMap((fact, i) => [fact, claimAt((day * LENGTH) / 2 + i)]);
}
