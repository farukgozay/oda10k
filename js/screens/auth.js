import { DEFAULT_GOALS } from '../config.js';
import { attempt, button, field, h, segmented, toast } from '../ui/dom.js';
import { avatar, DEFAULT_AVATAR, HAIR_COLORS, HAIRS, HATS, JACKETS, KINDS, MOODS, SKINS } from '../ui/avatar.js';

const NICK_MAX = 24;
/** Giriş ekranında yazılan ad, takma ad kutusuna hazır gelir. */
let typedName = '';

export function loginScreen(store) {
  const isDemo = store.mode === 'demo';
  const name = h('input', { name: 'username', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', required: true });
  const password = h('input', { name: 'password', type: 'password', autocomplete: 'current-password', required: true });
  const error = h('p', { cls: 'form-error', role: 'alert' });
  const login = h('button', { cls: 'btn btn-main', type: 'submit' }, 'Giriş yap');
  const signup = button('Üye ol', () => { if (form.reportValidity()) enter(store.signup); });
  const enter = async (action) => {
    error.textContent = '';
    login.disabled = signup.disabled = true;
    typedName = name.value.trim();
    try {
      await action(name.value, password.value);
    } catch (problem) {
      error.textContent = problem.message;
      login.disabled = signup.disabled = false;
    }
  };
  const show = h('input', { type: 'checkbox', onchange: () => { password.type = show.checked ? 'text' : 'password'; } });
  const form = h('form', { cls: 'stack', onsubmit: (e) => { e.preventDefault(); enter(store.login); } },
    field('Kullanıcı adı', name), field('Şifre', password), h('label', { cls: 'check' }, show, 'Şifreyi göster'), error, login, signup,
    h('p', { cls: 'muted' }, 'İlk gelişin mi? İstediğin adı ve şifreyi yaz, “Üye ol”a bas. Mail yok, kural yok. Şifreni unutma, sıfırlaması da yok.'));
  return h('main', { cls: 'login' },
    h('div', { cls: 'login-sign' }, h('h1', null, 'Oda 10K'), h('p', null, 'Bir oda, bir dağ, sınava kadar tırmanış.')),
    isDemo
      ? h('div', { cls: 'stack' }, h('p', null, 'Demo sürümü. Arkadaşlar örnek, burada yaptığın hiçbir şey gerçek odada görünmez.'),
        button('Demoyu aç', () => store.login(), 'btn btn-main'))
      : form);
}

function swatches(label, colors, value, onPick) {
  return h('fieldset', { cls: 'picker' }, h('legend', null, label), h('div', { cls: 'swatches' }, colors.map((color, i) =>
    h('button', { type: 'button', cls: 'swatch', style: { background: color }, 'aria-label': `${label} ${i + 1}`, 'aria-pressed': String(i === value), onclick: () => onPick(i) }))));
}

const chips = (label, names, value, onPick) =>
  h('fieldset', { cls: 'picker' }, h('legend', null, label), segmented(label, Object.entries(names), value, onPick));

/** Karakter düzenleyici; ilk girişte ve profilde aynı parça kullanılır. */
export function characterEditor(initial, ownedHats, onChange) {
  let config = { ...DEFAULT_AVATAR, ...initial };
  const box = h('div', { cls: 'editor' });
  const set = (patch) => {
    config = { ...config, ...patch };
    onChange(config);
    draw();
  };
  const hats = Object.fromEntries(Object.entries(HATS).filter(([id, hat]) => hat.price === 0 || ownedHats.includes(id)).map(([id, hat]) => [id, hat.name]));
  function draw() {
    box.replaceChildren(
      h('div', { cls: 'editor-stage' }, avatar(config, 150), h('p', { cls: 'kind-line' }, h('strong', null, KINDS[config.kind].name), ' ', KINDS[config.kind].line)),
      chips('Karakter tipin (sadece görünüş, puanı etkilemez)', Object.fromEntries(Object.entries(KINDS).map(([id, k]) => [id, k.name])), config.kind, (kind) => set({ kind, hat: kind })),
      chips('Yüz ifaden', MOODS, config.mood, (mood) => set({ mood })),
      chips('Saç', HAIRS, config.hair, (hair) => set({ hair })),
      h('div', { cls: 'picker-row' },
        swatches('Saç rengi', HAIR_COLORS, config.hairColor, (hairColor) => set({ hairColor })),
        swatches('Ten', SKINS, config.skin, (skin) => set({ skin })),
        swatches('Mont', JACKETS, config.jacket, (jacket) => set({ jacket }))),
      chips('Şapka', hats, config.hat, (hat) => set({ hat })));
  }
  draw();
  return box;
}

export function characterScreen({ store, state, beforeSave }) {
  let config = DEFAULT_AVATAR;
  const nick = h('input', { maxlength: NICK_MAX, placeholder: 'ör. TürevKartalı', required: true, value: typedName.slice(0, NICK_MAX) });
  const taken = Object.values(state.profiles).map((p) => p.nick?.toLocaleLowerCase('tr')).filter(Boolean);
  const save = (e) => {
    e.preventDefault();
    const value = nick.value.trim();
    if (!value) { toast('Bir takma ad yaz.'); return; }
    if (taken.includes(value.toLocaleLowerCase('tr'))) { toast('Bu takma adı odadan biri kapmış.'); return; }
    // Ekranı kayıt dinleyicisi yeniler; önce kilit kalkmalı ki yeni profil görünsün.
    beforeSave();
    attempt(() => store.saveProfile({ nick: value, avatar: config, goals: DEFAULT_GOALS, owned: [] }));
  };
  return h('main', { cls: 'screen create' },
    h('h1', null, 'Karakterini yap'),
    h('p', { cls: 'lead' }, 'Sınava kadar dağa bu tip tırmanacak. İyi giydir, yukarısı soğuk.'),
    h('form', { cls: 'stack', onsubmit: save }, field('Takma ad', nick), characterEditor(config, [], (next) => { config = next; }),
      h('button', { cls: 'btn btn-main sticky-action', type: 'submit' }, 'Dağa çık')));
}
