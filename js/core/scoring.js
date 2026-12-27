// Bütün puanlar kayıtlardan hesaplanır; veritabanında ayrıca "puan" tutulmaz.
import { addDays, diffDays, isSunday, weekDays, weekStart } from './time.js';

export const RULES = {
  quizLimitMs: 120_000, quizRight: 10, quizSpeed: 5, sundayFactor: 2,
  boltSeconds: 90, boltPoint: 5, boltMax: 100,
  bossWin: 30, stakes: [0, 10, 25, 50],
  logMinutesPerXp: 2, logMinutesMax: 60, logQuestionsPerXp: 5, logQuestionsMax: 40,
  duelRight: 20, duelFooled: 10, duelPosted: 10,
  examEntry: 100, soloEntry: 40, perNetGain: 10, netGainMax: 100, podium: [60, 40, 20], bestGuess: 50,
  weekChampion: 50, beastBonus: 75, beastHpPerPlayer: 1400,
  summitXp: 40_000, summitMeters: 10_000, badgeCoins: 25,
};

const round2 = (x) => Math.round(x * 100) / 100;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

/** 4 yanlış 1 doğruyu götürür. */
export const netOf = (d, y) => round2(d - y / 4);
export const totalNet = (subjects) => round2(sum(Object.values(subjects).map((s) => netOf(s.d, s.y))));

export function answerXp(answer) {
  if (!answer.ok) return 0;
  const speed = clamp(1 - answer.ms / RULES.quizLimitMs, 0, 1);
  return RULES.quizRight + Math.round(RULES.quizSpeed * speed);
}

export const quizXp = (quiz, date) =>
  sum((quiz?.a ?? []).map(answerXp)) * (isSunday(date) ? RULES.sundayFactor : 1);
export const boltXp = (bolt) =>
  bolt ? clamp((bolt.ok - bolt.bad) * RULES.boltPoint, 0, RULES.boltMax) : 0;
/** Gün bittiği hâlde cevaplanmayan canavar, yatırılan puanı alır. */
export const bossXp = (boss, isOver = false) => {
  if (!boss) return 0;
  if (boss.ok === undefined) return isOver ? -(boss.stake ?? 0) : 0;
  return boss.ok ? RULES.bossWin + boss.stake : -boss.stake;
};
export function logsXp(logs = []) {
  const minutes = sum(logs.map((l) => l.min));
  const questions = sum(logs.map((l) => l.d + l.y));
  return Math.min(RULES.logMinutesMax, Math.floor(minutes / RULES.logMinutesPerXp))
    + Math.min(RULES.logQuestionsMax, Math.floor(questions / RULES.logQuestionsPerXp));
}
const duelsXp = (day) =>
  Object.values(day.duels ?? {}).filter((d) => d.ok).length * RULES.duelRight + (day.posted ? RULES.duelPosted : 0);

/** @returns {number} bir günün kendi oyunlarından gelen puan */
export const dayXp = (day, date, today) =>
  quizXp(day.quiz, date) + boltXp(day.bolt) + bossXp(day.boss, date < today) + logsXp(day.logs) + duelsXp(day);

/** Seviye n için gereken toplam puan. */
export const levelXp = (n) => 60 * n + 22 * n * n;
export function levelOf(xp) {
  let n = 0;
  while (levelXp(n + 1) <= xp) n += 1;
  return { level: n + 1, from: levelXp(n), to: levelXp(n + 1) };
}
export const altitudeOf = (xp) =>
  Math.min(RULES.summitMeters, Math.round((xp / RULES.summitXp) * RULES.summitMeters));

/** Haftada bir kaçırılan gün "joker" ile affedilir. */
export function streakOf(days, today) {
  const played = (d) => Boolean(days[d]?.quiz?.done);
  let cursor = played(today) ? today : addDays(today, -1);
  let count = 0;
  let lastJoker = null;
  for (;;) {
    if (played(cursor)) {
      count += 1;
    } else {
      const jokerSpent = lastJoker && diffDays(cursor, lastJoker) < 7;
      if (jokerSpent || !played(addDays(cursor, -1))) return count;
      lastJoker = cursor;
    }
    cursor = addDays(cursor, -1);
  }
}

const byWhen = (a, b) => a.exam.date.localeCompare(b.exam.date) || a.at - b.at;
const rankOf = (value, values) => values.filter((v) => v > value).length;

/** Her sonuca sıra, gelişim ve puan ekler. @returns {object[]} eskiden yeniye */
export function scoreExams(exams, results) {
  const entered = results.filter((r) => r.subjects && exams[r.examId])
    .map((r) => ({ ...r, exam: exams[r.examId], net: totalNet(r.subjects) }))
    .sort(byWhen);
  return entered.map((r, index) => {
    const before = entered.slice(0, index).filter((p) => p.uid === r.uid && p.exam.type === r.exam.type).slice(-3);
    const average = before.length ? sum(before.map((p) => p.net)) / before.length : null;
    const gain = average === null ? null : round2(r.net - average);
    const rivals = entered.filter((p) => p.examId === r.examId);
    const shared = !r.exam.solo;
    const rank = rankOf(r.net, rivals.map((p) => p.net));
    const guessers = rivals.filter((p) => typeof p.guess === 'number');
    const miss = typeof r.guess === 'number' ? round2(Math.abs(r.guess - r.net)) : null;
    const bestGuess = shared && miss !== null && guessers.length > 1
      && guessers.every((p) => Math.abs(p.guess - p.net) >= miss - 1e-9);
    const crowns = shared && rivals.length > 1
      ? Object.keys(r.subjects).filter((s) => {
        const mine = netOf(r.subjects[s].d, r.subjects[s].y);
        return mine > 0 && rivals.every((p) => netOf(p.subjects[s].d, p.subjects[s].y) <= mine);
      }) : [];
    const xp = (shared ? RULES.examEntry : RULES.soloEntry)
      + clamp(Math.round((gain ?? 0) * RULES.perNetGain), 0, RULES.netGainMax)
      + (shared && rivals.length > 1 ? RULES.podium[rank] ?? 0 : 0)
      + (bestGuess ? RULES.bestGuess : 0);
    return { ...r, average, gain, rank, rivalCount: rivals.length, miss, bestGuess, crowns, xp };
  });
}

export const BADGES = {
  ilk: ['İlk adım', 'İlk günlük kapışmanı bitir'],
  seri7: ['Yedi kamp', '7 günlük seri yap'],
  seri30: ['Buz tutmaz', '30 günlük seri yap'],
  seri100: ['Yüz gün', '100 günlük seri yap'],
  tam: ['Kusursuz', 'Kapışmada 10’da 10 yap'],
  simsek: ['Şimşek', 'Yıldırım turunda 100 puan al'],
  avci: ['Canavar avcısı', '5 günün canavarını yen'],
  cesur: ['Gözü kara', '50 yatırıp canavarı yen'],
  tuzak: ['Tuzakçı', 'Tuzak sorunla 3 kişiyi yanılt'],
  kahin: ['Kâhin', 'Deneme netini en fazla 1 farkla bil'],
  birinci: ['Zirve bayrağı', 'Bir oda denemesinde birinci ol'],
  sicrama: ['Sıçrama', 'Ortalamanı 5 net geç'],
  sampiyon: ['Haftanın şampiyonu', 'Bir haftayı birinci bitir'],
  emek: ['Kırk saat', 'Toplam 40 saat çalışma kaydet'],
};

function badgesFor({ days, dates, streakBest, exams, fooled, championWeeks }) {
  const list = dates.map((d) => days[d]);
  const wins = list.filter((d) => d.boss?.ok);
  const earned = {
    ilk: list.some((d) => d.quiz?.done),
    seri7: streakBest >= 7, seri30: streakBest >= 30, seri100: streakBest >= 100,
    tam: list.some((d) => d.quiz?.done && d.quiz.a.length === 10 && d.quiz.a.every((a) => a.ok)),
    simsek: list.some((d) => boltXp(d.bolt) >= RULES.boltMax),
    avci: wins.length >= 5, cesur: wins.some((d) => d.boss.stake === 50),
    tuzak: fooled >= 3,
    kahin: exams.some((e) => e.miss !== null && e.miss <= 1),
    birinci: exams.some((e) => !e.exam.solo && e.rivalCount > 1 && e.rank === 0),
    sicrama: exams.some((e) => e.gain !== null && e.gain >= 5),
    sampiyon: championWeeks > 0,
    emek: sum(list.flatMap((d) => (d.logs ?? []).map((l) => l.min))) >= 2400,
  };
  return Object.keys(BADGES).filter((id) => earned[id]);
}

function weekTable(uids, daily, monday) {
  const dates = weekDays(monday);
  const xp = Object.fromEntries(uids.map((u) => [u, sum(dates.map((d) => daily[u][d] ?? 0))]));
  const total = sum(Object.values(xp));
  const hp = uids.length * RULES.beastHpPerPlayer;
  const top = Math.max(0, ...Object.values(xp));
  return {
    monday, xp, damage: total, hp, beaten: uids.length > 0 && total >= hp,
    leaders: top > 0 ? uids.filter((u) => xp[u] === top) : [],
  };
}

/**
 * @param {{profiles: object, activity: object, exams: object, results: object[], seasonStart: string}} state
 * @param {string} today
 */
export function computeStandings(state, today) {
  const uids = Object.keys(state.profiles);
  const exams = scoreExams(state.exams, state.results).filter((r) => state.profiles[r.uid]);
  const daysOf = (u) => state.activity[u] ?? {};
  const fooledBy = Object.fromEntries(uids.map((u) => [u, []]));
  uids.forEach((u) => Object.entries(daysOf(u)).forEach(([date, day]) => {
    Object.values(day.duels ?? {}).forEach((d) => {
      if (!d.ok && d.by !== u && fooledBy[d.by]) fooledBy[d.by].push(date);
    });
  }));

  const daily = Object.fromEntries(uids.map((u) => {
    const parts = [
      ...Object.entries(daysOf(u)).map(([date, day]) => [date, dayXp(day, date, today)]),
      ...exams.filter((e) => e.uid === u).map((e) => [e.exam.date, e.xp]),
      ...fooledBy[u].map((date) => [date, RULES.duelFooled]),
    ];
    return [u, parts.reduce((acc, [date, xp]) => ({ ...acc, [date]: (acc[date] ?? 0) + xp }), {})];
  }));

  const thisMonday = weekStart(today);
  const weekCount = Math.max(0, diffDays(weekStart(state.seasonStart), thisMonday) / 7) + 1;
  const weeks = Array.from({ length: weekCount }, (_, i) => weekTable(uids, daily, addDays(thisMonday, -7 * i)));
  const finished = weeks.slice(1);

  const players = uids.map((uid) => {
    const days = daysOf(uid);
    const dates = Object.keys(days).sort();
    const championWeeks = finished.filter((w) => w.leaders.includes(uid)).length;
    const beastWeeks = weeks.filter((w) => w.beaten && w.xp[uid] > 0).length;
    const xp = Math.max(0, sum(Object.values(daily[uid]))
      + championWeeks * RULES.weekChampion + beastWeeks * RULES.beastBonus);
    const streakBest = Math.max(0, ...dates.map((d) => (days[d].quiz?.done ? streakOf(days, d) : 0)));
    const badges = badgesFor({
      days, dates, streakBest, championWeeks, fooled: fooledBy[uid].length, exams: exams.filter((e) => e.uid === uid),
    });
    return {
      uid, profile: state.profiles[uid], xp, ...levelOf(xp), altitude: altitudeOf(xp),
      today: daily[uid][today] ?? 0, week: weeks[0].xp[uid], streak: streakOf(days, today), streakBest,
      championWeeks, badges, earnedCoins: Math.floor(xp / 10) + badges.length * RULES.badgeCoins,
    };
  }).sort((a, b) => b.xp - a.xp);

  return { players, byUid: Object.fromEntries(players.map((p) => [p.uid, p])), weeks, exams };
}
