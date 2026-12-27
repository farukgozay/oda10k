import { h, s } from './dom.js';
import { prettyDate } from '../core/time.js';

const W = 360;
const H = 190;
const PAD = { left: 30, right: 40, top: 16, bottom: 24 };
const show = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

/**
 * Net çizgisi + hedef çizgisi. Noktaya dokununca ayrıntı yazılır.
 * @param {{date: string, name: string, net: number}[]} points
 * @param {number} goal
 */
export function netChart(points, goal) {
  const values = [...points.map((p) => p.net), goal];
  const lo = Math.max(0, Math.floor((Math.min(...values) - 5) / 10) * 10);
  const hi = Math.ceil((Math.max(...values) + 3) / 10) * 10;
  const x = (i) => PAD.left + (points.length === 1 ? 0.5 : i / (points.length - 1)) * (W - PAD.left - PAD.right);
  const y = (v) => H - PAD.bottom - ((v - lo) / (hi - lo)) * (H - PAD.top - PAD.bottom);
  const last = points.length - 1;
  const caption = h('p', { cls: 'chart-caption', 'aria-live': 'polite' });
  const dots = points.map((p, i) => s('circle', { class: 'c-dot', cx: x(i), cy: y(p.net), r: 4.5 }));
  const pick = (i) => {
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    caption.textContent = `${points[i].name} · ${prettyDate(points[i].date)} · ${show(points[i].net)} net`;
  };
  const ticks = [lo, (lo + hi) / 2, hi];
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img', 'aria-label': `Net grafiği: ${points.map((p) => `${p.name} ${show(p.net)}`).join(', ')}. Hedef ${show(goal)}.` },
    ticks.map((t) => [s('line', { class: 'c-grid', x1: PAD.left, x2: W - PAD.right, y1: y(t), y2: y(t) }), s('text', { class: 'c-tick', x: PAD.left - 6, y: y(t) + 4, 'text-anchor': 'end' }, show(t))]),
    s('line', { class: 'c-goal', x1: PAD.left, x2: W - PAD.right, y1: y(goal), y2: y(goal) }),
    s('text', { class: 'c-tick', x: W - PAD.right + 5, y: y(goal) + 4 }, 'hedef'),
    s('polyline', { class: 'c-line', points: points.map((p, i) => `${x(i)},${y(p.net)}`).join(' ') }),
    dots,
    Math.abs(y(points[last].net) - y(goal)) > 14 && s('text', { class: 'c-value', x: x(last) + 9, y: y(points[last].net) + 4 }, show(points[last].net)),
    points.map((_, i) => {
      const step = points.length === 1 ? W : (W - PAD.left - PAD.right) / (points.length - 1);
      return s('rect', { x: x(i) - step / 2, y: 0, width: step, height: H, fill: 'transparent', onpointerenter: () => pick(i), onclick: () => pick(i) });
    }));
  pick(last);
  return h('div', { cls: 'chart-box' }, svg, caption);
}

/** @param {{name: string, value: number, max: number, note: string}[]} rows */
export function bars(rows) {
  return h('ul', { cls: 'bars' }, rows.map((row) => h('li', null,
    h('span', { cls: 'bar-name' }, row.name),
    h('span', { cls: 'bar-track' }, h('span', { cls: 'bar-fill', style: { transform: `scaleX(${Math.max(0, Math.min(1, row.value / row.max))})` } })),
    h('span', { cls: 'bar-note' }, row.note))));
}
