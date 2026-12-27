// AYT matematik üreticileri: sayılar her seferinde değişir.
// Her üretici "ok" ile cevabı ikinci bir yoldan doğrular; testler bunu yüzlerce tohumla çalıştırır.
import { near, until, choose, gcd, brute, integrate, slope, signed, term, poly, root } from './build.js';

const T = String.raw;
const ayt = (topic, diff, make) => ({ exam: 'AYT', topic, diff, make });
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25]];

const CALCULUS = [
  ayt('mat.turev', 2, (r) => {
    const [p, q] = until(() => [r.int(-5, 3), r.int(-3, 6)], ([a, b]) => a < b && (a + b) % 2 === 0 && a * b !== 0);
    const a = (-3 * (p + q)) / 2; const b = 3 * p * q;
    return { q: T`$f(x)=x^3+ax^2+bx+7$ fonksiyonunun yerel maksimumu $x=${p}$, yerel minimumu $x=${q}$ noktasındadır. Buna göre $a+b$ kaçtır?`,
      val: a + b, any: true, wrong: [b - a, -a - b, a + 3 * b, a + b + 3],
      why: T`$f'(x)=3x^2+2ax+b=3${root(p)}${root(q)}$ olmalı. Buradan $a=${a}$, $b=${b}$.`,
      ok: () => { const f = (x) => x ** 3 + a * x * x + b * x; return near(slope(f, p), 0, 1e-3) && near(slope(f, q), 0, 1e-3); } };
  }),
  ayt('mat.turev', 2, (r) => {
    const a = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5]); const k = r.pick([-3, -2, -1, 1, 2, 3]); const c = r.int(1, 9);
    const f = (x) => x ** 3 + a * x * x + c; const val = -2 * k ** 3 - a * k * k + c;
    return { q: T`$f(x)=${poly([1, a, 0, c])}$ eğrisinin $x=${k}$ noktasındaki teğeti $y$ eksenini hangi ordinatta keser?`,
      val, any: true, wrong: [f(k), -val, 3 * k * k + 2 * a * k, f(k) + k, val - c],
      why: T`Teğet: $y=f(${k})+f'(${k})(x${signed(-k)})$. $x=0$ yazınca $f(${k})-(${k})\cdot f'(${k})=${val}$.`,
      ok: () => near(f(k) - k * slope(f, k), val, 1e-3) };
  }),
  ayt('mat.turev', 2, (r) => {
    const b = r.int(3, 60); const c = r.int(1, 9); const m = Math.floor(Math.sqrt(3 * b));
    return { q: T`$f(x)=x^3+ax^2+${b}x-${c}$ fonksiyonu gerçel sayılarda daima artan olduğuna göre $a$ kaç farklı tam sayı değeri alabilir?`,
      val: 2 * m + 1, wrong: [2 * m, 2 * m - 1, m + 1, m, 2 * m + 3],
      why: T`$f'(x)=3x^2+2ax+${b}\ge0$ için $\Delta=4a^2-${12 * b}\le0$, yani $a^2\le${3 * b}$.`,
      ok: () => brute(-60, 60).filter((a) => a * a <= 3 * b).length === 2 * m + 1 };
  }),
  ayt('mat.turev', 2, (r) => {
    const k = r.int(2, 4); const A = r.int(-6, 9); const B = r.pick([-4, -3, -2, 2, 3, 5]); const val = A + 2 * k * k * B;
    return { q: T`$g(x)=x\cdot f(x^2)$, $f(${k * k})=${A}$ ve $f'(${k * k})=${B}$ olduğuna göre $g'(${k})$ kaçtır?`,
      val, any: true, wrong: [A + B, A + k * k * B, A + 2 * k * B, 2 * k * B, A + k * B],
      why: T`$g'(x)=f(x^2)+x\cdot2x\cdot f'(x^2)$, yani $${A}+${2 * k * k}\cdot(${B})$.`,
      ok: () => near(slope((x) => x * (A + B * (x * x - k * k)), k), val, 1e-3) };
  }),
  ayt('mat.turev', 3, (r) => {
    const b = r.int(-4, 7); const c = r.int(-6, 9); const k = r.pick([-3, -2, 2, 3, 4, 5]); const f = (x) => x * x + b * x + c;
    return { q: T`$f$ bir polinom fonksiyonu ve her $x$ için $f(x)-f'(x)=${poly([1, b - 2, c - b])}$ olduğuna göre $f(${k})$ kaçtır?`,
      val: f(k), any: true, wrong: [f(k) - (2 * k + b), f(k) + 2, f(-k), f(k) - b, f(k) + k],
      why: T`$f$ ikinci derecedendir: $f(x)=x^2+mx+n$ yazılırsa $m-2=${b - 2}$ ve $n-m=${c - b}$. $f(x)=${poly([1, b, c])}$.`,
      ok: () => [-1, 0, 2].every((x) => near(f(x) - slope(f, x), x * x + (b - 2) * x + c - b, 1e-3)) };
  }),
  ayt('mat.turev', 2, (r) => {
    const m = r.pick([-4, -3, -2, -1, 1, 2, 3, 4]); const b = r.int(-9, 20); const c = r.int(1, 9); const val = b - 3 * m * m;
    return { q: T`$y=${poly([1, 3 * m, b, c])}$ eğrisine çizilen teğetlerden eğimi en küçük olanın eğimi kaçtır?`,
      val, any: true, wrong: [b, -m, b + 3 * m * m, val + 3, b - m * m],
      why: T`$y'=${poly([3, 6 * m, b])}$ ifadesi $x=${-m}$ için en küçüktür.`,
      ok: () => near(Math.min(...brute(-100, 100).map((i) => { const x = i / 10; return 3 * x * x + 6 * m * x + b; })), val) };
  }),
  ayt('mat.turev', 3, (r) => {
    const s = r.int(1, 5); const p = r.int(-5, 6); const q = p * p - s * s; const val = 2 * s ** 3;
    return { q: T`$A(${p},${q})$ noktasından $y=x^2$ parabolüne çizilen teğetler parabole $B$ ve $C$ noktalarında değiyor. $ABC$ üçgeninin alanı kaç birimkaredir?`,
      val, wrong: [s ** 3, 4 * s ** 3, 2 * s * s, val + s, 8 * s ** 3],
      why: T`Değme noktası $(t,t^2)$ için teğet $y=2tx-t^2$, $A$'dan geçerse $t=${p}\pm${s}$. Köşeler bilinince alan $${val}$ çıkar.`,
      ok: () => { const [u, v] = [p - s, p + s]; return near(Math.abs((u - p) * (v * v - q) - (v - p) * (u * u - q)) / 2, val) && near(2 * u * p - u * u, q); } };
  }),
  ayt('mat.turev', 3, (r) => {
    const k = r.int(1, 5); const c = r.int(1, 6); const val = 4 * c * k ** 3;
    return { q: T`İki köşesi $x$ ekseninde, diğer iki köşesi $y=${3 * c * k * k}${term(-c, 'x^2')}$ parabolü üzerinde ve $x$ ekseninin üstünde olan dikdörtgenin alanı en çok kaç birimkaredir?`,
      val, wrong: [2 * c * k ** 3, 6 * c * k ** 3, 3 * c * k ** 3, 8 * c * k ** 3, val + k],
      why: T`$A(x)=2x(${3 * c * k * k}${term(-c, 'x^2')})$, $A'(x)=0\Rightarrow x=${k}$.`,
      ok: () => near(Math.max(...brute(0, 2000).map((i) => { const x = (2 * k * i) / 2000; return 2 * x * (3 * c * k * k - c * x * x); })), val, 1e-5) };
  }),
  ayt('mat.turev', 3, (r) => {
    const b = r.int(1, 6); const s = b + r.int(1, 6); const a = s * s - b * b; const val = 2 * (s - b);
    return { q: T`$f(x)=\dfrac{x^2+${a}}{x+${b}}$ fonksiyonunun yerel minimum değeri kaçtır?`,
      val, any: true, wrong: [-2 * (s + b), s - b, 2 * s, s + b, val + 2],
      why: T`$f'(x)=0\Rightarrow x^2+${2 * b}x-${a}=0$, kökler $${s - b}$ ve $${-s - b}$. Yerel minimum $x=${s - b}$ noktasındadır.`,
      ok: () => near(Math.min(...brute(1, 4000).map((i) => { const x = -b + i / 100; return (x * x + a) / (x + b); })), val, 1e-4) };
  }),
  ayt('mat.turev', 2, (r) => {
    const [a, p, m, n] = [r.int(1, 4), r.pick([-4, -3, -2, 1, 2, 3, 5]), r.int(2, 5), r.int(1, 4)]; const d = 3 * a * a + 2 * p * a;
    const f = (x) => x ** 3 + p * x * x;
    return { q: T`$f(x)=${poly([1, p, 0, 0])}$ olduğuna göre $\displaystyle\lim_{h\to0}\frac{f(${a}+${m}h)-f(${a}${term(-n, 'h')})}{h}$ kaçtır?`,
      val: (m + n) * d, any: true, wrong: [d, (m - n) * d, m * d, n * d, (m + n) * f(a)],
      why: T`Limit $(${m}+${n})\cdot f'(${a})$'e eşittir ve $f'(${a})=${d}$.`,
      ok: () => { const h = 1e-6; return near((f(a + m * h) - f(a - n * h)) / h, (m + n) * d, 1e-3); } };
  }),
  ayt('mat.limit', 2, (r) => {
    const a = r.pick([-4, -3, -2, -1, 2, 3, 4, 5]); const k = r.pick([-5, -3, 2, 3, 5, 7]); const m = k - 2 * a; const n = -a * a - m * a;
    return { q: T`$\displaystyle\lim_{x\to ${a}}\frac{x^2+mx+n}{x${signed(-a)}}=${k}$ olduğuna göre $m\cdot n$ kaçtır?`,
      val: m * n, any: true, wrong: [m + n, -m * n, m, n, m * n + a],
      why: T`Pay da $x=${a}$ için sıfır olmalı ve $2\cdot(${a})+m=${k}$. Buradan $m=${m}$, $n=${n}$.`,
      ok: () => { const x = a + 1e-6; return near((x * x + m * x + n) / (x - a), k, 1e-3); } };
  }),
  ayt('mat.limit', 2, (r) => {
    const [a, c] = until(() => [r.int(1, 7), r.int(2, 6)], ([x, y]) => y * y !== x); const b = c * c - a;
    return { q: T`$\displaystyle\lim_{x\to ${a}}\frac{x^2-${a * a}}{\sqrt{x${signed(b)}}-${c}}$ değeri kaçtır?`,
      val: 4 * a * c, wrong: [2 * a * c, 4 * a, 2 * c, a * c, 4 * a * c + 2],
      why: T`Paydanın eşleniğiyle genişlet: $(x+${a})(\sqrt{x${signed(b)}}+${c})\to ${2 * a}\cdot${2 * c}$.`,
      ok: () => { const x = a + 1e-6; return near((x * x - a * a) / (Math.sqrt(x + b) - c), 4 * a * c, 1e-3); } };
  }),
  ayt('mat.limit', 3, (r) => {
    const [p, q, c, k, d, a] = until(() => { const v = [r.int(-2, 1), r.int(2, 4), r.int(-4, 5), r.pick([-2, -1, 1, 2, 3]), r.int(-5, 6)]; return [...v, (v[3] * v[1] + v[4] - v[0] * v[0] - v[2]) / (v[1] - v[0])]; }, (v) => Number.isInteger(v[5]) && v[5] !== 0);
    const b = p * p + c - a * p;
    return { q: T`$f(x)=\begin{cases}${poly([1, 0, c])}, & x\le ${p}\\ ax+b, & ${p}<x<${q}\\ ${poly([k, d])}, & x\ge ${q}\end{cases}$ fonksiyonu gerçel sayılarda sürekli olduğuna göre $a+b$ kaçtır?`,
      val: a + b, any: true, wrong: [a - b, b - a, a * b, a + b + 1, a + b - 2],
      why: T`$x=${p}$ için $${p}a+b=${p * p + c}$, $x=${q}$ için $${q}a+b=${k * q + d}$. $a=${a}$, $b=${b}$.`.replace('$0a+b', '$b').replace('$1a', '$a').replace('$-1a', '$-a'),
      ok: () => a * p + b === p * p + c && a * q + b === k * q + d };
  }),
  ayt('mat.integral', 2, (r) => {
    const p = r.int(-4, 2); const w = r.int(1, 6); const q = p + w; const m = r.pick([-3, -2, -1, 1, 2, 3]); const n = r.int(-4, 5);
    return { q: T`$y=${poly([1, m - p - q, n + p * q])}$ parabolü ile $y=${poly([m, n])}$ doğrusu arasında kalan sınırlı bölgenin alanı kaç birimkaredir?`,
      val: [w ** 3, 6], wrong: [[w ** 3, 3], [w ** 3, 2], [w * w, 2], [w ** 3, 12], [w ** 3 + 6, 6]],
      why: T`Kesim noktaları $x=${p}$ ve $x=${q}$. Alan $=\int_{${p}}^{${q}}-${root(p)}${root(q)}\,dx=\frac{${w}^3}{6}$.`,
      ok: () => near(-integrate((x) => (x - p) * (x - q), p, q), w ** 3 / 6, 1e-3) };
  }),
  ayt('mat.integral', 3, (r) => {
    const k = r.int(2, 4); const K = k * r.int(2, 9); const p = r.int(0, 2); const q = p + r.int(1, 3); const m = r.int(1, 5); const extra = q * q - p * p;
    return { q: T`$\displaystyle\int_{${k * p + m}}^{${k * q + m}} f(x)\,dx=${K}$ olduğuna göre $\displaystyle\int_{${p}}^{${q}}\big(f(${k}x+${m})+2x\big)\,dx$ kaçtır?`,
      val: K / k + extra, wrong: [K + extra, K * k + extra, K / k, K / k + 2 * (q - p), K / k + q * q],
      why: T`$u=${k}x+${m}$ dönüşümü ilk parçayı $\frac{${K}}{${k}}$ yapar, ikinci parça $${q}^2-${p}^2=${extra}$.`,
      ok: () => { const c = K / (k * (q - p)); return near(integrate((x) => c + 2 * x, p, q), K / k + extra, 1e-3); } };
  }),
  ayt('mat.integral', 3, (r) => {
    const c = r.int(1, 5); const b = c + r.int(1, 5); const top = 4 * c ** 3 + b ** 3 - 3 * c * c * b;
    return { q: T`$\displaystyle\int_0^{${b}}\left|x^2-${c * c}\right|dx$ integralinin değeri kaçtır?`,
      val: [top, 3], wrong: [[Math.abs(b ** 3 - 3 * c * c * b) || 5, 3], [top + 3, 3], [top - 2 * c ** 3, 3], [b ** 3 + 3 * c * c * b, 3], [2 * c ** 3, 3]],
      why: T`$x=${c}$ noktasında işaret değişir: $\int_0^{${c}}(${c * c}-x^2)dx+\int_{${c}}^{${b}}(x^2-${c * c})dx$.`,
      ok: () => near(integrate((x) => Math.abs(x * x - c * c), 0, b), top / 3, 1e-3) };
  }),
  ayt('mat.integral', 3, (r) => {
    const [p, a] = until(() => [r.pick([-3, -2, -1, 1, 2, 3]), r.int(-7, 9)], ([x, y]) => 6 * x + 2 * y > 0 && y !== 0); const m = r.int(-5, 9); const val = m + 2 * p ** 3 + a * p * p;
    const b = -3 * p * p - 2 * a * p; const f = (x) => x ** 3 + a * x * x + b * x + val;
    return { q: T`$f''(x)=${poly([6, 2 * a])}$ ve $f$'nin yerel minimum noktası $(${p},${m})$ olduğuna göre $f(0)$ kaçtır?`,
      val, any: true, wrong: [m, b, val - m, m - 2 * p ** 3 - a * p * p, val + p],
      why: T`$f'(x)=3x^2${term(2 * a, 'x')}+c$ ve $f'(${p})=0\Rightarrow c=${b}$. Sonra $f(${p})=${m}$ kullanılır.`,
      ok: () => near(slope(f, p), 0, 1e-3) && near(f(p), m) };
  }),
  ayt('mat.integral', 2, (r) => {
    const [a, e, d, b] = [r.int(1, 3), r.int(1, 4), r.int(1, 7), r.int(2, 9)]; const val = 2 * (e * a ** 3 + d * a);
    return { q: T`$\displaystyle\int_{-${a}}^{${a}}\left(x^5-${b}x^3+${3 * e}x^2+${d}\right)dx$ integralinin değeri kaçtır?`,
      val, wrong: [val / 2, 2 * e * a ** 3, 2 * d * a, val + 2 * b, val + 2],
      why: T`Tek dereceli terimlerin integrali sıfırdır. Kalan: $2\int_0^{${a}}(${3 * e}x^2+${d})dx$.`,
      ok: () => near(integrate((x) => x ** 5 - b * x ** 3 + 3 * e * x * x + d, -a, a), val, 1e-3) };
  }),
];

const LOG_AND_SEQUENCES = [
  ayt('mat.log', 2, (r) => {
    const i = r.int(1, 3); const j = r.int(i + 1, 5); const a = r.int(-3, 5); const x = a + 2 ** i; const b = x - 2 ** j;
    return { q: T`$\log_2${root(a)}+\log_2${root(b)}=${i + j}$ denklemini sağlayan $x$ değeri kaçtır?`,
      val: x, any: true, wrong: [a + b - x, a, x + 2, x + 2 ** j - 2 ** i, x - 1],
      why: T`Çarpım $2^{${i + j}}$ olmalı ve iki logaritmanın içi pozitif olmalı. Bunu yalnız $x=${x}$ sağlar.`,
      ok: () => brute(-60, 90).filter((t) => t > a && t > b && (t - a) * (t - b) === 2 ** (i + j)).join() === String(x) };
  }),
  ayt('mat.log', 2, (r) => {
    const n = r.pick([2, 3]); const [i, j] = until(() => [r.int(0, 4), r.int(1, n === 2 ? 6 : 4)], ([x, y]) => x < y); const s = n ** i + n ** j; const p = n ** (i + j);
    return { q: T`$${n * n}^x-${s}\cdot${n}^x+${p}=0$ denkleminin kökleri $x_1$ ve $x_2$ olduğuna göre $x_1^2+x_2^2$ kaçtır?`,
      val: i * i + j * j, wrong: [i + j, (i + j) ** 2, i * j, s, i * i + j * j + 2],
      why: T`$${n}^x=t$ yazılırsa $t^2-${s}t+${p}=0$; $t=${n ** i}$ veya $t=${n ** j}$. Kökler $${i}$ ve $${j}$.`,
      ok: () => [i, j].every((x) => (n * n) ** x - s * n ** x + p === 0) };
  }),
  ayt('mat.log', 3, (r) => {
    const [p, q, s, t] = until(() => [r.int(1, 3), r.int(1, 2), r.int(1, 2), r.int(1, 2)], (v) => v.reduce(gcd) === 1);
    const c = (n, x) => (n === 1 ? x : `${n}${x}`); const show = (a, b, d, e) => T`$\dfrac{${c(a, 'a')}+${c(b, 'ab')}}{${c(e, 'a')}+${d}}$`;
    return { q: T`$\log_2 3=a$ ve $\log_3 5=b$ olduğuna göre $\log_{${2 ** p * 3 ** q}}${3 ** s * 5 ** t}$ ifadesinin $a$ ve $b$ türünden eşiti hangisidir?`,
      val: show(s, t, p, q), wrong: [show(t, s, p, q), show(s, t, q, p), show(s + 1, t, p, q), show(s, t + 1, p, q), show(s, t, p + 1, q), show(s, t, p, q + 1)],
      why: T`Hepsini 2 tabanına çevir: $\log_2 5=ab$. Pay $\log_2(3^{${s}}5^{${t}})$, payda $\log_2(2^{${p}}3^{${q}})$.`,
      ok: () => { const a = Math.log2(3); const b = Math.log(5) / Math.log(3); return near((s * a + t * a * b) / (p + q * a), Math.log(3 ** s * 5 ** t) / Math.log(2 ** p * 3 ** q)); } };
  }),
  ayt('mat.log', 3, (r) => {
    const [b, k, c, val] = until(() => { const v = [r.pick([2, 3, 5]), r.int(2, 6), r.int(1, 8)]; return [...v, 2 * (Math.floor(Math.sqrt(v[2] ** 2 + v[0] ** v[1])) - v[2])]; }, (v) => v[3] >= 2 && v[0] ** v[1] < 700);
    return { q: T`$\log_{${b}}(x^2-${c * c})\le ${k}$ eşitsizliğini sağlayan kaç farklı $x$ tam sayısı vardır?`,
      val, wrong: [val / 2, val + 1, val + 2 * c + 1, val - 1, val + 2],
      why: T`$${c * c}<x^2\le ${c * c + b ** k}$ olmalı. Logaritmanın içinin pozitif olması $|x|>${c}$ demektir; negatif $x$'ler de sayılır.`,
      ok: () => brute(-60, 60).filter((x) => x * x - c * c > 0 && x * x - c * c <= b ** k).length === val };
  }),
  ayt('mat.log', 3, (r) => {
    const n = r.pick([2, 3]); const [i, j] = until(() => [r.int(-3, 3), r.int(1, 5)], ([x, y]) => x < y && x !== 0 && x + y >= 1 && x + y <= (n === 2 ? 7 : 4)); const m = i + j;
    return { q: T`$x^{\log_{${n}}x}=${n}^{${-i * j}}\cdot x^{${m}}$ denkleminin kökleri çarpımı kaçtır?`,
      val: n ** m, wrong: [m, n ** (m + 1), n * m, n ** Math.abs(i * j), n ** m + n],
      why: T`İki tarafın $${n}$ tabanında logaritması: $t^2=${m === 1 ? '' : m}t${signed(-i * j)}$ $(t=\log_{${n}}x)$. $t_1+t_2=${m}$ olduğundan çarpım $${n}^{${m}}$.`,
      ok: () => [i, j].every((t) => t * t === m * t - i * j) };
  }),
  ayt('mat.dizi', 3, (r) => {
    const S = r.int(2, 15); const k = r.pick([2, 3, -2]); const c = k ** 3;
    return { q: T`Bir geometrik dizinin ilk 3 teriminin toplamı $${S}$, ilk 6 teriminin toplamı $${S * (1 + c)}$ olduğuna göre ilk 9 teriminin toplamı kaçtır?`,
      val: S * (1 + c + c * c), any: true, wrong: [S * (1 + 2 * c), S * c * c, S * (c + c * c), 3 * S * (1 + c), S * (1 + c) ** 2],
      why: T`İkinci üçlünün toplamı birincinin $r^3=${c}$ katıdır; üçüncü üçlü de ikincinin $${c}$ katıdır.`,
      ok: () => { const a = S / (1 + k + k * k); const sum = (n) => brute(0, n - 1).reduce((x, i) => x + a * k ** i, 0); return near(sum(6), S * (1 + c)) && near(sum(9), S * (1 + c + c * c)); } };
  }),
  ayt('mat.dizi', 2, (r) => {
    const p = r.int(1, 5); const q = r.pick([-4, -3, -2, -1, 1, 2, 3, 5]); const m = r.int(3, 9); const k = r.int(10, 20); const s = (n) => p * n * n + q * n; const val = 2 * p * (m + k - 1) + 2 * q;
    return { q: T`İlk $n$ teriminin toplamı $S_n=${poly([p, q, 0], 'n')}$ olan $(a_n)$ dizisi için $a_{${m}}+a_{${k}}$ kaçtır?`,
      val, wrong: [s(m) + s(k), val + 2 * p, val - 2 * p, val - 2 * q, s(k) - s(m)],
      why: T`$a_n=S_n-S_{n-1}=${poly([2 * p, q - p], 'n')}$.`,
      ok: () => s(m) - s(m - 1) + s(k) - s(k - 1) === val };
  }),
  ayt('mat.dizi', 2, (r) => {
    const c = r.int(1, 6); const a = r.int(1, 8); const k = r.pick([10, 11, 12, 15, 20, 21]); const val = a + k * (k - 1) + c * (k - 1);
    return { q: T`$a_1=${a}$ ve $a_{n+1}=a_n+2n+${c}$ olduğuna göre $a_{${k}}$ kaçtır?`,
      val, wrong: [val + 2 * k + c, val - 2 * k, val - a, val + k, a + k * k],
      why: T`Farkları topla: $a_{${k}}=${a}+2(1+\dots+${k - 1})+${k - 1}\cdot${c}$.`,
      ok: () => brute(1, k - 1).reduce((s, n) => s + 2 * n + c, a) === val };
  }),
  ayt('mat.dizi', 3, (r) => {
    const c = r.int(0, 5); const n = r.int(8, 30); const f = (x) => (x === 0 ? 'k' : `(k+${x})`);
    return { q: T`$\displaystyle\sum_{k=1}^{${n}}\frac{1}{${f(c)}${f(c + 1)}}$ toplamı kaçtır?`,
      val: [n, (c + 1) * (n + c + 1)], wrong: [[n, n + c + 1], [n + 1, (c + 1) * (n + c + 2)], [1, c + 2], [n - 1, (c + 1) * (n + c)], [n, (c + 2) * (n + c + 1)]],
      why: T`Her terim $\frac1{${f(c)}}-\frac1{${f(c + 1)}}$ olarak ayrılır, aradakiler sadeleşir: $\frac1{${c + 1}}-\frac1{${n + c + 1}}$.`,
      ok: () => near(brute(1, n).reduce((s, k) => s + 1 / ((k + c) * (k + c + 1)), 0), n / ((c + 1) * (n + c + 1))) };
  }),
];

const TRIGONOMETRY = [
  ayt('mat.trigo', 2, (r) => {
    const g = r.pick([1, -1]); const [a, b] = until(() => [r.int(1, 12), r.int(2, 9)], ([x, y]) => gcd(x, y) === 1 && x < y * 1.4 && x !== y); const top = g * (a * a - b * b);
    return { q: T`$\sin x${g > 0 ? '+' : '-'}\cos x=\frac{${a}}{${b}}$ olduğuna göre $\sin 2x$ kaçtır?`,
      val: [top, b * b], wrong: [[-top, b * b], [top, 2 * b * b], [a * a + b * b, 2 * b * b], [a, 2 * b], [a * a, b * b]],
      why: T`İki tarafın karesi: $1${g > 0 ? '+' : '-'}\sin2x=\frac{${a * a}}{${b * b}}$.`,
      ok: () => { const x = Math.asin(a / b / Math.SQRT2) - (g * Math.PI) / 4; return near(Math.sin(2 * x) , top / (b * b)); } };
  }),
  ayt('mat.trigo', 3, (r) => {
    const k = r.int(3, 24);
    return { q: T`$\tan x+\cot x=${k}$ olduğuna göre $\sin^4x+\cos^4x$ kaçtır?`,
      val: [k * k - 2, k * k], prob: true, wrong: [[k * k - 1, k * k], [2, k], [k - 2, k], [k * k - 4, k * k], [1, k * k]],
      why: T`$\tan x+\cot x=\frac1{\sin x\cos x}$, yani $\sin x\cos x=\frac1{${k}}$. $\sin^4x+\cos^4x=1-2(\sin x\cos x)^2$.`,
      ok: () => { const x = Math.asin(2 / k) / 2; return near(Math.tan(x) + 1 / Math.tan(x), k) && near(Math.sin(x) ** 4 + Math.cos(x) ** 4, (k * k - 2) / (k * k)); } };
  }),
  ayt('mat.trigo', 2, (r) => {
    const fn = r.pick(['sin', 'cos']);
    const [u, v] = r.pick([[1, -2], [-1, 1], [0, 2], [2, 1], [-2, 3], [1, 2], [-1, 0], [-1, 2], [0, 1], [1, -1], [1, 1], [-1, -1], [1, 0]]); // kökler u/2, v
    const count = (s) => (Math.abs(s) > 1 ? 0 : Math.abs(s) === 1 ? 1 : 2);
    const val = count(u / 2) + (u / 2 === v ? 0 : count(v)); const b = -(u + 2 * v); const c = u * v;
    const half = u === 0 ? '0' : u === 2 ? '1' : u === -2 ? '-1' : T`${u < 0 ? '-' : ''}\frac12`;
    return { q: T`$2\FN^2x${term(b, T`\FN x`)}${c ? signed(c) : ''}=0$ denkleminin $[0,2\pi)$ aralığında kaç kökü vardır?`.replaceAll('FN', fn),
      val, small: true, wrong: [1, 2, 3, 4, 5, 0].filter((n) => n !== val),
      why: T`Çarpanlara ayır: $\FN x=${half}$ veya $\FN x=${v}$. Değerin $[-1,1]$ aralığında olması gerektiğini unutma.`.replaceAll('FN', fn),
      ok: () => brute(0, 11).filter((k) => { const t = Math[fn]((k * Math.PI) / 6); return near(2 * t * t + b * t + c, 0); }).length === val };
  }),
  ayt('mat.trigo', 3, (r) => {
    const [[s1, c1, h1], [s2, c2, h2]] = until(() => [r.pick(TRIPLES), r.pick(TRIPLES)], ([x, y]) => x[1] * y[1] !== x[0] * y[0]); const d = h1 * h2;
    return { q: T`$\cos\!\left(\arcsin\frac{${s1}}{${h1}}+\arctan\frac{${s2}}{${c2}}\right)$ değeri kaçtır?`,
      val: [c1 * c2 - s1 * s2, d], wrong: [[c1 * c2 + s1 * s2, d], [s1 * c2 + c1 * s2, d], [s1 * s2 - c1 * c2, d], [s1 * c2 - c1 * s2, d], [c1 * c2, d]],
      why: T`$\cos a\cos b-\sin a\sin b=\frac{${c1}}{${h1}}\cdot\frac{${c2}}{${h2}}-\frac{${s1}}{${h1}}\cdot\frac{${s2}}{${h2}}$.`,
      ok: () => near(Math.cos(Math.asin(s1 / h1) + Math.atan(s2 / c2)), (c1 * c2 - s1 * s2) / d) };
  }),
  ayt('mat.trigo', 3, (r) => {
    const [a, b, c, d] = until(() => brute(1, 4).map(() => r.int(2, 9)), ([x, y, z, t]) => { const k = (x * x + y * y - z * z - t * t) / (2 * (x * y + z * t)); return k !== 0 && Math.abs(k) < 0.9; });
    const top = a * a + b * b - c * c - d * d; const low = 2 * (a * b + c * d);
    return { q: T`Çembere içten çizilmiş $ABCD$ dörtgeninde $|AB|=${a}$, $|BC|=${b}$, $|CD|=${c}$, $|DA|=${d}$ olduğuna göre $\cos(\widehat{ABC})$ kaçtır?`,
      val: [top, low], wrong: [[-top, low], [top, 2 * a * b], [top, low / 2], [a * a + b * b - c * d, low], [top + 1, low], [top - 2, low], [1, 4], [-1, 3]].filter(([x, y]) => Math.abs(x) < y),
      why: T`Karşılıklı açılar bütünlerdir: $${a * a + b * b}-${2 * a * b}\cos B=${c * c + d * d}+${2 * c * d}\cos B$ (ikisi de $|AC|^2$).`,
      ok: () => near(a * a + b * b - (2 * a * b * top) / low, c * c + d * d + (2 * c * d * top) / low) };
  }),
  ayt('geo.ucgen', 2, (r) => {
    const [a, b, s, c] = until(() => { const x = r.int(3, 24); const y = r.int(3, 24); const g = r.pick([-1, 1]); return [x, y, g, Math.sqrt(x * x + y * y + g * x * y)]; }, ([x, y, , z]) => x < y && Number.isInteger(z));
    return { q: T`$ABC$ üçgeninde $|AB|=${a}$, $|AC|=${b}$ ve $m(\widehat{A})=${s < 0 ? 60 : 120}^\circ$ olduğuna göre üçgenin çevresi kaçtır?`,
      val: a + b + c, wrong: [a + 2 * b, a + b + c + 1, a + b + c - 1, a + b + c + 2, 2 * a + 2 * b],
      why: T`Kosinüs teoremi: $|BC|^2=${a}^2+${b}^2${s < 0 ? '-' : '+'}${a}\cdot${b}=${c * c}$.`,
      ok: () => { const t = ((s < 0 ? 60 : 120) * Math.PI) / 180; return near(Math.hypot(b * Math.cos(t) - a, b * Math.sin(t)), c); } };
  }),
];

const ALGEBRA = [
  ayt('mat.polinom', 2, (r) => {
    const a = r.int(-3, 1); const b = a + r.int(2, 4); const m = r.pick([-3, -2, 2, 3, 4]); const n = r.pick([-5, -3, -1, 1, 2, 4]); const k = (x) => m * x + n; const show = (x, y) => `$${poly([x, y])}$`;
    return { q: T`$P(x)$ polinomunun $x${a ? signed(-a) : ''}$ ile bölümünden kalan $${k(a)}$, $x${b ? signed(-b) : ''}$ ile bölümünden kalan $${k(b)}$ olduğuna göre $${root(a)}${root(b)}$ ile bölümünden kalan nedir?`,
      val: show(m, n), wrong: [show(-m, n), show(m, -n), show(m + 5, n), show(m, n + 2), show(m - 1, n + 7), show(n, m)],
      why: T`Kalan $mx+n$ biçimindedir; $P(${a})=${k(a)}$ ve $P(${b})=${k(b)}$ ile $m=${m}$, $n=${n}$.`,
      ok: () => (k(b) - k(a)) / (b - a) === m && k(a) - m * a === n };
  }),
  ayt('mat.polinom', 3, (r) => {
    const [p, q, s, k] = until(() => brute(1, 4).map(() => r.int(-2, 6)), (v) => new Set(v).size === 4 && v[0] < v[1] && v[1] < v[2]); const c = r.int(1, 3); const m = r.int(1, 3); const n = r.int(-3, 4);
    const P = (x) => c * (x - p) * (x - q) * (x - s) + m * x + n;
    return { q: T`Başkatsayısı $${c}$ olan üçüncü dereceden $P(x)$ polinomu için $P(${p})=${P(p)}$, $P(${q})=${P(q)}$, $P(${s})=${P(s)}$ olduğuna göre $P(${k})$ kaçtır?`,
      val: P(k), any: true, wrong: [m * k + n, P(k) - m * k - n, (P(k) - m * k - n) / c + m * k + n, P(k) + c, P(k) - 2 * m],
      why: T`Üç değer de $${poly([m, n])}$ doğrusu üzerinde. O hâlde $P(x)=${c === 1 ? '' : c}${root(p)}${root(q)}${root(s)}${m > 0 ? '+' : ''}${poly([m, n])}$.`,
      ok: () => { const xs = [p, q, s, k]; return near(xs.reduce((sum, x) => sum + P(x) / xs.filter((y) => y !== x).reduce((z, y) => z * (x - y), 1), 0), c); } };
  }),
  ayt('mat.denklem', 2, (r) => {
    const [s, p] = until(() => [r.pick([-5, -4, -3, 2, 3, 4, 5, 6, 7]), r.int(-6, 9)], ([x, y]) => x * x > 4 * y && y !== 0);
    return { q: T`$${poly([1, -s, p])}=0$ denkleminin kökleri $x_1$ ve $x_2$ olduğuna göre $x_1^3+x_2^3$ kaçtır?`,
      val: s ** 3 - 3 * p * s, any: true, wrong: [s ** 3, s ** 3 + 3 * p * s, s ** 3 - p * s, s * s - 2 * p, s ** 3 - 2 * p * s],
      why: T`$(x_1+x_2)^3-3x_1x_2(x_1+x_2)=(${s})^3-3\cdot(${p})\cdot(${s})$.`,
      ok: () => { const d = Math.sqrt(s * s - 4 * p); return near(((s + d) / 2) ** 3 + ((s - d) / 2) ** 3, s ** 3 - 3 * p * s); } };
  }),
  ayt('mat.denklem', 3, (r) => {
    const [x0, y0, h0] = r.pick(TRIPLES); const k = r.int(1, 3); const x = x0 * k * r.pick([1, -1]); const b = y0 * k * r.pick([1, -1]); const h = h0 * k;
    return { q: T`$z$ bir karmaşık sayı ve $z+|z|=${x + h}${term(b, 'i')}$ olduğuna göre $|z|$ kaçtır?`,
      val: h, wrong: [Math.abs(x), Math.abs(b), x + h, h + 1, h + 2],
      why: T`$z=x${term(b, 'i')}$ olmalı. $x+\sqrt{x^2+${b * b}}=${x + h}\Rightarrow x=${x}$.`,
      ok: () => near(Math.hypot(x, b), h) };
  }),
  ayt('mat.parabol', 3, (r) => {
    const b = r.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); const t = r.int(1, 5); const n = r.pick([-4, -3, -2, -1, 1, 2, 3]); const val = b * b - 4 * t * t;
    return { q: T`$y=mx${signed(n)}$ doğrusu $y=${poly([1, b, n + t * t])}$ parabolüne teğet olduğuna göre $m$'nin alabileceği değerlerin çarpımı kaçtır?`,
      val, any: true, wrong: [2 * b, -val, b * b - t * t, b * b + 4 * t * t, val + 4],
      why: T`Ortak çözümde $\Delta=(${b}-m)^2-4\cdot${t * t}=0$, yani $m=${b + 2 * t}$ veya $m=${b - 2 * t}$.`,
      ok: () => [b + 2 * t, b - 2 * t].every((m) => (b - m) ** 2 === 4 * t * t) && (b + 2 * t) * (b - 2 * t) === val };
  }),
  ayt('mat.parabol', 2, (r) => {
    const h = r.int(-3, 4); const p = h - r.int(1, 4); const q = h + r.int(1, 5); const c = r.int(-6, 9); const f = (x) => x * x - 2 * h * x + c; const val = f(h) + Math.max(f(p), f(q));
    return { q: T`$f(x)=${poly([1, -2 * h, c])}$ fonksiyonunun $[${p},${q}]$ aralığında aldığı en büyük ve en küçük değerlerin toplamı kaçtır?`,
      val, any: true, wrong: [f(p) + f(q), f(h) + Math.min(f(p), f(q)) - 1, Math.max(f(p), f(q)), f(h), val + 2],
      why: T`En küçük değer tepede: $f(${h})=${f(h)}$. En büyük değer tepeye uzak uçta: $${Math.max(f(p), f(q))}$.`,
      ok: () => { const ys = brute(0, 1000).map((i) => f(p + ((q - p) * i) / 1000)); return near(Math.max(...ys) + Math.min(...ys, f(h)), val, 1e-6); } };
  }),
  ayt('mat.mutlak', 3, (r) => {
    const [a, c, b] = until(() => { const x = r.int(-6, 3); return [x, x + r.int(4, 9), r.int(-9, 14)]; }, ([x, y, z]) => z !== x && z !== y); const inside = b > a && b < c; const val = c - a + (inside ? 0 : 1);
    return { q: T`$\dfrac{${root(a)}\,${root(b)}^2}{x${c ? signed(-c) : ''}}\le 0$ eşitsizliğini sağlayan kaç farklı $x$ tam sayısı vardır?`,
      val, small: true, wrong: [val - 1, val + 1, val - 2, val + 2],
      why: T`Kare çarpan işareti değiştirmez: $[${a},${c})$ aralığı çözümdür. $x=${b}$ kesri sıfır yapar${inside ? ' ama zaten aralığın içinde' : ', o da eklenir'}.`,
      ok: () => brute(-50, 50).filter((x) => x !== c && ((x - a) * (x - b) ** 2) / (x - c) <= 0).length === val };
  }),
];

const COUNTING_AND_ANALYTIC = [
  ayt('mat.sayma', 3, (r) => {
    const n = r.int(4, 6); const a = r.pick([-3, -2, -1, 1, 2, 3]); const b = r.pick([-2, -1, 1, 2, 3]); const k = r.int(2, n - 1);
    const val = choose(n, k - 1) * b ** (n - k + 1) + a * choose(n, k) * b ** (n - k);
    return { q: T`$${root(-a)}${root(-b)}^{${n}}$ ifadesinin açılımında $x^{${k}}$ teriminin katsayısı kaçtır?`,
      val, any: true, wrong: [choose(n, k - 1) * b ** (n - k + 1), a * choose(n, k) * b ** (n - k), -val, choose(n + 1, k), val + b],
      why: T`$x$ ile $x^{${k - 1}}$ ve $${a}$ ile $x^{${k}}$ terimleri çarpılıp toplanır.`,
      ok: () => { let p = [a, 1]; brute(1, n).forEach(() => { p = [...p, 0].map((_, i) => (p[i] ?? 0) * b + (p[i - 1] ?? 0)); }); return p[k] === val; } };
  }),
  ayt('mat.sayma', 2, (r) => {
    const n = r.pick([4, 6]); const a = r.int(1, 3); const b = r.pick([-3, -2, -1, 1, 2, 3]); const h = n / 2; const val = choose(n, h) * a ** h * b ** h;
    return { q: T`$\left(${term(a, 'x', true)}${b < 0 ? '-' : '+'}\frac{${Math.abs(b)}}{x}\right)^{${n}}$ açılımındaki sabit terim kaçtır?`,
      val, any: true, wrong: [-val, choose(n, h), choose(n, h) * a ** h, val * 2, choose(n, h - 1) * a ** h * b ** h],
      why: T`Sabit terim $k=${h}$ için gelir: $\binom{${n}}{${h}}\cdot${a}^{${h}}\cdot(${b})^{${h}}$.`,
      ok: () => { let p = { 0: 1 }; brute(1, n).forEach(() => { const nx = {}; Object.entries(p).forEach(([e, c]) => { nx[+e + 1] = (nx[+e + 1] ?? 0) + c * a; nx[+e - 1] = (nx[+e - 1] ?? 0) + c * b; }); p = nx; }); return p[0] === val; } };
  }),
  ayt('mat.olasilik', 3, (r) => {
    const [a, b, c, d] = until(() => { const y = r.int(3, 7); const t = r.int(3, 7); return [r.int(1, y - 1), y, r.int(1, t - 1), t]; }, ([x, y, z, t]) => gcd(x, y) === 1 && gcd(z, t) === 1);
    const top = a * (d - c); const all = b * d - (b - a) * (d - c);
    return { q: T`Bir soruyu Ayaz'ın çözme olasılığı $\frac{${a}}{${b}}$, Berk'in çözme olasılığı $\frac{${c}}{${d}}$ olarak veriliyor. Birbirinden bağımsız çalışan ikiliden en az birinin soruyu çözdüğü bilindiğine göre yalnız Ayaz'ın çözmüş olma olasılığı kaçtır?`,
      val: [top, all], prob: true, wrong: [[top, b * d], [a, b], [c * (b - a), all], [a * d, all], [all, b * d]],
      why: T`Yalnız Ayaz: $\frac{${top}}{${b * d}}$. En az biri: $\frac{${all}}{${b * d}}$. Koşullu olasılık bunların oranıdır.`,
      ok: () => { const p = a / b; const q = c / d; return near((p * (1 - q)) / (p + q - p * q), top / all); } };
  }),
  ayt('mat.olasilik', 2, (r) => {
    const [a, b, c, d] = [r.int(2, 6), r.int(2, 6), r.int(1, 5), r.int(1, 5)]; const top = a * (c + 1) + b * c; const all = (a + b) * (c + d + 1);
    return { q: T`1. torbada $${a}$ kırmızı $${b}$ mavi, 2. torbada $${c}$ kırmızı $${d}$ mavi top var. 1. torbadan rastgele bir top 2. torbaya atılıyor, sonra 2. torbadan bir top çekiliyor. Çekilen topun kırmızı olma olasılığı kaçtır?`,
      val: [top, all], prob: true, wrong: [[c, c + d], [c + 1, c + d + 1], [a * (c + 1), all], [top + 1, all], [a + c, a + b + c + d]],
      why: T`$\frac{${a}}{${a + b}}\cdot\frac{${c + 1}}{${c + d + 1}}+\frac{${b}}{${a + b}}\cdot\frac{${c}}{${c + d + 1}}$.`,
      ok: () => near((a / (a + b)) * ((c + 1) / (c + d + 1)) + (b / (a + b)) * (c / (c + d + 1)), top / all) };
  }),
  ayt('geo.analitik', 3, (r) => {
    const [a, b, h] = r.pick([[3, 4, 5], [4, 3, 5], [3, -4, 5], [5, 12, 13], [12, -5, 13]]); const [d, R, half] = r.pick([[3, 5, 4], [4, 5, 3], [5, 13, 12], [6, 10, 8], [8, 10, 6], [12, 13, 5]]); const x = r.int(-3, 5); const y = r.int(-3, 5); const c = d * h - a * x - b * y;
    const f = x * x + y * y - R * R;
    return { q: T`$x^2+y^2${term(-2 * x, 'x')}${term(-2 * y, 'y')}${f ? signed(f) : ''}=0$ çemberinin $${a}x${term(b, 'y')}${c ? signed(c) : ''}=0$ doğrusundan ayırdığı kirişin uzunluğu kaçtır?`,
      val: 2 * half, wrong: [half, 2 * d, 2 * R, d + R, 2 * half + 2],
      why: T`Merkez $(${x},${y})$, yarıçap $${R}$, merkezin doğruya uzaklığı $${d}$. Kiriş $2\sqrt{${R * R}-${d * d}}$.`,
      ok: () => near(Math.abs(a * x + b * y + c) / Math.hypot(a, b), d) && d * d + half * half === R * R };
  }),
  ayt('geo.analitik', 3, (r) => {
    const [x, y, p, q] = until(() => brute(1, 4).map(() => r.int(-4, 6)), (v) => v[0] !== v[2] && v[1] !== v[3]); const k = r.pick([-3, -2, -1, 1, 2, 3, 4]); const [u, v] = [p - (y - q), q + (x - p)]; const val = 2 * k - u + v;
    return { q: T`$A(${x},${y})$ noktası $B(${p},${q})$ noktası etrafında pozitif yönde $90^\circ$ döndürülüyor, sonra $x=${k}$ doğrusuna göre yansıtılıyor. Elde edilen noktanın koordinatları toplamı kaçtır?`,
      val, any: true, wrong: [u + v, 2 * k - x + y, val + 2, u - v, val - 2 * k],
      why: T`Dönmeden sonra $(${u},${v})$, yansımadan sonra $(${2 * k - u},${v})$.`,
      ok: () => { const [dx, dy] = [x - p, y - q]; return near(dx * (u - p) + dy * (v - q), 0) && near(Math.hypot(dx, dy), Math.hypot(u - p, v - q)) && dx * (v - q) - dy * (u - p) > 0; } };
  }),
];

export const AYT_MATH = [...CALCULUS, ...LOG_AND_SEQUENCES, ...TRIGONOMETRY, ...ALGEBRA, ...COUNTING_AND_ANALYTIC];

