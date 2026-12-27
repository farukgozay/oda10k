// Gün anahtarları "YYYY-MM-DD". Oyun günü Türkiye saatiyle 04:00'te döner,
// böylece gece geç çalışan biri serisini gece yarısı kaybetmez.
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const TURKEY_OFFSET = 3 * HOUR;
const ROLLOVER = 4 * HOUR;

/** @param {number} now @returns {string} */
export function dayKey(now = Date.now()) {
  return new Date(now + TURKEY_OFFSET - ROLLOVER).toISOString().slice(0, 10);
}

/** @param {number} now @returns {number} Türkiye saatiyle 0-23 */
export function turkeyHour(now = Date.now()) {
  return new Date(now + TURKEY_OFFSET).getUTCHours();
}

const toMs = (key) => Date.parse(`${key}T00:00:00Z`);

/** @param {string} key @param {number} n @returns {string} */
export function addDays(key, n) {
  return new Date(toMs(key) + n * DAY).toISOString().slice(0, 10);
}

/** b - a, gün cinsinden. @returns {number} */
export function diffDays(a, b) {
  return Math.round((toMs(b) - toMs(a)) / DAY);
}

/** Haftanın pazartesisi. @returns {string} */
export function weekStart(key) {
  const weekday = (new Date(toMs(key)).getUTCDay() + 6) % 7;
  return addDays(key, -weekday);
}

export const isSunday = (key) => new Date(toMs(key)).getUTCDay() === 0;

/** @returns {string[]} pazartesiden pazara 7 gün */
export function weekDays(monday) {
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

/** @returns {string} "28 Aralık" */
export function prettyDate(key) {
  return new Date(toMs(key)).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
}
