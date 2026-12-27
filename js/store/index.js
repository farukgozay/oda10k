import { FIREBASE_CONFIG } from '../config.js';

export const EMPTY_STATE = {
  profiles: {}, activity: {}, exams: {}, results: [], duels: {}, cheers: [], prize: null,
};

/**
 * Ortak veritabanını açar. Adresin sonunda ?demo varsa ya da Firebase ayarı boşsa
 * gerçek odaya hiç bağlanmayan demo kaydını açar.
 * İkisi de aynı işlevleri sunar; ekranlar hangisinin çalıştığını bilmez.
 */
export async function openStore() {
  const wantsDemo = new URLSearchParams(location.search).has('demo');
  if (wantsDemo || !FIREBASE_CONFIG.apiKey) {
    const { createDemoStore } = await import('./demo.js');
    return createDemoStore();
  }
  const { createFirebaseStore } = await import('./firebase.js');
  return createFirebaseStore(FIREBASE_CONFIG);
}
