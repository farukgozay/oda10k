import { button, h } from './dom.js';
import { TOUR_STEPS } from './tour-steps.js';

const TOP_GAP = 72;
const HOLE_PAD = 6;

/**
 * Gerçek ekranların üstünde adım adım gezdirir.
 * Ekran canlı veriyle yeniden çizilebildiği için hedef her karede yeniden bulunur.
 * @param {(route: string) => void} go
 * @param {() => void} onDone tur bitince ya da geçilince bir kez çağrılır
 * @returns {() => void} turu kapatır
 */
export function startTour(go, onDone) {
  let index = 0;
  let shown = null;
  let frame = 0;
  const hole = h('div', { cls: 'tour-hole', 'aria-hidden': 'true' });
  const card = h('div', { cls: 'tour-card' });
  const dialog = h('dialog', { cls: 'tour', 'aria-label': 'Site turu' }, hole, card);
  const close = () => dialog.close();

  function show(next) {
    index = next;
    shown = null;
    const step = TOUR_STEPS[index];
    const isLast = index === TOUR_STEPS.length - 1;
    const forward = button(isLast ? 'Dağa çık' : 'Devam', () => (isLast ? close() : show(index + 1)), 'btn btn-main');
    go(step.route);
    card.replaceChildren(
      h('p', { cls: 'tour-count' }, `${index + 1} / ${TOUR_STEPS.length}`),
      h('div', { 'aria-live': 'polite' }, h('h2', null, step.title), h('p', null, step.text)),
      h('div', { cls: 'tour-actions' },
        index > 0 ? button('Geri', () => show(index - 1), 'btn') : button('Turu geç', close, 'btn'), forward),
      ...(index > 0 && !isLast ? [button('Turu geç', close, 'link')] : []));
    forward.focus({ preventScroll: true });
  }

  function follow() {
    const target = document.querySelector(`.screen-${TOUR_STEPS[index].route} ${TOUR_STEPS[index].target}`);
    hole.hidden = !target;
    if (target) {
      if (target !== shown) window.scrollBy(0, target.getBoundingClientRect().top - TOP_GAP);
      shown = target;
      const box = target.getBoundingClientRect();
      Object.assign(hole.style, {
        left: `${box.left - HOLE_PAD}px`, top: `${box.top - HOLE_PAD}px`,
        width: `${box.width + 2 * HOLE_PAD}px`, height: `${box.height + 2 * HOLE_PAD}px`,
      });
      // Kart altta durur; hedef sayfanın sonunda kalıp yukarı kaydırılamıyorsa üste geçer.
      const isLow = box.top > TOP_GAP * 2 && box.top > innerHeight - box.bottom;
      card.classList.toggle('is-top', isLow);
    }
    frame = requestAnimationFrame(follow);
  }

  dialog.addEventListener('close', () => {
    cancelAnimationFrame(frame);
    dialog.remove();
    onDone();
  }, { once: true });
  document.body.append(dialog);
  dialog.showModal();
  show(0);
  follow();
  return close;
}
