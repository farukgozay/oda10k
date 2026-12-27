import { computeStandings } from './core/scoring.js';
import { dayKey } from './core/time.js';
import { openStore } from './store/index.js';
import { attempt, button, h, s } from './ui/dom.js';
import { startTour } from './ui/tour.js';
import { characterScreen, loginScreen } from './screens/auth.js';
import { homeScreen } from './screens/home.js';
import { boltScreen, bossScreen, quizScreen } from './screens/games.js';
import { examsScreen } from './screens/exams.js';
import { duelsScreen } from './screens/duels.js';
import { analysisScreen } from './screens/analysis.js';
import { profileScreen } from './screens/profile.js';

const TABS = [
  ['dag', 'Dağ', 'M2 20L9 7l4 6 3-4 6 11z'],
  ['deneme', 'Deneme', 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'],
  ['tuzak', 'Tuzak', 'M12 3l9 17H3zM12 10v4M12 17v.5'],
  ['analiz', 'Analiz', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
  ['ben', 'Ben', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-5 4-7 8-7s8 2 8 7'],
];
const SCREENS = {
  dag: homeScreen, deneme: examsScreen, tuzak: duelsScreen, analiz: analysisScreen, ben: profileScreen,
  kapisma: quizScreen, yildirim: boltScreen, canavar: bossScreen,
};
const GAMES = ['kapisma', 'yildirim', 'canavar'];
const DAY_CHECK_MS = 60_000;

const root = document.getElementById('app');
const session = { store: null, uid: null, state: null, stop: null, today: dayKey(), leave: [], busy: false, gameDay: null, stale: false, closeTour: null, touredUid: null };

const routeOf = () => (SCREENS[location.hash.slice(1)] ? location.hash.slice(1) : 'dag');

function go(route) {
  if (routeOf() === route) render();
  else location.hash = route;
}

function leaveScreen() {
  session.leave.forEach((fn) => fn());
  session.leave = [];
  session.busy = false;
}

function makeContext() {
  const { store, uid, state } = session;
  // 04:00'ü geçen bir oyun, başladığı günün kaydına yazmaya devam eder.
  const today = session.gameDay ?? session.today;
  const standings = computeStandings(state, today);
  const myDays = state.activity[uid] ?? {};
  return {
    store, uid, state, today, standings, go, me: standings.byUid[uid], myDays, myDay: myDays[today] ?? {},
    refresh: render,
    openTour,
    /** Oyun sürerken gelen canlı veriler ekranı yenilemesin. */
    hold: () => { session.busy = true; session.gameDay = today; },
    release: () => { session.busy = false; },
    /** Pencere açıkken başka cihazdan gelen kaydı da içeren güncel gün. */
    latestDay: () => session.state.activity[uid]?.[today] ?? {},
    onLeave: (fn) => session.leave.push(fn),
  };
}

function tabBar(route) {
  return h('nav', { cls: 'tabs', 'aria-label': 'Bölümler' }, TABS.map(([id, name, d]) =>
    h('a', { href: `#${id}`, cls: 'tab', 'aria-current': id === route ? 'page' : undefined },
      s('svg', { viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': 'true' }, s('path', { d })), h('span', null, name))));
}

function demoBar() {
  return h('p', { cls: 'demo-bar' }, 'Demo: arkadaşlar örnek, kayıtlar yalnız bu cihazda. ',
    button('Sıfırla', () => session.store.reset(), 'link'));
}

const openDetails = () => [...root.querySelectorAll('details')].map((d) => d.open);

function openTour() {
  const { store, uid, state } = session;
  if (session.closeTour) return;
  // Aynı ekrandaki adımlarda yeniden çizim yapılmaz; yoksa tur açılırken kendini tekrar açar.
  const visit = (route) => { if (routeOf() !== route) location.hash = route; };
  session.closeTour = startTour(visit, () => {
    session.closeTour = null;
    session.touredUid = uid;
    // Tur sırasında hesap değiştiyse başkasının profiline yazılmasın.
    if (session.uid !== uid || state.profiles[uid].toured) return;
    attempt(() => store.saveProfile({ nick: state.profiles[uid].nick, toured: true }));
  });
}

function render() {
  leaveScreen();
  session.stale = false;
  if (!session.uid) {
    root.replaceChildren(loginScreen(session.store));
    return;
  }
  if (!session.state) {
    root.replaceChildren(h('p', { cls: 'loading' }, 'Botlar bağlanıyor…'));
    return;
  }
  if (!session.state.profiles[session.uid]?.nick) {
    session.busy = true;
    root.replaceChildren(characterScreen({ store: session.store, state: session.state, beforeSave: () => { session.busy = false; } }));
    return;
  }
  const route = routeOf();
  const inGame = GAMES.includes(route);
  const context = makeContext();
  const wasOpen = root.dataset.route === route ? openDetails() : [];
  root.replaceChildren(...[
    session.store.mode === 'demo' && !inGame ? demoBar() : null,
    h('main', { cls: `screen screen-${route}` }, SCREENS[route](context)),
    inGame ? null : tabBar(route),
  ].filter(Boolean));
  root.dataset.route = route;
  root.querySelectorAll('details').forEach((d, i) => { d.open = Boolean(wasOpen[i]); });
  if (!inGame && !session.state.profiles[session.uid].toured && session.touredUid !== session.uid) openTour();
}

function showFatal(error) {
  console.error(error);
  root.replaceChildren(h('div', { cls: 'loading' },
    h('p', null, 'Siteye bağlanılamadı. İnternetini kontrol edip sayfayı yenile.'),
    button('Yenile', () => location.reload())));
}

function handleAuth(uid) {
  session.stop?.();
  session.uid = uid;
  session.closeTour?.();
  session.state = null;
  session.stop = null;
  render();
  if (!uid) return;
  session.stop = session.store.subscribe((state) => {
    session.state = state;
    if (session.busy) return;
    // Açık bir seçim listesi canlı veriyle kapanmasın; odak çıkınca yenilenir.
    if (document.activeElement?.tagName === 'SELECT' && root.contains(document.activeElement)) session.stale = true;
    else render();
  }, showFatal);
}

async function start() {
  session.store = await openStore();
  window.addEventListener('hashchange', () => { session.gameDay = null; render(); window.scrollTo(0, 0); });
  root.addEventListener('focusout', () => { if (session.stale && !session.busy) setTimeout(render); });
  setInterval(() => {
    const today = dayKey();
    if (today === session.today) return;
    session.today = today;
    if (!session.busy && session.uid) render();
  }, DAY_CHECK_MS);
  session.store.onAuth(handleAuth);
}

start().catch(showFatal);
