import { DEFAULT_GOALS } from '../config.js';
import { BADGES } from '../core/scoring.js';
import { examTotal } from '../core/topics.js';
import { attempt, button, confetti, field, h, sheet, toast } from '../ui/dom.js';
import { avatar, HATS, KINDS } from '../ui/avatar.js';
import { campOf, CHEERS, titleOf } from '../ui/jokes.js';
import { characterEditor } from './auth.js';

const fmt = (n) => n.toLocaleString('tr-TR');
const spentCoins = (owned) => owned.reduce((sum, id) => sum + (HATS[id]?.price ?? 0), 0);

function levelBar(p) {
  const share = (p.xp - p.from) / (p.to - p.from);
  return h('div', { cls: 'level' }, h('p', null, h('strong', null, `Seviye ${p.level}`), ` ${titleOf(p.level)}`),
    h('div', { cls: 'hp level-bar', role: 'img', 'aria-label': `Sonraki seviyeye ${p.to - p.xp} puan` }, h('span', { style: { transform: `scaleX(${share})` } })), h('p', { cls: 'hint' }, `Sonraki seviyeye ${fmt(p.to - p.xp)} puan`));
}

const facts = (p) => h('dl', { cls: 'facts' }, [
  ['Puan', fmt(p.xp)], ['İrtifa', `${fmt(p.altitude)} m`], ['Seri', `${p.streak} gün`], ['En uzun seri', `${p.streakBest} gün`], ['Şampiyonluk', p.championWeeks],
].map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v))));

function badgeList(earned) {
  return h('ul', { cls: 'badges' }, Object.entries(BADGES).map(([id, [name, how]]) => h('li', { cls: earned.includes(id) ? 'is-earned' : '' }, h('strong', null, name), h('span', null, how))));
}

/** Haritada ya da sıralamada birine dokununca açılan kart. */
export function playerSheet(ctx, uid) {
  const p = ctx.standings.byUid[uid];
  sheet(p.profile.nick, (close) => h('div', { cls: 'stack' },
    h('div', { cls: 'player-card' }, avatar(p.profile.avatar, 110), h('div', null, h('p', null, h('strong', null, KINDS[p.profile.avatar.kind]?.name)), h('p', null, `Şu an: ${campOf(p.altitude)}`), levelBar(p))),
    facts(p),
    p.badges.length > 0 && h('p', { cls: 'hint' }, `Rozetler: ${p.badges.map((id) => BADGES[id][0]).join(', ')}`),
    uid !== ctx.uid && h('section', null, h('h3', null, 'Laf at'), h('div', { cls: 'cheer-options' }, CHEERS.map((text, k) => button(text, () => {
      attempt(() => ctx.store.addCheer(uid, k));
      toast('İletildi. Cevabına hazırlan.');
      close();
    }, 'chip'))))));
}

function editSheet(ctx) {
  sheet('Karakteri düzenle', (close) => {
    let config = ctx.me.profile.avatar;
    return h('div', { cls: 'stack' }, characterEditor(config, ctx.me.profile.owned ?? [], (next) => { config = next; }),
      button('Kaydet', () => { attempt(() => ctx.store.saveProfile({ nick: ctx.me.profile.nick, avatar: config })); close(); }, 'btn btn-main sticky-action'));
  });
}

function shop(ctx, coins) {
  const { profile } = ctx.me;
  const owned = profile.owned ?? [];
  const items = Object.entries(HATS).filter(([, hat]) => hat.price > 0);
  const buy = (id, hat) => {
    attempt(() => ctx.store.saveProfile({ nick: profile.nick, owned: [...owned, id], avatar: { ...profile.avatar, hat: id } }));
    confetti();
    toast(`${hat.name} artık kafanda. Yakıştı.`);
  };
  return h('section', { cls: 'panel shop-panel' }, h('div', { cls: 'panel-head' }, h('h2', null, 'Kantin'), h('p', { cls: 'coins' }, `${fmt(coins)} jeton`)),
    h('p', { cls: 'hint' }, 'Her 10 puan 1 jeton, her rozet 25 jeton. Kantinci veresiye vermiyor.'),
    h('ul', { cls: 'shop' }, items.map(([id, hat]) => h('li', null, avatar({ ...profile.avatar, hat: id }, 72), h('strong', null, hat.name),
      owned.includes(id) ? button(profile.avatar.hat === id ? 'Kafanda' : 'Tak', () => attempt(() => ctx.store.saveProfile({ nick: profile.nick, avatar: { ...profile.avatar, hat: id } })), 'btn btn-small', { disabled: profile.avatar.hat === id })
        : button(`${fmt(hat.price)} jeton`, () => buy(id, hat), 'btn btn-small', { disabled: coins < hat.price })))));
}

function goalSheet(ctx) {
  const current = { ...DEFAULT_GOALS, ...ctx.me.profile.goals };
  const inputs = Object.fromEntries(['TYT', 'AYT'].map((type) => [type, h('input', { type: 'number', inputmode: 'numeric', min: 1, max: examTotal(type), value: current[type], required: true })]));
  sheet('Net hedefin', (close) => h('form', { cls: 'stack', onsubmit: (e) => {
    e.preventDefault();
    attempt(() => ctx.store.saveProfile({ nick: ctx.me.profile.nick, goals: { TYT: Number(inputs.TYT.value), AYT: Number(inputs.AYT.value) } }));
    toast('Hedef güncellendi. Dağ duydu.');
    close();
  } }, h('div', { cls: 'two' }, field('TYT (120 üzerinden)', inputs.TYT), field('AYT (80 üzerinden)', inputs.AYT)), h('button', { cls: 'btn btn-main', type: 'submit' }, 'Hedefi kaydet')));
}

function goals(ctx) {
  const goal = { ...DEFAULT_GOALS, ...ctx.me.profile.goals };
  return h('section', { cls: 'panel' }, h('h2', null, 'Net hedefin'), h('p', null, `TYT ${goal.TYT} net, AYT ${goal.AYT} net`), button('Hedefi değiştir', () => goalSheet(ctx), 'btn'));
}

export function profileScreen(ctx) {
  const { me } = ctx;
  const coins = Math.max(0, me.earnedCoins - spentCoins(me.profile.owned ?? []));
  return [
    h('section', { cls: 'me-card' }, avatar(me.profile.avatar, 140), h('div', null, h('h1', null, me.profile.nick), h('p', null, KINDS[me.profile.avatar.kind]?.name), levelBar(me), button('Karakteri düzenle', () => editSheet(ctx), 'btn'))),
    h('div', { cls: 'cards' }, h('section', { cls: 'panel' }, h('h2', null, 'Tırmanış özeti'), facts(me)), shop(ctx, coins),
      h('section', { cls: 'panel' }, h('h2', null, 'Rozetler'), h('p', { cls: 'hint' }, `${me.badges.length} / ${Object.keys(BADGES).length}`), badgeList(me.badges)), goals(ctx)),
    h('p', { cls: 'me-links' }, button('Turu tekrar izle', ctx.openTour, 'link'), button('Çıkış yap', () => ctx.store.logout(), 'link')),
  ];
}
