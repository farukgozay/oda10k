// Firebase bağlanmadan siteyi göstermek için: örnek arkadaşlar ve sadece bu cihazda duran kayıt.
import { EXAMS } from '../core/topics.js';
import { createRng } from '../core/rng.js';
import { addDays, dayKey } from '../core/time.js';
import { dailyBoss, dailyQuiz } from '../questions/index.js';
import { EMPTY_STATE } from './index.js';

const KEY = 'oda10k-demo-v1';
const ME = 'sen';
const PAST_DAYS = 24;

const FRIENDS = {
  pars: { nick: 'ParagrafPars', skill: 0.78, avatar: { kind: 'ninja', skin: 1, hair: 'kivircik', hairColor: 0, jacket: 1, mood: 'havali', hat: 'ninja' } },
  kurt: { nick: 'MolKurt', skill: 0.7, avatar: { kind: 'simyaci', skin: 2, hair: 'kisa', hairColor: 1, jacket: 3, mood: 'uykusuz', hat: 'cay' } },
  sahin: { nick: 'TürevŞahin', skill: 0.84, avatar: { kind: 'buyucu', skin: 0, hair: 'dalgali', hairColor: 2, jacket: 4, mood: 'hirsli', hat: 'buyucu' } },
  vasak: { nick: 'Vaşak 3000', skill: 0.62, avatar: { kind: 'korsan', skin: 1, hair: 'dik', hairColor: 3, jacket: 2, mood: 'neseli', hat: 'ordek' } },
};
const MY_PAST = { nick: '', skill: 0.72 };

const isMap = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const deepMerge = (a, b) => Object.entries(b).reduce(
  (acc, [k, v]) => ({ ...acc, [k]: isMap(v) && isMap(acc[k]) ? deepMerge(acc[k], v) : v }), a ?? {},
);

function pastDay(uid, skill, date) {
  const r = createRng(`${uid}:${date}`);
  if (r.next() > 0.86) return null;
  const a = dailyQuiz(date).map((q) => {
    const ok = r.next() < skill;
    return { t: q.topic, ok, ms: r.int(12, 80) * 1000, c: ok ? q.ans : (q.ans + 1) % 5 };
  });
  const [s, topic] = r.pick([['mat', 'mat.integral'], ['mat', 'mat.turev'], ['fiz', 'fiz.elektrik'], ['kim', 'kim.organik'], ['bio', 'bio.sistem'], ['tr', 'tr.paragraf'], ['geo', 'geo.cember']]);
  const solved = r.int(15, 60);
  return {
    quiz: { done: true, a },
    ...(r.next() < 0.8 ? { bolt: { ok: r.int(9, 22), bad: r.int(0, 5) } } : {}),
    ...(r.next() < 0.7 ? { boss: { stake: r.pick([0, 10, 25, 50]), ok: r.next() < skill - 0.15, t: dailyBoss(date).topic } } : {}),
    logs: [{ s, topic, min: r.int(3, 12) * 10, d: Math.round(solved * skill), y: Math.round(solved * (1 - skill)) }],
  };
}

function examResult(uid, skill, exam, step) {
  const r = createRng(`${uid}:${exam.id}`);
  const subjects = Object.fromEntries(EXAMS[exam.type].map((part) => {
    const d = Math.min(part.total, Math.round(part.total * (skill - 0.02 + step * 0.025 + (r.next() - 0.5) * 0.12)));
    return [part.id, { d, y: r.int(0, Math.max(0, Math.min(6, part.total - d))) }];
  }));
  const net = Object.values(subjects).reduce((acc, x) => acc + x.d - x.y / 4, 0);
  const wrong = exam.type === 'AYT' ? { 'mat.integral': r.int(1, 3), 'fiz.manyetik': r.int(0, 2), 'kim.organik': r.int(0, 2) } : { 'geo.cember': r.int(0, 2), 'tr.paragraf': r.int(1, 3) };
  return { uid, examId: exam.id, subjects, wrong, guess: Math.round(net + r.int(-6, 6)), at: step };
}

function seed(today) {
  const everyone = { ...FRIENDS, [ME]: MY_PAST };
  const dates = Array.from({ length: PAST_DAYS }, (_, i) => addDays(today, i - PAST_DAYS));
  const activity = Object.fromEntries(Object.entries(everyone).map(([uid, p]) => [
    uid, Object.fromEntries(dates.map((d) => [d, pastDay(uid, p.skill, d)]).filter(([, day]) => day)),
  ]));
  const todayFriend = pastDay('sahin', FRIENDS.sahin.skill, addDays(today, -1)) ?? {};
  const exams = [['TYT', 21], ['AYT', 20], ['TYT', 14], ['AYT', 13], ['TYT', 7], ['AYT', 6], ['TYT', 1]].map(([type, ago], i) => ({
    id: `demo${i}`, name: `${type} Oda Denemesi ${Math.floor(i / 2) + 1}`, type, date: addDays(today, -ago), by: 'pars', at: i,
  }));
  const results = exams.flatMap((exam, i) => Object.entries(everyone)
    .filter(([uid]) => !(uid === ME && i === exams.length - 1))
    .map(([uid, p]) => examResult(uid, p.skill, exam, i / 2)));
  return {
    ...EMPTY_STATE,
    seasonStart: addDays(today, -PAST_DAYS),
    profiles: Object.fromEntries(Object.entries(FRIENDS).map(([uid, { nick, avatar }]) => [uid, { nick, avatar, goals: { TYT: 100, AYT: 68 }, owned: [] }])),
    activity: { ...activity, sahin: { ...activity.sahin, [today]: { quiz: todayFriend.quiz ?? { done: false, a: [] } } } },
    exams: Object.fromEntries(exams.map((e) => [e.id, e])),
    results,
    duels: {
      ornek: { id: 'ornek', by: 'kurt', at: Date.now() - 3.6e6, date: today, topic: 'mat.temel', hasImage: false, ans: 2,
        text: 'Bir çiftlikte 17 koyun var. Dokuzu hariç hepsi kaçtı. Çiftlikte kaç koyun kaldı?', opts: ['8', '17', '9', '0', '26'] },
    },
    cheers: [
      { id: 'c1', from: 'pars', to: 'vasak', k: 1, at: Date.now() - 2e6 },
      { id: 'c2', from: 'sahin', to: ME, k: 2, at: Date.now() - 5e6 },
    ],
    prize: { text: 'Haftanın sonuncusu birinciye tost ısmarlar', by: 'pars', at: Date.now() },
  };
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? seed(dayKey());
  } catch {
    return seed(dayKey()); // bozuk kayıt demoyu kilitlemesin
  }
}

export function createDemoStore() {
  let state = load();
  let listener = null;
  let authListener = null;
  const images = new Map();
  const commit = (next) => {
    state = next;
    localStorage.setItem(KEY, JSON.stringify(state));
    listener?.(state);
  };
  const newId = () => `d${Date.now().toString(36)}`;

  return {
    mode: 'demo',
    onAuth(cb) { authListener = cb; cb(sessionStorage.getItem(KEY) ? ME : null); },
    async login() { sessionStorage.setItem(KEY, '1'); authListener(ME); },
    async logout() { sessionStorage.removeItem(KEY); authListener(null); },
    reset() { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); location.reload(); },
    subscribe(cb) { listener = cb; cb(state); return () => { listener = null; }; },
    async saveProfile(profile) {
      commit({ ...state, profiles: { ...state.profiles, [ME]: deepMerge(state.profiles[ME], profile) } });
    },
    async saveDay(date, patch) {
      commit({ ...state, activity: deepMerge(state.activity, { [ME]: { [date]: patch } }) });
    },
    async addExam(exam) {
      const id = newId();
      commit({ ...state, exams: { ...state.exams, [id]: { ...exam, id, by: ME, at: Date.now() } } });
    },
    async saveResult(examId, patch) {
      const mine = (r) => r.examId === examId && r.uid === ME;
      const next = { ...state.results.find(mine), ...patch, examId, uid: ME, at: Date.now() };
      commit({ ...state, results: [...state.results.filter((r) => !mine(r)), next] });
    },
    async addDuel(duel, image) {
      const id = newId();
      if (image) images.set(id, image);
      commit({ ...state, duels: { ...state.duels, [id]: { ...duel, id, by: ME, at: Date.now(), hasImage: Boolean(image) } } });
      return id;
    },
    async loadDuelImage(id) { return images.get(id) ?? null; },
    async addCheer(to, k) {
      commit({ ...state, cheers: [{ id: newId(), from: ME, to, k, at: Date.now() }, ...state.cheers].slice(0, 30) });
    },
    async savePrize(text) { commit({ ...state, prize: { text, by: ME, at: Date.now() } }); },
  };
}
