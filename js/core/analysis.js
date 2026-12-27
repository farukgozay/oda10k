import { EXAMS, TOPICS, topicOf } from './topics.js';
import { addDays, diffDays } from './time.js';
import { netOf } from './scoring.js';

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const HALF_LIFE_DAYS = 30;
const EXAM_WEIGHT = 2; // denemede kaçan soru, günlük oyunda kaçandan daha çok şey söyler

const freshness = (date, today) => 0.5 ** (Math.max(0, diffDays(date, today)) / HALF_LIFE_DAYS);

function practiceAnswers(days) {
  return Object.entries(days).flatMap(([date, day]) => [
    ...(day.quiz?.a ?? []).map((a) => ({ date, topic: a.t, ok: a.ok })),
    ...(day.boss?.ok !== undefined ? [{ date, topic: day.boss.t, ok: day.boss.ok }] : []),
  ]);
}

/**
 * Konu konu durum. need = eksik puanı (büyük olan önce çalışılmalı).
 * @returns {{id: string, right: number, wrong: number, examWrong: number, minutes: number, need: number}[]}
 */
export function topicReport(days, examResults, today) {
  const answers = practiceAnswers(days);
  const logs = Object.values(days).flatMap((d) => d.logs ?? []);
  return TOPICS.map(({ id }) => {
    const mine = answers.filter((a) => a.topic === id);
    const missed = examResults.filter((r) => r.wrong?.[id]);
    const practiceNeed = sum(mine.map((a) => (a.ok ? -0.5 : 1) * freshness(a.date, today)));
    const examNeed = sum(missed.map((r) => r.wrong[id] * EXAM_WEIGHT * freshness(r.exam.date, today)));
    return {
      id,
      right: mine.filter((a) => a.ok).length,
      wrong: mine.filter((a) => !a.ok).length,
      examWrong: sum(missed.map((r) => r.wrong[id])),
      minutes: sum(logs.filter((l) => l.topic === id).map((l) => l.min)),
      need: Math.max(0, practiceNeed) + examNeed,
    };
  });
}

/** Haftanın reçetesi: en çok ihtiyaç duyulan 3 konu ve nedeni. */
export function prescription(report) {
  return report.filter((t) => t.need > 0.4).sort((a, b) => b.need - a.need).slice(0, 3).map((t) => {
    const reasons = [
      t.examWrong && `denemelerde ${t.examWrong} yanlış`,
      t.wrong && `günlük sorularda ${t.wrong} yanlış, ${t.right} doğru`,
      `${t.minutes ? `${t.minutes} dk` : 'hiç'} çalışma kaydı${t.minutes ? '' : ' yok'}`,
    ].filter(Boolean);
    return { ...t, topic: topicOf(t.id), reason: reasons.join(' · ') };
  });
}

/** Son n günün ders bazında dakikası. */
export function minutesBySubject(days, today, n = 7) {
  const from = addDays(today, -(n - 1));
  return Object.entries(days).filter(([date]) => date >= from && date <= today)
    .flatMap(([, day]) => day.logs ?? [])
    .reduce((acc, l) => ({ ...acc, [l.s]: (acc[l.s] ?? 0) + l.min }), {});
}

/** Son 3 denemenin bölüm ortalaması ve bölümde kalan net. */
export function sectionReport(examResults, type) {
  const recent = examResults.filter((r) => r.exam.type === type).slice(-3);
  if (!recent.length) return [];
  return EXAMS[type].map((part) => {
    const average = sum(recent.map((r) => netOf(r.subjects[part.id].d, r.subjects[part.id].y))) / recent.length;
    return { ...part, average, left: part.total - average };
  });
}
