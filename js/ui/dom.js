import katex from '../../vendor/katex/katex.mjs';

const SVG_NS = 'http://www.w3.org/2000/svg';
const TOAST_MS = 3200;

function apply(node, props) {
  Object.entries(props ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) return;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'style') Object.entries(value).forEach(([k, v]) => node.style.setProperty(k, v));
    else node.setAttribute(key === 'cls' ? 'class' : key, value === true ? '' : value);
  });
}

function append(node, children) {
  children.flat(Infinity).forEach((child) => {
    if (child === null || child === undefined || child === false) return;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  });
  return node;
}

/** Güvenli öğe kurar: metinler her zaman düz metindir, HTML olarak yorumlanmaz. */
export function h(tag, props, ...children) {
  const node = document.createElement(tag);
  apply(node, props);
  return append(node, children);
}

export function s(tag, props, ...children) {
  const node = document.createElementNS(SVG_NS, tag);
  apply(node, props);
  return append(node, children);
}

/** $...$ arasını formül olarak çizer, kalanı düz metin bırakır. */
export function rich(text) {
  return text.split(/(\$[^$]+\$)/).filter(Boolean).map((part) => {
    if (!part.startsWith('$')) return part;
    const span = h('span', { cls: 'math' });
    katex.render(part.slice(1, -1), span, { throwOnError: false });
    return span;
  });
}

export function toast(message) {
  const box = h('div', { cls: 'toast', role: 'status' }, message);
  // Açık pencerenin üstünde kalması için en üstteki dialog içine eklenir.
  ([...document.querySelectorAll('dialog[open]')].at(-1) ?? document.body).append(box);
  setTimeout(() => box.remove(), TOAST_MS);
}

/** Kaydetme işini çalıştırır; hata olursa kullanıcıya söyler. @returns {Promise<boolean>} */
export async function attempt(work, failMessage = 'Kaydedilemedi. İnternetini kontrol edip tekrar dene.') {
  try {
    await work();
    return true;
  } catch (error) {
    console.error(error);
    toast(failMessage);
    return false;
  }
}

/** Alttan açılan pencere. build(close) içeriği döndürür. */
export function sheet(title, build) {
  const dialog = h('dialog', { cls: 'sheet', 'aria-label': title });
  const close = () => dialog.close();
  dialog.addEventListener('close', () => dialog.remove());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  dialog.append(h('div', { cls: 'sheet-body' },
    h('header', { cls: 'sheet-head' }, h('h2', null, title),
      h('button', { cls: 'icon-btn', type: 'button', 'aria-label': 'Kapat', onclick: close }, '×')),
    build(close)));
  document.body.append(dialog);
  dialog.showModal();
  return close;
}

export const button = (label, onclick, cls = 'btn', extra = {}) =>
  h('button', { type: 'button', cls, onclick, ...extra }, label);

/** Seçenek grubu (tek seçim). */
export function segmented(label, options, value, onChange) {
  return h('div', { cls: 'segmented', role: 'group', 'aria-label': label },
    options.map(([id, name]) => button(name, () => onChange(id), 'segment', { 'aria-pressed': String(id === value) })));
}

export const field = (label, control, hint) =>
  h('label', { cls: 'field' }, h('span', { cls: 'field-label' }, label), control, hint && h('span', { cls: 'hint' }, hint));

export function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#f7b500', '#e8432e', '#2b7a63', '#3d7fc4'];
  const layer = h('div', { cls: 'confetti', 'aria-hidden': 'true' }, Array.from({ length: 48 }, (_, i) => h('i', { style: {
    left: `${Math.random() * 100}%`, background: colors[i % 4], 'animation-delay': `${Math.random() * 0.5}s`, '--turn': `${Math.random() * 900}deg`,
  } })));
  document.body.append(layer);
  setTimeout(() => layer.remove(), 3500);
}
