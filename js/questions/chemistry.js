// Kimya hesap soruları. "ok" cevabı ikinci bir yoldan doğrular.
import { near, until, tr } from './build.js';

const T = String.raw;
const gen = (exam) => (topic, diff, make) => ({ exam, topic, diff, make });
const ayt = gen('AYT');
const tyt = gen('TYT');
const isInt = Number.isInteger;
const one = (x) => Math.round(x * 10) / 10;
const two = (x) => Math.round(x * 100) / 100;

const BASICS = [
  tyt('kim.mol', 3, (r) => {
    const [a, b, y, x] = until(() => { const q = [r.int(2, 9), r.int(3, 24), r.pick([25, 40, 50, 60, 75, 80])]; return [...q, (Math.min(q[0], q[1] / 3) * q[2]) / 100]; }, (q) => q[0] !== q[1] / 3 && near(q[3] * 10, Math.round(q[3] * 10), 1e-9)); const val = one(a + b - 2 * x);
    return { q: T`Kapalı kaba konan $${a}$ mol $N_2$ ve $${b}$ mol $H_2$ gazları $N_2(g)+3H_2(g)\to2NH_3(g)$ denklemine göre %$${y}$ verimle tepkimeye giriyor. Son durumda kapta toplam kaç mol gaz bulunur?`,
      val, wrong: [one(2 * x), a + b, one(a + b - 4 * x), one(a + b - 2 * Math.min(a, b / 3)), one(a + b - x)], why: T`Sınırlayıcı madde $${a < b / 3 ? 'N_2' : 'H_2'}$. Verimle $${tr(x)}$ mol $N_2$ harcanır, her birinde toplam mol 2 azalır: $${a + b}-2\cdot${tr(x)}$.`,
      ok: () => near(a - x + (b - 3 * x) + 2 * x, val) };
  }),
  tyt('kim.mol', 3, (r) => {
    const x = r.int(2, 7); const y = 2 * x + r.pick([2, 0, -2]); const n = r.pick([0.1, 0.2, 0.3, 0.5]); const show = (c, h) => `$C_{${c}}H_{${h}}$`;
    return { q: T`$${tr(n)}$ mol hidrokarbonun tamamen yakılmasıyla $${tr(one(44 * n * x))}$ g $CO_2$ ve $${tr(one(9 * n * y))}$ g $H_2O$ oluşuyor. Hidrokarbonun molekül formülü hangisidir? $(H:1,\ C:12,\ O:16)$`,
      val: show(x, y), wrong: [show(x, y + 2), show(x, y > 2 ? y - 2 : y + 4), show(x + 1, y), show(x + 1, y + 2), show(x, 2 * y + 2), show(x - 1, y)], why: T`$n_{CO_2}=${tr(one(n * x))}$, $n_{H_2O}=${tr(two((n * y) / 2))}$ mol. 1 mol bileşikte $${x}$ mol C ve $${y}$ mol H vardır.`,
      ok: () => near((44 * n * x) / 44 / n, x) && near(((9 * n * y) / 18) * 2 / n, y) };
  }),
  tyt('kim.atom', 2, (r) => {
    const [m, d, p] = [r.int(10, 80), r.pick([1, 2, 4]), 5 * r.int(2, 18)]; const avg = two(m + (d * (100 - p)) / 100);
    return { q: T`Bir elementin doğada kütle numaraları $${m}$ ve $${m + d}$ olan iki izotopu vardır. Ortalama atom kütlesi $${tr(avg)}$ olduğuna göre hafif izotopun doğada bulunma yüzdesi kaçtır?`,
      val: p, max: 99, wrong: [100 - p, p + 5, p - 5, 50, p + 10], why: T`$\frac{${m}x+${m + d}(100-x)}{100}=${tr(avg)}$ denkleminden $x=${p}$.`, ok: () => near((m * p + (m + d) * (100 - p)) / 100, avg) };
  }),
  tyt('kim.cozelti', 3, (r) => {
    const [a, p, b, q, w, c] = until(() => { const v = [50 * r.int(1, 8), 5 * r.int(1, 8), 50 * r.int(1, 8), 5 * r.int(1, 10), 50 * r.int(1, 6)]; return [...v, (v[0] * v[1] + v[2] * v[3]) / (v[0] + v[2] - v[4])]; }, (v) => v[1] !== v[3] && v[0] + v[2] > 2 * v[4] && isInt(v[5]) && v[5] < 70);
    return { q: T`Kütlece %$${p}$'lik $${a}$ g şekerli su ile kütlece %$${q}$'lik $${b}$ g şekerli su karıştırılıp $${w}$ g su buharlaştırılıyor. Son çözelti kütlece yüzde kaçlıktır? (Çökme olmuyor.)`,
      val: c, wrong: [(p + q) / 2, (a * p + b * q) / (a + b), c + 5, c - 2, c + 2, c - 5].filter(isInt), why: T`Şeker: $${tr((a * p) / 100)}+${tr((b * q) / 100)}=${tr((a * p + b * q) / 100)}$ g. Son kütle: $${a + b - w}$ g.`,
      ok: () => near((c / 100) * (a + b - w), (a * p) / 100 + (b * q) / 100) };
  }),
];

const GAS_AND_SOLUTION = [
  ayt('kim.gaz', 2, (r) => {
    const [P, V, Q, W, S] = until(() => { const v = [r.int(1, 9), r.int(1, 8), r.int(1, 9), r.int(1, 8)]; return [...v, (v[0] * v[1] + v[2] * v[3]) / (v[1] + v[3])]; }, (v) => v[0] !== v[2] && v[1] !== v[3] && isInt(v[4])); const val = [Q * W, V + W];
    return { q: T`Sabit sıcaklıkta $${V}$ L'lik kapta $${P}$ atm basınçta $He$, $${W}$ L'lik kapta $${Q}$ atm basınçta $Ne$ gazı vardır. Kapları birleştiren musluk açılıp denge kurulunca $Ne$ gazının kısmi basıncı kaç atm olur?`,
      val, wrong: [[S, 1], [P * V, V + W], [Q, 1], [P + Q, 2], [Q * V, V + W]], why: T`$Ne$ toplam $${V + W}$ L'ye yayılır: $${Q}\cdot${W}=P\cdot${V + W}$. $He$'nin varlığı bunu değiştirmez.`, ok: () => near((P * V) / (V + W) + val[0] / val[1], S) };
  }),
  ayt('kim.gaz', 3, (r) => {
    const [g1, g2, M1, M2, s] = r.pick([['He', 'CH_4', 4, 16, 2], ['CH_4', 'SO_2', 16, 64, 2], ['H_2', 'O_2', 2, 32, 4], ['He', 'SO_2', 4, 64, 4]]); const L = (s + 1) * 5 * r.int(2, 24); const far = r.pick([true, false]); const val = far ? (L * s) / (s + 1) : L / (s + 1);
    return { q: T`$${L}$ cm uzunluğundaki cam borunun uçlarından aynı anda ve aynı sıcaklıkta $${g1}$ ve $${g2}$ gazları gönderiliyor. Gazlar, $${far ? g1 : g2}$'nin gönderildiği uçtan kaç cm uzakta karşılaşır? $(${g1}:${M1},\ ${g2}:${M2}\ g/mol)$`,
      val, wrong: [L - val, L / 2, val + 5, val - 5, (L * M1) / (M1 + M2)].filter(isInt), why: T`Graham: $\frac{v_1}{v_2}=\sqrt{\frac{${M2}}{${M1}}}=${s}$. Yollar $${s}:1$ oranındadır.`, ok: () => { const a = far ? val : L - val; return near(a / (L - a), Math.sqrt(M2 / M1)); } };
  }),
  ayt('kim.gaz', 3, (r) => {
    const gases = [['He', 4], ['CH_4', 16], ['O_2', 32], ['SO_2', 64], ['H_2', 2], ['Ne', 20], ['Ar', 40]]; const [[g1, M1], [g2, M2]] = r.shuffle(gases); const [a, b] = [r.int(1, 6), r.int(1, 6)]; const k = r.int(1, 4) / 2; const P = (a + b) * k;
    return { q: T`Kapalı bir kapta bulunan $${tr(a * M1 * 0.1)}$ g $${g1}$ ve $${tr(b * M2 * 0.1)}$ g $${g2}$ gazlarının toplam basıncı $${tr(P)}$ atm'dir. $${g1}$ gazının kısmi basıncı kaç atm'dir? $(${g1}:${M1},\ ${g2}:${M2}\ g/mol)$`,
      val: a * k, wrong: [b * k, P / 2, a * k + 0.5, a * k + 1, (P * a * M1) / (a * M1 + b * M2), a * k + 1.5], why: T`Kısmi basınç mol oranıyla paylaşılır: $\frac{${tr(a / 10)}}{${tr((a + b) / 10)}}\cdot${tr(P)}$.`, ok: () => near((a * k) / (b * k), a / b) && near(a * k + b * k, P) };
  }),
  ayt('kim.cozelti', 3, (r) => {
    const salts = [['NaCl', 2], ['CaCl_2', 3], ['AlCl_3', 4], ['K_2SO_4', 3], ['KNO_3', 2]]; const [s1, i1] = r.pick([...salts, [T`C_6H_{12}O_6`, 1]]); const [n1, a, [s2, i2], n2, b] = until(() => { const q = [r.pick([0.1, 0.2, 0.5, 1]), r.int(1, 6), r.pick(salts), r.pick([0.1, 0.2, 0.5, 1, 2])]; return [...q, (q[1] * q[2][1] * q[3]) / (i1 * q[0])]; }, (q) => q[2][0] !== s1 && isInt(one(q[4]) * 2) && near(q[4], one(q[4])) && q[4] < 30 && q[4] !== q[1]);
    return { q: T`Aynı dış basınçta 1 kg saf suda $${tr(n1)}$ mol $${s1}$ çözününce kaynama noktası $${a}a\ ^\circ C$ yükseliyor. 1 kg suda $${tr(n2)}$ mol $${s2}$ çözünürse kaynama noktası kaç $a\ ^\circ C$ yükselir? (Tuzlar tamamen iyonlaşır.)`,
      val: one(b), wrong: [(a * n2) / n1, a, one(b) + 1, one(b) + 2, (a * i2) / i1, one(b) * 2], why: T`Yükselme tanecik derişimiyle orantılıdır: ilkinde $${tr(i1 * n1)}$, ikincide $${tr(i2 * n2)}$ mol tanecik.`, ok: () => near(b / a, (i2 * n2) / (i1 * n1)) };
  }),
];

const ENERGY_RATE_EQUILIBRIUM = [
  ayt('kim.enerji', 3, (r) => {
    const a = -10 * r.int(20, 40); const b = -10 * r.int(5, 18); const c = 10 * r.int(2, 9); const v = a - b + 2 * c;
    return { q: T`$A+B\to C\ (\Delta H=${a}$ kJ$)$, $D+B\to C\ (\Delta H=${b}$ kJ$)$ ve $E\to F\ (\Delta H=${-c}$ kJ$)$ olduğuna göre $A+2F\to D+2E$ tepkimesinin $\Delta H$ değeri kaç kJ'dür?`,
      val: v, any: true, wrong: [a + b + 2 * c, a - b - 2 * c, a - b + c, b - a - 2 * c, a + b - 2 * c], why: T`Birinci aynen, ikinci ters, üçüncü ters çevrilip 2 ile çarpılır: $${a}-(${b})+${2 * c}$.`,
      ok: () => { const h = { A: 0, B: 0, C: a, F: 0 }; h.D = h.C - b; h.E = c; return near(h.D + 2 * h.E - h.A - 2 * h.F, v); } };
  }),
  ayt('kim.enerji', 3, (r) => {
    const [n, name, prod] = r.pick([[1, 'X_2+Y_2', '2XY'], [3, 'X_2+3Y_2', '2XY_3'], [2, 'X_2+2Y_2', '2XY_2']]); const [xx, yy, xy] = [10 * r.int(15, 60), 10 * r.int(15, 45), 10 * r.int(20, 50)]; const H = xx + n * yy - 2 * n * xy;
    return { q: T`$${name}\to${prod}$ tepkimesi için $\Delta H=${H}$ kJ, $X-X$ bağ enerjisi $${xx}$ kJ/mol, $Y-Y$ bağ enerjisi $${yy}$ kJ/mol'dür. Tüm bağlar tekli ve maddeler gaz olduğuna göre $X-Y$ bağ enerjisi kaç kJ/mol'dür?`,
      val: xy, wrong: [2 * n * xy, 2 * xy, xy + 20, xy - 20, xy + 10, (xx + n * yy + H) / (2 * n)].filter(isInt), why: T`$\Delta H=$ kırılan $-$ oluşan: $${H}=${xx + n * yy}-${2 * n}\cdot E_{X-Y}$.`, ok: () => near((xx + n * yy - H) / (2 * n), xy) };
  }),
  ayt('kim.hiz', 3, (r) => {
    const [m, n] = r.pick([[1, 1], [2, 1], [1, 2], [2, 0], [0, 2], [2, 2]]); const p = r.pick([2, 3]); const q = r.pick([2, 3]); const k = r.pick([2, 3]); const rise = (x) => (x === 1 ? 'hız değişmiyor' : `hız $${x}$ katına çıkıyor`);
    return { q: T`$A(g)+B(g)\to C(g)$ tepkimesinde yalnız $[A]$ $${p}$ katına çıkarılınca ${rise(p ** m)}; yalnız $[B]$ $${q}$ katına çıkarılınca ${rise(q ** n)}. Sabit sıcaklıkta tepkime kabının hacmi ${k === 2 ? 'yarısına' : 'üçte birine'} indirilirse başlangıç hızı kaç katına çıkar?`,
      val: k ** (m + n), wrong: [k, k ** (m + n + 1), k ** (m + n - 1), k * (m + n), k ** (m + n) + k, 2 * k ** (m + n)], why: T`Hız denklemi $v=k[A]^{${m}}[B]^{${n}}$. Hacim azalınca iki derişim de $${k}$ katına çıkar: $${k}^{${m + n}}$.`, ok: () => near(k ** m * k ** n, k ** (m + n)) };
  }),
  ayt('kim.denge', 3, (r) => {
    const s = r.pick([2, 3, 4, 0.5]); const V = r.pick([1, 2, 5]); const x = r.int(1, 8) * (s === 0.5 ? 1 : s); const a = x + x / s;
    return { q: T`$${V}$ L'lik kapalı kapta $${a}$ mol $CO$ ve $${a}$ mol $H_2O$ gazlarıyla başlatılan $CO(g)+H_2O(g)\rightleftharpoons CO_2(g)+H_2(g)$ tepkimesinin sabit sıcaklıkta denge sabiti $K_c=${tr(s * s)}$ olduğuna göre dengede kaç mol $CO$ bulunur?`,
      val: a - x, wrong: [x, a / 2, a - x + 1, a - x + 2, a - x + 3, a - x - 1].filter(isInt), why: T`$\left(\frac{x}{${a}-x}\right)^2=${tr(s * s)}\Rightarrow x=${x}$. Mol sayıları eşit olduğundan hacim sadeleşir.`, ok: () => near((x * x) / (a - x) ** 2, s * s) };
  }),
  ayt('kim.denge', 3, (r) => {
    const [k, n, c] = [r.pick([1, 2, 4, 6, 8]), r.int(8, 13), r.pick([1, 2])]; const show = (x, e) => T`$${x}\cdot10^{-${e}}$`;
    return { q: T`$XY$ tuzunun $25^\circ C$'deki çözünürlük çarpımı $K_{çç}=${k}\cdot10^{-${n}}$ olarak veriliyor. $XY$ tuzunun $${c === 1 ? '0{,}1' : '0{,}01'}$ M $NaY$ çözeltisindeki çözünürlüğü yaklaşık kaç M'dir?`,
      val: show(k, n - c), wrong: [show(k, n), show(k, n + c), show(k, n - c - 2), show(k, n - c + (c === 1 ? 2 : 1)), show(k, n - c - 1), show(2 * k, n - c)], why: T`Ortak iyon $[Y^-]\approx10^{-${c}}$ M. $s\cdot10^{-${c}}=${k}\cdot10^{-${n}}$.`, ok: () => near(k * 10 ** -(n - c) * 10 ** -c * 10 ** n, k, 1e-6) };
  }),
];

const ACID_ELECTRO_ORGANIC = [
  ayt('kim.asit', 3, (r) => {
    const [a, b] = until(() => [r.int(4, 10), r.int(0, 3)], ([x, y]) => (x + y) % 2 === 0 && x - y >= 4); const acid = r.pick([true, false]); const wantPh = r.pick([true, false]); const p = (a + b) / 2; const val = acid === wantPh ? p : 14 - p; const M = ['1', '0{,}1', '0{,}01', '0{,}001'][b];
    return { q: T`$25^\circ C$'de $${acid ? 'K_a' : 'K_b'}$ değeri $10^{-${a}}$ olan zayıf ${acid ? 'asidin $(HA)$' : 'bazın $(BOH)$'} $${M}$ M'lık sulu çözeltisinin ${wantPh ? 'pH' : 'pOH'} değeri yaklaşık kaçtır?`,
      val, wrong: [14 - val, a, b, val + 1, val - 1, val + 2], why: T`$[${acid ? 'H^+' : 'OH^-'}]=\sqrt{10^{-${a}}\cdot10^{-${b}}}=10^{-${p}}$ M, yani ${acid ? 'pH' : 'pOH'} $=${p}$.`, ok: () => near(10 ** -p * 10 ** -p * 1e12, 10 ** (12 - a - b), 1e-6) && val + (14 - val) === 14 };
  }),
  ayt('kim.asit', 3, (r) => {
    const [a, V, b, W, c, X] = until(() => { const v = [r.int(1, 5) / 10, 100 * r.int(1, 5), r.int(1, 5) / 10, 100 * r.int(1, 5), r.pick([0.2, 0.4, 0.5, 1])]; return [...v, two((v[0] * v[1] + 2 * v[2] * v[3]) / v[4])]; }, (v) => isInt(v[5]) && v[5] <= 1500);
    return { q: T`$${tr(a)}$ M $${V}$ mL $HCl$ ile $${tr(b)}$ M $${W}$ mL $H_2SO_4$ çözeltileri karıştırılıyor. Karışımı tam nötrleştirmek için $${tr(c)}$ M $NaOH$ çözeltisinden kaç mL gerekir?`,
      val: X, wrong: [two((a * V + b * W) / c), two((2 * a * V + b * W) / c), V + W, X + 50, X + 100, 2 * X].filter(isInt), why: T`$n_{H^+}=${tr(a * V)}+2\cdot${tr(b * W)}=${tr(a * V + 2 * b * W)}$ mmol.`, ok: () => near(c * X, a * V + 2 * b * W) };
  }),
  ayt('kim.elektro', 3, (r) => {
    const metals = [['Ag^{+}', 108, 1], ['Cu^{2+}', 64, 2], ['Al^{3+}', 27, 3], ['Fe^{3+}', 56, 3], ['Ni^{2+}', 59, 2], ['Mg^{2+}', 24, 2]]; const [[x, M, z], [y, N, w]] = r.shuffle(metals); const e = r.pick([0.06, 0.12, 0.3, 0.6, 1.2]); const [g, val] = [two((M * e) / z), two((N * e) / w)];
    return { q: T`$${x}$ ve $${y}$ içeren iki elektroliz kabı seri bağlanıyor. Birincinin katodunda $${tr(g)}$ g metal biriktiğinde ikincinin katodunda kaç g metal birikir? (Atom kütleleri sırasıyla $${M}$ ve $${N}$)`,
      val, wrong: [two((N * e) / z), g, two((N * e * w) / z), two(val * 2), two(val / 2), two(val * 1.5), two(val * 3)].filter((v) => near(v * 100, Math.round(v * 100), 1e-9)), why: T`Seri kaplardan eşit yük geçer: $\frac{${tr(g)}}{${M}}\cdot${z}=${tr(e)}$ mol elektron. İkincide $\frac{${tr(e)}}{${w}}\cdot${N}$ g.`, ok: () => near((g / M) * z, (val / N) * w, 1e-6) };
  }),
  ayt('kim.elektro', 3, (r) => {
    const [ion, M, z] = r.pick([['Cu^{2+}', 64, 2], ['Ag^{+}', 108, 1], ['Al^{3+}', 27, 3], ['Ni^{2+}', 59, 2]]); const [I, k, g] = until(() => { const q = [r.int(1, 12), r.int(1, 10)]; return [...q, (M * q[0] * q[1]) / (100 * z)]; }, (q) => near(q[2] * 10, Math.round(q[2] * 10), 1e-9) && q[2] >= 0.5);
    return { q: T`$${ion}$ içeren çözelti $${I}$ A'lik sabit akımla $${965 * k}$ s elektroliz ediliyor. Katotta kaç g metal birikir? $(${M}\ g/mol,\ 1F=96500\ C)$`,
      val: one(g), wrong: [one(g * z), one(g / 2), one(g * 2), one(g * 3), one(g + 1), one(g + 2)], why: T`$n_{e^-}=\frac{${I}\cdot${965 * k}}{96500}=${tr((I * k) / 100)}$ mol, metal bunun $\frac1{${z}}$ katı mol.`, ok: () => near((((g / M) * z * 96500) / I), 965 * k, 1e-6) };
  }),
  ayt('kim.organik', 3, (r) => {
    const [n, y] = until(() => [r.int(2, 20), r.int(1, 19)], ([a, b]) => b < a && isInt((100 * b) / a)); const p = (100 * y) / n;
    return { q: T`$C_2H_4$ ve $C_2H_2$ gazlarından oluşan $${tr(n / 10)}$ mol karışımı tamamen doyurmak için $${tr((n + y) / 10)}$ mol $H_2$ harcanıyor. Karışımın molce yüzde kaçı $C_2H_2$'dir?`,
      val: p, max: 99, wrong: [100 - p, p / 2, p + 10, p - 10, p + 5].filter(isInt), why: T`$a+b=${tr(n / 10)}$ ve ikili bağ 1, üçlü bağ 2 mol $H_2$ ile doyar: $a+2b=${tr((n + y) / 10)}$. $b=${tr(y / 10)}$ mol.`, ok: () => near((n - (p * n) / 100) + (2 * p * n) / 100, n + y) };
  }),
  ayt('kim.organik', 3, (r) => {
    const n = r.int(3, 9); const [name, H] = r.pick([['alken', 2 * n], ['alkin', 2 * n - 2], ['alkan', 2 * n + 2]]); const mol = r.pick([1, 2, 0.5]);
    return { q: T`Molekülünde $${n}$ karbon atomu bulunan düz zincirli bir ${name} bileşiğinin $${tr(mol)}$ molünü tamamen yakmak için kaç mol $O_2$ gerekir?`,
      val: (mol * (4 * n + H)) / 4, wrong: [(mol * (4 * n + H + 2)) / 4, mol * n, (mol * (4 * n + H - 2)) / 4, (mol * (2 * n + H)) / 2, (mol * (4 * n + H)) / 4 + 1], why: T`Formül $C_{${n}}H_{${H}}$. 1 molü için $${n}+\frac{${H}}{4}$ mol $O_2$ gerekir.`, ok: () => near(2 * n + H / 2, (2 * (4 * n + H)) / 4) };
  }),
];

export const CHEMISTRY = [...BASICS, ...GAS_AND_SOLUTION, ...ENERGY_RATE_EQUILIBRIUM, ...ACID_ELECTRO_ORGANIC];
