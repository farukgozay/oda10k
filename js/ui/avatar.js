// YKS karakterleri: hepsi SVG ile çizilir, resim dosyası yoktur.
import { s } from './dom.js';

export const KINDS = {
  buyucu: { name: 'İntegral Büyücüsü', sign: '∫', line: 'Alan hesaplar, bazen de alan kaplar.' },
  ninja: { name: 'Paragraf Ninjası', sign: '¶', line: 'Metni okumadan ana fikri hisseder.' },
  korsan: { name: 'Devre Korsanı', sign: 'Ω', line: 'Direnç göstereni paralel bağlar.' },
  simyaci: { name: 'Mol Simyacısı', sign: 'n', line: 'Çaya şeker değil, mol atar.' },
  sovalye: { name: 'Geometri Şövalyesi', sign: 'Δ', line: 'Ek çizgiyi kılıcıyla çizer.' },
  sifaci: { name: 'Hücre Şifacısı', sign: '✚', line: 'Mitokondrinin ne olduğunu bir kez daha anlatır.' },
};

export const SKINS = ['#f6d3b3', '#e2ad82', '#b97a50', '#7d4b2f'];
export const HAIR_COLORS = ['#231a16', '#5b3a22', '#a8672c', '#d9a441'];
export const JACKETS = ['#e8432e', '#1f5fa8', '#2b7a63', '#7a3f98', '#f7b500', '#3a4652'];
export const HAIRS = { kisa: 'Kısa', dalgali: 'Dalgalı', kivircik: 'Kıvırcık', dik: 'Alarmı duymamış', uzun: 'Uzun', yok: 'Saçsız' };
export const MOODS = { neseli: 'Neşeli', uykusuz: 'Uykusuz', hirsli: 'Hırslı', havali: 'Havalı', sokta: 'Sonucu gördü' };

export const HATS = {
  yok: { name: 'Şapkasız', price: 0 },
  buyucu: { name: 'Büyücü şapkası', price: 0 }, ninja: { name: 'Ninja bandı', price: 0 }, korsan: { name: 'Korsan bandanası', price: 0 },
  simyaci: { name: 'Simyacı gözlüğü', price: 0 }, sovalye: { name: 'Şövalye miğferi', price: 0 }, sifaci: { name: 'Şifacı kepi', price: 0 },
  bere: { name: 'Etüt beresi', price: 100 }, ordek: { name: 'Danışman ördek', price: 200 }, cay: { name: 'Dengede çay', price: 300 },
  pervane: { name: 'Pervaneli kep', price: 450 }, kitap: { name: 'Kafada soru bankası', price: 600 },
  anten: { name: 'Uzaylı anteni', price: 900 }, tac: { name: '10K tacı', price: 1500 },
};

export const DEFAULT_AVATAR = { kind: 'buyucu', skin: 0, hair: 'kisa', hairColor: 0, jacket: 0, mood: 'neseli', hat: 'buyucu' };

const p = (d, fill, extra) => s('path', { d, fill, ...extra });
const c = (cx, cy, r, fill) => s('circle', { cx, cy, r, fill });
const line = (d, w = 3, color = '#1b2430') => s('path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

const HAIR_SHAPES = {
  kisa: (k) => p('M31 50c-2-24 12-34 29-34s31 10 29 34c-4-10-8-15-12-17-12 4-24 4-34 0-4 2-8 7-12 17z', k),
  dalgali: (k) => p('M29 56c-6-28 10-42 30-42s38 12 32 42c-4-6-5-12-9-16-7 3-10-3-16 0s-11-3-17 1-8 0-11 2-5 8-9 13z', k),
  kivircik: (k) => [[34, 42], [38, 29], [49, 20], [61, 17], [73, 21], [83, 30], [87, 43]].map(([x, y]) => c(x, y, 11, k)),
  dik: (k) => p('M30 52l-5-18 11 5-3-18 13 9 3-19 11 14 9-15 4 18 13-9-3 18 11-3-6 18c-5-10-10-14-16-16-9 3-20 3-28 0-6 2-10 7-14 16z', k),
  uzun: (k) => p('M27 84c-4-20-4-42 4-54 8-13 50-13 58 0 8 12 8 34 4 54h-11c4-18 3-32-3-45-12 4-26 4-38 0-6 13-7 27-3 45z', k),
  yok: () => line('M74 27c3 2 5 4 6 7', 3, '#ffffffaa'),
};

const MOOD_FACES = {
  neseli: () => [c(49, 54, 3.4, '#1b2430'), c(71, 54, 3.4, '#1b2430'), line('M50 66c5 7 15 7 20 0')],
  uykusuz: () => [line('M44 54h10M66 54h10'), line('M45 60c3 2 6 2 8 0M67 60c3 2 6 2 8 0', 2, '#7a5a86'), c(60, 69, 4, '#1b2430')],
  hirsli: () => [line('M43 45l11 5M77 45l-11 5'), c(49, 55, 3.4, '#1b2430'), c(71, 55, 3.4, '#1b2430'), line('M51 69h18')],
  havali: () => [p('M39 48h42v5c0 7-4 10-9 10s-9-4-10-9h-4c-1 5-5 9-10 9s-9-3-9-10z', '#1b2430'), line('M44 51l6 7', 2, '#ffffff99'), line('M53 70c5 2 11 1 15-3')],
  sokta: () => [c(49, 54, 7, '#fff'), c(71, 54, 7, '#fff'), c(49, 54, 2.6, '#1b2430'), c(71, 54, 2.6, '#1b2430'), s('ellipse', { cx: 60, cy: 71, rx: 5, ry: 6, fill: '#1b2430' })],
};

const HAT_SHAPES = {
  yok: () => null,
  buyucu: () => [p('M60-8l25 40H35z', '#4b3f99'), s('ellipse', { cx: 60, cy: 32, rx: 38, ry: 7, fill: '#382e7d' }), s('text', { x: 60, y: 24, 'text-anchor': 'middle', 'font-size': 16, fill: '#f7b500', 'font-weight': 700 }, '∫')],
  ninja: () => [p('M30 34h60v10H30z', '#1b2430'), p('M90 36l16-6-4 9 6 7-18-3z', '#1b2430'), c(60, 39, 4, '#e8432e')],
  korsan: () => [p('M29 38c2-20 16-26 31-26s29 6 31 26c-20-6-42-6-62 0z', '#c8321f'), c(48, 25, 3, '#fff'), c(70, 23, 3, '#fff'), p('M91 34l13 2-6 6 4 9-12-10z', '#c8321f')],
  simyaci: () => [p('M29 32h62v5H29z', '#6b4a2c'), c(47, 33, 10, '#6b4a2c'), c(73, 33, 10, '#6b4a2c'), c(47, 33, 6.5, '#8fe0c8'), c(73, 33, 6.5, '#8fe0c8')],
  sovalye: () => [p('M28 48V32C30 12 44 6 60 6s30 6 32 26v16l-8-10H36z', '#9fb0bf'), p('M57 6h6v32h-6z', '#74889a'), p('M60 6c2-14 18-14 22-6-8-2-12 4-15 8z', '#e8432e')],
  sifaci: () => [p('M34 32l4-20h44l4 20z', '#fff', { stroke: '#c9d6de' }), p('M57 15h6v5h5v6h-5v5h-6v-5h-5v-6h5z', '#e8432e')],
  bere: () => [p('M30 38c0-20 14-28 30-28s30 8 30 28z', '#2b7a63'), p('M28 34h64v9H28z', '#1d5747'), c(60, 9, 7, '#f7b500')],
  ordek: () => [s('ellipse', { cx: 58, cy: 15, rx: 17, ry: 10, fill: '#ffd23f' }), c(71, 2, 9, '#ffd23f'), p('M78 1l12 3-12 4z', '#f07c1b'), c(73, 0, 1.8, '#1b2430'), p('M41 12l-9-8 2 14z', '#ffd23f')],
  cay: () => [s('ellipse', { cx: 60, cy: 18, rx: 18, ry: 4, fill: '#fff', stroke: '#b9c7d0' }), p('M51-8h18c-1 6-4 8-4 12s3 6 2 12H53c-1-6 2-8 2-12s-3-6-4-12z', '#c4431c'), line('M56-14c-2-4 2-5 0-9M64-14c-2-4 2-5 0-9', 2, '#9fb0bf')],
  pervane: () => [p('M32 36c0-18 13-25 28-25s28 7 28 25z', '#1f5fa8'), p('M60 11c10 0 14 10 14 25H46c0-15 4-25 14-25z', '#f7b500'), line('M60 11V3'), s('ellipse', { cx: 48, cy: 2, rx: 13, ry: 3.5, fill: '#e8432e', class: 'spin' }), s('ellipse', { cx: 72, cy: 2, rx: 13, ry: 3.5, fill: '#e8432e', class: 'spin' })],
  kitap: () => [p('M30 8h58v9H30z', '#e8432e'), p('M34 17h54v8H34z', '#fff', { stroke: '#c9d6de' }), p('M28 25h60v8H28z', '#1f5fa8'), s('text', { x: 59, y: 15.5, 'text-anchor': 'middle', 'font-size': 7, fill: '#fff', 'font-weight': 700 }, '3000 SORU')],
  anten: () => [line('M46 22L38-2M74 22L82-2', 3, '#2b7a63'), c(38, -4, 6, '#8be04e'), c(82, -4, 6, '#8be04e')],
  tac: () => [p('M32 32L28 4l15 13L60-2l17 19L92 4l-4 28z', '#f7b500', { stroke: '#c98d00', 'stroke-width': 2 }), c(60, 22, 4, '#e8432e'), c(44, 24, 3, '#1f5fa8'), c(76, 24, 3, '#1f5fa8')],
};

/** @returns {SVGElement} */
export function avatar(config, size = 64) {
  const a = { ...DEFAULT_AVATAR, ...config };
  const kind = KINDS[a.kind] ?? KINDS.buyucu;
  const skin = SKINS[a.skin] ?? SKINS[0];
  const jacket = JACKETS[a.jacket] ?? JACKETS[0];
  return s('svg', { viewBox: '0 -26 120 146', width: size, height: size * (146 / 120), class: 'avatar', 'aria-hidden': 'true' },
    p('M14 120c0-24 18-34 46-34s46 10 46 34z', jacket),
    p('M50 86l10 12 10-12v-8H50z', skin),
    line('M60 99v21', 2, '#00000033'),
    s('text', { x: 82, y: 113, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: a.jacket === 4 ? '#1b2430' : '#fff' }, kind.sign),
    a.hair === 'uzun' ? HAIR_SHAPES.uzun(HAIR_COLORS[a.hairColor]) : null,
    c(30, 56, 6, skin), c(90, 56, 6, skin),
    s('rect', { x: 31, y: 22, width: 58, height: 62, rx: 28, fill: skin }),
    a.hair === 'uzun' ? p('M31 48c0-20 14-28 29-28s29 8 29 28c-6-9-14-13-20-14-9 5-24 6-38 14z', HAIR_COLORS[a.hairColor]) : (HAIR_SHAPES[a.hair] ?? HAIR_SHAPES.kisa)(HAIR_COLORS[a.hairColor]),
    (MOOD_FACES[a.mood] ?? MOOD_FACES.neseli)(),
    (HAT_SHAPES[a.hat] ?? HAT_SHAPES.yok)());
}
