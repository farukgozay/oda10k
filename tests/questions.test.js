import test from 'node:test';
import assert from 'node:assert/strict';
import { createRng } from '../js/core/rng.js';
import { addDays } from '../js/core/time.js';
import { TOPICS } from '../js/core/topics.js';
import { build } from '../js/questions/build.js';
import { ALL_BANKS, ALL_GENERATORS, dailyBolt, dailyBoss, dailyQuiz } from '../js/questions/index.js';
import { STATEMENTS } from '../js/questions/statements.js';

const TOPIC_IDS = new Set(TOPICS.map((t) => t.id));
const SEEDS = 300;

function assertShape(q, label) {
  assert.ok(TOPIC_IDS.has(q.topic), `${label}: bilinmeyen konu ${q.topic}`);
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

test('soru bankasındaki her soru düzgün', () => {
  ALL_BANKS.forEach(([topic, diff, q, opts, why]) => {
    assertShape({ topic, diff, q, opts, ans: 0, why }, q);
    assert.ok([1, 2, 3].includes(diff));
  });
  const texts = ALL_BANKS.map((b) => b[2] + b[3][0]);
  assert.equal(new Set(texts).size, texts.length, 'aynı soru iki kez yazılmış');
});

test('yıldırım ifadeleri dengeli ve tekrarsız', () => {
  assert.equal(new Set(STATEMENTS.map((s) => s[0])).size, STATEMENTS.length);
  const share = STATEMENTS.filter((s) => s[1]).length / STATEMENTS.length;
  assert.ok(share > 0.4 && share < 0.65, `doğru oranı ${share}`);
});

test('sezonun her günü 10 soru, 1 canavar ve 60 ifade çıkar', () => {
  for (let i = 0; i < 180; i += 1) {
    const date = addDays('2026-12-28', i);
    const quiz = dailyQuiz(date);
    assert.equal(quiz.length, 10);
    quiz.forEach((q) => assertShape(q, date));
    assertShape(dailyBoss(date), date);
    assert.equal(dailyBolt(date).length, 60);
  }
});

test('aynı gün herkese aynı, farklı gün farklı sorular gelir', () => {
  assert.deepEqual(dailyQuiz('2027-01-05'), dailyQuiz('2027-01-05'));
  assert.notDeepEqual(dailyQuiz('2027-01-05'), dailyQuiz('2027-01-06'));
});
