// Fizik hesap soruları (g = 10 m/s²). "ok" cevabı ikinci bir yoldan doğrular.
import { near, until, term, tr } from './build.js';

const T = String.raw;
const gen = (exam) => (topic, diff, make) => ({ exam, topic, diff, make });
const ayt = gen('AYT');
const tyt = gen('TYT');
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15], [7, 24, 25]];
const isInt = Number.isInteger;
const whole = (x) => near(x, Math.round(x), 1e-9);

const MECHANICS = [
  ayt('fiz.hareket', 3, (r) => {
    const [k, steep, t, h] = until(() => { const q = [r.int(1, 6), r.pick([true, false]), r.int(2, 9)]; return [...q, 5 * q[2] ** 2 - (q[1] ? 8 : 6) * q[0] * q[2]]; }, (q) => q[3] >= 5 && q[3] <= 200); const vx = (steep ? 6 : 8) * k; const vy = (steep ? 8 : 6) * k;
    return { q: T`Yüksekliği $${h}$ m olan kulenin tepesinden, yatayla yukarı doğru $${steep ? 53 : 37}^\circ$ açı yapacak şekilde $${10 * k}$ m/s hızla atılan cisim, kulenin tabanından kaç m uzakta yere çarpar? $(\sin37^\circ=0{,}6;\ \cos37^\circ=0{,}8;\ g=10\ m/s^2)$`,
      val: vx * t, wrong: [vy * t, 10 * k * t, vx * (t - 1), vx * t + vx, (vx * vy) / 5].filter(isInt), why: T`Düşeyde $-${h}=${vy}t-5t^2\Rightarrow t=${t}$ s. Yatayda $x=${vx}\cdot${t}$.`,
      ok: () => { const s = (vy + Math.sqrt(vy * vy + 20 * h)) / 10; return near(vx * s, vx * t); } };
  }),
  ayt('fiz.kuvvet', 3, (r) => {
    const [m, M, mu, a] = until(() => { const q = [r.int(1, 8), r.int(1, 9), r.pick([0.2, 0.25, 0.4, 0.5])]; return [...q, (10 * q[1] - 10 * q[2] * q[0]) / (q[0] + q[1])]; }, (q) => q[3] > 0 && isInt(q[3])); const F = M * (10 - a);
    return { q: T`Yatay masadaki $${m}$ kg kütleli cisim, makaradan geçen iple düşeyde asılı $${M}$ kg kütleli cisme bağlıdır. Masa ile cisim arasındaki sürtünme katsayısı $${tr(mu)}$ olduğuna göre sistem serbest bırakıldığında ipteki gerilme kuvveti kaç N olur? $(g=10\ m/s^2)$`,
      val: F, wrong: [10 * M, m * a, 10 * M - 10 * mu * m, F + m, M * a], why: T`$a=\frac{${10 * M}-${tr(10 * mu * m)}}{${m + M}}=${a}\ m/s^2$. Asılı cisim: $${10 * M}-T=${M}\cdot${a}$.`,
      ok: () => near(F - 10 * mu * m, m * a) };
  }),
  ayt('fiz.kuvvet', 3, (r) => {
    const [m, mu, a] = [r.int(1, 8), r.pick([0.25, 0.5]), r.int(1, 6)]; const F = m * (6 + 8 * mu + a);
    return { q: T`Yatayla $37^\circ$ açı yapan eğik düzlemde $${m}$ kg kütleli cisim, düzleme paralel $${F}$ N kuvvetle yukarı çekiliyor. Sürtünme katsayısı $${tr(mu)}$ olduğuna göre cismin ivmesi kaç $m/s^2$ olur? $(\sin37^\circ=0{,}6;\ \cos37^\circ=0{,}8;\ g=10\ m/s^2)$`,
      val: a, small: true, wrong: [a + 8 * mu, a + 6, a + 1, a + 2 * 8 * mu, a + 3], why: T`$${F}-${6 * m}-${tr(8 * mu * m)}=${m}a$. Hem ağırlığın bileşeni hem sürtünme harekete ters yöndedir.`,
      ok: () => near(F - 10 * m * 0.6 - mu * 10 * m * 0.8, m * a) };
  }),
  ayt('fiz.momentum', 3, (r) => {
    const [m1, m2, v1, v2, v] = until(() => { const [x, y, z] = r.pick(TRIPLES); const k = r.int(1, 6); const a = r.int(1, 6); const b = r.int(1, 6); return [a, b, (x * k) / a, (y * k) / b, (z * k) / (a + b)]; }, (q) => q.slice(2).every(isInt) && q[4] > 1);
    return { q: T`Sürtünmesiz yatay düzlemde kütleleri $${m1}$ kg ve $${m2}$ kg olan cisimler birbirine dik doğrultuda sırasıyla $${v1}$ m/s ve $${v2}$ m/s hızlarla ilerlerken çarpışıp yapışıyor. Ortak kütlenin hızı kaç m/s olur?`,
      val: v, wrong: [(m1 * v1 + m2 * v2) / (m1 + m2), v + 1, v + 2, v - 1, 2 * v].filter(isInt), why: T`Momentumlar dik toplanır: $\sqrt{${m1 * v1}^2+${m2 * v2}^2}=${(m1 + m2) * v}$. Bunu toplam kütle $${m1 + m2}$ kg'a böl.`,
      ok: () => near(Math.hypot(m1 * v1, m2 * v2), (m1 + m2) * v) };
  }),
  ayt('fiz.momentum', 3, (r) => {
    const [m1, m2, v1, v2] = until(() => { const q = [r.int(1, 6), r.int(1, 8), r.int(2, 12)]; return [...q, (q[0] * q[2]) / q[1]]; }, (q) => q[0] !== q[1] && isInt(q[3]) && isInt((q[0] * q[2] ** 2 + q[1] * q[3] ** 2) / 2)); const E = (m1 * v1 * v1 + m2 * v2 * v2) / 2;
    return { q: T`Sürtünmesiz yatay düzlemde duran $${m1}$ kg ve $${m2}$ kg kütleli iki cismin arasına sıkıştırılmış yayda $${E}$ J enerji depolanmıştır. Sistem serbest bırakıldığında $${m1}$ kg'lık cismin hızı kaç m/s olur?`,
      val: v1, wrong: [v2, v1 + v2, v1 + 1, v1 + 2, v1 - 1], why: T`Momentum: $${m1}v_1=${m2}v_2$. Enerji: $\frac12\cdot${m1}v_1^2+\frac12\cdot${m2}v_2^2=${E}$. İkisi birlikte $v_1=${v1}$, $v_2=${v2}$ verir.`,
      ok: () => near(Math.sqrt((2 * E * m2) / (m1 * (m1 + m2))), v1) };
  }),
  ayt('fiz.tork', 3, (r) => {
    const [G, P, F] = until(() => { const q = [10 * r.int(2, 24), 10 * r.int(1, 20)]; return [...q, (q[0] / 2 + q[1]) / 0.6]; }, (q) => whole(q[2])); const val = Math.round(F);
    return { q: T`Bir ucundan duvara menteşeli, $${G}$ N ağırlığındaki türdeş yatay çubuğun serbest ucuna $${P}$ N ağırlığında yük asılmıştır. Çubuk, serbest ucundan duvara uzanan ve çubukla $37^\circ$ açı yapan iple dengededir. İpteki gerilme kaç N'dur? $(\sin37^\circ=0{,}6)$`,
      val, wrong: [Math.round((G + P) / 0.6), Math.round((G / 2 + P) / 0.8), G / 2 + P, val + 10, val - 10], why: T`Menteşeye göre tork: $T\cdot0{,}6\cdot L=${G}\cdot\frac L2+${P}\cdot L$.`,
      ok: () => near(val * 0.6 * 4, G * 2 + P * 4, 1e-6) };
  }),
  ayt('fiz.tork', 3, (r) => {
    const [L, b, G, P, x] = until(() => { const q = [2 * r.int(4, 10), r.int(2, 6), 10 * r.int(4, 60), 10 * r.int(3, 9)]; return [...q, (q[2] * (q[0] / 2 - q[1])) / q[3]]; }, (q) => q[1] < q[0] / 2 && isInt(q[4]) && q[4] >= 1 && q[4] < q[1]);
    return { q: T`$${L}$ m uzunluğunda, $${G}$ N ağırlığındaki türdeş kalas, sol ucundan ve sağ ucuna $${b}$ m uzaklıktaki bir noktadan desteklenmiştir. $${P}$ N ağırlığındaki çocuk, kalas devrilmeden sağdaki desteği en fazla kaç m geçebilir?`,
      val: x, small: true, wrong: [b, x + 1, x - 1, x + 2, b + 1, x + 3].filter((v) => v > 0), why: T`Devrilme anında soldaki destek yük taşımaz: $${G}\cdot${L / 2 - b}=${P}\cdot x$.`,
      ok: () => near((G * (L / 2) + P * (L - b + x)) / (L - b), G + P) };
  }),
  ayt('fiz.cember', 3, (r) => {
    const [m, R, v] = until(() => [r.int(1, 5), r.pick([0.4, 0.5, 0.9, 1, 1.6, 2, 2.5]), r.int(2, 12)], ([a, b, c]) => c * c >= 10 * b && whole((a * c * c) / b)); const F = Math.round(50 * m + (m * v * v) / R);
    return { q: T`İp ucuna bağlı $${m}$ kg kütleli cisim, düşey düzlemde $${tr(R)}$ m yarıçaplı çember çiziyor. Cismin en üst noktadaki hızı $${v}$ m/s olduğuna göre en alt noktadan geçerken ipteki gerilme kaç N'dur? $(g=10\ m/s^2)$`,
      val: F, wrong: [F - 10 * m, F - 40 * m, F - 50 * m, F + 10 * m, F - 20 * m], why: T`Enerji: $v_{alt}^2=${v * v}+4\cdot10\cdot${tr(R)}=${tr(v * v + 40 * R)}$. Altta $T-mg=\frac{mv_{alt}^2}{r}$.`,
      ok: () => near(F - 10 * m, (m * (v * v + 40 * R)) / R) };
  }),
  ayt('fiz.cember', 3, (r) => {
    const [x, y, A] = r.pick(TRIPLES); const w = r.pick([2, 3, 4, 5, 10]); const m = r.pick([1, 2, 4]); const v = (w * y) / 100;
    return { q: T`Yay sabiti $${m * w * w}$ N/m olan yaya bağlı $${m}$ kg kütleli cisim, sürtünmesiz düzlemde $${A}$ cm genlikle basit harmonik hareket yapıyor. Cisim denge konumundan $${x}$ cm uzaktayken hızı kaç cm/s olur?`,
      val: w * y, wrong: [w * A, w * x, w * (A - x), w * y + w, 2 * w * y], why: T`$\omega=\sqrt{k/m}=${w}$ rad/s, $v=\omega\sqrt{A^2-x^2}=${w}\cdot${y}$.`,
      ok: () => near(0.5 * m * v * v + 0.5 * m * w * w * (x / 100) ** 2, 0.5 * m * w * w * (A / 100) ** 2) };
  }),
  tyt('fiz.hareket', 2, (r) => {
    const [v, L, a, t1, t2] = until(() => { const q = [r.int(10, 40), 10 * r.int(6, 30), 100 * r.int(2, 9)]; return [...q, (q[1] + q[2]) / q[0], r.int(1, 9)]; }, (q) => isInt(q[3])); const b = a + t2 * v;
    return { q: T`Sabit hızla giden bir tren $${a}$ m uzunluğundaki tüneli $${t1}$ s'de, $${b}$ m uzunluğundaki köprüyü $${t1 + t2}$ s'de tamamen geçiyor. Trenin boyu kaç m'dir?`,
      val: L, wrong: [L + v, L - v, 2 * L, v * t1, L + 20], why: T`Süre farkı $${t2}$ s, yol farkı $${b - a}$ m: $v=${v}$ m/s. Tren tüneli geçerken $${a}+L=${v}\cdot${t1}$ yol alır.`,
      ok: () => near((b + L) / (t1 + t2), (a + L) / t1) };
  }),
  tyt('fiz.enerji', 2, (r) => {
    const [m, h, t, e, P] = until(() => { const q = [10 * r.int(2, 30), r.int(4, 30), r.int(5, 40), r.pick([40, 50, 60, 75, 80])]; return [...q, (1000 * q[0] * q[1]) / (q[2] * q[3])]; }, (q) => isInt(q[4]));
    return { q: T`Verimi %$${e}$ olan bir motor, $${m}$ kg kütleli yükü sabit hızla $${t}$ s'de $${h}$ m yükseğe çıkarıyor. Motorun şebekeden çektiği güç kaç W'tır? $(g=10\ m/s^2)$`,
      val: P, wrong: [(P * e) / 100, (P * e * e) / 10000, 2 * P, P + 50, P - 50].filter(isInt), why: T`Yararlı güç $\frac{${10 * m}\cdot${h}}{${t}}$ W, çekilen güç bunun $\frac{100}{${e}}$ katıdır.`,
      ok: () => near(P * t * (e / 100), m * 10 * h) };
  }),
];

const MATTER_AND_FIELDS = [
  tyt('fiz.madde', 3, (r) => {
    const [a, b] = r.pick([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 2]]); const [d1, d2] = until(() => [r.int(4, 9) / 10, r.int(10, 20) / 10], ([x, y]) => y > x); const v = (d1 * (b - a) + d2 * a) / b;
    return { q: T`Yoğunlukları $${tr(d1)}\ g/cm^3$ ve $${tr(d2)}\ g/cm^3$ olan karışmayan iki sıvının bulunduğu kapta bir cisim, hacminin $\frac{${a}}{${b}}$ kadarı alttaki, kalanı üstteki sıvıda olacak şekilde dengededir. Cismin yoğunluğu kaç $g/cm^3$ olur?`,
      val: v, wrong: [(d1 + d2) / 2, (d1 * a + d2 * (b - a)) / b, (d2 * a) / b, v + 0.1, v - 0.1, v + 0.2], why: T`Ağırlık iki kaldırma kuvvetinin toplamına eşittir: $d=${tr(d1)}\cdot\frac{${b - a}}{${b}}+${tr(d2)}\cdot\frac{${a}}{${b}}$. Yoğun sıvı alttadır.`,
      ok: () => near(v * b, d1 * (b - a) + d2 * a) };
  }),
  tyt('fiz.isi', 3, (r) => {
    const [m1, m2, t, s] = until(() => { const q = [50 * r.int(1, 8), 50 * r.int(2, 16), 10 * r.int(3, 9)]; return [...q, (q[1] * q[2] - 80 * q[0]) / (q[0] + q[1])]; }, (q) => isInt(q[3]) && q[3] > 0);
    return { q: T`Isıca yalıtılmış kapta $0^\circ C$'deki $${m1}$ g buz ile $${t}^\circ C$'deki $${m2}$ g su karıştırılıyor. Isıl denge sağlandığında sıcaklık kaç $^\circ C$ olur? $(L_{buz}=80\ cal/g,\ c_{su}=1\ cal/g^\circ C)$`,
      val: s, wrong: [(m2 * t) / (m1 + m2), s + 5, s + 10, t / 2, s - 2, s + 2].filter(isInt), why: T`Önce buz erir: $${m1}\cdot80=${80 * m1}$ cal. Sonra $${80 * m1}+${m1}T=${m2}(${t}-T)$.`,
      ok: () => near(m1 * 80 + m1 * s, m2 * (t - s)) };
  }),
  tyt('fiz.elektrik', 3, (r) => {
    const [a, b, c, d, I2, V] = until(() => { const q = [r.int(1, 8), r.int(2, 12), r.int(1, 8), r.int(1, 8), r.int(1, 6)]; const u = q[4] * q[1]; return [...q, (q[4] + u / (q[2] + q[3])) * q[0] + u]; }, (q) => isInt(q[5]) && isInt((q[4] * q[1]) / (q[2] + q[3]))); const u = I2 * b;
    return { q: T`$${c}\ \Omega$ ve $${d}\ \Omega$'luk dirençler birbirine seri, bu ikisi $${b}\ \Omega$'luk dirence paralel bağlanıyor. Bu gruba da $${a}\ \Omega$'luk direnç seri bağlanıp uçlara $${V}$ V gerilim uygulanıyor. $${b}\ \Omega$'luk dirençten geçen akım kaç A'dir?`,
      val: I2, small: true, wrong: [I2 + u / (c + d), u / (c + d), I2 + 1, I2 + 2, I2 + 3], why: T`Paralel grubun gerilimi $${u}$ V'tur: ana kol akımı $${I2 + u / (c + d)}$ A, $${a}\ \Omega$'da $${V - u}$ V düşer. $I=\frac{${u}}{${b}}$.`,
      ok: () => { const p = 1 / (1 / b + 1 / (c + d)); return near(((V / (a + p)) * p) / b, I2); } };
  }),
  tyt('fiz.elektrik', 3, (r) => {
    const [[x, y], q, I] = [r.pick([[3, 6], [4, 12], [6, 12], [4, 4], [6, 6], [10, 15], [20, 5], [8, 8], [12, 12], [2, 2]]), r.int(1, 3), r.int(2, 6)]; const p = (x * y) / (x + y); const E = I * (p + q);
    return { q: T`Emk'sı $${E}$ V, iç direnci $${q}\ \Omega$ olan üretecin uçlarına $${x}\ \Omega$ ve $${y}\ \Omega$'luk iki direnç paralel bağlanıyor. Üretecin uçları arasındaki gerilim kaç V olur?`,
      val: I * p, wrong: [E, I * q, I * p + I, I * p - 1, I * p + 1, I * p + 2], why: T`$R_{eş}=${p}\ \Omega$, $I=\frac{${E}}{${p}+${q}}=${I}$ A. $V=\varepsilon-Ir=${E}-${I * q}$.`,
      ok: () => near((I * p) / x + (I * p) / y, (E - I * p) / q) };
  }),
  ayt('fiz.elektrik', 3, (r) => {
    const [a, b, n] = until(() => [r.int(2, 9), r.pick([-1, 1]) * r.int(1, 8), r.pick([1, 2, 3])], ([x, y]) => x !== y && x + y !== 0 && (x + y) % 2 === 0); const val = [((a + b) / 2) ** 2 * n * n, Math.abs(a * b)];
    return { q: T`Yükleri $${a === 1 ? '' : '+' + a}q$ ve $${b < 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : Math.abs(b)}q$ olan özdeş iletken küreler $d$ uzaklığındayken aralarındaki elektriksel kuvvetin büyüklüğü $F$'dir. Küreler birbirine dokundurulup aralarındaki uzaklık ${n === 1 ? 'yine $d$' : T`$\frac{d}{${n}}$`} olacak şekilde ayrılırsa kuvvet kaç $F$ olur?`,
      val, wrong: [[((a - b) / 2) ** 2 * n * n || 5, Math.abs(a * b)], [((a + b) / 2) ** 2 * n, 2 * Math.abs(a * b)], [(a + b) ** 2 * n * n, Math.abs(a * b)], [((a + b) / 2) ** 2, 3 * Math.abs(a * b)], [1, 1]], why: T`Dokununca yükler eşitlenir: her biri $${term((a + b) / 2, 'q', true)}$. İlk çarpım $${Math.abs(a * b)}q^2$, son çarpım $${term(((a + b) / 2) ** 2, 'q^2', true)}$${n > 1 ? T`, uzaklık $${n}$ kat azalınca kuvvet $${n * n}$ kat artar` : ''}.`,
      ok: () => { const s = (a + b) / 2; return near((s * s) / (1 / n) ** 2 / Math.abs(a * b), val[0] / val[1]); } };
  }),
  ayt('fiz.manyetik', 3, (r) => {
    const [B, L, v, R] = until(() => [r.pick([0.5, 1, 2, 3, 4]), r.pick([0.5, 1, 2]), r.int(2, 12), r.int(1, 8)], ([a, b, c, d]) => whole((a * b * c) / d) && whole((a * a * b * b * c) / d)); const I = (B * L * v) / R; const F = B * I * L;
    return { q: T`Direnci önemsiz paralel raylar üzerinde, raylara dik $${tr(L)}$ m uzunluğundaki çubuk $${tr(B)}$ T'lık düzgün manyetik alana dik olarak $${v}$ m/s sabit hızla çekiliyor. Rayların ucuna $${R}\ \Omega$'luk direnç bağlıdır. Sürtünme önemsiz olduğuna göre çubuğu çeken kuvvet kaç N'dur?`,
      val: F, wrong: [I, B * L * v, 2 * F, F + 1, F + 2, F + 3].filter(isInt), why: T`$\varepsilon=B\ell v=${tr(B * L * v)}$ V, $I=${tr(I)}$ A. Sabit hız için $F=BI\ell$.`,
      ok: () => near(F * v, I * I * R) };
  }),
  ayt('fiz.manyetik', 3, (r) => {
    const [a, b, c] = until(() => [r.int(1, 5), r.int(1, 5), r.int(1, 5)], ([x, y, z]) => x * y !== z && [x, y, z].filter((n) => n > 1).length >= 2); const s = (n, x) => (n === 1 ? x : `${n}${x}`);
    return { q: T`Kütlesi $m$, yükü $q$ olan $K$ parçacığı $v$ hızıyla; kütlesi $${s(a, 'm')}$, yükü $${s(c, 'q')}$ olan $L$ parçacığı $${s(b, 'v')}$ hızıyla aynı düzgün manyetik alana dik olarak giriyor. Yörünge yarıçapları oranı $\frac{r_L}{r_K}$ kaçtır?`,
      val: [a * b, c], wrong: [[c, a * b], [a * c, b], [a, b * c], [b, a * c], [a * b * c, 1], [a + b, c]], why: T`$qvB=\frac{mv^2}{r}\Rightarrow r=\frac{mv}{qB}$. Oran $\frac{${a}\cdot${b}}{${c}}$.`,
      ok: () => { const rad = (m, v, q) => (m * v * v) / (q * v * 0.7); return near(rad(a, b, c) / rad(1, 1, 1), (a * b) / c); } };
  }),
  ayt('fiz.manyetik', 3, (r) => {
    const [x, y, z] = r.pick(TRIPLES); const k = r.pick([1, 2]); const I = r.int(2, 8); const [R, X, Z] = [x * k, y * k, z * k]; const C = r.int(2, 9); const flip = r.pick([true, false]); const [XL, XC] = flip ? [C, C + X] : [C + X, C];
    return { q: T`Seri bağlı bir devrede $R=${R}\ \Omega$, $X_L=${XL}\ \Omega$ ve $X_C=${XC}\ \Omega$'dur. Devrenin uçlarına etkin değeri $${I * Z}$ V olan alternatif gerilim uygulanırsa direncin uçları arasındaki etkin gerilim kaç V olur?`,
      val: I * R, wrong: [I * Z, I * X, I * R + I, I * XL, I * R + 2 * I], why: T`$Z=\sqrt{${R}^2+${X}^2}=${Z}\ \Omega$, $I=${I}$ A, $V_R=I\cdot R$.`,
      ok: () => near(Math.hypot(I * R, I * (XL - XC)), I * Z) };
  }),
  ayt('fiz.modern', 3, (r) => {
    const [E, W, n] = until(() => [r.int(3, 12), r.int(2, 8), r.pick([2, 3])], ([a, b]) => a > b); const [k1, k2] = [E - W, n * E - W];
    return { q: T`Bir metale $\lambda$ dalga boylu ışık düşürüldüğünde sökülen elektronların en büyük kinetik enerjisi $${k1}$ eV, $\frac{\lambda}{${n}}$ dalga boylu ışık düşürüldüğünde $${k2}$ eV oluyor. Metalin eşik (bağlanma) enerjisi kaç eV'tur?`,
      val: W, wrong: [E, k2 - k1, W + 1, W + 2, k1, W - 1], why: T`Foton enerjisi $${n}$ katına çıkar: $E-W=${k1}$ ve $${n}E-W=${k2}$. Buradan $E=${E}$, $W=${W}$.`,
      ok: () => near((k2 - n * k1) / (n - 1), W) };
  }),
  ayt('fiz.modern', 3, (r) => {
    const [a, b, s] = until(() => { const q = [r.int(1, 16), r.int(1, 18)]; return [...q, Math.sqrt(q[0] * q[1])]; }, (q) => q[0] > 1 && q[1] > 1 && isInt(q[2]));
    return { q: T`$K$ parçacığının kütlesi $L$'ninkinin $${a}$ katı, kinetik enerjisi de $L$'ninkinin $${b}$ katıdır. Hızları ışık hızından çok küçük olan bu parçacıkların de Broglie dalga boyları oranı $\frac{\lambda_K}{\lambda_L}$ kaçtır?`,
      val: [1, s], wrong: [[s, 1], [1, a * b], [a, b], [1, s + 1], [2, s], [1, 2 * s]], why: T`$p=\sqrt{2mE_k}$, $K$'nin momentumu $\sqrt{${a}\cdot${b}}=${s}$ kat. $\lambda=\frac hp$ ters orantılıdır.`,
      ok: () => { const p = (m, e) => m * Math.sqrt((2 * e) / m); return near(p(1, 1) / p(a, b), 1 / s); } };
  }),
];

export const PHYSICS = [...MECHANICS, ...MATTER_AND_FIELDS];
