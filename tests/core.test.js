import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, dayKey, diffDays, isSunday, weekStart } from '../js/core/time.js';
import { rotate } from '../js/core/rng.js';
import { boltXp, bossXp, computeStandings, levelOf, levelXp, logsXp, netOf, quizXp, RULES, scoreExams, streakOf } from '../js/core/scoring.js';
import { minutesBySubject, prescription, sectionReport, topicReport } from '../js/core/analysis.js';

const right = (t = 'mat.turev') => ({ c: 0, ms: RULES.quizLimitMs, ok: true, t });
const wrong = (t = 'mat.turev') => ({ c: 1, ms: 1000, ok: false, t });
const done = { quiz: { done: true, a: [right()] } };
const tyt = (tr, sos, mat, fen) => ({ tr: { d: tr, y: 0 }, sos: { d: sos, y: 0 }, mat: { d: mat, y: 0 }, fen: { d: fen, y: 0 } });

test('oyun günü Türkiye saatiyle 04:00’te döner', () => {
  assert.equal(dayKey(Date.parse('2027-01-02T00:59:00Z')), '2027-01-01'); // TR 03:59
  assert.equal(dayKey(Date.parse('2027-01-02T01:00:00Z')), '2027-01-02'); // TR 04:00
});

test('hafta pazartesi başlar, sınava 173 gün var', () => {
  assert.equal(weekStart('2027-01-03'), '2026-12-28');
  assert.equal(weekStart('2026-12-28'), '2026-12-28');
  assert.ok(isSunday('2027-01-03'));
  assert.equal(diffDays('2026-12-28', '2027-06-19'), 173);
});

test('liste bitmeden aynı öğe gelmez', () => {
  const list = ['a', 'b', 'c', 'd', 'e'];
  assert.equal(new Set(list.map((_, i) => rotate(list, 'x', 10 + i))).size, 5);
});

test('net: 4 yanlış 1 doğruyu götürür', () => {
  assert.equal(netOf(30, 6), 28.5);
});

test('kapışma puanı hızı sayar, pazar iki kat verir', () => {
  const quiz = { done: true, a: [right(), { ...right(), ms: 0 }, wrong()] };
  assert.equal(quizXp(quiz, '2026-12-28'), 25);
  assert.equal(quizXp(quiz, '2027-01-03'), 50);
});

test('yıldırım, canavar ve çalışma puanları sınırlı', () => {
  assert.equal(boltXp({ ok: 40, bad: 2 }), 100);
  assert.equal(boltXp({ ok: 1, bad: 9 }), 0);
  assert.equal(bossXp({ stake: 50, ok: true }), 80);
  assert.equal(bossXp({ stake: 50, ok: false }), -50);
  assert.equal(bossXp({ stake: 50 }), 0);
  assert.equal(bossXp({ stake: 50 }, true), -50, 'kaçan yatırdığını kaybeder');
  assert.equal(logsXp([{ min: 900, d: 900, y: 0 }]), 100);
});

test('seviye eşikleri tutarlı', () => {
  assert.equal(levelOf(0).level, 1);
  assert.equal(levelOf(levelXp(4)).level, 5);
  assert.equal(levelOf(levelXp(4) - 1).level, 4);
});

test('seri: haftada bir kaçırılan gün affedilir, ikincisi seriyi bitirir', () => {
  const on = (...dates) => Object.fromEntries(dates.map((d) => [d, done]));
  assert.equal(streakOf(on('2027-01-01', '2027-01-02', '2027-01-04'), '2027-01-04'), 3);
  assert.equal(streakOf(on('2027-01-01', '2027-01-03', '2027-01-05'), '2027-01-05'), 2);
  assert.equal(streakOf(on('2027-01-01', '2027-01-04'), '2027-01-04'), 1);
  assert.equal(streakOf(on('2027-01-03'), '2027-01-04'), 1);
  assert.equal(streakOf({}, '2027-01-04'), 0);
});

const exams = {
  e1: { id: 'e1', name: '1', type: 'TYT', date: '2027-01-02' },
  e2: { id: 'e2', name: '2', type: 'TYT', date: '2027-01-09' },
};
const results = [
  { examId: 'e1', uid: 'a', at: 1, guess: 90, subjects: tyt(35, 15, 30, 10) },
  { examId: 'e1', uid: 'b', at: 2, guess: 70, subjects: tyt(30, 10, 25, 10) },
  { examId: 'e2', uid: 'a', at: 3, subjects: tyt(35, 15, 30, 10) },
  { examId: 'e2', uid: 'b', at: 4, subjects: tyt(32, 12, 28, 11) },
];

test('denemede gelişen, birinci olmasa da ödüllenir', () => {
  const scored = scoreExams(exams, results);
  const b2 = scored.find((r) => r.examId === 'e2' && r.uid === 'b');
  assert.equal(b2.rank, 1);
  assert.equal(b2.gain, 8);
  assert.equal(b2.xp, 100 + 80 + 40);
  const a1 = scored.find((r) => r.examId === 'e1' && r.uid === 'a');
  assert.equal(a1.bestGuess, true);
  assert.equal(a1.gain, null);
  assert.deepEqual(a1.crowns, ['tr', 'sos', 'mat', 'fen']);
});

const state = {
  seasonStart: '2026-12-28', profiles: { a: { nick: 'A' }, b: { nick: 'B' } }, exams: {}, results: [],
  activity: {
    a: { '2026-12-28': { quiz: { done: true, a: [right(), wrong('fiz.optik')] }, logs: [{ s: 'fiz', topic: 'fiz.optik', min: 40, d: 10, y: 2 }] } },
    b: { '2026-12-29': { duels: { d1: { c: 1, ok: false, by: 'a' } } } },
  },
};

test('tuzağa düşen, soruyu yazana puan kazandırır', () => {
  const { byUid } = computeStandings(state, '2026-12-29');
  assert.equal(byUid.a.xp, 10 + 20 + 2 + 10);
  assert.equal(byUid.b.xp, 0);
});

test('biten haftanın şampiyonu bir kez ödül alır, yeni hafta sıfırdan başlar', () => {
  const { byUid, weeks } = computeStandings(state, '2027-01-05');
  assert.equal(byUid.a.championWeeks, 1);
  assert.equal(byUid.a.week, 0);
  assert.ok(byUid.a.badges.includes('sampiyon'));
  assert.equal(weeks.length, 2);
});

test('hiç veri yokken sıralama çökmeden boş döner', () => {
  const empty = computeStandings({ seasonStart: '2026-12-28', profiles: {}, exams: {}, results: [], activity: {} }, '2026-12-28');
  assert.deepEqual(empty.players, []);
  assert.equal(empty.weeks[0].beaten, false);
});

test('analiz: denemede kaçan konu reçetenin başına geçer', () => {
  const scored = scoreExams(exams, [{ ...results[0], wrong: { 'mat.integral': 3 } }]);
  const report = topicReport(state.activity.a, scored, '2027-01-03');
  const top = prescription(report);
  assert.equal(top[0].id, 'mat.integral');
  assert.equal(top[1].id, 'fiz.optik');
  assert.match(top[1].reason, /40 dk/);
  assert.deepEqual(minutesBySubject(state.activity.a, '2027-01-03'), { fiz: 40 });
  assert.equal(sectionReport(scored, 'TYT')[2].left, 10);
  assert.deepEqual(sectionReport(scored, 'AYT'), []);
});
