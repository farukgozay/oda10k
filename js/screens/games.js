import { answerXp, boltXp, bossXp, quizXp, RULES } from '../core/scoring.js';
import { isSunday } from '../core/time.js';
import { SUBJECTS, topicOf } from '../core/topics.js';
import { dailyBolt, dailyBoss, dailyQuiz } from '../questions/index.js';
import { attempt, button, confetti, h, rich } from '../ui/dom.js';
import { avatar } from '../ui/avatar.js';
import { boltVerdict, dailyBossOf, pickLine, quizVerdict, RIGHT, TIMEOUT, WRONG } from '../ui/jokes.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const BLAZE = ['', 'Kolay patika', 'Orta patika', 'Dik patika'];
const BOSS_LIMIT_MS = 10 * 60_000;
const BOLT_FLASH_MS = 260;

const topBar = (ctx, title, extra) => h('header', { cls: 'game-bar' },
  button('×', () => ctx.go('dag'), 'icon-btn', { 'aria-label': 'Dağa dön' }), h('h1', null, title), extra);

/** Başlangıç anını saklar ki sayfa yenilenince süre baştan başlamasın. */
function startedAt(key) {
  const saved = Number(localStorage.getItem(key));
  if (saved) return saved;
  localStorage.setItem(key, String(Date.now()));
  return Date.now();
}

function timerBar(limit, elapsed) {
  return h('div', { cls: 'timer', 'aria-hidden': 'true' }, h('span', { style: { 'animation-duration': `${limit}ms`, 'animation-delay': `${-elapsed}ms` } }));
}

const examBadge = (exam) => h('b', { cls: `exam-badge exam-${exam.toLowerCase()}` }, exam);

const questionHead = (q) => h('p', { cls: 'q-topic' }, examBadge(q.exam), h('i', { cls: `blaze blaze-${q.diff}`, title: BLAZE[q.diff] }), `${SUBJECTS[topicOf(q.topic).subject].name} · ${topicOf(q.topic).name}`);

function options(q, onPick, picked) {
  return h('div', { cls: 'options' }, q.opts.map((text, i) => {
    const state = picked === undefined ? '' : i === q.ans ? ' is-right' : i === picked ? ' is-wrong' : ' is-dim';
    return h('button', { type: 'button', cls: `option${state}`, disabled: picked !== undefined, onclick: () => onPick(i) },
      h('b', null, LETTERS[i]), h('span', null, rich(text)), state === ' is-right' && h('em', null, 'doğru'), state === ' is-wrong' && h('em', null, 'senin'));
  }));
}

function solution(q, line) {
  return h('div', { cls: 'solution', role: 'status' }, h('p', { cls: 'joke' }, line), h('p', null, rich(q.why)));
}

/** Soru seti oynandıktan sonra yenilendiyse eski cevaplar yeni sorulara yapıştırılmaz. */
const isSameSet = (questions, answers) => answers.every((a, i) => a.t === questions[i]?.topic);

function review(questions, answers) {
  if (!isSameSet(questions, answers)) return h('p', { cls: 'hint' }, 'Sorular sen oynadıktan sonra yenilendi. Puanın duruyor, yarın yeni sorular gelecek.');
  return h('section', { cls: 'panel' }, h('h2', null, 'Sorulara dön'), questions.map((q, i) => h('details', null,
    h('summary', null, h('span', { cls: answers[i]?.ok ? 'mark-ok' : 'mark-bad' }, answers[i]?.ok ? 'Doğru' : 'Yanlış'), ` ${i + 1}. `, examBadge(q.exam), ` ${topicOf(q.topic).name}`),
    h('p', { cls: 'q-text' }, rich(q.q)), options(q, () => {}, answers[i]?.c ?? -1), h('p', null, rich(q.why)))));
}

function rivals(ctx, scoreOf) {
  const rows = ctx.standings.players.map((p) => ({ p, score: scoreOf(ctx.state.activity[p.uid]?.[ctx.today] ?? {}) }));
  const done = rows.filter((r) => r.score !== null).sort((a, b) => b.score - a.score);
  const waiting = rows.filter((r) => r.score === null);
  return h('section', { cls: 'panel' }, h('h2', null, 'Bugün odada'),
    h('ol', { cls: 'board board-flat' }, done.map(({ p, score }) => h('li', { cls: p.uid === ctx.uid ? 'is-me' : '' },
      avatar(p.profile.avatar, 34), h('span', { cls: 'board-name' }, h('strong', null, p.profile.nick)), h('span', { cls: 'board-xp' }, score)))),
    waiting.length > 0 && h('p', { cls: 'hint' }, `Henüz oynamayan: ${waiting.map(({ p }) => p.profile.nick).join(', ')}`));
}

/* ---------- Günün kapışması ---------- */

function quizResult(ctx, questions) {
  const { quiz } = ctx.myDay;
  const right = quiz.a.filter((a) => a.ok).length;
  return [topBar(ctx, 'Günün kapışması'),
    h('section', { cls: 'verdict' }, h('p', { cls: 'big-score' }, right, h('span', null, '/10')), h('p', { cls: 'joke' }, quizVerdict(right)),
      h('p', null, `${quizXp(quiz, ctx.today)} puan${isSunday(ctx.today) ? ' (pazar iki katı)' : ''}`), button('Dağa dön', () => ctx.go('dag'), 'btn btn-main')),
    rivals(ctx, (day) => (day.quiz?.done ? quizXp(day.quiz, ctx.today) : null)), review(questions, quiz.a)];
}

export function quizScreen(ctx) {
  const { today, store } = ctx;
  const questions = dailyQuiz(today);
  if (ctx.myDay.quiz?.done) return quizResult(ctx, questions);
  let answers = ctx.myDay.quiz?.a ?? [];
  let timeout = null;
  const box = h('div', { cls: 'game' });
  ctx.onLeave(() => clearTimeout(timeout));

  function finishQuestion(index, choice, started) {
    clearTimeout(timeout);
    const q = questions[index];
    const ms = Math.min(RULES.quizLimitMs, Date.now() - started);
    const answer = { t: q.topic, c: choice, ms, ok: choice === q.ans };
    answers = [...answers, answer];
    const done = answers.length === questions.length;
    attempt(() => store.saveDay(today, { quiz: { a: answers, done } }));
    const key = `${today}${index}${ctx.uid}`;
    const line = choice < 0 ? pickLine(TIMEOUT, key) : pickLine(answer.ok ? RIGHT : WRONG, key);
    draw(index, choice, answer.ok ? `${line} +${answerXp(answer)}` : line, done);
  }

  function draw(index, picked, line, done) {
    const q = questions[index];
    const key = `oda10k-q-${ctx.uid}-${today}-${index}`;
    const started = picked === undefined ? startedAt(key) : 0;
    const elapsed = Date.now() - started;
    if (picked === undefined) timeout = setTimeout(() => finishQuestion(index, -1, started), Math.max(0, RULES.quizLimitMs - elapsed));
    const next = () => {
      if (!done) { draw(index + 1); window.scrollTo(0, 0); return; }
      if (answers.filter((a) => a.ok).length >= 8) confetti();
      ctx.release();
      ctx.refresh();
    };
    box.replaceChildren(
      h('ol', { cls: 'steps', 'aria-label': `Soru ${index + 1} / 10` }, questions.map((_, i) => h('li', { cls: i < answers.length ? (answers[i].ok ? 'ok' : 'bad') : i === index ? 'now' : '' }))),
      picked === undefined ? timerBar(RULES.quizLimitMs, elapsed) : h('div', { cls: 'timer' }),
      questionHead(q), h('p', { cls: 'q-text' }, rich(q.q)),
      options(q, (i) => finishQuestion(index, i, started), picked),
      ...(picked === undefined ? [] : [solution(q, line), button(done ? 'Sonucu gör' : 'Sıradaki soru', next, 'btn btn-main sticky-action')]));
  }

  // Kilit yalnız oyun başlayınca konur: tanıtım ekranı açıkken başka cihazda oynanırsa sonuç görünür.
  const begin = () => { ctx.hold(); draw(answers.length); };
  if (answers.length > 0) begin();
  else {
    box.replaceChildren(h('section', { cls: 'intro' }, h('h2', null, '10 soru, herkese aynı'),
      h('p', null, `Her soruda ${RULES.quizLimitMs / 1000} saniyen var. Sorular sınav ayarında, TYT ve AYT karışık. Doğru ${RULES.quizRight} puan, hızlıysan ${RULES.quizSpeed} puana kadar fazlası. Yanlış puan götürmez, sadece gururu.`),
      h('p', null, 'Kâğıt kalem al. Yarıda çıkarsan kaldığın sorudan devam edersin ama o sorunun süresi işler.'),
      button('Başla', begin, 'btn btn-main')));
  }
  return [topBar(ctx, 'Günün kapışması'), box];
}

/* ---------- Yıldırım turu ---------- */

function boltResult(ctx) {
  const { bolt } = ctx.myDay;
  return [topBar(ctx, 'Yıldırım turu'),
    h('section', { cls: 'verdict' }, h('p', { cls: 'big-score' }, boltXp(bolt)), h('p', { cls: 'joke' }, boltVerdict(boltXp(bolt))),
      h('p', null, `${bolt.ok} doğru, ${bolt.bad} yanlış`), button('Dağa dön', () => ctx.go('dag'), 'btn btn-main')),
    rivals(ctx, (day) => (day.bolt ? boltXp(day.bolt) : null))];
}

export function boltScreen(ctx) {
  if (ctx.myDay.bolt) return boltResult(ctx);
  const { today, store } = ctx;
  const items = dailyBolt(today);
  const box = h('div', { cls: 'game bolt' });
  const score = { ok: 0, bad: 0 };
  let index = 0;
  let running = false;
  let locked = false;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') answer(false);
    if (e.key === 'ArrowRight') answer(true);
  };

  // Her cevapta yazılır: sayfa kapanırsa o ana kadarki puan kaybolmaz.
  const save = () => attempt(() => store.saveDay(today, { bolt: { ...score } }));

  function finish() {
    if (!running) return;
    running = false;
    if (boltXp(score) >= RULES.boltMax) confetti();
    ctx.release();
    ctx.refresh();
  }
  function answer(value) {
    if (!running || locked) return;
    locked = true;
    const right = items[index].truth === value;
    score[right ? 'ok' : 'bad'] += 1;
    save();
    box.classList.add(right ? 'flash-ok' : 'flash-bad');
    later(() => {
      box.classList.remove('flash-ok', 'flash-bad');
      locked = false;
      index += 1;
      if (index >= items.length) finish();
      else drawItem();
    }, BOLT_FLASH_MS);
  }
  function drawItem() {
    const { exam, subject, text } = items[index];
    label.replaceChildren(examBadge(exam), SUBJECTS[subject].name);
    card.replaceChildren(h('span', null, rich(text)));
    tally.textContent = `${boltXp(score)} puan`;
  }
  const card = h('p', { cls: 'bolt-card', 'aria-live': 'assertive' });
  const label = h('p', { cls: 'q-topic bolt-topic' });
  const tally = h('p', { cls: 'bolt-tally' });
  function begin() {
    running = true;
    ctx.hold();
    save(); // Baştan sıfır yazılır: yarıda çıkıp tekrar denemek hakkı yenilemez.
    document.addEventListener('keydown', onKey);
    box.replaceChildren(timerBar(RULES.boltSeconds * 1000, 0), tally, label, card,
      h('div', { cls: 'bolt-buttons' }, button('Yanlış', () => answer(false), 'btn bolt-no'), button('Doğru', () => answer(true), 'btn bolt-yes')));
    drawItem();
    later(finish, RULES.boltSeconds * 1000);
  }
  ctx.onLeave(() => {
    timers.forEach(clearTimeout);
    document.removeEventListener('keydown', onKey);
    running = false;
  });
  box.append(h('section', { cls: 'intro' }, h('h2', null, `${RULES.boltSeconds} saniye`), h('p', null, 'İfade doğru mu, yanlış mı? Doğru cevap 5 puan getirir, yanlış cevap 5 puan götürür. Tavan 100.'),
    h('p', null, 'Tek hakkın var. Başlayınca çıkarsan o ana kadarki puanın yazılır.'), button('Başla', begin, 'btn btn-main')));
  return [topBar(ctx, 'Yıldırım turu'), box];
}

/* ---------- Günün canavarı ---------- */

export function bossScreen(ctx) {
  const { today, store } = ctx;
  const q = dailyBoss(today);
  const [name, taunt] = dailyBossOf(today);
  const saved = ctx.myDay.boss;
  const banner = h('section', { cls: 'boss-banner' }, h('h2', null, name), h('p', null, taunt));

  if (saved?.ok !== undefined) {
    return [topBar(ctx, 'Günün canavarı'), banner,
      h('section', { cls: 'verdict' }, h('p', { cls: 'big-score' }, bossXp(saved) > 0 ? `+${bossXp(saved)}` : bossXp(saved)),
        h('p', { cls: 'joke' }, saved.ok ? `${name} tası tarağı topladı.` : `${name} bugün kazandı. Yarın kuzeni gelecek.`), button('Dağa dön', () => ctx.go('dag'), 'btn btn-main')),
      isSameSet([q], [saved]) && h('section', { cls: 'panel' }, questionHead(q), h('p', { cls: 'q-text' }, rich(q.q)), options(q, () => {}, saved.c ?? -1), h('p', null, rich(q.why))),
      rivals(ctx, (day) => (day.boss?.ok !== undefined ? bossXp(day.boss) : null))];
  }

  let timeout = null;
  ctx.onLeave(() => clearTimeout(timeout));
  const box = h('div', { cls: 'game' });
  const finish = (choice) => {
    clearTimeout(timeout);
    const ok = choice === q.ans;
    // Sonuç ekranını kayıt dinleyicisi açar; burada yenilemek eski kaydı gösterip soruyu geri getirirdi.
    ctx.release();
    attempt(() => store.saveDay(today, { boss: { ok, c: choice } }));
    if (ok) confetti();
  };
  const fight = (started) => {
    ctx.hold();
    const elapsed = Date.now() - started;
    timeout = setTimeout(() => finish(-1), Math.max(0, BOSS_LIMIT_MS - elapsed));
    box.replaceChildren(timerBar(BOSS_LIMIT_MS, elapsed), questionHead(q), h('p', { cls: 'q-text' }, rich(q.q)), options(q, finish));
  };
  if (saved) fight(saved.started);
  else {
    box.append(h('section', { cls: 'intro' }, h('p', null, examBadge(q.exam), ' Konu: ', h('strong', null, topicOf(q.topic).name), '. Soruyu görmeden kaç puan yatırıyorsun?'),
      h('div', { cls: 'stakes' }, RULES.stakes.map((stake) => button([h('strong', null, stake), h('span', null, stake ? `yenersen +${RULES.bossWin + stake}, yenilirsen −${stake}` : `yenersen +${RULES.bossWin}, risk yok`)], () => {
        const started = Date.now();
        attempt(() => store.saveDay(today, { boss: { stake, started, t: q.topic } }));
        fight(started);
      }, 'stake'))), h('p', { cls: 'hint' }, '10 dakikan var. Süre soruyu gördüğün an başlar. Cevaplamadan kaçarsan yatırdığın puan gece canavara kalır.')));
  }
  return [topBar(ctx, 'Günün canavarı'), banner, box];
}
