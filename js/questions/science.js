// Sayıları her gün değişen fizik, kimya ve biyoloji soruları (g = 10 m/s²).
import { near, until, choose, gcd, brute, integrate, tr } from './build.js';

const T = String.raw;

export const PHYSICS = [
  { topic: 'fiz.hareket', diff: 1, make(r) {
    const t = r.int(2, 6); const v = 10 * t; const h = 5 * t * t;
    return { q: T`Sürtünmesiz ortamda yerden düşey yukarı $${v}$ m/s hızla atılan cisim en fazla kaç metre yükselir? $(g=10\ m/s^2)$`,
      val: h, wrong: [2 * h, 10 * t, h + 10, h - 5, v * t + v],
      why: T`$h=\frac{v^2}{2g}=\frac{${v * v}}{20}$.`, ok: () => near(integrate((x) => v - 10 * x, 0, t), h, 1e-3) };
  } },
  { topic: 'fiz.hareket', diff: 1, make(r) {
    const t = r.int(1, 5); const v = 5 * r.int(2, 8); const h = 5 * t * t;
    return { q: T`$${h}$ m yükseklikten yatay $${v}$ m/s hızla atılan cisim, atıldığı noktanın düşeyinden kaç metre uzakta yere çarpar? $(g=10\ m/s^2)$`,
      val: v * t, wrong: [v * (t + 1), v * t + 10, h, v * t * 2, v * t - 5],
      why: T`$${h}=5t^2\Rightarrow t=${t}$ s, $x=${v}\cdot${t}$.`, ok: () => near(v * Math.sqrt((2 * h) / 10), v * t) };
  } },
  { topic: 'fiz.hareket', diff: 2, make(r) {
    const k = r.int(1, 4); const v = 50 * k / 2; const steep = r.pick([true, false]); const [c, s] = steep ? [0.6, 0.8] : [0.8, 0.6]; const R = (2 * v * v * s * c) / 10;
    return { q: T`Yatayla $${steep ? 53 : 37}^\circ$ açı yapacak şekilde $${v}$ m/s hızla atılan cismin menzili kaç metredir? $(\sin37^\circ=0{,}6;\ \cos37^\circ=0{,}8;\ g=10\ m/s^2)$`,
      val: R, wrong: [R / 2, 2 * R, R + 10, (v * v * s * s) / 20, R - 5],
      why: T`Uçuş süresi $\frac{2v\sin\theta}{g}=${tr((2 * v * s) / 10)}$ s, yatay hız $${tr(v * c)}$ m/s.`,
      ok: () => near(((2 * v * s) / 10) * v * c, R) };
  } },
  { topic: 'fiz.kuvvet', diff: 2, make(r) {
    const [m1, m2, a] = [r.int(1, 6), r.int(1, 6), r.int(1, 5)]; const F = (m1 + m2) * (a + 2);
    return { q: T`Yatay düzlemde iple bağlı $m_1=${m1}$ kg ve $m_2=${m2}$ kg kütleli cisimlerden $m_2$, yatay $${F}$ N kuvvetle çekiliyor. Her iki cisimle zemin arasındaki sürtünme katsayısı $0{,}2$ olduğuna göre ipteki gerilme kaç N'dur? $(g=10\ m/s^2)$`,
      val: m1 * (a + 2), wrong: [m1 * a, m2 * (a + 2), F, m2 * a, m1 * (a + 2) + 2],
      why: T`$a=\frac{${F}-0{,}2\cdot${10 * (m1 + m2)}}{${m1 + m2}}=${a}\ m/s^2$. $T-${2 * m1}=${m1}\cdot${a}$.`,
      ok: () => near(F - 2 * m2 - m1 * (a + 2), m2 * a) };
  } },
  { topic: 'fiz.enerji', diff: 2, make(r) {
    const [m, x, k, v] = until(() => { const q = [r.pick([1, 2, 4]), r.pick([1, 2, 3, 4, 5]), r.pick([100, 200, 400, 800, 900])]; return [...q, Math.sqrt((q[2] * q[1] * q[1]) / 100 / q[0])]; }, ([, , , w]) => Number.isInteger(w));
    return { q: T`Yay sabiti $${k}$ N/m olan yay $${x * 10}$ cm sıkıştırılıp önüne $${m}$ kg kütleli cisim konuyor. Sürtünmesiz yatay düzlemde serbest bırakılan cisim yaydan kaç m/s hızla ayrılır?`,
      val: v, wrong: [v * 2, v + 1, v * v, v + 2, v - 1],
      why: T`$\frac12kx^2=\frac12mv^2\Rightarrow v^2=\frac{${k}\cdot${tr((x * x) / 100)}}{${m}}=${v * v}$.`,
      ok: () => near(0.5 * m * v * v, integrate((s) => k * s, 0, x / 10), 1e-3) };
  } },
  { topic: 'fiz.momentum', diff: 1, make(r) {
    const [m1, m2, v1, v2, v] = until(() => { const q = [r.int(1, 5), r.int(1, 5), r.int(4, 12), r.int(1, 8)]; return [...q, (q[0] * q[2] - q[1] * q[3]) / (q[0] + q[1])]; }, ([, , , , w]) => Number.isInteger(w) && w > 0);
    return { q: T`Sürtünmesiz yatay düzlemde $${m1}$ kg kütleli cisim $${v1}$ m/s, $${m2}$ kg kütleli cisim ona doğru $${v2}$ m/s hızla geliyor. Cisimler çarpışıp yapıştığına göre ortak hız kaç m/s olur?`,
      val: v, wrong: [v + 1, v + 2, v1 - v2, v * 2, v + 3],
      why: T`$${m1}\cdot${v1}-${m2}\cdot${v2}=${m1 + m2}\,v$.`, ok: () => m1 * v1 === m2 * v2 + (m1 + m2) * v };
  } },
  { topic: 'fiz.tork', diff: 2, make(r) {
    const [G, P, x, F] = until(() => { const q = [10 * r.int(2, 8), 10 * r.int(1, 9), r.int(1, 7)]; return [...q, (q[0] * 4 + q[1] * q[2]) / 8]; }, ([, , , f]) => Number.isInteger(f));
    return { q: T`Ağırlığı $${G}$ N olan 8 m uzunluğundaki türdeş yatay kalas iki ucundan desteklenmiştir. Sol uçtan $${x}$ m uzağa $${P}$ N ağırlığında bir yük konursa sağ desteğin tepki kuvveti kaç N olur?`,
      val: F, wrong: [G + P - F, (G + P) / 2, F + 5, F - 5, F + 10],
      why: T`Sol uca göre tork: $8N=${G}\cdot4+${P}\cdot${x}$.`,
      ok: () => { const left = (G * 4 + P * (8 - x)) / 8; return near(left + F, G + P); } };
  } },
  { topic: 'fiz.elektrik', diff: 1, make(r) {
    const [a, b, c, I] = r.pick([[3, 6, 2], [4, 12, 1], [6, 12, 2], [6, 3, 4], [10, 10, 1], [4, 4, 3], [20, 5, 2]]).concat(r.int(2, 5)); const p = (a * b) / (a + b); const V = I * (p + c);
    return { q: T`$${a}\ \Omega$ ve $${b}\ \Omega$'luk paralel bağlı iki dirence $${c}\ \Omega$'luk direnç seri bağlanıyor. Devre, iç direnci önemsiz $${V}$ V'luk üretece bağlanırsa ana kol akımı kaç A olur?`,
      val: I, small: true, wrong: [I + 1, I + 2, I - 1, I * 2, I + 3],
      why: T`$R_{eş}=${p}+${c}=${p + c}\ \Omega$, $I=\frac{${V}}{${p + c}}$.`,
      ok: () => { const u = V - I * c; return near(u / a + u / b, I); } };
  } },
  { topic: 'fiz.elektrik', diff: 1, make(r) {
    const [V, R] = r.pick([[220, 44], [220, 110], [220, 22], [12, 6], [24, 8], [100, 50], [60, 20]]); const P = (V * V) / R; const n = r.pick([2, 3, 4]);
    return { q: T`Direnci sabit bir ısıtıcı $${V}$ V gerilimde $${P}$ W güç harcıyor. Gerilim $${n}$ katına çıkarılırsa gücü kaç W olur?`,
      val: P * n * n, wrong: [P * n, P, P * (n + 1), P * n * n * 2, P / n].filter(Number.isInteger),
      why: T`$P=\frac{V^2}{R}$ olduğundan güç $${n * n}$ katına çıkar.`, ok: () => near((V * n) ** 2 / R, P * n * n) };
  } },
  { topic: 'fiz.manyetik', diff: 1, make(r) {
    const B = r.pick([0.2, 0.4, 0.5, 2, 3]); const L = r.pick([1, 2, 3]); const v = 5 * r.int(1, 6); const e = B * L * v;
    return { q: T`$${tr(B)}$ T'lık düzgün manyetik alana dik düzlemde, $${L}$ m uzunluğundaki iletken çubuk hem alana hem boyuna dik $${v}$ m/s hızla çekiliyor. Çubuğun uçları arasındaki indüksiyon emk'sı kaç V'tur?`,
      val: e, wrong: [e * 2, e / 2, L * v, e + 1, e + 3],
      why: T`$\varepsilon=B\,\ell\,v=${tr(B)}\cdot${L}\cdot${v}$.`, ok: () => near((B * L * (v * 0.01)) / 0.01, e) };
  } },
  { topic: 'fiz.manyetik', diff: 1, make(r) {
    const k = r.pick([5, 10, 20, 11]); const V2 = 220 / k; const N1 = 100 * k; const I2 = r.pick([1, 2, 4]) * k;
    return { q: T`İdeal bir transformatörün primeri $${N1}$, sekonderi $100$ sarımlıdır. Primere $220$ V alternatif gerilim uygulanıyor ve sekonderden $${I2}$ A akım çekiliyor. Primer akımı kaç A'dir?`,
      val: I2 / k, small: true, wrong: [I2, I2 * k, V2, I2 / k + 1, I2 / k + 2, I2 / k + 3],
      why: T`Güç korunur: $I_p=I_s\cdot\frac{N_s}{N_p}=\frac{${I2}}{${k}}$.`, ok: () => near(220 * (I2 / k), V2 * I2) };
  } },
  { topic: 'fiz.optik', diff: 2, make(r) {
    const [f, d, i] = until(() => { const q = [r.int(4, 20), r.int(6, 60)]; return [...q, (q[0] * q[1]) / (q[1] - q[0])]; }, ([a, b, c]) => b > a && Number.isInteger(c) && c !== b);
    return { q: T`Odak uzaklığı $${f}$ cm olan ince kenarlı merceğin $${d}$ cm önüne konan cismin görüntüsü mercekten kaç cm uzakta oluşur?`,
      val: i, wrong: [d - f, d, 2 * f, i + 2, i + f, i - 1],
      why: T`$\frac1{${f}}=\frac1{${d}}+\frac1{d_g}$.`, ok: () => near(1 / d + 1 / i, 1 / f) };
  } },
  { topic: 'fiz.modern', diff: 1, make(r) {
    const W = r.int(2, 5); const k = r.int(1, 4); const E = W + k; const n = r.pick([2, 3]);
    return { q: T`Eşik enerjisi $${W}$ eV olan metale $${E}$ eV enerjili fotonlar düşürülüyor. Foton enerjisi $${n}$ katına çıkarılırsa sökülen elektronların en büyük kinetik enerjisi kaç eV olur?`,
      val: n * E - W, wrong: [n * k, k, n * E, n * (E + W), n * E - W + 1],
      why: T`$E_k=E_{foton}-W=${n * E}-${W}$. Kinetik enerji foton enerjisiyle doğru orantılı değildir.`, ok: () => n * E === W + (n * E - W) && n * k !== n * E - W };
  } },
  { topic: 'fiz.cember', diff: 1, make(r) {
    const [m, v, R] = until(() => [r.int(1, 5), r.int(2, 10), r.int(1, 8)], ([a, b, c]) => Number.isInteger((a * b * b) / c)); const F = (m * v * v) / R;
    return { q: T`$${m}$ kg kütleli cisim, $${R}$ m yarıçaplı yatay çemberde $${v}$ m/s sabit süratle dolanıyor. Cisme etki eden merkezcil kuvvet kaç N'dur?`,
      val: F, wrong: [m * v, (m * v) / R, F * 2, F + m, F / 2].filter(Number.isInteger),
      why: T`$F=\frac{mv^2}{r}=\frac{${m}\cdot${v * v}}{${R}}$.`, ok: () => { const w = v / R; return near(m * w * w * R, F); } };
  } },
  { topic: 'fiz.cember', diff: 2, make(r) {
    const n = r.pick([2, 3, 4]); const t = r.int(1, 4);
    return { q: T`Yaya bağlı bir cisim $${t}$ s periyotla basit harmonik hareket yapıyor. Yay değiştirilmeden cismin kütlesi $${n * n}$ katına çıkarılırsa periyot kaç s olur?`,
      val: n * t, wrong: [n * n * t, t, n * t + 1, 2 * n * t, n * t + 2],
      why: T`$T=2\pi\sqrt{\frac{m}{k}}$; kütle $${n * n}$ katsa periyot $${n}$ kat.`, ok: () => near(Math.sqrt(n * n) * t, n * t) };
  } },
  { topic: 'fiz.isi', diff: 1, make(r) {
    const [m1, t1, m2, t2, t] = until(() => { const q = [r.int(1, 5) * 100, r.int(1, 4) * 10, r.int(1, 5) * 100, r.int(5, 9) * 10]; return [...q, (q[0] * q[1] + q[2] * q[3]) / (q[0] + q[2])]; }, ([a, , b, , v]) => a !== b && Number.isInteger(v));
    return { q: T`Isıca yalıtılmış kapta $${t1}^\circ C$ sıcaklığındaki $${m1}$ g su ile $${t2}^\circ C$ sıcaklığındaki $${m2}$ g su karıştırılıyor. Denge sıcaklığı kaç $^\circ C$ olur?`,
      val: t, wrong: [(t1 + t2) / 2, t + 5, t - 5, t + 10, t2 - t1],
      why: T`Alınan ısı verilen ısıya eşit: $${m1}(T-${t1})=${m2}(${t2}-T)$.`, ok: () => m1 * (t - t1) === m2 * (t2 - t) };
  } },
  { topic: 'fiz.madde', diff: 1, make(r) {
    const [a, b] = r.pick([[1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 5], [1, 2]]); const d = r.pick([1, 1.2, 0.8, 2]); const v = Math.round((d * a * 1000) / b) / 1000;
    return { q: T`Yoğunluğu $${tr(d)}\ g/cm^3$ olan sıvıda, hacminin $\frac{${a}}{${b}}$'i batmış olarak dengede kalan cismin yoğunluğu kaç $g/cm^3$'tür?`,
      val: v, wrong: [d, v * 2, v / 2, v + 0.2, v + 0.1, (d * b) / a],
      why: T`Ağırlık = kaldırma: $d_c V=${tr(d)}\cdot\frac{${a}}{${b}}V$.`, ok: () => near(v * b, d * a) };
  } },
  { topic: 'fiz.dalga', diff: 1, make(r) {
    const l = r.pick([2, 4, 5, 8]); const f = r.int(2, 9); const t = r.int(2, 9);
    return { q: T`Frekansı $${f}$ Hz olan kaynağın yaydığı su dalgalarında ardışık iki tepe arası $${l}$ cm'dir. Dalgalar $${t * l * f}$ cm'lik yolu kaç saniyede alır?`,
      val: t, wrong: [t + 1, t - 1, t * 2, l, f], why: T`$v=\lambda f=${l * f}$ cm/s.`, ok: () => near((t * l * f) / (l * f), t) };
  } },
];

export const CHEMISTRY = [
  { topic: 'kim.mol', diff: 2, make(r) {
    const a = r.int(1, 6); const b = r.int(2, 15); const x = Math.min(a, b / 3); const val = 2 * x;
    return { q: T`$N_2(g)+3H_2(g)\to2NH_3(g)$ tepkimesine göre $${a}$ mol $N_2$ ile $${b}$ mol $H_2$ tam verimle tepkimeye girerse en çok kaç mol $NH_3$ oluşur?`,
      val: Number.isInteger(val) ? val : [2 * b, 3], wrong: Number.isInteger(val) ? [2 * a, a + b, val + 1, val + 2, b] : [[2 * b + 1, 3], [b, 3], [2 * a, 1], [a + b, 1], [2 * b + 3, 3]],
      why: T`Sınırlayıcı madde $${a <= b / 3 ? 'N_2' : 'H_2'}$.`,
      ok: () => a - x >= -1e-9 && b - 3 * x >= -1e-9 && (near(a, x) || near(b, 3 * x)) };
  } },
  { topic: 'kim.mol', diff: 1, make(r) {
    const [f, M, atoms] = r.pick([['H_2O', 18, 3], ['CO_2', 44, 3], ['CH_4', 16, 5], ['NH_3', 17, 4], ['SO_3', 80, 4], ['C_2H_6', 30, 8]]); const n = r.pick([0.25, 0.5, 2, 3]); const val = n * atoms;
    return { q: T`$${tr(M * n)}$ g $${f}$ kaç mol atom içerir? $(M_A=${M}\ g/mol)$`,
      val, wrong: [n, atoms, val * 2, val + 1, val / 2, val + 0.5], why: T`$n=${tr(n)}$ mol molekül, her molekülde $${atoms}$ atom.`, ok: () => near(((M * n) / M) * atoms, val) };
  } },
  { topic: 'kim.gaz', diff: 1, make(r) {
    const [P1, V1, T1, T2, V2, P2] = until(() => { const q = [r.int(1, 6), r.int(2, 12), r.pick([200, 300, 400]), r.pick([200, 300, 400, 600]), r.int(2, 12)]; return [...q, (q[0] * q[1] * q[3]) / (q[2] * q[4])]; }, ([p, v, t, u, w, x]) => t !== u && v !== w && Number.isInteger(x) && x !== p);
    return { q: T`$${V1}$ L hacimli kapta $${T1}$ K'de $${P1}$ atm basınç yapan ideal gaz, $${T2}$ K'de $${V2}$ L'lik kaba aktarılıyor. Son basınç kaç atm olur?`,
      val: P2, wrong: [(P1 * V1) / V2, P1, P2 + 1, P2 * 2, P2 + 2, P2 + 3], why: T`$\frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}$.`, ok: () => near((P1 * V1) / T1, (P2 * V2) / T2) };
  } },
  { topic: 'kim.cozelti', diff: 1, make(r) {
    const M = r.pick([1, 2, 3, 4, 6]); const V = r.pick([100, 200, 300, 500]); const k = r.pick([2, 4, 5]); const c = M / k;
    return { q: T`$${M}$ M $${V}$ mL çözeltiye, derişim $${tr(c)}$ M oluncaya kadar su ekleniyor. Eklenen su kaç mL'dir?`,
      val: V * (k - 1), wrong: [V * k, V, V * (k + 1), V * (k - 1) + 50, V * (k - 1) + 100],
      why: T`$M_1V_1=M_2V_2\Rightarrow V_2=${V * k}$ mL. Eklenen su aradaki farktır.`, ok: () => near((M * V) / (V + V * (k - 1)), c) };
  } },
  { topic: 'kim.asit', diff: 1, make(r) {
    const [a, V, b, W] = until(() => { const q = [r.pick([0.1, 0.2, 0.3, 0.4]), r.pick([50, 100, 200, 300]), r.pick([0.1, 0.2, 0.4, 0.5])]; return [...q, Math.round((q[0] * 2 * q[1] * 100) / q[2]) / 100]; }, ([, , , w]) => Number.isInteger(w) && w <= 1000);
    return { q: T`$${tr(a)}$ M $${V}$ mL $H_2SO_4$ çözeltisini tam nötrleştirmek için $${tr(b)}$ M $NaOH$ çözeltisinden kaç mL gerekir?`,
      val: W, wrong: [W / 2, W * 2, V, W + 50, W + 100], why: T`$n_{H^+}=2\cdot${tr(a)}\cdot${V}$ mmol, $n_{OH^-}=${tr(b)}\cdot V$.`, ok: () => near(2 * a * V, b * W) };
  } },
  { topic: 'kim.asit', diff: 1, make(r) {
    const n = r.int(1, 5); const k = r.pick([1, 2]);
    return { q: T`$25^\circ C$'de pH değeri $${n}$ olan $HCl$ çözeltisi saf suyla $${10 ** k}$ katı hacme seyreltilirse pOH değeri kaç olur?`,
      val: 14 - n - k, wrong: [n + k, 14 - n, 14 - n + k, n, 13 - n - k].filter((x) => x > 0),
      why: T`$[H^+]$ $${10 ** k}$ kat azalır: pH $=${n + k}$, pOH $=14-${n + k}$.`, ok: () => near(14 + Math.log10(10 ** -n / 10 ** k), 14 - n - k) };
  } },
  { topic: 'kim.denge', diff: 2, make(r) {
    const [a, b, x] = until(() => [r.int(2, 6), r.int(2, 6), r.int(1, 4)], ([p, q, s]) => s < p && s < q && (4 * s * s) % ((p - s) * (q - s)) === 0); const K = (4 * x * x) / ((a - x) * (b - x));
    return { q: T`1 L'lik kaba $${a}$ mol $X_2$ ve $${b}$ mol $Y_2$ konuyor. $X_2(g)+Y_2(g)\rightleftharpoons2XY(g)$ dengesi kurulduğunda kapta $${2 * x}$ mol $XY$ bulunduğuna göre $K_c$ kaçtır?`,
      val: K, wrong: [K * 2, K + 1, K + 2, x * x, 2 * x, K + 3], why: T`Dengede $[X_2]=${a - x}$, $[Y_2]=${b - x}$, $[XY]=${2 * x}$. $K_c=\frac{${4 * x * x}}{${(a - x) * (b - x)}}$.`, ok: () => near(((2 * x) ** 2) / (a - x) / (b - x), K) };
  } },
  { topic: 'kim.enerji', diff: 2, make(r) {
    const a = -10 * r.int(20, 40); const b = -10 * r.int(5, 18); const c = 10 * r.int(2, 9); const v = a - b + 2 * c;
    return { q: T`$A+B\to C\ (\Delta H=${a}$ kJ$)$, $D+B\to C\ (\Delta H=${b}$ kJ$)$ ve $E\to F\ (\Delta H=${-c}$ kJ$)$ olduğuna göre $A+2F\to D+2E$ tepkimesinin $\Delta H$ değeri kaç kJ'dür?`,
      val: v, any: true, wrong: [a + b + 2 * c, a - b - 2 * c, a - b + c, b - a - 2 * c, a + b - 2 * c],
      why: T`Birinci aynen, ikinci ters, üçüncü ters çevrilip 2 ile çarpılır: $${a}-(${b})+${2 * c}$.`,
      ok: () => { const h = { A: 0, B: 0, C: a, F: 0 }; h.D = h.C - b; h.E = c; return near(h.D + 2 * h.E - h.A - 2 * h.F, v); } };
  } },
  { topic: 'kim.hiz', diff: 2, make(r) {
    const [m, n] = r.pick([[1, 1], [2, 1], [1, 2], [2, 0], [0, 2]]); const p = r.pick([2, 3]); const q = r.pick([2, 3].filter((x) => x !== p)); const v = 2;
    return { q: T`$A+B\to C$ tepkimesinde yalnız $[A]$ $${p}$ katına çıkarılınca hız $${p ** m}$ katına, yalnız $[B]$ $${q}$ katına çıkarılınca hız $${q ** n}$ katına çıkıyor. İki derişim birden $${v}$ katına çıkarılırsa hız kaç katına çıkar?`.replaceAll('hız $1$ katına, yalnız', 'hız değişmiyor, yalnız').replace('hız $1$ katına çıkıyor', 'hız değişmiyor'),
      val: v ** (m + n), wrong: [2, 4, 8, 6, 16, 12], why: T`Hız $=k[A]^{${m}}[B]^{${n}}$, derece $${m + n}$: $2^{${m + n}}$.`, ok: () => near((2 ** m) * (2 ** n), v ** (m + n)) };
  } },
  { topic: 'kim.elektro', diff: 2, make(r) {
    const a = -r.int(3, 24) / 10; const b = r.int(1, 15) / 10; const v = Math.round((b - a) * 10) / 10;
    return { q: T`Standart indirgenme potansiyelleri $X^{2+}/X$ için $${tr(a)}$ V, $Y^{+}/Y$ için $${tr(b)}$ V'tur. Bu yarı hücrelerle kurulan pilin standart gerilimi kaç V'tur?`,
      val: v, wrong: [Math.abs(Math.round((b + a) * 10) / 10), Math.round((2 * b - a) * 10) / 10, v + 0.2, v + 0.5, v - 0.1],
      why: T`$E^\circ=E^\circ_{katot}-E^\circ_{anot}=${tr(b)}-(${tr(a)})$. Katsayı potansiyeli değiştirmez.`, ok: () => near(a + v, b) };
  } },
  { topic: 'kim.elektro', diff: 1, make(r) {
    const [ion, M, z] = r.pick([['Cu^{2+}', 64, 2], ['Ag^{+}', 108, 1], ['Al^{3+}', 27, 3], ['Zn^{2+}', 65, 2]]); const n = r.pick([1, 2, 3]); const e = Math.round(((n * z) / 10) * 10) / 10; const g = Math.round(M * n) / 10;
    return { q: T`$${ion}$ içeren çözelti elektroliz edilirken devreden $${tr(e)}$ mol elektron geçiyor. Katotta kaç g metal birikir? $(${M}\ g/mol)$`,
      val: g, wrong: [Math.round(g * z * 10) / 10, Math.round(M * e * 10) / 10, Math.round(g * 20) / 10, g + 2, g + 1], why: T`$n_{metal}=\frac{${tr(e)}}{${z}}$ mol.`, ok: () => near((e / z) * M, g, 1e-6) };
  } },
  { topic: 'kim.atom', diff: 1, make(r) {
    const Z = r.pick([11, 12, 13, 14, 15, 16, 17, 19, 20, 7, 8, 9]); const shells = [2, 8, 8, 2]; let left = Z; const conf = shells.map((s) => { const e = Math.min(s, left); left -= e; return e; }).filter(Boolean);
    const p = conf.length; const v = conf[p - 1]; const show = (x, y) => `${x}. periyot ${y}A`;
    return { q: T`Atom numarası $${Z}$ olan elementin periyodik sistemdeki yeri hangisidir?`,
      val: show(p, v), wrong: [show(p, v === 1 ? 2 : v - 1), show(p + 1, v), show(p - 1, v), show(p, v + 1), show(p + 1, v + 1)],
      why: `Katman dizilimi ${conf.join('-')}: ${p} katman, ${v} değerlik elektronu.`, ok: () => conf.reduce((x, y) => x + y, 0) === Z };
  } },
];

const GENES = ['A', 'B', 'D', 'E'];
const crossOdds = { 'Hh|Hh': [3, 4], 'Hh|hh': [1, 2], 'HH|Hh': [1, 1], 'HH|hh': [1, 1] };
const showPair = (g, type) => [...type].map((c) => (c === 'H' ? g : g.toLowerCase())).join('');

export const BIOLOGY = [
  { topic: 'bio.kalitim', diff: 2, make(r) {
    const pairs = until(() => brute(0, 2).map(() => r.pick(Object.keys(crossOdds))), (p) => p.filter((x) => x.startsWith('Hh')).length >= 2);
    const recessive = pairs.map((p) => p.startsWith('Hh') && r.int(0, 1) === 1);
    const odds = pairs.map((p, i) => { const [a, b] = crossOdds[p]; return recessive[i] ? [b - a, b] : [a, b]; });
    const val = odds.reduce(([a, b], [c, d]) => [a * c, b * d], [1, 1]);
    const parent = (k) => pairs.map((p, i) => showPair(GENES[i], p.split('|')[k])).join('');
    const child = recessive.map((x, i) => (x ? GENES[i].toLowerCase() : GENES[i])).join('');
    return { q: `Bağımsız genler için ${parent(0)} × ${parent(1)} çaprazlamasında ${child} fenotipli bir bireyin oluşma olasılığı kaçtır?`,
      val, prob: true, wrong: [[1, 16], [3, 16], [9, 16], [1, 8], [3, 8], [1, 4], [9, 32], [3, 32]],
      why: T`Her karakteri ayrı hesapla, çarp: $${odds.map(([a, b]) => (a === b ? '1' : T`\frac{${a}}{${b}}`)).join(T`\cdot`)}$.`,
      ok: () => {
        const hits = pairs.map((p, i) => { const [x, y] = p.split('|'); return [...x].flatMap((a) => [...y].map((b) => a + b)).filter((g) => (g === 'hh') === recessive[i]).length; });
        return near(hits.reduce((x, y) => x * y, 1) / 64, val[0] / val[1]);
      } };
  } },
  { topic: 'bio.kalitim', diff: 1, make(r) {
    const types = until(() => brute(0, 3).map(() => r.pick(['Hh', 'Hh', 'HH', 'hh'])), (t) => t.includes('Hh')); const n = types.filter((t) => t === 'Hh').length;
    return { q: `Genler bağımsız olduğuna göre ${types.map((t, i) => showPair(GENES[i], t)).join('')} genotipli birey, krossing over olmadan en fazla kaç çeşit gamet oluşturur?`,
      val: 2 ** n, wrong: [2, 4, 8, 16, 1, 32], why: T`Heterozigot karakter sayısı $${n}$, gamet çeşidi $2^{${n}}$.`,
      ok: () => types.reduce((gs, t) => [...new Set(gs.flatMap((g) => [...t].map((c) => `${g}|${c}`)))], ['']).length === 2 ** n };
  } },
  { topic: 'bio.gen', diff: 1, make(r) {
    const pairs = 100 * r.int(3, 12); const a = 50 * r.int(1, pairs / 50 - 1); const g = pairs - a; const v = 2 * a + 3 * g;
    return { q: `${pairs} nükleotit çiftinden oluşan bir DNA molekülünde ${a} adenin varsa toplam hidrojen bağı sayısı kaçtır?`,
      val: v, wrong: [3 * a + 2 * g, 2 * pairs, 3 * pairs, v + 100, v - 50], why: `A = T = ${a}, G = C = ${g}. Bağ sayısı 2·${a} + 3·${g}.`, ok: () => 2 * pairs + g === v };
  } },
  { topic: 'bio.bolunme', diff: 1, make(r) {
    const n = 2 * r.int(4, 24); const k = r.int(2, 5);
    return { q: `2n = ${n} kromozomlu bir hücre art arda ${k} mitoz geçiriyor. Oluşan hücrelerdeki toplam kromozom sayısı kaçtır?`,
      val: n * 2 ** k, wrong: [n * k, n, n * 2 ** (k - 1), n * 2 ** (k + 1), (n / 2) * k], why: `${2 ** k} hücre oluşur, her birinde ${n} kromozom vardır.`, ok: () => brute(1, k).reduce((c) => c * 2, 1) * n === n * 2 ** k };
  } },
  { topic: 'bio.ekoloji', diff: 1, make(r) {
    const start = r.int(3, 9) * 100; const [b, d, i, e] = [r.int(5, 15) * 10, r.int(2, 9) * 10, r.int(1, 6) * 10, r.int(1, 6) * 10]; const v = start + b - d + i - e;
    return { q: `${start} bireylik bir popülasyonda bir yılda ${b} doğum, ${d} ölüm, ${i} içe göç ve ${e} dışa göç oluyor. Yıl sonunda birey sayısı kaç olur?`,
      val: v, wrong: [start + b - d, start + b - d - i + e, v + 20, v - 20, start - b + d + i - e], why: `(${b} + ${i}) − (${d} + ${e}) = ${v - start} değişim olur.`, ok: () => v - start === b + i - (d + e) };
  } },
];

export const BOSS_SCIENCE = [
  { topic: 'fiz.enerji', diff: 3, make(r) {
    const [h, m, d, f] = until(() => { const q = [r.int(2, 9), r.pick([0.2, 0.4, 0.5]), r.int(2, 8)]; return [...q, q[0] - q[1] * q[2]]; }, ([, , , x]) => x > 0 && Number.isInteger(Math.round(x * 10) / 10));
    return { q: T`$${h}$ m yükseklikten ilk hızsız bırakılan cisim sürtünmesiz rampadan iniyor, yatayda $${d}$ m uzunluğunda ve sürtünme katsayısı $${tr(m)}$ olan bölgeyi geçip karşıdaki sürtünmesiz rampaya çıkıyor. Cisim ilk çıkışta en fazla kaç m yükselir?`,
      val: Math.round(f), wrong: [h, h - d, Math.round(f) + 1, Math.round(f) + 2, h + 1], why: T`$mgh-\mu mgd=mgh'\Rightarrow h'=${h}-${tr(m)}\cdot${d}$.`,
      ok: () => { const v2 = 20 * h - 2 * m * 10 * d; return near(v2 / 20, Math.round(f)); } };
  } },
  { topic: 'kim.asit', diff: 3, make(r) {
    const [a, V, b, W, p] = until(() => { const q = [r.int(1, 9) / 10, 100 * r.int(1, 6), r.int(1, 6) / 10, 100 * r.int(1, 6)]; return [...q, -Math.log10((q[0] * q[1] - q[2] * q[3]) / (q[1] + q[3]))]; }, ([, , , , x]) => Number.isFinite(x) && x > 0.5 && near(x, Math.round(x), 1e-9));
    const pH = Math.round(p);
    return { q: T`$${tr(a)}$ M $${V}$ mL $HNO_3$ ile $${tr(b)}$ M $${W}$ mL $KOH$ çözeltileri $25^\circ C$'de karıştırılıyor. Karışımın pOH değeri kaçtır?`,
      val: 14 - pH, wrong: [pH, 7, 14 - pH - 1, 14 - pH - 2, 14], why: T`Artan $H^+$: $${tr(a * V)}-${tr(b * W)}=${tr(a * V - b * W)}$ mmol, hacim $${V + W}$ mL. pH $=${pH}$.`,
      ok: () => near((a * V - b * W) / (V + W), 10 ** -pH, 1e-9) };
  } },
  { topic: 'fiz.momentum', diff: 3, make(r) {
    const [m, M, v, h] = until(() => { const q = [r.pick([1, 2]), r.int(2, 9), r.int(6, 40)]; const u = (q[0] * q[2]) / (q[0] + q[1]); return [...q, (u * u) / 20]; }, ([, , , x]) => Number.isInteger(x * 20) && Number.isInteger(x * 5) && x <= 5 && x >= 0.2);
    return { q: T`İple asılı duran $${M}$ kg'lık takoza yatay $${v}$ m/s hızla gelen $${m}$ kg'lık cisim saplanıp kalıyor. Sistem en fazla kaç m yükselir? $(g=10\ m/s^2)$`,
      val: h, wrong: [(v * v) / 20, h * 2, h / 2, h + 1, h + 0.4], why: T`Önce momentum: $u=\frac{${m}\cdot${v}}{${m + M}}=${tr((m * v) / (m + M))}$ m/s. Sonra enerji: $h=\frac{u^2}{20}$.`,
      ok: () => near(Math.sqrt(20 * h) * (m + M), m * v) };
  } },
  { topic: 'bio.kalitim', diff: 3, make(r) {
    const n = r.pick([3, 4, 5]); const k = r.int(1, n - 1); const top = choose(n, k) * 3 ** k; const all = 4 ** n; const g = gcd(top, all);
    return { q: T`Kahverengi göz (K) mavi göze (k) baskındır. İkisi de Kk olan anne babanın $${n}$ çocuğundan tam $${k}$ tanesinin kahverengi gözlü olma olasılığı kaçtır?`,
      val: [top / g, all / g], prob: true, wrong: [[3 ** k, all], [k, n], [3, 4], [choose(n, k), 2 ** n], [top + 3, all]],
      why: T`Binom: $\binom{${n}}{${k}}\left(\frac34\right)^{${k}}\left(\frac14\right)^{${n - k}}$.`,
      ok: () => { const walk = (i, c) => (i === n ? (c === k ? 1 : 0) : 0.75 * walk(i + 1, c + 1) + 0.25 * walk(i + 1, c)); return near(walk(0, 0), top / all); } };
  } },
];
