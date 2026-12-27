// Sayıları her gün değişen matematik ve geometri soruları.
// Her üretici "ok" ile cevabı ikinci bir yoldan doğrular; testler bunu yüzlerce tohumla çalıştırır.
import { near, until, frac, choose, gcd, brute, integrate, slope, signed, term } from './build.js';

const T = String.raw;

export const MATH = [
  { topic: 'mat.turev', diff: 2, make(r) {
    const [p, q] = until(() => [r.int(-4, 3), r.int(-3, 5)], ([a, b]) => a < b && (a + b) % 2 === 0 && a * b !== 0);
    const a = (-3 * (p + q)) / 2; const b = 3 * p * q;
    return { q: T`$f(x)=x^3+ax^2+bx+7$ fonksiyonunun yerel maksimumu $x=${p}$, yerel minimumu $x=${q}$ noktasındadır. Buna göre $a+b$ kaçtır?`,
      val: a + b, wrong: [b - a, -a - b, a + 3 * b, a + b + 3],
      why: T`$f'(x)=3x^2+2ax+b=3(x${signed(-p)})(x${signed(-q)})$ olmalı. Buradan $a=${a}$, $b=${b}$.`,
      ok: () => near((-3 * (q * q - p * p)) / (2 * (q - p)) * (1 - 2 * p) - 3 * p * p, a + b) };
  } },
  { topic: 'mat.turev', diff: 2, make(r) {
    const a = r.pick([-5, -4, -3, -2, 2, 3, 4]); const k = r.pick([-2, -1, 1, 2, 3]);
    const f = (x) => x ** 3 + a * x * x; const val = -2 * k ** 3 - a * k * k;
    return { q: T`$f(x)=x^3${term(a, 'x^2')}$ eğrisinin $x=${k}$ noktasındaki teğeti $y$ eksenini hangi ordinatta keser?`,
      val, wrong: [f(k), -val, 3 * k * k + 2 * a * k, f(k) + k],
      why: T`Teğet: $y=f(${k})+f'(${k})(x${signed(-k)})$. $x=0$ yazınca $f(${k})-(${k})\cdot f'(${k})=${val}$.`,
      ok: () => near(f(k) - k * slope(f, k), val, 1e-3) };
  } },
  { topic: 'mat.turev', diff: 1, make(r) {
    const c = r.int(1, 4); const s = r.int(1, 5); const k = r.pick([-3, -2, 2, 3, 4, 5]);
    return { q: T`$h(x)=f(x^2+${s})$ ve $f'(${c * c + s})=${k}$ olduğuna göre $h'(${c})$ kaçtır?`,
      val: 2 * c * k, wrong: [k, c * k, 2 * k, (c * c + s) * k, c * c * k],
      why: T`$h'(x)=2x\cdot f'(x^2+${s})$, yani $h'(${c})=${2 * c}\cdot(${k})$.`,
      ok: () => near(slope((x) => k * (x * x + s), c), 2 * c * k, 1e-3) };
  } },
  { topic: 'mat.turev', diff: 2, make(r) {
    const L = 4 * r.int(3, 12);
    return { q: T`Bir kenarı duvara yaslı dikdörtgen bahçenin diğer üç kenarına toplam $${L}$ m tel çekiliyor. Bahçenin alanı en çok kaç $m^2$ olur?`,
      val: (L * L) / 8, wrong: [(L * L) / 16, (L * L) / 4, (L * L) / 8 - L / 4, (L * L) / 8 + L / 2],
      why: T`$A(x)=x(${L}-2x)$, $A'(x)=0\Rightarrow x=${L / 4}$. Alan $${L / 4}\cdot${L / 2}$.`,
      ok: () => near(Math.max(...brute(0, L * 4).map((i) => (i / 8) * (L - i / 4))), (L * L) / 8) };
  } },
  { topic: 'mat.limit', diff: 2, make(r) {
    const a = r.int(1, 6); const k = r.int(2, 7);
    return { q: T`$\displaystyle\lim_{x\to 0}\frac{\sin ${k}x}{\sqrt{x+${a * a}}-${a}}$ değeri kaçtır?`,
      val: 2 * a * k, wrong: [a * k, 2 * k, k * a * a, 2 * a, 2 * a + k],
      why: T`Paydayı eşleniğiyle genişlet: $\frac{\sin ${k}x}{x}\cdot(\sqrt{x+${a * a}}+${a})\to ${k}\cdot${2 * a}$.`,
      ok: () => near(Math.sin(k * 1e-5) / (Math.sqrt(1e-5 + a * a) - a), 2 * a * k, 1e-2) };
  } },
  { topic: 'mat.limit', diff: 2, make(r) {
    const a = r.pick([-3, -2, -1, 2, 3, 4]); const k = r.pick([-5, -3, 2, 3, 5, 7]);
    const m = k - 2 * a; const n = -a * a - m * a;
    return { q: T`$\displaystyle\lim_{x\to ${a}}\frac{x^2+mx+n}{x${signed(-a)}}=${k}$ olduğuna göre $m+n$ kaçtır?`,
      val: m + n, wrong: [m, n, m - n, k + a, m + n + a],
      why: T`Pay da $x=${a}$ için sıfır olmalı ve $2\cdot(${a})+m=${k}$. Buradan $m=${m}$, $n=${n}$.`,
      ok: () => { const x = a + 1e-6; return near((x * x + m * x + n) / (x - a), k, 1e-3); } };
  } },
  { topic: 'mat.integral', diff: 2, make(r) {
    const p = r.int(-3, 2); const w = r.pick([2, 3, 4, 6]); const c = w % 2 ? 2 : r.pick([1, 3]); const q = p + w;
    const val = (c * w ** 3) / 6; const f = (x) => c * (x - p) * (x - q);
    return { q: T`$y=${term(c, 'x^2', true)}${term(-c * (p + q), 'x')}${c * p * q ? signed(c * p * q) : ''}$ parabolü ile $x$ ekseni arasında kalan sınırlı bölgenin alanı kaç birimkaredir?`,
      val, fmt: val % 1 ? (v) => (Number.isInteger(v) ? `$${v}$` : frac(Math.round(v * 6), 6)) : undefined,
      wrong: [val * 2, val / 2, val * 3, val + c * w],
      why: T`Kökler $${p}$ ve $${q}$. Alan $=\frac{|a|\,(x_2-x_1)^3}{6}=\frac{${c}\cdot${w}^3}{6}$.`,
      ok: () => near(-integrate(f, p, q), val, 1e-3) };
  } },
  { topic: 'mat.integral', diff: 3, make(r) {
    const c = r.int(2, 5); const a = r.int(2, 9); const b = r.int(1, 14); const val = c * a - b;
    return { q: T`$f$ türevlenebilir bir fonksiyon, $f(${c})=${a}$ ve $\displaystyle\int_0^{${c}} f(x)\,dx=${b}$ olduğuna göre $\displaystyle\int_0^{${c}} x\,f'(x)\,dx$ kaçtır?`,
      val, wrong: [c * a + b, a - b, b - c * a, c * a, a * b],
      why: T`Kısmi integral: $\left[x f(x)\right]_0^{${c}}-\int_0^{${c}} f(x)\,dx=${c * a}-${b}$.`,
      ok: () => { const m = (2 * (a * c - b)) / (c * c); return near(integrate((x) => x * m, 0, c), val, 1e-3); } };
  } },
  { topic: 'mat.log', diff: 2, make(r) {
    const i = r.int(1, 3); const j = r.int(i + 1, 5); const a = r.int(-2, 4); const x = a + 2 ** i; const b = x - 2 ** j;
    return { q: T`$\log_2(x${signed(-a)})+\log_2(x${signed(-b)})=${i + j}$ denklemini sağlayan $x$ değeri kaçtır?`.replaceAll('+0)', ')'),
      val: x, any: true, wrong: [a + b - x, a, x + 2, x + 2 ** j - 2 ** i, x - 1],
      why: T`Çarpım $2^{${i + j}}$ olmalı ve iki logaritmanın içi pozitif olmalı. Bunu yalnız $x=${x}$ sağlar.`,
      ok: () => brute(-60, 90).filter((t) => t > a && t > b && (t - a) * (t - b) === 2 ** (i + j)).join() === String(x) };
  } },
  { topic: 'mat.log', diff: 1, make(r) {
    const p = r.int(1, 4); const q = r.int(1, 3); const s = r.int(0, 1);
    const n = 2 ** p * 3 ** q * 5 ** s; const show = (x, y, z) => `$${`${term(x, 'a', true)}${term(y, 'b')}${z ? signed(z) : ''}`.replace(/^\+/, '')}$`;
    return { q: T`$\log 2=a$ ve $\log 3=b$ olduğuna göre $\log ${n}$ ifadesinin $a$ ve $b$ türünden eşiti hangisidir?`,
      val: show(p - s, q, s), wrong: [show(q, p + 4, s), show(p + 1, q, s), show(p - s, q + 1, s), show(p + 2, q + 1, 0), show(p + 3, q, 1)],
      why: T`$${n}=2^{${p}}\cdot3^{${q}}${s ? T`\cdot5` : ''}$${s ? T` ve $\log5=1-a$` : ''}.`,
      ok: () => near((p - s) * Math.log10(2) + q * Math.log10(3) + s, Math.log10(n)) };
  } },
  { topic: 'mat.dizi', diff: 1, make(r) {
    const a = r.int(-4, 9); const d = r.pick([2, 3, 4, 5]); const m = r.int(2, 4); const n = r.int(6, 9); const k = r.pick([10, 12, 15, 20]);
    const at = (i) => a + (i - 1) * d; const val = (k * (at(1) + at(k))) / 2;
    return { q: T`$(a_n)$ aritmetik dizisinde $a_{${m}}=${at(m)}$ ve $a_{${n}}=${at(n)}$ olduğuna göre ilk $${k}$ terimin toplamı kaçtır?`,
      val, wrong: [val + d * k, val - d * k, k * at(k), val + k, val - k],
      why: T`Ortak fark $${d}$, ilk terim $${a}$. $S_{${k}}=\frac{${k}}{2}(${a}+${at(k)})$.`,
      ok: () => brute(1, k).reduce((s, i) => s + at(i), 0) === val };
  } },
  { topic: 'mat.dizi', diff: 2, make(r) {
    const c = r.int(1, 5); const a = r.int(1, 6); const k = r.pick([10, 11, 12, 15, 20]); const val = a + k * (k - 1) + c * (k - 1);
    return { q: T`$a_1=${a}$ ve $a_{n+1}=a_n+2n+${c}$ olduğuna göre $a_{${k}}$ kaçtır?`,
      val, wrong: [val + 2 * k + c, val - 2 * k, val - a, val + k, a + k * k],
      why: T`Farkları topla: $a_{${k}}=${a}+2(1+\dots+${k - 1})+${k - 1}\cdot${c}$.`,
      ok: () => brute(1, k - 1).reduce((s, n) => s + 2 * n + c, a) === val };
  } },
  { topic: 'mat.trigo', diff: 2, make(r) {
    const [a, b] = r.pick([[1, 2], [1, 3], [2, 3], [4, 3], [5, 4], [6, 5], [3, 4], [7, 5]]);
    return { q: T`$\sin x+\cos x=\frac{${a}}{${b}}$ olduğuna göre $\sin 2x$ kaçtır?`,
      val: [a * a - b * b, b * b], wrong: [[b * b - a * a, b * b], [a * a - b * b, 2 * b * b], [a * a + b * b, 2 * b * b], [a, 2 * b], [a * a, b * b]],
      why: T`İki tarafın karesi: $1+\sin2x=\frac{${a * a}}{${b * b}}$.`,
      ok: () => { const x = Math.asin(a / b / Math.SQRT2) - Math.PI / 4; return near(Math.sin(2 * x), (a * a - b * b) / (b * b)); } };
  } },
  { topic: 'mat.trigo', diff: 2, make(r) {
    const [u, v] = r.pick([[1, -2], [-1, 1], [0, 2], [2, 1], [-2, 3], [1, 2], [-1, 0], [-1, 2], [0, 1], [1, -1]]); // kökler u/2, v
    const count = (s) => (Math.abs(s) > 1 ? 0 : Math.abs(s) === 1 ? 1 : 2);
    const val = count(u / 2) + (u / 2 === v ? 0 : count(v));
    const b = -(u + 2 * v); const c = u * v;
    return { q: T`$2\sin^2x${term(b, T`\sin x`)}${c ? signed(c) : ''}=0$ denkleminin $[0,2\pi)$ aralığında kaç kökü vardır?`,
      val, small: true, wrong: [1, 2, 3, 4, 5, 0].filter((n) => n !== val),
      why: T`Çarpanlara ayır: $\sin x=${u === 0 ? 0 : u === 2 ? 1 : u === -2 ? -1 : T`${u < 0 ? '-' : ''}\frac12`}$ veya $\sin x=${v}$. $|\sin x|\le1$ koşulunu unutma.`,
      ok: () => brute(0, 11).filter((k) => near(2 * Math.sin((k * Math.PI) / 6) ** 2 + b * Math.sin((k * Math.PI) / 6) + c, 0)).length === val };
  } },
  { topic: 'mat.sayma', diff: 2, make(r) {
    const n = r.int(4, 7); const e = Math.floor(n / 2); const val = n * (n - 1) + e * (n - 1) * (n - 1);
    return { q: T`$\{0,1,\dots,${n}\}$ kümesinin elemanlarıyla rakamları farklı, üç basamaklı kaç çift sayı yazılabilir?`,
      val, wrong: [(e + 1) * n * (n - 1), n * n * (n - 1), e * n * (n - 1), val + n, val - n],
      why: T`Birler $0$ ise $${n}\cdot${n - 1}$; birler sıfırdan farklı çiftse $${e}\cdot${n - 1}\cdot${n - 1}$.`,
      ok: () => brute(100, 998).filter((x) => { const s = String(x); return x % 2 === 0 && new Set(s).size === 3 && [...s].every((c) => Number(c) <= n); }).length === val };
  } },
  { topic: 'mat.sayma', diff: 1, make(r) {
    const a = r.int(3, 6); const b = r.int(2, 5); const k = r.pick([3, 4]); const val = choose(a + b, k) - choose(a, k);
    return { q: T`$${a}$ fizik ve $${b}$ kimya kitabı arasından, en az biri kimya olmak koşuluyla $${k}$ kitap kaç farklı şekilde seçilir?`,
      val, wrong: [choose(a + b, k), b * choose(a + b - 1, k - 1), choose(a + b, k) - choose(b, k), b * choose(a, k - 1), val + a],
      why: T`Tüm seçimlerden hiç kimya olmayanları çıkar: $\binom{${a + b}}{${k}}-\binom{${a}}{${k}}$.`,
      ok: () => brute(1, k).reduce((s, i) => s + choose(b, i) * choose(a, k - i), 0) === val };
  } },
  { topic: 'mat.sayma', diff: 2, make(r) {
    const n = r.pick([4, 6]); const a = r.int(1, 3); const b = r.pick([-2, -1, 1, 2]); const h = n / 2; const val = choose(n, h) * a ** h * b ** h;
    return { q: T`$\left(${term(a, 'x', true)}${b < 0 ? '-' : '+'}\frac{${Math.abs(b)}}{x}\right)^{${n}}$ açılımındaki sabit terim kaçtır?`,
      val, wrong: [-val, choose(n, h), choose(n, h) * a ** h, val * 2, choose(n, h - 1) * a ** h * b ** h],
      why: T`Sabit terim $k=${h}$ için gelir: $\binom{${n}}{${h}}\cdot${a}^{${h}}\cdot(${b})^{${h}}$.`,
      ok: () => { let poly = { 0: 1 }; brute(1, n).forEach(() => { const nx = {}; Object.entries(poly).forEach(([e, c]) => { nx[+e + 1] = (nx[+e + 1] ?? 0) + c * a; nx[+e - 1] = (nx[+e - 1] ?? 0) + c * b; }); poly = nx; }); return poly[0] === val; } };
  } },
  { topic: 'mat.olasilik', diff: 1, make(r) {
    const a = r.int(3, 6); const b = r.int(2, 5); const n = a + b; const top = a * (a - 1) + b * (b - 1); const all = n * (n - 1);
    return { q: T`Bir torbada $${a}$ kırmızı, $${b}$ mavi top var. Geri konulmadan çekilen iki topun aynı renkte olma olasılığı kaçtır?`,
      val: [top, all], prob: true, wrong: [[2 * a * b, all], [a * a + b * b, n * n], [a * (a - 1), all], [1, 2], [top + 2, all]],
      why: T`$\frac{${a}\cdot${a - 1}+${b}\cdot${b - 1}}{${n}\cdot${n - 1}}$.`,
      ok: () => { const c = brute(1, n).map((i) => i <= a); let k = 0; c.forEach((x, i) => c.forEach((y, j) => { if (i !== j && x === y) k += 1; })); return k === top; } };
  } },
  { topic: 'mat.olasilik', diff: 2, make(r) {
    const s = r.int(7, 9); const rolls = brute(1, 6).flatMap((x) => brute(1, 6).map((y) => [x, y])).filter(([x, y]) => x + y >= s);
    const hit = rolls.filter(([x, y]) => x === y).length;
    return { q: T`Hilesiz iki zar atılıyor. Toplamın en az $${s}$ geldiği bilindiğine göre zarların aynı gelme olasılığı kaçtır?`,
      val: [hit, rolls.length], prob: true, wrong: [[hit, 36], [1, 6], [rolls.length, 36], [hit + 1, rolls.length], [hit, rolls.length + 3]],
      why: T`Toplamı en az $${s}$ olan $${rolls.length}$ durumun $${hit}$ tanesinde zarlar aynıdır.`,
      ok: () => rolls.length === { 7: 21, 8: 15, 9: 10 }[s] && hit === { 7: 3, 8: 3, 9: 2 }[s] };
  } },
  { topic: 'mat.polinom', diff: 2, make(r) {
    const a = r.int(-3, 1); const b = a + r.int(2, 4); const m = r.pick([-3, -2, 2, 3, 4]); const n = r.pick([-5, -3, -1, 1, 2, 4]); const k = (x) => m * x + n;
    const show = (x, y) => `$${term(x, 'x', true)}${signed(y)}$`;
    return { q: T`$P(x)$ polinomunun $x${signed(-a)}$ ile bölümünden kalan $${k(a)}$, $x${signed(-b)}$ ile bölümünden kalan $${k(b)}$ olduğuna göre $(x${signed(-a)})(x${signed(-b)})$ ile bölümünden kalan nedir?`.replaceAll('x+0', 'x'),
      val: show(m, n), wrong: [show(-m, n), show(m, -n), show(m + 1, n), show(m, n + 2), show(m - 1, n + 1), show(m + 2, n - 3)].filter((s) => !s.startsWith('$+') && !s.includes('+0')),
      why: T`Kalan $mx+n$ biçimindedir; $P(${a})=${k(a)}$ ve $P(${b})=${k(b)}$ ile $m=${m}$, $n=${n}$.`,
      ok: () => (k(b) - k(a)) / (b - a) === m };
  } },
  { topic: 'mat.denklem', diff: 2, make(r) {
    const [m, q] = until(() => [r.int(4, 12), r.int(1, 12)], ([x, y]) => x * x > 4 * y); const s = m * m - 2 * q;
    return { q: T`$x^2-mx+${q}=0$ denkleminin kökleri $x_1,x_2$ ve $x_1^2+x_2^2=${s}$ olduğuna göre $m$'nin pozitif değeri kaçtır?`,
      val: m, wrong: [m + 2, m - 1, m + 1, m + q, m - 2],
      why: T`$(x_1+x_2)^2=${s}+2\cdot${q}=${m * m}$.`,
      ok: () => { const d = Math.sqrt(m * m - 4 * q); return near(((m + d) / 2) ** 2 + ((m - d) / 2) ** 2, s); } };
  } },
  { topic: 'mat.parabol', diff: 1, make(r) {
    const h = r.pick([-3, -2, 2, 3]); const k = r.int(-6, 6); const a = r.pick([-2, -1, 1, 2]); const x = r.pick([1, -1, 4, 5]); const f = (t) => a * (t - h) ** 2 + k;
    return { q: T`Tepe noktası $(${h},${k})$ olan ve $(0,${f(0)})$ noktasından geçen parabol $y=f(x)$ ise $f(${x})$ kaçtır?`,
      val: f(x), wrong: [f(-x), f(x) + a, -f(x), k - a * (x - h) ** 2, f(x) + 2 * h],
      why: T`$f(x)=a(x${signed(-h)})^2${k ? signed(k) : ''}$ ve $f(0)=${f(0)}$ ile $a=${a}$.`,
      ok: () => { const s = (f(0) - k) / (h * h); return near(s * (x - h) ** 2 + k, f(x)); } };
  } },
  { topic: 'mat.mutlak', diff: 2, make(r) {
    const a = r.int(-6, 1); const w = r.int(5, 9); const b = a + w; const c = r.int(a + 1, b - 1);
    const val = brute(a, b).filter((x) => x !== c).length;
    return { q: T`$\dfrac{(x${signed(-a)})(x${signed(-b)})}{(x${signed(-c)})^2}\le 0$ eşitsizliğini sağlayan kaç tam sayı vardır?`.replaceAll('x+0', 'x'),
      val, small: true, wrong: [w + 1, w - 1, w - 2, w + 2],
      why: T`Payda pozitif, yalnız $x\ne ${c}$. $[${a},${b}]$ aralığındaki ${w + 1} tam sayıdan biri çıkar.`,
      ok: () => brute(-50, 50).filter((x) => x !== c && ((x - a) * (x - b)) / (x - c) ** 2 <= 0).length === val };
  } },
  { topic: 'mat.mutlak', diff: 1, make(r) {
    const a = 2 * r.int(1, 6); const b = 2 * r.int(3, 7) + 1; const xs = brute(-60, 60).filter((x) => Math.abs(2 * x - a) < b); const val = xs.reduce((s, x) => s + x, 0);
    return { q: T`$|2x-${a}|<${b}$ eşitsizliğini sağlayan tam sayıların toplamı kaçtır?`,
      val, wrong: [xs.length, val + a / 2, val - a / 2, val * 2, a * b],
      why: T`Çözüm kümesi $${a / 2}$ etrafında simetrik ve ${xs.length} elemanlı: $${xs.length}\cdot${a / 2}$.`,
      ok: () => (xs.length * a) / 2 === val };
  } },
  { topic: 'mat.fonksiyon', diff: 2, make(r) {
    const a = r.pick([2, 3, 4]); const b = r.pick([-3, -1, 1, 5]); const c = r.pick([2, 3, 5]); const d = r.int(-4, 6); const t = r.int(1, 4); const v = c * t + d;
    return { q: T`$f(${a}x${signed(b)})=${c}x${d ? signed(d) : ''}$ olduğuna göre $f^{-1}(${v})$ kaçtır?`,
      val: a * t + b, wrong: [t, v, c * t + b, a * t - b, a * v + b],
      why: T`$${c}x${d ? signed(d) : ''}=${v}\Rightarrow x=${t}$. O hâlde $f(${a * t + b})=${v}$.`,
      ok: () => { const f = (y) => c * ((y - b) / a) + d; return near(f(a * t + b), v); } };
  } },
  { topic: 'mat.bolme', diff: 2, make(r) {
    const [a, b, c] = [r.int(2, 4), r.int(1, 3), r.int(1, 2)]; const n = 2 ** a * 3 ** b * 5 ** c; const val = a * b * (c + 1);
    return { q: T`$${n}$ sayısının pozitif bölenlerinden kaç tanesi $6$'nın katıdır?`,
      val, wrong: [(a + 1) * (b + 1) * (c + 1), (a + 1) * b * (c + 1), a * b * c, a * (b + 1) * (c + 1), val + 2],
      why: T`$${n}=2^{${a}}\cdot3^{${b}}\cdot5^{${c}}$. $2$ ve $3$ en az birer kez bulunmalı: $${a}\cdot${b}\cdot${c + 1}$.`,
      ok: () => brute(1, n).filter((x) => n % x === 0 && x % 6 === 0).length === val };
  } },
  { topic: 'mat.bolme', diff: 1, make(r) {
    const [x, y, z] = r.pick([[4, 6, 9], [6, 8, 9], [5, 6, 8], [4, 5, 6], [6, 9, 12], [8, 10, 12], [6, 10, 15]]); const k = r.int(1, 3);
    const l = [x, y, z].reduce((p, q) => (p * q) / gcd(p, q)); const val = brute(100, 999).find((n) => n % l === k);
    return { q: T`$${x}$, $${y}$ ve $${z}$ ile bölündüğünde $${k}$ kalanını veren üç basamaklı en küçük doğal sayı kaçtır?`,
      val, wrong: [val + l, val - k, l + k, val + k, val + x],
      why: T`EKOK $=${l}$. Sayı $${l}t+${k}$ biçimindedir.`,
      ok: () => brute(100, 999).find((n) => [x, y, z].every((m) => n % m === k)) === val };
  } },
  { topic: 'mat.temel', diff: 2, make(r) {
    const a = r.pick([2, 3, 4, 5, 7, 8]); const m = r.pick([7, 11, 13].filter((p) => p !== a)); const e = r.int(100, 2027);
    const val = brute(1, e).reduce((p) => (p * a) % m, 1); const period = brute(1, m).find((i) => a ** i % m === 1);
    return { q: T`$${a}^{${e}}$ sayısının $${m}$ ile bölümünden kalan kaçtır?`,
      val, min: 0, max: m - 1, wrong: brute(1, m - 1).filter((x) => x !== val).slice(0, 6),
      why: T`$${a}^{${period}}\equiv1\pmod{${m}}$ ve $${e}\equiv${e % period}\pmod{${period}}$.`,
      ok: () => Number(BigInt(a) ** BigInt(e) % BigInt(m)) === val };
  } },
  { topic: 'mat.problem', diff: 2, make(r) {
    const [a, b, k, val] = until(() => { const x = r.int(6, 20); const y = r.int(8, 30); const d = r.int(2, 5); return [x, y, d, y - d - (d * y) / x]; }, ([x, y, , v]) => x !== y && Number.isInteger(v) && v >= 2);
    return { q: T`Bir işi Ali $${a}$, Burak $${b}$ günde tek başına bitiriyor. Birlikte $${k}$ gün çalıştıktan sonra Ali ayrılıyor. Burak kalan işi kaç günde bitirir?`,
      val, wrong: [val + k, b - k, val + 1, val - 1, val + 2],
      why: T`$${k}\left(\frac1{${a}}+\frac1{${b}}\right)+\frac{t}{${b}}=1\Rightarrow t=${val}$.`,
      ok: () => near(k / a + (k + val) / b, 1) };
  } },
  { topic: 'mat.problem', diff: 1, make(r) {
    const [m, p, n, q, val] = until(() => { const w = [r.int(2, 9) * 50, r.int(1, 8) * 5, r.int(2, 9) * 50, r.int(2, 12) * 5]; return [...w, (w[0] * w[1] + w[2] * w[3]) / (w[0] + w[2])]; }, ([x, y, z, t, v]) => x !== z && y < t && Number.isInteger(v));
    return { q: T`Tuz oranı %$${p}$ olan $${m}$ g çözelti ile tuz oranı %$${q}$ olan $${n}$ g çözelti karıştırılıyor. Karışımın tuz oranı yüzde kaçtır?`,
      val, wrong: [(p + q) / 2, val + 2, val - 2, val + 5, val - 1, p + q],
      why: T`Tuz: $${(m * p) / 100}+${(n * q) / 100}$ g, toplam $${m + n}$ g.`,
      ok: () => near(((m * p) / 100 + (n * q) / 100) / (m + n), val / 100) };
  } },
  { topic: 'geo.ucgen', diff: 1, make(r) {
    const [a, b, c, val] = until(() => { const s = [r.int(5, 16), r.int(4, 15), r.int(4, 15)]; return [...s, (s[0] * s[2]) / (s[1] + s[2])]; }, ([x, y, z, v]) => y !== z && x < y + z && x > Math.abs(y - z) && Number.isInteger(v));
    return { q: T`$ABC$ üçgeninde $|AB|=${c}$, $|AC|=${b}$, $|BC|=${a}$ ve $[AD]$ iç açıortaydır $(D\in[BC])$. $|BD|$ kaçtır?`,
      val, wrong: [a - val, a / 2, val + 1, val - 1, val + 2],
      why: T`$\frac{|BD|}{|DC|}=\frac{${c}}{${b}}$ ve toplamları $${a}$.`,
      ok: () => near(val / (a - val), c / b) };
  } },
  { topic: 'geo.ucgen', diff: 2, make(r) {
    const [a, b, s, c] = until(() => { const x = r.int(3, 16); const y = r.int(3, 16); const g = r.pick([-1, 1]); return [x, y, g, Math.sqrt(x * x + y * y + g * x * y)]; }, ([x, y, , z]) => x < y && Number.isInteger(z));
    return { q: T`$ABC$ üçgeninde $|AB|=${a}$, $|AC|=${b}$ ve $m(\widehat{A})=${s < 0 ? 60 : 120}^\circ$ olduğuna göre $|BC|$ kaçtır?`,
      val: c, wrong: [c + 1, c - 1, c + 2, b + 1, a + b - 1, c + 3],
      why: T`Kosinüs teoremi: $${a}^2+${b}^2${s < 0 ? '-' : '+'}${a}\cdot${b}=${c * c}$.`,
      ok: () => { const t = ((s < 0 ? 60 : 120) * Math.PI) / 180; return near(Math.hypot(b * Math.cos(t) - a, b * Math.sin(t)), c); } };
  } },
  { topic: 'geo.ucgen', diff: 2, make(r) {
    const m = r.int(1, 3); const n = r.int(1, 4); const s = r.int(1, 4); const S = m * m * s; const val = ((m + n) ** 2 - m * m) * s;
    return { q: T`$ABC$ üçgeninde $D\in[AB]$, $E\in[AC]$, $DE\parallel BC$ ve $\frac{|AD|}{|DB|}=\frac{${m}}{${n}}$. $ADE$ üçgeninin alanı $${S}$ ise $DBCE$ dörtgeninin alanı kaçtır?`,
      val, wrong: [(m + n) ** 2 * s, n * n * s, val + S, val - s, val + 2 * s, n * S],
      why: T`Benzerlik oranı $\frac{${m}}{${m + n}}$, alan oranı karesi. Büyük üçgen $${(m + n) ** 2 * s}$.`,
      ok: () => near(S / (S + val), (m / (m + n)) ** 2) };
  } },
  { topic: 'geo.cember', diff: 2, make(r) {
    const [t, a, val] = until(() => { const x = r.int(4, 18); const y = r.int(2, 12); return [x, y, (x * x) / y - y]; }, ([x, y, v]) => y < x && Number.isInteger(v) && v < 60);
    return { q: T`Çembere dışındaki $P$ noktasından $T$'de değen teğet ve çemberi sırasıyla $A$, $B$'de kesen bir kesen çiziliyor. $|PT|=${t}$, $|PA|=${a}$ ise $|AB|$ kaçtır?`,
      val, wrong: [val + a, t - a, val - 1, val + 1, val + 2],
      why: T`$|PT|^2=|PA|\cdot|PB|\Rightarrow|PB|=${val + a}$.`,
      ok: () => a * (a + val) === t * t };
  } },
  { topic: 'geo.analitik', diff: 1, make(r) {
    const [a, b, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 6, 10], [12, 5, 13]]); const x = r.int(-3, 5); const y = r.int(-3, 5); const d = r.int(1, 5); const c = d * h - a * x - b * y;
    return { q: T`$A(${x},${y})$ noktasının $${a}x+${b}y${c ? signed(c) : ''}=0$ doğrusuna uzaklığı kaç birimdir?`,
      val: d, small: true, wrong: [d + 1, d + 2, d * 2, d - 1, d + 3],
      why: T`$\frac{|${a}\cdot(${x})+${b}\cdot(${y})${c ? signed(c) : ''}|}{${h}}=\frac{${d * h}}{${h}}$.`,
      ok: () => { const k = (a * x + b * y + c) / (h * h); return near(Math.hypot(k * a, k * b), d); } };
  } },
  { topic: 'geo.analitik', diff: 1, make(r) {
    const a = r.pick([-4, -3, -2, 1, 2, 3, 5]); const b = r.pick([-5, -3, -1, 2, 3, 4]); const R = r.int(2, 8); const f = a * a + b * b - R * R;
    return { q: T`$x^2+y^2${term(-2 * a, 'x')}${term(-2 * b, 'y')}${f ? signed(f) : ''}=0$ çemberinin yarıçapı kaçtır?`,
      val: R, wrong: [R + 1, R - 1, R * R, 2 * R, Math.abs(a) + Math.abs(b)],
      why: T`Kareye tamamla: $(x${signed(-a)})^2+(y${signed(-b)})^2=${R * R}$.`,
      ok: () => { const g = (x, y) => x * x + y * y - 2 * a * x - 2 * b * y + f; return near(g(a + R, b), 0) && near(g(a, b - R), 0); } };
  } },
  { topic: 'geo.cokgen', diff: 1, make(r) {
    const n = r.pick([8, 9, 10, 12, 15, 18, 20]); const val = (n * (n - 3)) / 2;
    return { q: T`Bir iç açısı $${180 - 360 / n}^\circ$ olan düzgün çokgenin kaç köşegeni vardır?`,
      val, wrong: [n * (n - 3), (n * (n - 1)) / 2, val - n, val + n, n],
      why: T`Dış açı $${360 / n}^\circ$, kenar sayısı $${n}$. Köşegen $\frac{${n}\cdot${n - 3}}{2}$.`,
      ok: () => choose(n, 2) - n === val };
  } },
  { topic: 'geo.kati', diff: 1, make(r) {
    const [x, y, l] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 6, 10], [12, 9, 15], [12, 5, 13]]); const v = (x * x * y) / 3; const fmt = (n) => T`$${n}\pi$`;
    return { q: T`Taban yarıçapı $${x}$ cm, ana doğrusu $${l}$ cm olan dik koninin hacmi kaç $cm^3$'tür?`,
      val: v, fmt, wrong: [x * x * y, x * l * 1, (x * y * y) / 3, 2 * v, v + x * x].filter(Number.isInteger),
      why: T`Yükseklik $\sqrt{${l}^2-${x}^2}=${y}$. $V=\frac13\pi\cdot${x * x}\cdot${y}$.`,
      ok: () => near(integrate((h) => (x * h) / y * ((x * h) / y), 0, Math.sqrt(l * l - x * x)), v, 1e-2) };
  } },
];

// "Günün canavarı" için daha uzun düşünülecek sorular.
export const BOSS_MATH = [
  { topic: 'mat.integral', diff: 3, make(r) {
    const a = r.int(-2, 2); const w = r.pick([2, 4, 6]); const k = w === 6 ? r.pick([1, 2]) : 3; const b = a + w; const val = (k * w ** 4) / 12;
    return { q: T`Başkatsayısı $${k}$ olan üçüncü dereceden $f$ polinomunun grafiği $x$ eksenine $x=${a}$'da teğettir ve ekseni ayrıca $x=${b}$'de keser. Grafik ile $x$ ekseni arasındaki sınırlı bölgenin alanı kaçtır?`,
      val, wrong: [val * 2, (k * w ** 3) / 6, val / 2, val * 3, val + w].filter(Number.isInteger),
      why: T`$f(x)=${k === 1 ? '' : k}(x${signed(-a)})^2(x${signed(-b)})$. Alan $=\frac{|a|(x_2-x_1)^4}{12}$.`.replaceAll('x+0', 'x'),
      ok: () => near(-integrate((x) => k * (x - a) ** 2 * (x - b), a, b), val, 1e-2) };
  } },
  { topic: 'mat.turev', diff: 3, make(r) {
    const k = r.int(1, 5); const L = 6 * k; const val = 16 * k ** 3;
    return { q: T`Kenarı $${L}$ cm olan kare kartonun köşelerinden eş kareler kesilip kenarlar kıvrılarak üstü açık kutu yapılıyor. Kutunun hacmi en çok kaç $cm^3$ olur?`,
      val, wrong: [8 * k ** 3, 27 * k ** 3, 12 * k ** 3, 18 * k ** 3, 32 * k ** 3],
      why: T`$V(x)=x(${L}-2x)^2$, $V'(x)=0\Rightarrow x=${k}$. $V=${k}\cdot${4 * k}^2$.`,
      ok: () => near(Math.max(...brute(0, 300).map((i) => { const x = (i * k) / 100; return x * (L - 2 * x) ** 2; })), val, 1e-6) };
  } },
  { topic: 'mat.log', diff: 3, make(r) {
    const c = r.int(1, 9); const [a, b, k] = r.pick([[2, 3, 1], [2, 2, 2], [3, 2, 1], [2, 5, 1], [2, 4, 1]]); const top = b ** (a ** k);
    const val = brute(c - 5, c + top + 5).filter((x) => x - c > 1 && x - c <= top).length;
    return { q: T`$\log_{${a}}\!\left(\log_{${b}}(x-${c})\right)\le ${k}$ eşitsizliğini sağlayan kaç tam sayı vardır?`,
      val, wrong: [top, val + 2, val - 1, top + c, val + c],
      why: T`$0<\log_{${b}}(x-${c})\le ${a ** k}$, yani $1<x-${c}\le ${top}$.`,
      ok: () => brute(c + 1, c + top + 20).filter((x) => { const i = Math.log(x - c) / Math.log(b); return i > 1e-12 && Math.log(i) / Math.log(a) <= k + 1e-9; }).length === val };
  } },
  { topic: 'mat.sayma', diff: 3, make(r) {
    const n = r.pick([5, 6]); const perms = (xs) => (xs.length < 2 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));
    const val = perms(brute(0, n - 1)).filter((p) => Math.abs(p.indexOf(0) - p.indexOf(1)) > 1 && p[0] !== 2 && p[n - 1] !== 2).length;
    const f = (m) => brute(1, m).reduce((x, y) => x * y, 1);
    // C uçta değil: toplamdan A-B yan yana olanlar çıkarılır.
    const formula = (n - 2) * f(n - 1) - 2 * (n - 3) * f(n - 2);
    return { q: T`Aralarında Ayaz, Berk ve Can'ın bulunduğu $${n}$ arkadaş yan yana sıralanacak. Ayaz ile Berk yan yana gelmeyecek, Can da uçlarda durmayacak. Kaç farklı sıralama vardır?`,
      val, wrong: [(n - 2) * f(n - 1), f(n) - 2 * f(n - 1), val + f(n - 2), val - f(n - 2), val + 2 * f(n - 2)],
      why: T`Can'ın uçta olmadığı $${(n - 2) * f(n - 1)}$ sıralamadan Ayaz ile Berk'in yan yana olduğu $${2 * (n - 3) * f(n - 2)}$ tanesi çıkar.`,
      ok: () => formula === val };
  } },
  { topic: 'mat.trigo', diff: 3, make(r) {
    const [s, p] = until(() => [r.int(3, 9), r.int(-5, 6)], ([x, y]) => y !== 1 && y !== 0 && x * x > 4 * y && x % (1 - y) !== 0);
    return { q: T`$x^2-${s}x${signed(p)}=0$ denkleminin kökleri $\tan\alpha$ ve $\tan\beta$ olduğuna göre $\tan(\alpha+\beta)$ kaçtır?`,
      val: [s, 1 - p], wrong: [[s, 1 + p], [-s, 1 - p], [p, 1 - s], [s, p], [1 - p, s]].filter(([, d]) => d !== 0),
      why: T`$\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}=\frac{${s}}{1-(${p})}$.`,
      ok: () => { const d = Math.sqrt(s * s - 4 * p); return near(Math.tan(Math.atan((s + d) / 2) + Math.atan((s - d) / 2)), s / (1 - p), 1e-6); } };
  } },
  { topic: 'geo.cember', diff: 3, make(r) {
    const [a, b, h] = r.pick([[3, 4, 5], [5, 12, 13], [4, 3, 5]]); const R = r.int(1, 4); const d = R + r.int(1, 5); const x = r.int(-2, 4); const y = r.int(-2, 4); const c = d * h - a * x - b * y;
    return { q: T`$(x${signed(-x)})^2+(y${signed(-y)})^2=${R * R}$ çemberi üzerindeki bir noktanın $${a}x+${b}y${c ? signed(c) : ''}=0$ doğrusuna uzaklığı en az kaçtır?`.replaceAll('(x+0)', 'x').replaceAll('(y+0)', 'y'),
      val: d - R, small: true, wrong: [d, d + R, R, d - R + 1, d - R + 2],
      why: T`Merkezin doğruya uzaklığı $${d}$, yarıçap $${R}$. En kısa uzaklık $${d}-${R}$.`,
      ok: () => near(Math.min(...brute(0, 7200).map((i) => { const t = (i * Math.PI) / 3600; return Math.abs(a * (x + R * Math.cos(t)) + b * (y + R * Math.sin(t)) + c) / h; })), d - R, 1e-3) };
  } },
  { topic: 'mat.olasilik', diff: 3, make(r) {
    const [a, b, c, d] = [r.int(2, 5), r.int(1, 4), r.int(1, 4), r.int(2, 5)]; const top = a * (c + d); const all = a * (c + d) + c * (a + b);
    return { q: T`1. torbada $${a}$ kırmızı $${b}$ beyaz, 2. torbada $${c}$ kırmızı $${d}$ beyaz top var. Rastgele bir torbadan çekilen top kırmızı geldiğine göre 1. torbadan çekilmiş olma olasılığı kaçtır?`,
      val: [top, all], prob: true, wrong: [[a, a + b], [a, a + c], [1, 2], [c * (a + b), all], [top, all + 2]],
      why: T`$\dfrac{\frac12\cdot\frac{${a}}{${a + b}}}{\frac12\cdot\frac{${a}}{${a + b}}+\frac12\cdot\frac{${c}}{${c + d}}}$.`,
      ok: () => near(a / (a + b) / (a / (a + b) + c / (c + d)), top / all) };
  } },
];
