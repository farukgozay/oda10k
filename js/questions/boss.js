// Günün canavarı: tek soru, bol adım.
import { near, until, choose, gcd, brute, integrate, slope, signed, term, poly, root, tr } from './build.js';

const T = String.raw;
const boss = (exam, topic, make) => ({ exam, topic, diff: 3, make });

export const BOSSES = [
  boss('AYT', 'mat.integral', (r) => {
    const a = r.int(-3, 3); const w = r.pick([2, 4, 6]); const k = w === 6 ? r.pick([1, 2]) : r.pick([3, 6]); const b = a + w; const val = (k * w ** 4) / 12;
    return { q: T`Başkatsayısı $${k}$ olan üçüncü dereceden $f$ polinomunun grafiği $x$ eksenine $x=${a}$ noktasında teğettir ve ekseni ayrıca $x=${b}$ noktasında keser. Grafik ile $x$ ekseni arasındaki sınırlı bölgenin alanı kaçtır?`,
      val, wrong: [val * 2, (k * w ** 3) / 6, val / 2, val * 3, val + w].filter(Number.isInteger), why: T`$f(x)=${k === 1 ? '' : k}${root(a)}^2${root(b)}$. Alan $=\frac{|k|(x_2-x_1)^4}{12}$.`,
      ok: () => near(-integrate((x) => k * (x - a) ** 2 * (x - b), a, b), val, 1e-2) };
  }),
  boss('AYT', 'mat.turev', (r) => {
    const k = r.int(1, 12); const L = 6 * k; const val = 16 * k ** 3;
    return { q: T`Kenarı $${L}$ cm olan kare kartonun köşelerinden eş kareler kesilip kenarlar kıvrılarak üstü açık kutu yapılıyor. Kutunun hacmi en çok kaç $cm^3$ olur?`,
      val, wrong: [8 * k ** 3, 27 * k ** 3, 12 * k ** 3, 18 * k ** 3, 32 * k ** 3], why: T`$V(x)=x(${L}-2x)^2$, $V'(x)=0\Rightarrow x=${k}$. $V=${k}\cdot${4 * k}^2$.`,
      ok: () => near(Math.max(...brute(0, 300).map((i) => { const x = (i * k) / 100; return x * (L - 2 * x) ** 2; })), val, 1e-6) };
  }),
  boss('AYT', 'mat.turev', (r) => {
    const [p, q] = until(() => [r.int(-3, 3), r.int(-1, 5)], ([a, b]) => b - a >= 2 && b - a <= 5); const val = (q - p) ** 3 - 1; const f = (x) => 2 * x ** 3 - 3 * (p + q) * x * x + 6 * p * q * x;
    return { q: T`$${poly([2, -3 * (p + q), 6 * p * q, 0])}+k=0$ denkleminin birbirinden farklı üç gerçel kökü olduğuna göre $k$ kaç farklı tam sayı değeri alabilir?`,
      val, wrong: [val + 1, val + 2, val - 1, (q - p) ** 2, 2 * val], why: T`Yerel uçlar $x=${p}$ ve $x=${q}$ noktalarındadır; üç kök için uç değerler zıt işaretli olmalı. Aradaki fark $(${q - p})^3$ olduğundan uçlar hariç $${val}$ tam sayı kalır.`,
      ok: () => near(slope(f, p), 0, 1e-3) && near(slope(f, q), 0, 1e-3) && brute(-800, 800).filter((k) => (f(p) + k) * (f(q) + k) < 0).length === val };
  }),
  boss('AYT', 'mat.integral', (r) => {
    const a = r.pick([-3, -2, -1, 1, 2, 3]); const c = r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
    return { q: T`$f(x)=${poly([1, 0, c, 0])}$ eğrisine $x=${a}$ noktasında çizilen teğet ile eğri arasında kalan sınırlı bölgenin alanı kaçtır?`,
      val: [27 * a ** 4, 4], wrong: [[27 * a ** 4, 2], [9 * a ** 4, 4], [a ** 4, 4], [27 * Math.abs(a) ** 3, 4], [27 * a ** 4, 8]], why: T`Teğet eğriyi tekrar $x=${-2 * a}$ noktasında keser: fark $${root(a)}^2${root(-2 * a)}$ olur. Doğrusal terim alanı değiştirmez.`,
      ok: () => { const f = (x) => x ** 3 + c * x; const m = 3 * a * a + c; return near(Math.abs(integrate((x) => f(x) - f(a) - m * (x - a), Math.min(a, -2 * a), Math.max(a, -2 * a))), (27 * a ** 4) / 4, 1e-2); } };
  }),
  boss('AYT', 'mat.log', (r) => {
    const c = r.int(1, 9); const [a, b, k] = r.pick([[2, 3, 1], [2, 2, 2], [3, 2, 1], [2, 5, 1], [2, 4, 1]]); const top = b ** (a ** k); const val = brute(c - 5, c + top + 5).filter((x) => x - c > 1 && x - c <= top).length;
    return { q: T`$\log_{${a}}\!\left(\log_{${b}}(x-${c})\right)\le ${k}$ eşitsizliğini sağlayan kaç tam sayı vardır?`,
      val, wrong: [top, val + 2, val - 1, top + c, val + c], why: T`$0<\log_{${b}}(x-${c})\le ${a ** k}$, yani $1<x-${c}\le ${top}$.`,
      ok: () => brute(c + 1, c + top + 20).filter((x) => { const i = Math.log(x - c) / Math.log(b); return i > 1e-12 && Math.log(i) / Math.log(a) <= k + 1e-9; }).length === val };
  }),
  boss('AYT', 'mat.trigo', (r) => {
    const [s, p] = until(() => [r.int(3, 9), r.int(-5, 6)], ([x, y]) => y !== 1 && y !== 0 && x * x > 4 * y && x % (1 - y) !== 0);
    return { q: T`$x^2-${s}x${signed(p)}=0$ denkleminin kökleri $\tan\alpha$ ve $\tan\beta$ olduğuna göre $\tan(\alpha+\beta)$ kaçtır?`,
      val: [s, 1 - p], wrong: [[s, 1 + p], [-s, 1 - p], [p, 1 - s], [s, p], [1 - p, s]].filter(([, d]) => d !== 0), why: T`$\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}=\frac{${s}}{1-(${p})}$.`,
      ok: () => { const d = Math.sqrt(s * s - 4 * p); return near(Math.tan(Math.atan((s + d) / 2) + Math.atan((s - d) / 2)), s / (1 - p), 1e-6); } };
  }),
  boss('AYT', 'geo.analitik', (r) => {
    const [a, b, h] = r.pick([[3, 4, 5], [5, 12, 13], [4, 3, 5]]); const R = r.int(1, 4); const d = R + r.int(1, 5); const x = r.int(-2, 4); const y = r.int(-2, 4); const c = d * h - a * x - b * y;
    return { q: T`$${root(x)}^2+${root(y, 'y')}^2=${R * R}$ çemberi üzerindeki bir noktanın $${a}x+${b}y${c ? signed(c) : ''}=0$ doğrusuna uzaklığı en az kaçtır?`,
      val: d - R, small: true, wrong: [d, d + R, R, d - R + 1, d - R + 2], why: T`Merkezin doğruya uzaklığı $${d}$, yarıçap $${R}$. En kısa uzaklık $${d}-${R}$.`,
      ok: () => near(Math.min(...brute(0, 7200).map((i) => { const t = (i * Math.PI) / 3600; return Math.abs(a * (x + R * Math.cos(t)) + b * (y + R * Math.sin(t)) + c) / h; })), d - R, 1e-3) };
  }),
  boss('AYT', 'mat.olasilik', (r) => {
    const [a, b, c, d] = [r.int(2, 5), r.int(1, 4), r.int(1, 4), r.int(2, 5)]; const top = a * (c + d); const all = a * (c + d) + c * (a + b);
    return { q: T`1. torbada $${a}$ kırmızı $${b}$ beyaz, 2. torbada $${c}$ kırmızı $${d}$ beyaz top var. Rastgele bir torbadan çekilen top kırmızı geldiğine göre 1. torbadan çekilmiş olma olasılığı kaçtır?`,
      val: [top, all], prob: true, wrong: [[a, a + b], [a, a + c], [1, 2], [c * (a + b), all], [top, all + 2]], why: T`$\dfrac{\frac12\cdot\frac{${a}}{${a + b}}}{\frac12\cdot\frac{${a}}{${a + b}}+\frac12\cdot\frac{${c}}{${c + d}}}$.`,
      ok: () => near(a / (a + b) / (a / (a + b) + c / (c + d)), top / all) };
  }),
  boss('AYT', 'mat.olasilik', (r) => {
    const s = r.int(6, 15); const rolls = brute(0, 215).map((i) => [1 + (i % 6), 1 + (Math.floor(i / 6) % 6), 1 + Math.floor(i / 36)]).filter((x) => new Set(x).size === 3); const hit = rolls.filter((x) => x[0] + x[1] + x[2] === s).length;
    return { q: T`Hilesiz üç zar atılıyor. Üçünün de farklı geldiği bilindiğine göre üst yüze gelen sayıların toplamının $${s}$ olma olasılığı kaçtır?`,
      val: [hit, 120], prob: true, wrong: [[hit, 216], [hit / 6, 120], [hit + 6, 120], [hit + 6, 216], [1, 16], [hit + 12, 120]], why: T`Farklı üç sayı: $6\cdot5\cdot4=120$ durum. Toplamı $${s}$ olan ${hit / 6} üçlünün her biri $3!$ sırayla gelir.`,
      ok: () => rolls.length === 120 && brute(1, 6).flatMap((a) => brute(a + 1, 6).filter((b) => b > a).map((b) => s - a - b).filter((c, i) => c > a + 1 + i && c <= 6)).length === hit / 6 };
  }),
  boss('AYT', 'geo.ucgen', (r) => {
    const [[a, b, c], unit] = r.pick([[[3, 4, 5], 6], [[5, 12, 13], 30], [[13, 14, 15], 84], [[8, 15, 17], 60]]); const k = r.pick([1, 2, 3, 6]); const [x, y, z] = [3 * a * k, 3 * b * k, 3 * c * k]; const val = 12 * unit * k * k;
    return { q: T`Kenarortaylarının uzunlukları $${x}$, $${y}$ ve $${z}$ birim olan üçgenin alanı kaç birimkaredir?`,
      val, wrong: [9 * unit * k * k, 18 * unit * k * k, 6 * unit * k * k, 12 * unit * k * k + 12 * k, 16 * unit * k * k], why: T`Kenarortaylarla kurulan üçgenin alanı $${9 * unit * k * k}$'dır; asıl üçgen bunun $\frac43$ katıdır.`,
      ok: () => { const side = (p, q, m) => (2 / 3) * Math.sqrt(2 * p * p + 2 * q * q - m * m); const [u, v, w] = [side(y, z, x), side(x, z, y), side(x, y, z)]; const s = (u + v + w) / 2; return near(Math.sqrt(s * (s - u) * (s - v) * (s - w)), val, 1e-6); } };
  }),
  boss('AYT', 'mat.dizi', (r) => {
    const p = r.pick([2, 3]); const q = r.pick([-3, -2, -1, 1, 2, 3, 4]) * (p - 1); const a = r.int(1, 7); const n = r.int(6, p === 2 ? 9 : 7); const c = q / (p - 1); const val = (a + c) * p ** (n - 1) - c;
    return { q: T`$a_1=${a}$ ve $a_{n+1}=${p}a_n${signed(q)}$ olduğuna göre $a_{${n}}$ kaçtır?`,
      val, any: true, wrong: [(a + c) * p ** n - c, (a + c) * p ** (n - 2) - c, a * p ** (n - 1), val + c, val + p], why: T`Her tarafa $${c}$ eklenince $a_{n+1}${signed(c)}=${p}(a_n${signed(c)})$ geometrik olur: $a_n=${a + c}\cdot${p}^{n-1}${signed(-c)}$.`,
      ok: () => brute(1, n - 1).reduce((x) => p * x + q, a) === val };
  }),
  boss('AYT', 'mat.trigo', (r) => {
    const [a, b, h] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]); const c = r.int(1, 14); const val = c * c - h * h;
    return { q: T`$f(x)=${a}\sin x+${b}\cos x+${c}$ fonksiyonunun alabileceği en büyük değer ile en küçük değerin çarpımı kaçtır?`,
      val, any: true, wrong: [-val, c * c - (a + b) ** 2, 2 * c, h * h, c * c + h * h], why: T`$${a}\sin x+${b}\cos x$ ifadesi $[-${h},${h}]$ aralığındadır: $(${c}+${h})(${c}-${h})$.`,
      ok: () => { const ys = brute(0, 7200).map((i) => { const t = (i * Math.PI) / 3600; return a * Math.sin(t) + b * Math.cos(t) + c; }); return near(Math.max(...ys) * Math.min(...ys), val, 1e-3); } };
  }),
  boss('AYT', 'mat.sayma', (r) => {
    const n = r.int(4, 7); const k = r.pick([3, 4]); const thing = r.pick(['kitap', 'bilet', 'oyuncak']); const val = brute(0, k).reduce((s, i) => s + (-1) ** i * choose(k, i) * (k - i) ** n, 0);
    return { q: T`Birbirinden farklı $${n}$ ${thing}, her birine en az bir tane düşmek koşuluyla $${k}$ çocuğa kaç farklı şekilde dağıtılabilir?`,
      val, wrong: [k ** n, choose(n - 1, k - 1), k ** n - k, val + k ** 3, val / k].filter(Number.isInteger), why: T`Tüm dağıtımlardan eli boş çocuk bırakanlar içerme-dışarma ile çıkar: $${k}^{${n}}-${k}\cdot${k - 1}^{${n}}+\dots$`,
      ok: () => brute(0, k ** n - 1).filter((x) => { const seen = new Set(); let y = x; for (let i = 0; i < n; i += 1) { seen.add(y % k); y = Math.floor(y / k); } return seen.size === k; }).length === val };
  }),
  boss('AYT', 'fiz.enerji', (r) => {
    const [h, m, d, f] = until(() => { const q = [r.int(2, 9), r.pick([0.2, 0.4, 0.5]), r.int(2, 8)]; return [...q, q[0] - 2 * q[1] * q[2]]; }, ([, , , x]) => x > 0);
    return { q: T`$${h}$ m yükseklikten ilk hızsız bırakılan cisim sürtünmesiz rampadan iniyor, yatayda $${d}$ m uzunluğunda ve sürtünme katsayısı $${tr(m)}$ olan bölgeyi geçip karşıdaki sürtünmesiz rampaya çıkıyor ve geri dönüp aynı bölgeyi bir kez daha geçiyor. Cisim ilk rampada en fazla kaç m yükselir?`,
      val: Math.round(f * 10) / 10, wrong: [h, h - m * d, f + 1, f + 2, f + 0.6], why: T`Sürtünmeli bölge iki kez geçilir: $mgh-2\mu mgd=mgh'\Rightarrow h'=${h}-2\cdot${tr(m)}\cdot${d}$.`,
      ok: () => { const v2 = 20 * h - 2 * (2 * m * 10 * d); return near(v2 / 20, f); } };
  }),
  boss('AYT', 'fiz.momentum', (r) => {
    const [m, M, v, h] = until(() => { const q = [r.pick([1, 2]), r.int(2, 9), r.int(6, 40)]; const u = (q[0] * q[2]) / (q[0] + q[1]); return [...q, (u * u) / 20]; }, ([, , , x]) => Number.isInteger(x * 20) && Number.isInteger(x * 5) && x <= 5 && x >= 0.2);
    return { q: T`İple asılı duran $${M}$ kg'lık takoza yatay $${v}$ m/s hızla gelen $${m}$ kg'lık cisim saplanıp kalıyor. Sistem en fazla kaç m yükselir? $(g=10\ m/s^2)$`,
      val: h, wrong: [(v * v) / 20, h * 2, h / 2, h + 1, h + 0.4], why: T`Önce momentum: $u=\frac{${m}\cdot${v}}{${m + M}}=${tr((m * v) / (m + M))}$ m/s. Sonra enerji: $h=\frac{u^2}{20}$.`,
      ok: () => near(Math.sqrt(20 * h) * (m + M), m * v) };
  }),
  boss('AYT', 'fiz.cember', (r) => {
    const v = 2 * r.int(1, 10); const [name, k, i] = r.pick([['disk', 0.75, T`\frac12mr^2`], ['çember', 1, 'mr^2']]); const h = (k * v * v) / 10;
    return { q: T`Türdeş bir ${name}, eğik düzlemin tepesinden ilk hızsız bırakılıyor ve kaymadan dönerek iniyor. Kütle merkezinin hızı en altta $${v}$ m/s olduğuna göre bırakıldığı yükseklik kaç m'dir? $(I_{\text{${name}}}=${i},\ g=10\ m/s^2)$`,
      val: h, wrong: [(v * v) / 20, h * 2, h / 2, h + 0.5, (v * v) / 10, (3 * v * v) / 40], why: T`Potansiyel enerji hem öteleme hem dönme enerjisine dönüşür: $mgh=\frac12mv^2+\frac12I\omega^2$, $\omega=\frac vr$.`,
      ok: () => near(10 * h, 0.5 * v * v + 0.5 * (k === 1 ? 1 : 0.5) * v * v) };
  }),
  boss('AYT', 'kim.asit', (r) => {
    const [a, V, b, W, p] = until(() => { const q = [r.int(1, 9) / 10, 100 * r.int(1, 6), r.int(1, 6) / 10, 100 * r.int(1, 6)]; return [...q, -Math.log10((q[0] * q[1] - q[2] * q[3]) / (q[1] + q[3]))]; }, ([, , , , x]) => Number.isFinite(x) && x > 0.5 && near(x, Math.round(x), 1e-9)); const pH = Math.round(p);
    return { q: T`$${tr(a)}$ M $${V}$ mL $HNO_3$ ile $${tr(b)}$ M $${W}$ mL $KOH$ çözeltileri $25^\circ C$'de karıştırılıyor. Karışımın pOH değeri kaçtır?`,
      val: 14 - pH, wrong: [pH, 7, 14 - pH - 1, 14 - pH - 2, 14], why: T`Artan $H^+$: $${tr(a * V)}-${tr(b * W)}=${tr(a * V - b * W)}$ mmol, hacim $${V + W}$ mL. pH $=${pH}$.`,
      ok: () => near((a * V - b * W) / (V + W), 10 ** -pH, 1e-9) };
  }),
  boss('AYT', 'kim.organik', (r) => {
    const x = r.int(1, 6) / 10; const y = r.int(1, 6) / 10; const [n, c] = [Math.round((x + y) * 10) / 10, Math.round((x + 3 * y) * 10) / 10]; const o = Math.round((2 * x + 5 * y) * 10) / 10;
    return { q: T`$CH_4$ ve $C_3H_8$ gazlarından oluşan $${tr(n)}$ mol karışım tamamen yakılınca $${tr(c)}$ mol $CO_2$ oluşuyor. Yanma için kaç mol $O_2$ harcanmıştır?`,
      val: o, wrong: [2 * c, 2 * n, o + 0.5, o - 0.2, 5 * n, o + 0.3], why: T`$a+b=${tr(n)}$, $a+3b=${tr(c)}\Rightarrow a=${tr(x)}$, $b=${tr(y)}$. $O_2=2a+5b$.`,
      ok: () => near(c + (4 * x + 8 * y) / 4, o) };
  }),
  boss('TYT', 'bio.kalitim', (r) => {
    const n = r.pick([3, 4, 5, 6]); const k = r.int(1, n - 1); const top = choose(n, k) * 3 ** k; const all = 4 ** n; const g = gcd(top, all);
    return { q: T`Kahverengi göz (K) mavi göze (k) baskındır. İkisi de Kk olan anne babanın $${n}$ çocuğundan tam $${k}$ tanesinin kahverengi gözlü olma olasılığı kaçtır?`,
      val: [top / g, all / g], prob: true, wrong: [[3 ** k, all], [k, n], [3, 4], [choose(n, k), 2 ** n], [top + 3, all]], why: T`Hangi çocukların kahverengi olacağı $\binom{${n}}{${k}}$ yolla seçilir: $\binom{${n}}{${k}}\left(\frac34\right)^{${k}}\left(\frac14\right)^{${n - k}}$.`,
      ok: () => { const walk = (i, c) => (i === n ? (c === k ? 1 : 0) : 0.75 * walk(i + 1, c + 1) + 0.25 * walk(i + 1, c)); return near(walk(0, 0), top / all); } };
  }),
  boss('TYT', 'mat.problem', (r) => {
    const [a, b, c, t] = until(() => { const v = [r.int(4, 24), r.int(4, 30), r.int(6, 60)]; return [...v, 1 / (1 / v[0] + 1 / v[1] - 1 / v[2])]; }, (v) => v[0] < v[1] && v[2] > v[1] && near(v[3], Math.round(v[3]), 1e-9)); const val = Math.round(t);
    return { q: `Boş bir havuzu birinci musluk ${a}, ikinci musluk ${b} saatte dolduruyor; dipteki gider dolu havuzu ${c} saatte boşaltıyor. Üçü birlikte açılırsa boş havuz kaç saatte dolar?`,
      val, wrong: [a + b - c, val + 1, val - 1, val + 2, Math.round((a * b) / (a + b)), val + 4], why: T`$\frac1t=\frac1{${a}}+\frac1{${b}}-\frac1{${c}}=\frac1{${val}}$.`,
      ok: () => near(val / a + val / b - val / c, 1) };
  }),
  boss('TYT', 'geo.cember', (r) => {
    const k = r.int(1, 12); const val = k * k; const fmt = (v) => T`$${v}(4-\pi)$`;
    return { q: T`Bir kenarı $${4 * k}$ birim olan karenin içine, birbirine ve karenin kenarlarına teğet dört eş çember çiziliyor. Karenin içinde, çemberlerin dışında kalan bölgenin alanı kaç birimkaredir?`,
      val: 4 * val, fmt, wrong: [val, 2 * val, 8 * val, 16 * val, 4 * val + k], why: T`Çemberlerin yarıçapı $${k}$: $${16 * val}-4\cdot${val}\pi$.`,
      ok: () => near(16 * k * k - 4 * Math.PI * k * k, 4 * val * (4 - Math.PI)) };
  }),
];
