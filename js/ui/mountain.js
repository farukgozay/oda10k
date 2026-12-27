// Ana görsel: herkesin aynı patikada tırmandığı 10.000 m'lik dağ.
import { h, s } from './dom.js';
import { avatar } from './avatar.js';
import { CAMPS } from './jokes.js';
import { turkeyHour } from '../core/time.js';

const W = 400;
const H = 430;
const SUMMIT = 10_000;
// Patikanın köşeleri (alttan zirveye). Karakter konumu bu çizgi üzerinden hesaplanır.
const TRAIL = [[48, 398], [330, 366], [92, 312], [300, 262], [128, 214], [268, 168], [160, 128], [226, 94], [203, 52]];
const CROWD_DISTANCE = 64;

const lengths = TRAIL.slice(1).map(([x, y], i) => Math.hypot(x - TRAIL[i][0], y - TRAIL[i][1]));
const total = lengths.reduce((a, b) => a + b, 0);

function pointAt(altitude) {
  let left = (Math.min(SUMMIT, Math.max(0, altitude)) / SUMMIT) * total;
  for (let i = 0; i < lengths.length; i += 1) {
    if (left <= lengths[i]) {
      const k = left / lengths[i];
      return [TRAIL[i][0] + (TRAIL[i + 1][0] - TRAIL[i][0]) * k, TRAIL[i][1] + (TRAIL[i + 1][1] - TRAIL[i][1]) * k];
    }
    left -= lengths[i];
  }
  return TRAIL.at(-1);
}

function skyOf(hour) {
  if (hour >= 6 && hour < 9) return 'safak';
  if (hour >= 9 && hour < 17) return 'gun';
  if (hour >= 17 && hour < 20) return 'aksam';
  return 'gece';
}

/** Birbirine çok yakın karakterleri yana kaydırır ki kimse kimsenin üstünde durmasın. */
function spread(players) {
  return players.reduce((placed, player) => {
    const [x, y] = pointAt(player.altitude);
    const steps = [0, 1, -1, 2, -2, 3, -3, 4, -4].map((k) => Math.min(W - 34, Math.max(34, x + k * CROWD_DISTANCE)));
    const free = steps.find((sx) => placed.every((q) => Math.hypot(q.x - sx, q.y - y) >= CROWD_DISTANCE - 2)) ?? x;
    return [...placed, { player, x: free, y }];
  }, []);
}

const path = (points) => `M${points.map((p) => p.join(' ')).join('L')}`;

function scenery() {
  const poly = (cls, points) => s('path', { class: cls, d: `${path(points)}Z` });
  return [
    s('circle', { class: 'm-sun', cx: 338, cy: 112, r: 18 }),
    [[40, 40], [90, 84], [140, 26], [280, 30], [360, 110], [66, 130], [250, 58]].map(([cx, cy]) => s('circle', { class: 'm-star', cx, cy, r: 1.4 })),
    poly('m-far', [[0, 250], [56, 178], [96, 214], [150, 140], [230, 220], [300, 132], [352, 196], [400, 160], [400, 430], [0, 430]]),
    poly('m-body', [[0, 402], [70, 296], [104, 258], [132, 188], [168, 128], [203, 46], [236, 104], [262, 150], [306, 218], [340, 292], [400, 372], [400, 430], [0, 430]]),
    poly('m-shade', [[203, 46], [236, 104], [262, 150], [306, 218], [340, 292], [400, 372], [400, 430], [250, 430], [268, 330], [226, 262], [240, 190], [206, 130]]),
    poly('m-snow', [[203, 46], [236, 104], [250, 130], [232, 122], [220, 146], [204, 124], [188, 150], [176, 126], [160, 142], [168, 128]]),
    poly('m-front', [[0, 408], [60, 392], [130, 404], [220, 390], [310, 402], [400, 386], [400, 430], [0, 430]]),
    [[18, 410], [36, 416], [366, 404], [384, 412], [350, 414]].map(([x, y]) => poly('m-tree', [[x - 8, y], [x, y - 24], [x + 8, y]])),
    s('path', { class: 'm-trail', d: path(TRAIL) }),
    s('path', { class: 'm-pole', d: 'M203 52V22' }),
    s('path', { class: 'm-flag', d: 'M203 22l26 7-26 8z' }),
  ];
}

/**
 * @param {object[]} players sıralama kayıtları
 * @param {string} me
 * @param {number} pace bugün için hedef irtifa
 * @param {(uid: string) => void} onPick
 */
export function mountain(players, me, pace, onPick) {
  const camps = CAMPS.slice(1, -1).map(([altitude]) => {
    const [cx, cy] = pointAt(altitude);
    return s('circle', { class: 'm-camp', cx, cy, r: 3.2 });
  });
  const [px, py] = pointAt(pace);
  const scene = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'mountain-svg', 'aria-hidden': 'true' }, scenery(), camps,
    s('g', { transform: `translate(${px} ${py})` }, s('path', { class: 'm-pace', d: 'M0 0V-20l14 5-14 5' })));
  const climbers = spread(players).map(({ player, x, y }) => h('button', {
    type: 'button', cls: `climber${player.uid === me ? ' is-me' : ''}`,
    style: { left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` },
    'aria-label': `${player.profile.nick}, ${player.altitude} metre`,
    onclick: () => onPick(player.uid),
  }, avatar(player.profile.avatar, 36), h('span', { cls: 'climber-name' }, player.uid === me ? 'sen' : player.profile.nick)));
  return h('div', { cls: 'mountain', 'data-sky': skyOf(turkeyHour()) }, scene, climbers);
}
