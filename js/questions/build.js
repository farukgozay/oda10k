// Soru üreticilerinin ortak araçları ve şık oluşturucu.
import { createRng } from '../core/rng.js';

const EPS = 1e-6;
const MAX_TRIES = 5000;
const MAX_FILL = 60;

export const near = (a, b, eps = EPS) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
export const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const brute = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export const choose = (n, k) =>
  (k < 0 || k > n ? 0 : Math.round(brute(1, k).reduce((acc, i) => (acc * (n - k + i)) / i, 1)));

/** Koşul sağlanana kadar yeni sayılar dener. */
export function until(make, isGood) {
  for (let i = 0; i < MAX_TRIES; i += 1) {
    const candidate = make();
    if (isGood(candidate)) return candidate;
  }
  throw new Error('Koşula uyan sayı bulunamadı');
}

export const slope = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
export function integrate(f, a, b, n = 2000) {
  const h = (b - a) / n;
  return brute(1, n).reduce((acc, i) => acc + f(a + (i - 0.5) * h), 0) * h;
}

const clean = (x) => Math.round(x * 1e6) / 1e6;
/** Türkçe ondalık: 0,25 (LaTeX içinde doğru aralıkla) */
export const tr = (x) => String(clean(x)).replace('.', '{,}');
export const signed = (n) => (n < 0 ? `-${tr(-n)}` : `+${tr(n)}`);

/** term(-1,'x') → "-x", term(3,'x') → "+3x", term(3,'x',true) → "3x" */
export function term(coef, symbol, first = false) {
  if (coef === 0) return '';
  const size = Math.abs(coef) === 1 ? '' : tr(Math.abs(coef));
  const sign = coef < 0 ? '-' : first ? '' : '+';
  return `${sign}${size}${symbol}`;
}

/** poly([1,-3,0,5]) → "x^3-3x^2+5" */
export function poly(coefs, v = 'x') {
  return coefs.reduce((out, c, i) => {
    const power = coefs.length - 1 - i;
    if (c === 0) return out;
    if (power === 0) return out + (out ? signed(c) : tr(c));
    return out + term(c, power === 1 ? v : `${v}^{${power}}`, !out);
  }, '') || '0';
}
/** Kök çarpanı: root(3) → "(x-3)", root(0) → "x" */
export const root = (a, v = 'x') => (a === 0 ? v : `(${v}${signed(-a)})`);

export function frac(n, d) {
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  const [a, b] = [(s * n) / g, (s * d) / g];
  if (b === 1) return `$${a}$`;
  return a < 0 ? `$-\\frac{${-a}}{${b}}$` : `$\\frac{${a}}{${b}}$`;
}

const toNumber = (v) => (Array.isArray(v) ? v[0] / v[1] : v);
const defaultFormat = (v) => (Array.isArray(v) ? frac(v[0], v[1]) : `$${tr(v)}$`);
const tidy = (text) => text
  .replace(/([a-z])\+0(?![\d{,.])/g, '$1')
  .replace(/(?<![a-zA-Z})']|_\d)\(([xy])\)/g, '$1');

function isPlausible(candidate, spec) {
  if (typeof candidate === 'string') return true;
  const x = toNumber(candidate);
  const right = toNumber(spec.val);
  if (!Number.isFinite(x)) return false;
  if (!spec.fmt && !Array.isArray(candidate) && !near(x * 1000, Math.round(x * 1000), 1e-9)) return false;
  if (spec.prob) return x > 0 && x < 1;
  if (spec.min !== undefined && x < spec.min) return false;
  if (spec.max !== undefined && x > spec.max) return false;
  if (!Array.isArray(spec.val) && Number.isInteger(right) && !Number.isInteger(clean(x))) return false;
  if (spec.small) return x >= 0;
  return spec.any || right <= 0 || x > 0;
}

function* fillers(spec, r) {
  if (typeof spec.val === 'string') return;
  const step = Array.isArray(spec.val) || Number.isInteger(clean(spec.val)) ? 1 : 0.5;
  for (let k = 1; k < MAX_FILL; k += 1) {
    const signs = r.int(0, 1) ? [1, -1] : [-1, 1];
    for (const s of signs) {
      yield Array.isArray(spec.val) ? [spec.val[0] + s * k, spec.val[1]] : spec.val + s * k * step;
    }
  }
}

/**
 * Üreticiden 5 farklı şıklı soru kurar. Sayısal şıklar küçükten büyüğe dizilir.
 * @returns {{exam: 'TYT'|'AYT', topic: string, diff: number, q: string, opts: string[], ans: number, why: string}}
 */
export function build(r, generator) {
  const spec = generator.make(r);
  const format = spec.fmt ?? (typeof spec.val === 'string' ? (v) => v : defaultFormat);
  const right = format(spec.val);
  const chosen = new Map([[right, spec.val]]);
  const offer = (v) => {
    if (chosen.size < 5 && isPlausible(v, spec) && !chosen.has(format(v))) chosen.set(format(v), v);
  };
  r.shuffle(spec.wrong).forEach(offer);
  for (const v of fillers(spec, r)) {
    if (chosen.size >= 5) break;
    offer(v);
  }
  const labels = [...chosen.keys()];
  const opts = typeof spec.val === 'string'
    ? r.shuffle(labels)
    : labels.sort((a, b) => toNumber(chosen.get(a)) - toNumber(chosen.get(b)));
  return { exam: generator.exam, topic: generator.topic, diff: generator.diff, q: tidy(spec.q), opts, ans: opts.indexOf(right), why: tidy(spec.why) };
}

const MAX_RETRY = 400;
const histories = new Map();

/**
 * Üreticinin n. sorusu. Önceki soruların hepsi bilindiği için aynı soru ikinci kez çıkmaz.
 * @param {string} key üreticiye özgü sabit ad
 */
export function buildAt(generator, key, n) {
  if (generator.at) return generator.at(n);
  const history = histories.get(key) ?? { list: [], texts: new Set() };
  histories.set(key, history);
  while (history.list.length <= n) {
    const i = history.list.length;
    let question;
    for (let retry = 0; retry < MAX_RETRY; retry += 1) {
      question = build(createRng(`${key}:${i}:${retry}`), generator);
      if (!history.texts.has(question.q)) break;
    }
    history.texts.add(question.q);
    history.list.push(question);
  }
  return history.list[n];
}
