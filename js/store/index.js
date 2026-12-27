import { FIREBASE_CONFIG } from '../config.js';

export const EMPTY_STATE = {
  profiles: {}, activity: {}, exams: {}, results: [], duels: {}, cheers: [], prize: null,
};

/**
 * Firebase ayarı girilmişse ortak veritabanını, girilmemişse demo kaydını açar.
 * İkisi de aynı işlevleri sunar; ekranlar hangisinin çalıştığını bilmez.
 */
export async function openStore() {
  if (!FIREBASE_CONFIG.apiKey) {
    const { createDemoStore } = await import('./demo.js');
    return createDemoStore();
  }
  const { createFirebaseStore } = await import('./firebase.js');
  return createFirebaseStore(FIREBASE_CONFIG);
}
