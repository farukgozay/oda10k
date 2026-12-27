import { LOGIN_DOMAIN, SEASON } from '../config.js';
import { toCredentials } from '../core/credentials.js';
import { EMPTY_STATE } from './index.js';

const SDK = 'https://www.gstatic.com/firebasejs/13.5.1';
const DUEL_LIMIT = 40;
const CHEER_LIMIT = 30;

const WRONG_LOGIN = 'Kullanıcı adı ya da şifre yanlış. Hesabın yoksa “Üye ol”a bas.';
const LOGIN_ERRORS = {
  'auth/invalid-credential': WRONG_LOGIN,
  'auth/wrong-password': WRONG_LOGIN,
  'auth/user-not-found': WRONG_LOGIN,
  'auth/email-already-in-use': 'Bu kullanıcı adı alınmış. Seninse “Giriş yap”a bas, değilse başka ad seç.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar dene.',
  'auth/network-request-failed': 'İnternete bağlanılamadı. Bağlantını kontrol et.',
  'auth/user-disabled': 'Bu hesap kapatılmış.',
};

const byId = (snap) => Object.fromEntries(snap.docs.map((d) => [d.id, { ...d.data(), id: d.id }]));

/** Aylık belgeleri kullanıcı → gün → kayıt biçiminde birleştirir. */
function mergeActivity(snap) {
  return snap.docs.map((d) => d.data()).reduce(
    (acc, { uid, days }) => ({ ...acc, [uid]: { ...acc[uid], ...days } }), {},
  );
}

export async function createFirebaseStore(config, connect = () => {}) {
  const [appSdk, authSdk, db] = await Promise.all([
    import(`${SDK}/firebase-app.js`), import(`${SDK}/firebase-auth.js`), import(`${SDK}/firebase-firestore.js`),
  ]);
  const app = appSdk.initializeApp(config);
  // Yalnız e-posta girişi var; açılır pencere bileşeni yüklenmesin diye getAuth yerine bu kullanılır.
  const auth = authSdk.initializeAuth(app, {
    persistence: [authSdk.indexedDBLocalPersistence, authSdk.browserLocalPersistence],
  });
  const fs = db.initializeFirestore(app, {
    localCache: db.persistentLocalCache({ tabManager: db.persistentMultipleTabManager() }),
  });
  connect({ auth, fs, authSdk, db });

  const col = (name) => db.collection(fs, name);
  const ref = (name, id) => db.doc(fs, name, id);
  const merge = (name, id, data) => db.setDoc(ref(name, id), data, { merge: true });
  const me = () => auth.currentUser.uid;

  async function enter(action, name, password) {
    const account = await toCredentials(name, password, LOGIN_DOMAIN);
    try {
      await action(auth, account.email, account.password);
    } catch (error) {
      throw new Error(LOGIN_ERRORS[error.code] ?? `Giriş yapılamadı (${error.code ?? error.message}).`);
    }
  }

  function subscribe(onState, onError) {
    let state = { ...EMPTY_STATE, seasonStart: SEASON.start };
    const waiting = new Set(['profiles', 'activity', 'exams', 'results', 'duels', 'cheers', 'prize']);
    const listen = (key, source, read) => db.onSnapshot(source, { includeMetadataChanges: key === 'profiles' }, (snap) => {
      // Çevrimdışı ilk açılışta boş önbellek "profil yok" sanılmasın.
      if (key === 'profiles' && snap.empty && snap.metadata.fromCache) return;
      state = { ...state, [key]: read(snap) };
      waiting.delete(key);
      if (waiting.size === 0) onState(state);
    }, onError);
    const newest = (name, n) => db.query(col(name), db.orderBy('at', 'desc'), db.limit(n));
    const stops = [
      listen('profiles', col('profiles'), byId),
      listen('activity', col('activity'), mergeActivity),
      listen('exams', col('exams'), byId),
      listen('results', col('results'), (snap) => snap.docs.map((d) => d.data())),
      listen('duels', newest('duels', DUEL_LIMIT), byId),
      listen('cheers', newest('cheers', CHEER_LIMIT), (snap) => snap.docs.map((d) => ({ ...d.data(), id: d.id }))),
      listen('prize', ref('room', 'prize'), (snap) => (snap.exists() ? snap.data() : null)),
    ];
    return () => stops.forEach((stop) => stop());
  }

  return {
    mode: 'firebase',
    onAuth: (cb) => authSdk.onAuthStateChanged(auth, (user) => cb(user?.uid ?? null)),
    login: (name, password) => enter(authSdk.signInWithEmailAndPassword, name, password),
    signup: (name, password) => enter(authSdk.createUserWithEmailAndPassword, name, password),
    logout: () => authSdk.signOut(auth),
    subscribe,
    saveProfile: (profile) => merge('profiles', me(), profile),
    saveDay: (date, patch) =>
      merge('activity', `${me()}_${date.slice(0, 7)}`, { uid: me(), days: { [date]: patch } }),
    addExam: (exam) => db.addDoc(col('exams'), { ...exam, by: me(), at: Date.now() }),
    saveResult: (examId, patch) => merge('results', `${examId}_${me()}`, { ...patch, examId, uid: me(), at: Date.now() }),
    async addDuel(duel, image) {
      const target = db.doc(col('duels'));
      const batch = db.writeBatch(fs);
      batch.set(target, { ...duel, by: me(), at: Date.now(), hasImage: Boolean(image) });
      if (image) batch.set(ref('duelImages', target.id), { by: me(), data: image });
      await batch.commit();
      return target.id;
    },
    async loadDuelImage(id) {
      const snap = await db.getDoc(ref('duelImages', id));
      return snap.exists() ? snap.data().data : null;
    },
    addCheer: (to, k) => db.addDoc(col('cheers'), { from: me(), to, k, at: Date.now() }),
    savePrize: (text) => db.setDoc(ref('room', 'prize'), { text, by: me(), at: Date.now() }),
  };
}
