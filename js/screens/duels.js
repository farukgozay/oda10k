import { RULES } from '../core/scoring.js';
import { diffDays, prettyDate } from '../core/time.js';
import { SUBJECTS, TOPICS, topicOf } from '../core/topics.js';
import { attempt, button, confetti, field, h, rich, segmented, sheet, toast } from '../ui/dom.js';
import { EMPTY } from '../ui/jokes.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const VISIBLE_DAYS = 14;
const IMAGE_LIMIT = 650_000;
const IMAGE_SIDE = 1200;

const imageCache = new Map();
/** Her canlı güncellemede aynı fotoğraf yeniden indirilmesin. */
function loadImage(store, id) {
  if (!imageCache.has(id)) {
    imageCache.set(id, store.loadDuelImage(id).catch((error) => { imageCache.delete(id); throw error; }));
  }
  return imageCache.get(id);
}

/** Fotoğrafı küçültür; veritabanındaki belge sınırına sığana kadar sıkıştırır. */
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  for (const [side, quality] of [[IMAGE_SIDE, 0.75], [1000, 0.6], [800, 0.5]]) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = h('canvas', { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL('image/jpeg', quality);
    if (data.length < IMAGE_LIMIT) return data;
  }
  throw new Error('Fotoğraf çok büyük');
}

function newDuelSheet(ctx) {
  sheet('Tuzak kur', (close) => {
    let subject = 'mat';
    let answer = 0;
    let image = null;
    const text = h('textarea', { rows: 3, maxlength: 600, placeholder: 'Soruyu yaz ya da fotoğrafını çek' });
    const preview = h('div', { cls: 'preview' });
    const photo = h('input', { type: 'file', accept: 'image/*', onchange: async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        image = await shrink(file);
        preview.replaceChildren(h('img', { src: image, alt: 'Soru fotoğrafı' }));
      } catch (error) {
        console.error(error);
        toast('Fotoğraf okunamadı. Daha küçük ya da JPG bir fotoğraf dene.');
      }
    } });
    const opts = LETTERS.map((l) => h('input', { maxlength: 80, placeholder: `${l} şıkkı`, 'aria-label': `${l} şıkkı` }));
    const topic = h('div', { cls: 'stack' });
    const correct = h('div');
    const drawTopic = () => topic.replaceChildren(segmented('Ders', Object.entries(SUBJECTS).map(([id, x]) => [id, x.name]), subject, (id) => { subject = id; drawTopic(); }),
      field('Konu', h('select', { name: 'topic' }, TOPICS.filter((t) => t.subject === subject).map((t) => h('option', { value: t.id }, t.name)))));
    const drawCorrect = () => correct.replaceChildren(segmented('Doğru şık', LETTERS.map((l, i) => [i, l]), answer, (i) => { answer = i; drawCorrect(); }));
    drawTopic();
    drawCorrect();
    return h('form', { cls: 'stack', onsubmit: (e) => {
      e.preventDefault();
      const options = opts.map((o, i) => o.value.trim() || (image ? LETTERS[i] : ''));
      if (!text.value.trim() && !image) { toast('Soru metni ya da fotoğraf gerekli.'); return; }
      if (options.some((o) => !o)) { toast('Fotoğraf yoksa beş şıkkın da dolu olmalı.'); return; }
      attempt(async () => {
        await Promise.all([
          ctx.store.addDuel({ text: text.value.trim(), opts: options, ans: answer, topic: e.target.elements.topic.value, date: ctx.today }, image),
          ctx.store.saveDay(ctx.today, { posted: true }),
        ]);
      });
      toast('Tuzak kuruldu. Şimdi masum masum bekle.');
      close();
    } }, h('p', { cls: 'hint' }, `Yanılan her arkadaşın sana ${RULES.duelFooled} puan yazar. Günde bir tuzak kurabilirsin.`),
    field('Soru', text), field('Soru fotoğrafı', photo, 'Şıklar fotoğrafta görünüyorsa aşağıyı boş bırakabilirsin.'), preview,
    h('div', { cls: 'stack tight' }, opts), h('span', { cls: 'field-label' }, 'Doğru şık'), correct, topic, h('button', { cls: 'btn btn-main sticky-action', type: 'submit' }, 'Tuzağı kur'));
  });
}

function answersOf(ctx, duelId) {
  return Object.entries(ctx.state.activity).filter(([uid]) => ctx.standings.byUid[uid]).flatMap(([uid, days]) =>
    Object.values(days).filter((day) => day.duels?.[duelId]).map((day) => ({ nick: ctx.standings.byUid[uid].profile.nick, uid, ...day.duels[duelId] })));
}

function duelCard(ctx, duel) {
  const answers = answersOf(ctx, duel.id);
  const mine = answers.find((a) => a.uid === ctx.uid);
  const isAuthor = duel.by === ctx.uid;
  const revealed = isAuthor || Boolean(mine);
  const fooled = answers.filter((a) => !a.ok);
  const solved = answers.filter((a) => a.ok);
  const pick = (c) => {
    const ok = c === duel.ans;
    attempt(() => ctx.store.saveDay(ctx.today, { duels: { [duel.id]: { c, ok, by: duel.by } } }));
    if (ok) confetti();
    toast(ok ? `Tuzağı gördün, üstünden atladın. +${RULES.duelRight}` : 'Çat! Ayağın tuzakta kaldı.');
  };
  const holder = h('div', { cls: 'preview' });
  if (duel.hasImage) {
    loadImage(ctx.store, duel.id).then((data) => {
      holder.replaceChildren(data?.startsWith('data:image/') ? h('img', { src: data, alt: 'Soru fotoğrafı' }) : 'Fotoğraf bulunamadı.');
    }).catch(() => holder.replaceChildren('Fotoğraf yüklenemedi. Sayfayı yenile.'));
  }
  return h('article', { cls: 'panel duel' },
    h('header', { cls: 'panel-head' }, h('div', null, h('h2', null, isAuthor ? 'Senin tuzağın' : `${ctx.standings.byUid[duel.by].profile.nick} tuzak kurdu`), h('p', { cls: 'hint' }, `${topicOf(duel.topic).name} · ${prettyDate(duel.date)}`))),
    duel.text && h('p', { cls: 'q-text' }, rich(duel.text)), duel.hasImage && holder,
    h('div', { cls: 'options' }, duel.opts.map((text, i) => {
      const state = !revealed ? '' : i === duel.ans ? ' is-right' : i === mine?.c ? ' is-wrong' : ' is-dim';
      return h('button', { type: 'button', cls: `option${state}`, disabled: revealed, onclick: () => pick(i) }, h('b', null, LETTERS[i]), h('span', null, text === LETTERS[i] ? '' : rich(text)),
        state === ' is-right' && h('em', null, 'doğru'), state === ' is-wrong' && h('em', null, 'senin'));
    })),
    revealed && h('p', { cls: 'hint' }, answers.length === 0 ? 'Henüz kimse basmadı.' : [
      fooled.length > 0 && `Tuzağa düşen: ${fooled.map((a) => a.nick).join(', ')}`, solved.length > 0 && `Üstünden atlayan: ${solved.map((a) => a.nick).join(', ')}`,
    ].filter(Boolean).join(' · ')));
}

export function duelsScreen(ctx) {
  const list = Object.values(ctx.state.duels)
    .filter((d) => ctx.standings.byUid[d.by] && diffDays(d.date, ctx.today) <= VISIBLE_DAYS).sort((a, b) => b.at - a.at);
  const posted = Boolean(ctx.myDay.posted);
  return [
    h('header', { cls: 'screen-head' }, h('h1', null, 'Tuzak sorular'), button(posted ? 'Bugünkü tuzak kuruldu' : 'Tuzak kur', () => newDuelSheet(ctx), 'btn btn-main', { disabled: posted })),
    h('p', { cls: 'lead' }, 'Test kitabında seni kandıran soruyu bul, fotoğrafını çek, arkadaşlarının önüne bırak.'),
    list.length ? h('div', { cls: 'cards' }, list.map((d) => duelCard(ctx, d))) : h('p', { cls: 'empty' }, EMPTY.duels),
  ];
}
