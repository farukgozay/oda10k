import { SEASON } from '../config.js';
import { boltXp, bossXp, logsXp, quizXp, RULES } from '../core/scoring.js';
import { diffDays, isSunday } from '../core/time.js';
import { SUBJECTS, TOPICS, topicOf } from '../core/topics.js';
import { attempt, button, field, h, segmented, sheet, toast } from '../ui/dom.js';
import { avatar } from '../ui/avatar.js';
import { mountain } from '../ui/mountain.js';
import { campOf, CHEERS, DONE_LINES, EMPTY, HOME_LINES, pickLine, titleOf, weeklyBeastOf } from '../ui/jokes.js';
import { playerSheet } from './profile.js';

const view = { board: 'week' };
const PRIZE_MAX = 120;

function sign({ title, note, time, done, onclick }) {
  return h('li', null, h('button', { type: 'button', cls: `sign${done ? ' is-done' : ''}`, onclick },
    h('span', { cls: 'sign-text' }, h('strong', null, title), h('span', null, note)),
    h('span', { cls: 'sign-time' }, done ? '✓' : time)));
}

function todaySigns(ctx) {
  const { myDay, go, today } = ctx;
  const { quiz, bolt, boss, logs } = myDay;
  const bossDone = boss?.ok !== undefined;
  return h('ul', { cls: 'signs' },
    sign({ title: 'Günün kapışması', time: '15 dk', done: quiz?.done, onclick: () => go('kapisma'),
      note: quiz?.done ? `${quiz.a.filter((a) => a.ok).length} doğru, ${quizXp(quiz, today)} puan` : quiz ? `${quiz.a.length}. soruda kaldın` : isSunday(today) ? 'Pazar finali: puanlar iki kat' : 'Herkese aynı 10 soru' }),
    sign({ title: 'Yıldırım turu', time: '2 dk', done: Boolean(bolt), onclick: () => go('yildirim'),
      note: bolt ? `${boltXp(bolt)} puan` : `${RULES.boltSeconds} saniye, doğru mu yanlış mı` }),
    sign({ title: 'Günün canavarı', time: '3 dk', done: bossDone, onclick: () => go('canavar'),
      note: bossDone ? `${boss.ok ? 'Yendin' : 'Kaçtı'}, ${bossXp(boss)} puan` : 'Tek zor soru, puanını ortaya koy' }),
    sign({ title: 'Emek defteri', time: '1 dk', done: false, onclick: () => logSheet(ctx),
      note: logs?.length ? `Bugün ${logs.reduce((a, l) => a + l.min, 0)} dk, ${logsXp(logs)} puan. Ekle` : 'Bugün ne çalıştın?' }));
}

export function logSheet(ctx) {
  sheet('Emek defteri', (close) => {
    const form = h('form', { cls: 'stack' });
    let subject = 'mat';
    const draft = { min: '45', d: '', y: '' };
    const number = (key, max) => h('input', { type: 'number', inputmode: 'numeric', min: 0, max, value: draft[key], oninput: (e) => { draft[key] = e.target.value; } });
    const save = (e) => {
      e.preventDefault();
      const [min, d, y] = ['min', 'd', 'y'].map((k) => Math.round(Number(draft[k]) || 0));
      if (min < 5 || min > 600) { toast('Süre 5 ile 600 dakika arasında olmalı.'); return; }
      if (d < 0 || y < 0 || d + y > 500) { toast('Soru sayılarını kontrol et.'); return; }
      const entry = { s: subject, topic: form.elements.topic.value, min, d, y };
      attempt(() => ctx.store.saveDay(ctx.today, { logs: [...(ctx.latestDay().logs ?? []), entry] }));
      toast(min >= 180 ? 'Kaydedildi. Bir su iç, sandalye de dinlensin.' : 'Kaydedildi. Dağ bunu gördü.');
      close();
    };
    function draw() {
      form.replaceChildren(
        segmented('Ders', Object.entries(SUBJECTS).map(([id, x]) => [id, x.name]), subject, (id) => { subject = id; draw(); }),
        field('Konu', h('select', { name: 'topic' }, TOPICS.filter((t) => t.subject === subject).map((t) => h('option', { value: t.id }, t.name)))),
        field('Süre (dakika)', number('min', 600)),
        h('div', { cls: 'two' }, field('Doğru', number('d', 500)), field('Yanlış', number('y', 500))),
        h('p', { cls: 'hint' }, `Günde en çok ${RULES.logMinutesMax + RULES.logQuestionsMax} puan verir, yani 14 saat yazmanın dağa faydası yok.`),
        h('button', { cls: 'btn btn-main', type: 'submit' }, 'Kaydet'));
    }
    form.addEventListener('submit', save);
    draw();
    const logs = ctx.myDay.logs ?? [];
    return h('div', { cls: 'stack' }, form, logs.length > 0 && h('ul', { cls: 'plain' }, logs.map((l) => h('li', null, `${topicOf(l.topic).name}: ${l.min} dk, ${l.d} doğru ${l.y} yanlış`))));
  });
}

function board(ctx) {
  const key = view.board;
  const rows = [...ctx.standings.players].sort((a, b) => b[key] - a[key]);
  return h('section', { cls: 'panel' },
    h('div', { cls: 'panel-head' }, h('h2', null, 'Sıralama'),
      segmented('Sıralama dönemi', [['today', 'Bugün'], ['week', 'Hafta'], ['xp', 'Sezon']], key, (id) => { view.board = id; ctx.refresh(); })),
    h('ol', { cls: 'board' }, rows.map((p) => {
      const rank = rows.filter((q) => q[key] > p[key]).length + 1;
      return h('li', { cls: p.uid === ctx.uid ? 'is-me' : '' }, h('button', { type: 'button', onclick: () => playerSheet(ctx, p.uid) },
        h('span', { cls: 'rank' }, rank), avatar(p.profile.avatar, 40),
        h('span', { cls: 'board-name' }, h('strong', null, p.profile.nick), h('small', null, `${titleOf(p.level)} · ${p.streak} gün seri`)),
        h('span', { cls: 'board-xp' }, p[key].toLocaleString('tr-TR'))));
    })));
}

function beast(ctx) {
  const { weeks, byUid } = ctx.standings;
  const week = weeks[0];
  const [name, taunt] = weeklyBeastOf(weeks.length - 1);
  const left = Math.max(0, week.hp - week.damage);
  const helpers = Object.entries(week.xp).filter(([, xp]) => xp > 0).sort((a, b) => b[1] - a[1]);
  return h('section', { cls: `panel beast${week.beaten ? ' is-beaten' : ''}` },
    h('p', { cls: 'beast-tag' }, 'Haftanın canavarı, hep birlikte'), h('h2', null, name), h('p', null, week.beaten ? `Yenildi! Vuran herkese ${RULES.beastBonus} puan.` : taunt),
    h('div', { cls: 'hp', role: 'img', 'aria-label': `Kalan can ${left}` }, h('span', { style: { transform: `scaleX(${left / week.hp || 0})` } })),
    h('p', { cls: 'hint' }, `Kalan can ${left.toLocaleString('tr-TR')} / ${week.hp.toLocaleString('tr-TR')}. Topladığınız her puan bir vuruş.`),
    helpers.length > 0 && h('p', { cls: 'hint' }, helpers.map(([uid, xp]) => `${byUid[uid].profile.nick} ${xp}`).join(' · ')));
}

function prize(ctx) {
  const edit = () => sheet('Haftanın iddiası', (close) => {
    const input = h('input', { maxlength: PRIZE_MAX, value: ctx.state.prize?.text ?? '' });
    return h('form', { cls: 'stack', onsubmit: (e) => {
      e.preventDefault();
      attempt(() => ctx.store.savePrize(input.value.trim()));
      close();
    } }, field('Kaybeden ne yapar, kazanan ne alır?', input, 'Bütün oda görür. Para değil, çay, tost, bulaşık.'), h('button', { cls: 'btn btn-main', type: 'submit' }, 'İddiayı koy'));
  });
  return h('section', { cls: 'prize' }, h('h2', null, 'Haftanın iddiası'),
    h('p', null, ctx.state.prize?.text || 'Henüz iddia yok. İddiasız dağ, tuzsuz çorba.'), button('Değiştir', edit, 'link'));
}

function cheers(ctx) {
  const { byUid } = ctx.standings;
  const known = ctx.state.cheers.filter((c) => byUid[c.from] && byUid[c.to] && CHEERS[c.k]).slice(0, 6);
  return h('section', { cls: 'panel' }, h('h2', null, 'Laf atmalar'),
    known.length === 0 ? h('p', { cls: 'hint' }, EMPTY.cheers)
      : h('ul', { cls: 'cheers' }, known.map((c) => h('li', { cls: c.to === ctx.uid ? 'to-me' : '' },
        h('small', null, `${byUid[c.from].profile.nick} → ${c.to === ctx.uid ? 'sana' : byUid[c.to].profile.nick}`), h('p', null, CHEERS[c.k])))),
    h('p', { cls: 'hint' }, 'Laf atmak için sıralamadan birine dokun.'));
}

export function homeScreen(ctx) {
  const { me, today, myDay, standings, state } = ctx;
  const elapsed = Math.max(0, diffDays(state.seasonStart, today));
  const season = diffDays(state.seasonStart, SEASON.tyt);
  const pace = Math.round((elapsed / season) * RULES.summitMeters);
  const daysLeft = diffDays(today, SEASON.tyt);
  const allDone = myDay.quiz?.done && myDay.bolt && myDay.boss?.ok !== undefined;
  const gap = me.altitude - pace;
  return [
    h('section', { cls: 'peak', 'aria-label': 'Dağ' },
      h('div', { cls: 'peak-head' },
        h('p', { cls: 'countdown' }, h('strong', null, daysLeft > 0 ? daysLeft : 0), h('span', null, daysLeft > 0 ? 'gün sonra TYT' : daysLeft === 0 ? 'Bugün o gün. Bas kalemi!' : 'Sınav bitti, hak ettiğin tatil')),
        h('p', { cls: 'altitude' }, h('strong', null, `${me.altitude.toLocaleString('tr-TR')} m`), h('span', null, campOf(me.altitude)))),
      mountain(standings.players, ctx.uid, pace, (uid) => playerSheet(ctx, uid)),
      h('p', { cls: 'pace' }, h('i', { cls: 'pace-flag', 'aria-hidden': 'true' }), gap >= 0 ? `Zirve temposunun ${gap.toLocaleString('tr-TR')} m önündesin.` : `Bugünkü zirve temposu ${pace.toLocaleString('tr-TR')} m. Arada ${(-gap).toLocaleString('tr-TR')} m var.`)),
    h('div', { cls: 'home-side' },
      h('section', { cls: 'today' },
        h('div', { cls: 'today-head' }, h('h1', null, 'Bugünün rotası'), h('p', { cls: 'streak' }, h('strong', null, me.streak), ' gün seri')),
        h('p', { cls: 'joke' }, pickLine(allDone ? DONE_LINES : HOME_LINES, today + ctx.uid)), todaySigns(ctx)),
      board(ctx), beast(ctx), prize(ctx), cheers(ctx)),
  ];
}
