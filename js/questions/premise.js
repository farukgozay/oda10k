// "I, II, III ifadelerinden hangileri doğrudur?" soruları: ifadeler havuzdan üçer üçer çekilir.
import { createRng } from '../core/rng.js';

const ROMAN = ['I', 'II', 'III'];
const LABELS = { 1: 'Yalnız I', 2: 'Yalnız II', 4: 'Yalnız III', 3: 'I ve II', 5: 'I ve III', 6: 'II ve III', 7: 'I, II ve III' };
const ORDER = [1, 2, 4, 3, 5, 6, 7];
const MAX_TRIES = 2000;

/** "+ doğru" / "- yanlış => doğrusu" satırlarını okur. */
export function parseFacts([exam, topic, title, body]) {
  const items = body.trim().split('\n').map((line) => {
    const [text, fix = ''] = line.slice(2).split(' => ');
    return { text, truth: line.startsWith('+'), fix };
  });
  return { exam, topic, title, items };
}

/** Havuzu üçlülere böler; her üçlüde en az bir doğru vardır ve üçlü daha önce çıkmamıştır. */
function dealTriples(pool, round, seen) {
  for (let attempt = 0; attempt < MAX_TRIES; attempt += 1) {
    const deck = createRng(`${pool.title}:${round}:${attempt}`).shuffle(pool.items);
    const triples = Array.from({ length: Math.floor(deck.length / 3) }, (_, i) => deck.slice(i * 3, i * 3 + 3));
    const keys = triples.map((t) => t.map((x) => x.text).sort().join('|'));
    if (triples.every((t) => t.some((x) => x.truth)) && keys.every((k) => !seen.has(k))) return { triples, keys };
  }
  throw new Error(`Yeni üçlü kalmadı: ${pool.title}`);
}

function toQuestion(pool, triple, r) {
  const mask = triple.reduce((acc, item, i) => acc + (item.truth ? 2 ** i : 0), 0);
  const chosen = new Set([mask, ...r.shuffle(ORDER.filter((m) => m !== mask)).slice(0, 4)]);
  const opts = ORDER.filter((m) => chosen.has(m)).map((m) => LABELS[m]);
  const fixes = triple.flatMap((item, i) => (item.truth ? [] : [`${ROMAN[i]} yanlış: ${item.fix}`]));
  return {
    exam: pool.exam, topic: pool.topic, diff: 2, opts, ans: opts.indexOf(LABELS[mask]),
    q: `${pool.title} ile ilgili,\n${triple.map((item, i) => `${ROMAN[i]}. ${item.text}`).join('\n')}\nifadelerinden hangileri doğrudur?`,
    why: fixes.length ? fixes.join(' ') : 'Üç ifade de doğru.',
  };
}

/** @returns {{exam: string, topic: string, at: (n: number) => object}} n. soruyu veren üretici */
export function premiseGenerator(pool) {
  const seen = new Set();
  const dealt = [];
  const at = (n) => {
    while (dealt.length <= n) {
      const { triples, keys } = dealTriples(pool, dealt.length, seen);
      keys.forEach((k) => seen.add(k));
      dealt.push(...triples);
    }
    return toQuestion(pool, dealt[n], createRng(`${pool.title}#${n}`));
  };
  return { exam: pool.exam, topic: pool.topic, at };
}
