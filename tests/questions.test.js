import test from 'node:test';
import assert from 'node:assert/strict';
import { createRng } from '../js/core/rng.js';
import { addDays } from '../js/core/time.js';
import { TOPICS } from '../js/core/topics.js';
import { build } from '../js/questions/build.js';
import { ALL_GENERATORS, dailyBolt, dailyBoss, dailyQuiz, FACT_POOLS, WRITTEN_GENERATORS } from '../js/questions/index.js';
import { CLAIMS } from '../js/questions/bolt.js';
import { CLEAN_SENTENCES, EXPRESSION_WRONG, PLAIN_SENTENCES, RELATIONS, SPELLING_WRONG } from '../js/questions/facts/turkish.js';
import { PARAGRAPHS } from '../js/questions/facts/paragraphs.js';

const SEASON_DAYS = Array.from({ length: 175 }, (_, i) => addDays('2026-12-28', i));
const TOPIC_IDS = new Set(TOPICS.map((t) => t.id));
const SEEDS = 300;

function assertShape(q, label) {
  assert.ok(TOPIC_IDS.has(q.topic), `${label}: bilinmeyen konu ${q.topic}`);
  assert.ok(['TYT', 'AYT'].includes(q.exam), `${label}: TYT/AYT etiketi yok`);
  assert.ok([2, 3].includes(q.diff), `${label}: kolay soru kalmış`);
  assert.equal(q.opts.length, 5, `${label}: 5 şık yok: ${q.opts}`);
  assert.equal(new Set(q.opts).size, 5, `${label}: tekrar eden şık: ${q.opts}`);
  assert.ok(q.ans >= 0 && q.ans < 5, `${label}: cevap şıklarda yok`);
  const all = [q.q, q.why, ...q.opts].join(' ');
  assert.ok(!/undefined|NaN(?!O)|Infinity|\[object/.test(all), `${label}: bozuk metin: ${all}`);
  assert.ok(!/\+-|--|\+\+|\+0[^,{\d.]/.test(all), `${label}: bozuk işaret: ${all}`);
  assert.equal((all.match(/\$/g) ?? []).length % 2, 0, `${label}: kapanmamış $: ${all}`);
}

ALL_GENERATORS.forEach((generator, index) => {
  test(`üretici ${index} (${generator.topic}) her tohumda doğru cevap verir`, () => {
    for (let seed = 0; seed < SEEDS; seed += 1) {
      const label = `${generator.topic}#${index}/${seed}`;
      assert.ok(generator.make(createRng(label)).ok(), `${label}: ikinci yöntem farklı sonuç verdi`);
      assertShape(build(createRng(label), generator), label);
    }
  });
});

const assertUnique = (texts, label) => {
  const seen = new Set();
  texts.forEach((text) => { assert.ok(!seen.has(text), `${label} tekrar ediyor: ${text}`); seen.add(text); });
};

test('sezonun her günü düzgün 10 soru, 1 canavar ve 60 ifade çıkar', () => {
  SEASON_DAYS.forEach((date) => {
    const quiz = dailyQuiz(date);
    assert.equal(quiz.length, 10);
    quiz.forEach((q) => assertShape(q, date));
    assertShape(dailyBoss(date), date);
    assert.equal(dailyBolt(date).length, 60);
  });
});

test('sezon boyunca hiçbir soru, canavar ya da işlem ifadesi tekrar etmez', () => {
  assertUnique(SEASON_DAYS.flatMap((d) => dailyQuiz(d)).map((q) => (q.q.startsWith('Aşağıdaki') ? q.opts[q.ans] : q.q)), 'soru');
  assertUnique(SEASON_DAYS.map((d) => dailyBoss(d).q), 'canavar');
  assertUnique(SEASON_DAYS.flatMap((d) => dailyBolt(d).filter((_, i) => i % 2 === 1)).map((x) => x.text), 'işlem ifadesi');
});

test('her gün hem TYT hem AYT sorusu vardır', () => {
  SEASON_DAYS.forEach((date) => {
    const ayt = dailyQuiz(date).filter((q) => q.exam === 'AYT').length;
    assert.ok(ayt >= 2 && ayt <= 8, `${date}: ${ayt} AYT sorusu`);
    assert.equal(new Set(dailyBolt(date).slice(0, 12).map((x) => x.exam)).size, 2, date);
  });
});

test('kavram havuzlarındaki her ifade işaretli, yanlışların doğrusu yazılı', () => {
  assertUnique(FACT_POOLS.flatMap((p) => p.items.map((x) => x.text)), 'ifade');
  FACT_POOLS.forEach((p) => {
    assert.ok(p.items.length >= 9, `${p.title}: az ifade`);
    p.items.forEach((x) => assert.ok(x.text.length > 10 && (x.truth ? x.fix === '' : x.fix.length > 5), `${p.title}: ${x.text}`));
    const right = p.items.filter((x) => x.truth).length / p.items.length;
    assert.ok(right >= 0.4 && right <= 0.6, `${p.title}: doğru oranı ${right}`);
  });
});

test('I-II-III sorusunun cevabı ifadelerin doğruluğuyla aynıdır', () => {
  const truth = new Map(FACT_POOLS.flatMap((p) => p.items.map((x) => [x.text, x.truth])));
  SEASON_DAYS.flatMap((d) => dailyQuiz(d)).filter((q) => q.q.endsWith('hangileri doğrudur?')).forEach((q) => {
    const right = [...q.q.matchAll(/^(I+)\. (.+)$/gm)].filter(([, , text]) => truth.get(text)).map(([, roman]) => roman);
    assert.deepEqual(q.opts[q.ans].match(/I+/g), right, q.q);
  });
});

test('yıldırım turunda aynı kavram ifadesi en az 3 hafta geri gelmez', () => {
  const last = new Map();
  SEASON_DAYS.forEach((date, day) => dailyBolt(date).slice(0, 28).filter((_, i) => i % 2 === 0).forEach(({ text }) => {
    assert.ok(!last.has(text) || day - last.get(text) >= 21, `${date}: ${text}`);
    last.set(text, day);
  }));
});

test('Türkçe havuzları tekrarsız ve sezona yeter', () => {
  const sentences = [...SPELLING_WRONG, ...EXPRESSION_WRONG].map((x) => x[0]).concat(CLEAN_SENTENCES, PLAIN_SENTENCES, RELATIONS.flatMap((x) => x[1]));
  assertUnique(sentences, 'cümle');
  [SPELLING_WRONG, EXPRESSION_WRONG, PARAGRAPHS].forEach((list) => assert.ok(list.length >= 22));
  WRITTEN_GENERATORS.forEach((g) => assertShape(g.at(0), g.topic));
});

test('yıldırım işlem ifadeleri: doğru ve yanlış hâli farklı, metin sağlam', () => {
  CLAIMS.forEach(([exam, subject, write], i) => {
    for (let seed = 0; seed < SEEDS; seed += 1) {
      const right = write(createRng(`c${i}:${seed}`), true);
      const wrong = write(createRng(`c${i}:${seed}`), false);
      assert.notEqual(right, wrong);
      [right, wrong].forEach((text) => assert.ok(!/undefined|NaN|Infinity|\+-|--/.test(text), `${exam} ${subject}: ${text}`));
    }
  });
});

test('aynı gün herkese aynı, farklı gün farklı sorular gelir', () => {
  assert.deepEqual(dailyQuiz('2027-01-05'), dailyQuiz('2027-01-05'));
  assert.notDeepEqual(dailyQuiz('2027-01-05'), dailyQuiz('2027-01-06'));
});
