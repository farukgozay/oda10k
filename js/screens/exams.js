import { netOf, RULES, totalNet } from '../core/scoring.js';
import { prettyDate } from '../core/time.js';
import { EXAMS, examTotal, TOPICS, topicOf } from '../core/topics.js';
import { attempt, button, confetti, field, h, segmented, sheet, toast } from '../ui/dom.js';
import { avatar } from '../ui/avatar.js';
import { EMPTY, EXAM_LINES } from '../ui/jokes.js';

const show = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });
const numberInput = (props) => h('input', { type: 'number', inputmode: 'numeric', min: 0, ...props });

function newExamSheet(ctx) {
  sheet('Yeni deneme', (close) => {
    let type = 'TYT';
    let solo = false;
    const name = h('input', { maxlength: 40, placeholder: 'ör. Okul denemesi 5', required: true });
    const date = h('input', { type: 'date', value: ctx.today, max: ctx.today, required: true });
    const choices = h('div', { cls: 'stack' });
    const draw = () => choices.replaceChildren(
      segmented('Tür', [['TYT', 'TYT'], ['AYT', 'AYT sayısal']], type, (id) => { type = id; draw(); }),
      segmented('Kimler girdi', [['oda', 'Hep beraber'], ['solo', 'Tek başıma']], solo ? 'solo' : 'oda', (id) => { solo = id === 'solo'; draw(); }));
    draw();
    return h('form', { cls: 'stack', onsubmit: (e) => {
      e.preventDefault();
      if (!name.value.trim()) { toast('Denemeye bir ad ver.'); return; }
      attempt(() => ctx.store.addExam({ name: name.value.trim(), date: date.value, type, solo }));
      close();
    } }, choices, field('Deneme adı', name), field('Tarih', date), h('button', { cls: 'btn btn-main', type: 'submit' }, 'Denemeyi aç'));
  });
}

function guessSheet(ctx, exam, current) {
  sheet('Netini tahmin et', (close) => {
    const input = numberInput({ max: examTotal(exam.type), step: '0.25', inputmode: 'decimal', value: current ?? '', required: true });
    return h('form', { cls: 'stack', onsubmit: (e) => {
      e.preventDefault();
      attempt(() => ctx.store.saveResult(exam.id, { guess: Number(input.value) }));
      close();
    } }, h('p', null, `Gerçek netine en çok yaklaşan ${RULES.bestGuess} puan kapar. Alçakgönüllülük burada para etmiyor.`), field(`${exam.type} tahminin`, input), h('button', { cls: 'btn btn-main', type: 'submit' }, 'Tahmini kilitle'));
  });
}

function topicPicker(exam, wrong, onChange) {
  const box = h('div', { cls: 'stack' });
  const subjects = [...new Set(EXAMS[exam.type].flatMap((part) => part.topics))];
  const draw = () => box.replaceChildren(
    h('ul', { cls: 'chosen' }, Object.entries(wrong).filter(([, n]) => n > 0).map(([id, n]) => h('li', null, h('span', null, topicOf(id).name),
      button('−', () => { wrong = { ...wrong, [id]: n - 1 }; onChange(wrong); draw(); }, 'icon-btn', { 'aria-label': `${topicOf(id).name} azalt` }), h('b', null, n),
      button('+', () => { wrong = { ...wrong, [id]: n + 1 }; onChange(wrong); draw(); }, 'icon-btn', { 'aria-label': `${topicOf(id).name} artır` })))),
    h('select', { 'aria-label': 'Yanlış yapılan konu ekle', onchange: (e) => { const id = e.target.value; wrong = { ...wrong, [id]: (wrong[id] ?? 0) + 1 }; onChange(wrong); draw(); } },
      h('option', { value: '', selected: true, disabled: true }, 'Yanlış ya da boş konu ekle'),
      subjects.map((subject) => TOPICS.filter((t) => t.subject === subject).map((t) => h('option', { value: t.id }, t.name)))));
  draw();
  return box;
}

function resultSheet(ctx, exam, current) {
  sheet(exam.name, (close) => {
    const parts = EXAMS[exam.type];
    let values = Object.fromEntries(parts.map((p) => [p.id, { d: current?.subjects?.[p.id]?.d ?? '', y: current?.subjects?.[p.id]?.y ?? '' }]));
    let wrong = current?.wrong ?? {};
    const totalBox = h('output', { cls: 'net-total' }, '0');
    const clean = () => Object.fromEntries(parts.map((p) => [p.id, { d: Math.round(Number(values[p.id].d) || 0), y: Math.round(Number(values[p.id].y) || 0) }]));
    const update = () => { totalBox.textContent = `${show(totalNet(clean()))} net`; };
    const cell = (part, key, label) => numberInput({ max: part.total, value: values[part.id][key], 'aria-label': `${part.name} ${label}`, placeholder: label, oninput: (e) => {
      values = { ...values, [part.id]: { ...values[part.id], [key]: e.target.value } };
      update();
    } });
    update();
    return h('form', { cls: 'stack', onsubmit: (e) => {
      e.preventDefault();
      const subjects = clean();
      const bad = parts.find((p) => subjects[p.id].d < 0 || subjects[p.id].y < 0 || subjects[p.id].d + subjects[p.id].y > p.total);
      if (bad) { toast(`${bad.name} ${bad.total} soru. Doğru ve yanlış toplamını kontrol et.`); return; }
      attempt(() => ctx.store.saveResult(exam.id, { subjects, wrong }));
      confetti();
      close();
    } }, h('div', { cls: 'result-grid' }, parts.map((part) => [h('span', null, part.name, h('small', null, ` ${part.total} soru`)), cell(part, 'd', 'doğru'), cell(part, 'y', 'yanlış')])),
    totalBox, h('h3', null, 'Hangi konular kaçtı?'), h('p', { cls: 'hint' }, 'İsteğe bağlı ama analiz asıl buradan besleniyor. İki dakikanı alır.'),
    topicPicker(exam, wrong, (next) => { wrong = next; }), h('button', { cls: 'btn btn-main sticky-action', type: 'submit' }, 'Sonucu kaydet'));
  });
}

function podium(ctx, exam, entries) {
  const { byUid } = ctx.standings;
  const ranked = [...entries].sort((a, b) => b.net - a.net);
  const parts = EXAMS[exam.type];
  const topGain = Math.max(...ranked.map((r) => r.gain ?? 0));
  return h('ol', { cls: 'podium' }, ranked.map((r) => {
    const notes = [
      r.gain !== null && `ortalamasına göre ${r.gain >= 0 ? '+' : '−'}${show(Math.abs(r.gain))}`,
      r.crowns.length > 0 && `taç: ${r.crowns.map((id) => parts.find((p) => p.id === id).name).join(', ')}`,
      r.bestGuess && `tahmin ustası (${show(r.miss)} fark)`,
    ].filter(Boolean);
    const line = r.rank === 0 && r.rivalCount > 1 ? EXAM_LINES.first : r.gain >= 3 && r.gain === topGain ? EXAM_LINES.up : r.miss !== null && r.miss <= 1 ? EXAM_LINES.guess : null;
    return h('li', { cls: r.uid === ctx.uid ? 'is-me' : '' }, h('span', { cls: 'rank' }, r.rank + 1), avatar(byUid[r.uid].profile.avatar, 40),
      h('div', { cls: 'board-name' }, h('strong', null, byUid[r.uid].profile.nick), h('small', null, notes.join(' · ') || 'ilk denemesi'), line && h('small', { cls: 'joke' }, line)),
      h('div', { cls: 'podium-net' }, h('strong', null, show(r.net)), h('small', null, `+${r.xp} puan`)));
  }));
}

function examCard(ctx, exam) {
  const mine = ctx.state.results.find((r) => r.examId === exam.id && r.uid === ctx.uid);
  const entries = ctx.standings.exams.filter((r) => r.examId === exam.id);
  const entered = Boolean(mine?.subjects);
  const guesses = ctx.state.results.filter((r) => r.examId === exam.id && typeof r.guess === 'number' && ctx.standings.byUid[r.uid]);
  return h('article', { cls: 'panel exam' },
    h('header', { cls: 'panel-head' }, h('div', null, h('h2', null, exam.name), h('p', { cls: 'hint' }, `${prettyDate(exam.date)}${exam.solo ? ' · tek başına' : ''}`)), h('span', { cls: 'exam-type' }, exam.type)),
    entered ? podium(ctx, exam, entries) : h('div', { cls: 'stack' },
      h('p', null, entries.length > 0 ? `${entries.length} kişi sonucunu girdi. Seninkini girince tablo açılır.` : 'İlk sonucu sen gir, kürsü senin.'),
      !exam.solo && guesses.length > 0 && h('p', { cls: 'hint' }, `Tahminler: ${guesses.map((r) => `${ctx.standings.byUid[r.uid].profile.nick} ${show(r.guess)}`).join(' · ')}`),
      h('div', { cls: 'row' }, button('Sonucumu gir', () => resultSheet(ctx, exam, mine), 'btn btn-main'),
        !exam.solo && button(mine?.guess === undefined ? 'Netimi tahmin et' : `Tahminim ${show(mine.guess)}`, () => guessSheet(ctx, exam, mine?.guess), 'btn'))),
    entered && button('Sonucumu düzelt', () => resultSheet(ctx, exam, mine), 'link'));
}

function crowns(ctx) {
  const latest = (type) => ctx.standings.exams.filter((r) => r.exam.type === type && !r.exam.solo && r.rivalCount > 1).at(-1)?.examId;
  const holders = ['TYT', 'AYT'].flatMap((type) => {
    const entries = ctx.standings.exams.filter((r) => r.examId === latest(type));
    return EXAMS[type].map((part) => ({ part, type, best: entries.find((r) => r.crowns.includes(part.id)) }))
      .filter((c) => c.best);
  });
  if (!holders.length || !ctx.standings.exams.some((r) => r.uid === ctx.uid)) return null;
  return h('section', { cls: 'crowns' }, h('h2', null, 'Ders taçları'), h('p', { cls: 'hint' }, 'Son oda denemelerinde o dersin en yüksek neti.'),
    h('ul', null, holders.map(({ part, type, best }) => h('li', null, h('small', null, `${type} ${part.name}`), h('strong', null, ctx.standings.byUid[best.uid].profile.nick), h('span', null, show(netOf(best.subjects[part.id].d, best.subjects[part.id].y)))))));
}

export function examsScreen(ctx) {
  const visible = Object.values(ctx.state.exams).filter((e) => !e.solo || e.by === ctx.uid)
    .sort((a, b) => b.date.localeCompare(a.date) || b.at - a.at);
  return [
    h('header', { cls: 'screen-head' }, h('h1', null, 'Deneme arenası'), button('Yeni deneme', () => newExamSheet(ctx), 'btn btn-main')),
    h('p', { cls: 'lead' }, `Kendi ortalamanı geçtiğin her net ${RULES.perNetGain} puan. Yani sonuncu olan da haftanın en çok kazananı olabilir.`),
    crowns(ctx),
    visible.length ? h('div', { cls: 'cards' }, visible.map((exam) => examCard(ctx, exam))) : h('p', { cls: 'empty' }, EMPTY.exams),
  ];
}
