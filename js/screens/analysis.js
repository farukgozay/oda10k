import { DEFAULT_GOALS } from '../config.js';
import { minutesBySubject, prescription, sectionReport, topicReport } from '../core/analysis.js';
import { prettyDate } from '../core/time.js';
import { examTotal, SUBJECTS, topicOf } from '../core/topics.js';
import { h, segmented } from '../ui/dom.js';
import { bars, netChart } from '../ui/charts.js';
import { EMPTY } from '../ui/jokes.js';

const view = { type: 'TYT', days: 7, rival: '' };
const show = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 });

function netPanel(ctx, exams, goal) {
  const points = exams.filter((r) => r.exam.type === view.type).map((r) => ({ date: r.exam.date, name: r.exam.name, net: r.net }));
  if (!points.length) return h('p', { cls: 'hint' }, `Henüz ${view.type} sonucu girmedin. Deneme sekmesinden eklenince çizgi burada başlar.`);
  const recent = points.slice(-3);
  const average = recent.reduce((a, p) => a + p.net, 0) / recent.length;
  const gap = goal - average;
  return [
    h('p', { cls: 'headline' }, h('strong', null, show(average)), h('span', null, ` net, son ${recent.length} denemenin ortalaması. `, gap > 0 ? `Hedefine ${show(gap)} net var.` : 'Hedefinin üstündesin, hedefi büyüt.')),
    netChart(points, goal),
    h('details', null, h('summary', null, 'Tablo olarak gör'), h('table', null, h('thead', null, h('tr', null, h('th', null, 'Deneme'), h('th', null, 'Tarih'), h('th', null, 'Net'))),
      h('tbody', null, [...points].reverse().map((p) => h('tr', null, h('td', null, p.name), h('td', null, prettyDate(p.date)), h('td', null, show(p.net))))))),
  ];
}

function sectionPanel(ctx, exams) {
  const mine = sectionReport(exams, view.type);
  if (!mine.length) return null;
  const biggest = [...mine].sort((a, b) => b.left - a.left)[0];
  const others = ctx.standings.players.filter((p) => p.uid !== ctx.uid);
  const rival = others.find((p) => p.uid === view.rival);
  const theirs = rival ? sectionReport(ctx.standings.exams.filter((r) => r.uid === rival.uid), view.type) : [];
  return h('section', { cls: 'panel' }, h('h2', null, 'Netler nerede kalıyor?'),
    h('p', null, `En çok net ${biggest.name} bölümünde kalıyor: ${show(biggest.left)} net.`),
    bars(mine.map((part) => ({ name: part.name, value: part.average, max: part.total, note: `${show(part.average)} / ${part.total}` }))),
    h('label', { cls: 'field' }, h('span', { cls: 'field-label' }, 'Kafa kafaya'), h('select', { onchange: (e) => { view.rival = e.target.value; ctx.refresh(); } },
      h('option', { value: '' }, 'Bir rakip seç'), others.map((p) => h('option', { value: p.uid, selected: p.uid === view.rival }, p.profile.nick)))),
    rival && (theirs.length ? h('table', null, h('thead', null, h('tr', null, h('th', null, 'Bölüm'), h('th', null, 'Sen'), h('th', null, rival.profile.nick), h('th', null, 'Fark'))),
      h('tbody', null, mine.map((part, i) => { const d = part.average - theirs[i].average; return h('tr', null, h('td', null, part.name), h('td', null, show(part.average)), h('td', null, show(theirs[i].average)), h('td', null, `${d >= 0 ? '+' : '−'}${show(Math.abs(d))}`)); })))
      : h('p', { cls: 'hint' }, `${rival.profile.nick} henüz ${view.type} girmemiş. Strateji gizliliği diyor.`)));
}

function timePanel(ctx) {
  const minutes = minutesBySubject(ctx.myDays, ctx.today, view.days);
  const rows = Object.entries(minutes).sort((a, b) => b[1] - a[1]);
  const total = rows.reduce((a, [, m]) => a + m, 0);
  const missing = ['mat', 'geo', 'fiz', 'kim', 'bio'].filter((id) => !minutes[id]).map((id) => SUBJECTS[id].name);
  return h('section', { cls: 'panel' }, h('div', { cls: 'panel-head' }, h('h2', null, 'Süre nereye gitti?'),
    segmented('Dönem', [[7, '7 gün'], [28, '28 gün']], view.days, (n) => { view.days = n; ctx.refresh(); })),
  total === 0 ? h('p', { cls: 'hint' }, 'Bu dönemde çalışma kaydı yok. Dağ sayfasındaki Emek defterine yazınca dolar.') : [
    h('p', null, `Toplam ${Math.floor(total / 60)} saat ${total % 60} dakika.${missing.length ? ` Hiç kayıt olmayan: ${missing.join(', ')}.` : ''}`),
    bars(rows.map(([id, m]) => ({ name: SUBJECTS[id].name, value: m, max: rows[0][1], note: m >= 60 ? `${show(m / 60)} sa` : `${m} dk` })))]);
}

function topicPanel(report) {
  const seen = report.filter((t) => t.right + t.wrong + t.examWrong > 0).sort((a, b) => b.need - a.need);
  if (!seen.length) return null;
  return h('section', { cls: 'panel' }, h('h2', null, 'Konu konu durum'), h('details', null, h('summary', null, `${seen.length} konunun tablosu`),
    h('table', null, h('thead', null, h('tr', null, h('th', null, 'Konu'), h('th', null, 'Günlük D/Y'), h('th', null, 'Denemede yanlış'), h('th', null, 'Süre'))),
      h('tbody', null, seen.map((t) => h('tr', null, h('td', null, topicOf(t.id).name), h('td', null, `${t.right}/${t.wrong}`), h('td', null, t.examWrong || '–'), h('td', null, t.minutes ? `${t.minutes} dk` : '–')))))));
}

export function analysisScreen(ctx) {
  const exams = ctx.standings.exams.filter((r) => r.uid === ctx.uid);
  const report = topicReport(ctx.myDays, exams, ctx.today);
  const doses = prescription(report);
  const goal = Math.min(examTotal(view.type), ctx.me.profile.goals?.[view.type] ?? DEFAULT_GOALS[view.type]);
  return [
    h('header', { cls: 'screen-head' }, h('h1', null, 'Analiz'), segmented('Sınav', [['TYT', 'TYT'], ['AYT', 'AYT']], view.type, (id) => { view.type = id; ctx.refresh(); })),
    h('div', { cls: 'cards' },
      h('section', { cls: 'recipe' }, h('h2', null, 'Haftanın reçetesi'),
        doses.length ? h('ol', null, doses.map((d) => h('li', null, h('strong', null, d.topic.name), h('span', null, `${SUBJECTS[d.topic.subject].name} · ${d.reason}`)))) : h('p', null, EMPTY.analysis),
        doses.length > 0 && h('p', { cls: 'hint' }, 'Günde bir konu, aç karnına. Yan etkisi: net artışı.')),
      h('section', { cls: 'panel' }, h('h2', null, `${view.type} netlerin`), netPanel(ctx, exams, goal)),
      sectionPanel(ctx, exams), timePanel(ctx), topicPanel(report)),
  ];
}
