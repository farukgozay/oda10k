// TYT matematik ve geometri üreticileri.
import { near, until, choose, gcd, brute, signed, term, poly, tr } from './build.js';

const T = String.raw;
const tyt = (topic, diff, make) => ({ exam: 'TYT', topic, diff, make });
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const lcm = (xs) => xs.reduce((a, b) => (a * b) / gcd(a, b));
const isSquare = (n) => Number.isInteger(Math.sqrt(n));

export const TYT_MATH = [
  tyt('mat.temel', 3, (r) => {
    const [x, y, d, sums] = until(() => { const v = [r.int(1, 9), r.int(0, 9), r.pick([36, 45, 72])]; const hits = brute(0, 99).map((n) => [Math.floor(n / 10), n % 10]).filter(([a, b]) => (v[0] * 1000 + a * 100 + v[1] * 10 + b) % v[2] === 0).map(([a, b]) => a + b); return [...v, hits]; }, (v) => new Set(v[3]).size >= 2);
    const val = Math.max(...sums);
    return { q: T`Dört basamaklı $${x}a${y}b$ sayısı $${d}$ ile tam bölünebildiğine göre $a+b$ toplamı en çok kaçtır?`,
      val, wrong: [Math.min(...sums), val + 9, val - 1, val + 1, val - 3],
      why: T`$${d}=${d === 45 ? '5' : d / 9}\cdot9$: önce son basamaklar $${d / 9}$ ile bölünmeli, sonra rakamlar toplamı 9'un katı olmalı.`,
      ok: () => { const digits = brute(1000, 9999).map(String).filter((s) => s[0] === String(x) && s[2] === String(y) && [...s].reduce((p, c) => p + +c, 0) % 9 === 0 && +s % (d / 9) === 0); return Math.max(...digits.map((s) => +s[1] + +s[3])) === val; } };
  }),
  tyt('mat.bolme', 2, (r) => {
    const [a, b, c] = [r.int(2, 5), r.int(1, 4), r.int(1, 2)]; const p = r.pick([5, 7]); const n = 2 ** a * 3 ** b * p ** c; const val = a * b * (c + 1);
    return { q: T`$2^{${a}}\cdot3^{${b}}\cdot${p}^{${c}}$ sayısının pozitif bölenlerinden kaç tanesi $6$'nın katıdır?`,
      val, wrong: [(a + 1) * (b + 1) * (c + 1), (a + 1) * b * (c + 1), a * b * c, a * (b + 1) * (c + 1), val + 2],
      why: T`$2$ ve $3$ en az birer kez bulunmalı: $${a}\cdot${b}\cdot${c + 1}$.`,
      ok: () => brute(1, n).filter((x) => n % x === 0 && x % 6 === 0).length === val };
  }),
  tyt('mat.bolme', 3, (r) => {
    const set = r.pick([[4, 6, 9], [6, 8, 9], [5, 6, 8], [4, 5, 6], [6, 9, 12], [8, 10, 12], [6, 10, 15], [4, 7, 8], [5, 7, 10]]); const k = r.int(1, 3); const big = r.pick([true, false]); const l = lcm(set); const fit = brute(100, 999).filter((n) => (n + k) % l === 0); const val = big ? fit.at(-1) : fit[0];
    return { q: T`$${set[0]}$ ile bölündüğünde $${set[0] - k}$, $${set[1]}$ ile bölündüğünde $${set[1] - k}$, $${set[2]}$ ile bölündüğünde $${set[2] - k}$ kalanını veren üç basamaklı en ${big ? 'büyük' : 'küçük'} doğal sayı kaçtır?`,
      val, wrong: [val + k, val + 2 * k, val + (big ? -l : l), l + k, val - k],
      why: T`Sayıya $${k}$ eklenirse üçüne de bölünür: $${l}t-${k}$ $(\text{EKOK}=${l})$.`,
      ok: () => { const all = brute(100, 999).filter((n) => set.every((m) => n % m === m - k)); return (big ? all.at(-1) : all[0]) === val; } };
  }),
  tyt('mat.temel', 3, (r) => {
    const n = r.int(18, 75); const [b, f] = r.pick([[6, { 3: 1 }], [12, { 2: 2, 3: 1 }], [18, { 2: 1, 3: 2 }], [24, { 2: 3, 3: 1 }], [45, { 3: 2, 5: 1 }]]);
    const v = (p) => { let s = 0; for (let q = p; q <= n; q *= p) s += Math.floor(n / q); return s; }; const val = Math.min(...Object.entries(f).map(([p, e]) => Math.floor(v(+p) / e)));
    return { q: T`$\dfrac{${n}!}{${b}^x}$ ifadesi bir doğal sayı olduğuna göre $x$ en çok kaçtır?`,
      val, wrong: [val + 1, val - 1, Math.floor(n / b), v(+Object.keys(f)[0]), val + 2],
      why: `${n}! içindeki asal çarpan sayıları: ${Object.keys(f).map((p) => `${p} için ${v(+p)}`).join(', ')}. ${b} için gerekenlere bölüp küçük olan alınır.`,
      ok: () => { let x = brute(1, n).reduce((p, i) => p * BigInt(i), 1n); let c = 0; while (x % BigInt(b) === 0n) { x /= BigInt(b); c += 1; } return c === val; } };
  }),
  tyt('mat.uslu', 3, (r) => {
    const [k, q] = until(() => [r.int(2, 7), r.int(2, 40)], ([x, y]) => y < x * x && !isSquare(y)); const s = k * k + q; const m = 4 * k * k * q;
    return { q: T`$\sqrt{${s}+\sqrt{${m}}}+\sqrt{${s}-\sqrt{${m}}}$ işleminin sonucu kaçtır?`,
      val: 2 * k, wrong: [k, 2 * k + 2, 4 * k, 2 * k + 1, s], why: T`$${s}=${k * k}+${q}$ ve $\sqrt{${m}}=2\sqrt{${k * k}\cdot${q}}$: ifade $(${k}+\sqrt{${q}})+(${k}-\sqrt{${q}})$.`,
      ok: () => near(Math.sqrt(s + Math.sqrt(m)) + Math.sqrt(s - Math.sqrt(m)), 2 * k) };
  }),
  tyt('mat.mutlak', 3, (r) => {
    const a = r.int(-6, 2); const b = a + r.int(3, 8); const c = b - a + r.int(1, 8); const f = (x) => Math.abs(x - a) + Math.abs(x - b); const val = brute(-60, 60).filter((x) => f(x) <= c).length; const abs = (x) => (x === 0 ? '|x|' : `|x${signed(-x)}|`);
    return { q: T`$${abs(a)}+${abs(b)}\le ${c}$ eşitsizliğini sağlayan kaç tam sayı vardır?`,
      val, wrong: [b - a + 1, val + 1, val - 1, c + 1, val + 2], why: T`$${a}$ ile $${b}$ arasında toplam hep $${b - a}$ olur. Kalan $${c - b + a}$ iki yana eşit paylaşılır.`,
      ok: () => Math.floor((a + b + c) / 2) - Math.ceil((a + b - c) / 2) + 1 === val };
  }),
  tyt('mat.problem', 2, (r) => {
    const [a, b, k, val] = until(() => { const x = r.int(6, 24); const y = r.int(8, 36); const d = r.int(2, 5); return [x, y, d, y - d - (d * y) / x]; }, ([x, y, , v]) => x !== y && Number.isInteger(v) && v >= 2);
    return { q: T`Bir işi Ali $${a}$, Burak $${b}$ günde tek başına bitiriyor. Birlikte $${k}$ gün çalıştıktan sonra Ali ayrılıyor. İşin tamamı, başlangıçtan itibaren kaç günde biter?`,
      val: val + k, wrong: [val, b - k, val + k + 1, val + k - 1, val + 2 * k], why: T`$${k}\left(\frac1{${a}}+\frac1{${b}}\right)+\frac{t}{${b}}=1\Rightarrow t=${val}$; toplam $${k}+${val}$ gün.`,
      ok: () => near(k / a + (k + val) / b, 1) };
  }),
  tyt('mat.problem', 3, (r) => {
    const [V, x, p, val] = until(() => { const v = r.pick([10, 20, 40, 50, 60, 80, 100]); const y = v / r.pick([2, 4, 5, 10]); const w = r.int(4, 20) * 5; return [v, y, w, w * (1 - y / v) ** 2]; }, (v) => Number.isInteger(v[3]) && Number.isInteger(v[1]));
    return { q: T`$${V}$ litrelik bir depo, alkol oranı %$${p}$ olan karışımla doludur. Depodan $${x}$ litre alınıp yerine su konuyor ve bu işlem bir kez daha yapılıyor. Son durumda alkol oranı yüzde kaçtır?`,
      val, wrong: [p * (1 - (2 * x) / V), p * (1 - x / V), val + 2, val / 2, val + 5].filter((v) => v > 0), why: T`Her işlemde alkolün $\frac{${V - x}}{${V}}$ kadarı kalır: $${p}\cdot\left(\frac{${V - x}}{${V}}\right)^2$.`,
      ok: () => { let al = (V * p) / 100; al -= (al / V) * x; al -= (al / V) * x; return near((al / V) * 100, val); } };
  }),
  tyt('mat.problem', 3, (r) => {
    const [t1, t2, v1, v2] = until(() => { const v = [r.pick([1, 4, 9, 16]), r.pick([1, 4, 9, 16]), r.int(4, 12) * 10]; return [...v, v[2] * Math.sqrt(v[0] / v[1])]; }, (v) => v[0] !== v[1] && Number.isInteger(v[3]) && v[3] >= 20 && v[3] <= 150);
    return { q: `A ve B kentlerinden aynı anda birbirine doğru yola çıkan iki araç karşılaştıktan sonra birincisi ${t1} saatte B'ye, ikincisi ${t2} saatte A'ya varıyor. Birinci aracın hızı ${v1} km/sa olduğuna göre ikincinin hızı kaç km/sa'tir?`,
      val: v2, wrong: [(v1 * t1) / t2, (v1 * t2) / t1, v2 + 10, v2 - 10, v1 + 10].filter(Number.isInteger), why: T`Karşılaşma $t$ saat sonra olsun: $${t1}v_1=v_2t$ ve $${t2}v_2=v_1t$. Bölünce $\left(\frac{v_2}{v_1}\right)^2=\frac{${t1}}{${t2}}$.`,
      ok: () => { const t = (v1 * t1) / v2; return near(v2 * t2, v1 * t); } };
  }),
  tyt('mat.problem', 3, (r) => {
    const d = r.int(3, 14); const b = d + r.int(3, 14); const [x, y] = [b - d, b + 2 * d];
    return { q: `Ali, Berk'in bugünkü yaşındayken Berk ${x} yaşındaydı. Berk, Ali'nin bugünkü yaşına geldiğinde Ali ${y} yaşında olacak. Ali bugün kaç yaşındadır?`,
      val: b + d, wrong: [b, y - x, b + d + 1, b + d - 2, (x + y) / 2].filter(Number.isInteger), why: T`Yaş farkı $d$ ise $${x}$, Berk, Ali, $${y}$ eşit aralıklıdır: $3d=${y - x}$, $d=${d}$.`,
      ok: () => b - d === x && b + d + d === y };
  }),
  tyt('mat.problem', 2, (r) => {
    const [p, k, z, val] = until(() => { const v = [r.int(2, 8) * 10, r.int(2, 12) * 5, r.int(1, 8) * 5]; return [...v, (v[0] * v[1] - (100 - v[0]) * v[2]) / 100]; }, (v) => Number.isInteger(v[3]) && v[3] > 0);
    return { q: T`Bir satıcı malının %$${p}$'${[20, 50, 70, 80].includes(p) ? 'sini' : 'ını'} %$${k}$ kârla, kalanını %$${z}$ zararla satıyor. Satıcının tüm satıştaki kârı yüzde kaçtır?`.replace(/'(sini|ını)/, ' kadarını'),
      val, wrong: [k - z, (k - z) / 2, val + 2, val + 5, val - 1].filter((v) => Number.isInteger(v) && v > 0), why: T`Maliyet 100 birim olsun: $\frac{${p}\cdot${k}-${100 - p}\cdot${z}}{100}$.`,
      ok: () => near(p * (1 + k / 100) + (100 - p) * (1 - z / 100) - 100, val) };
  }),
  tyt('mat.kume', 3, (r) => {
    const t = r.int(2, 7); const [ab, ac, bc, a, b, c] = brute(1, 6).map(() => r.int(1, 9)); const two = ab + ac + bc; const [A, B, C] = [a + ab + ac + t, b + ab + bc + t, c + ac + bc + t]; const N = a + b + c + two + t;
    return { q: `Herkesin İngilizce, Almanca ve Fransızca dillerinden en az birini bildiği ${N} kişilik grupta ${A} kişi İngilizce, ${B} kişi Almanca, ${C} kişi Fransızca biliyor. Bu dillerden yalnız ikisini bilen ${two} kişi olduğuna göre üçünü de bilen kaç kişi vardır?`,
      val: t, wrong: [t + 1, t + 2, A + B + C - N, t + 3, t - 1], why: T`$${A}+${B}+${C}=${A + B + C}$ toplamında yalnız iki dil bilenler 2, üç dil bilenler 3 kez sayılır: $${N}+${two}+2x=${A + B + C}$.`,
      ok: () => N + two + 2 * t === A + B + C };
  }),
  tyt('mat.sayma', 2, (r) => {
    const n = r.int(3, 8); const m = r.int(3, 8); const val = choose(n + m, 3) - choose(n, 3) - choose(m, 3);
    return { q: T`$d_1\parallel d_2$ olmak üzere $d_1$ üzerinde $${n}$, $d_2$ üzerinde $${m}$ nokta işaretleniyor. Köşeleri bu noktalardan seçilen kaç üçgen çizilebilir?`,
      val, wrong: [choose(n + m, 3), choose(n, 2) * m, n * m, val + n, val - m], why: T`$\binom{${n}}{2}\cdot${m}+${n}\cdot\binom{${m}}{2}$; aynı doğru üzerindeki üç nokta üçgen oluşturmaz.`,
      ok: () => choose(n, 2) * m + n * choose(m, 2) === val };
  }),
  tyt('mat.sayma', 3, (r) => {
    const n = r.int(5, 8); const d = r.pick([3, 4]); const [name, good] = r.pick([['çift', [0, 2, 4, 6, 8]], ['tek', [1, 3, 5, 7]], ['5 ile tam bölünebilen', [0, 5]]]); const P = (a, b) => brute(0, b - 1).reduce((x, i) => x * (a - i), 1);
    const ends = good.filter((x) => x <= n); const val = ends.reduce((s, x) => s + (x === 0 ? P(n, d - 1) : (n - 1) * P(n - 1, d - 2)), 0);
    return { q: T`$\{0,1,2,\dots,${n}\}$ kümesinin elemanlarıyla rakamları farklı, ${d === 3 ? 'üç' : 'dört'} basamaklı ${name} kaç doğal sayı yazılabilir?`,
      val, wrong: [ends.length * P(n, d - 1), val + n, val - n, ends.length * (n - 1) * P(n - 1, d - 2), n * P(n, d - 1)], why: `Önce birler basamağı (${ends.join(', ')}) seçilir. Birler 0 ise ve değilse durumları ayrı sayılır, çünkü sayı 0 ile başlayamaz.`,
      ok: () => brute(10 ** (d - 1), 10 ** d - 1).filter((x) => { const s = String(x); return new Set(s).size === d && [...s].every((c) => +c <= n) && good.includes(x % 10); }).length === val };
  }),
  tyt('mat.olasilik', 2, (r) => {
    const [a, b, c] = [r.int(2, 6), r.int(2, 6), r.int(1, 5)]; const all = choose(a + b + c, 3);
    return { q: T`Bir torbada $${a}$ kırmızı, $${b}$ mavi, $${c}$ sarı top var. Aynı anda çekilen 3 topun üçünün de farklı renkte olma olasılığı kaçtır?`,
      val: [a * b * c, all], prob: true, wrong: [[a * b * c, (a + b + c) ** 3], [a * b * c, all * 2], [a * b * c + 1, all], [1, 3], [3, a + b + c]], why: T`$\dfrac{${a}\cdot${b}\cdot${c}}{\binom{${a + b + c}}{3}}=\dfrac{${a * b * c}}{${all}}$.`,
      ok: () => { const n = a + b + c; return near((6 * a * b * c) / (n * (n - 1) * (n - 2)), (a * b * c) / all); } };
  }),
  tyt('mat.fonksiyon', 2, (r) => {
    const a = r.pick([2, 3, 4]); const b = r.pick([-3, -1, 1, 5]); const c = r.pick([2, 3, 5]); const d = r.pick([-4, -3, -2, -1, 1, 2, 4, 6]); const t = r.int(1, 5); const v = c * t + d;
    return { q: T`$f(${a}x${signed(b)})=${c}x${signed(d)}$ olduğuna göre $f^{-1}(${v})$ kaçtır?`,
      val: a * t + b, any: true, wrong: [t, v, c * t + b, a * t - b, a * v + b], why: T`$${c}x${signed(d)}=${v}\Rightarrow x=${t}$. O hâlde $f(${a * t + b})=${v}$.`,
      ok: () => { const f = (y) => c * ((y - b) / a) + d; return near(f(a * t + b), v); } };
  }),
  tyt('mat.fonksiyon', 2, (r) => {
    const a = r.pick([-3, -2, -1, 1, 2, 3, 4]); const b = r.int(-5, 6); const c = r.int(-6, 9); const k = r.int(-3, 6); const F = (x) => x * x + b * x + c; const val = F(k - a);
    return { q: T`$g(x)=x${signed(a)}$ ve $(f\circ g)(x)=${poly([1, b, c])}$ olduğuna göre $f(${k})$ kaçtır?`,
      val, any: true, wrong: [F(k), F(k + a), val + a, val - 2, F(k) + a], why: T`$g(x)=${k}\Rightarrow x=${k - a}$. $f(${k})=(f\circ g)(${k - a})$.`,
      ok: () => { const f = (y) => (y - a) ** 2 + b * (y - a) + c; return f(k) === val; } };
  }),
  tyt('mat.problem', 3, (r) => {
    const [n, m, k, val] = until(() => { const v = [r.int(6, 15), r.int(40, 80), r.int(35, 85)]; return [...v, (v[0] * v[1] - (v[0] - 2) * v[2]) / 2]; }, (v) => Number.isInteger(v[3]) && v[3] > 10 && v[3] < 100 && v[3] !== v[1]);
    return { q: `${n} sınavın ortalaması ${m}'dir. Bu sınavlardan ikisi çıkarılınca kalanların ortalaması ${k} oluyor. Çıkarılan iki sınavın ortalaması kaçtır?`.replace(/'dir/, ' olarak hesaplanıyor'),
      val, wrong: [2 * m - k, (m + k) / 2, val + 2, val - 2, 2 * val].filter(Number.isInteger), why: T`$\frac{${n}\cdot${m}-${n - 2}\cdot${k}}{2}=\frac{${n * m - (n - 2) * k}}{2}$.`,
      ok: () => near(((n - 2) * k + 2 * val) / n, m) };
  }),
];

export const TYT_GEOMETRY = [
  tyt('geo.ucgen', 2, (r) => {
    const [m, n] = until(() => [r.int(1, 4), r.int(1, 5)], ([x, y]) => gcd(x, y) === 1); const s = r.int(1, 4); const S = m * m * s; const val = ((m + n) ** 2 - m * m) * s;
    return { q: T`$ABC$ üçgeninde $D\in[AB]$, $E\in[AC]$, $DE\parallel BC$ ve $\frac{|AD|}{|DB|}=\frac{${m}}{${n}}$. $ADE$ üçgeninin alanı $${S}$ ise $DBCE$ dörtgeninin alanı kaçtır?`,
      val, wrong: [(m + n) ** 2 * s, n * n * s, val + S, val - s, val + 2 * s, n * S], why: T`Benzerlik oranı $\frac{${m}}{${m + n}}$, alan oranı karesi. Büyük üçgen $${(m + n) ** 2 * s}$.`,
      ok: () => near(S / (S + val), (m / (m + n)) ** 2) };
  }),
  tyt('geo.cokgen', 3, (r) => {
    const [a, b, x] = until(() => { const v = [r.int(4, 60), r.int(2, 40)]; return [...v, (v[0] ** 2 + v[1] ** 2) / (2 * v[0])]; }, (v) => v[1] < v[0] && Number.isInteger(v[2]));
    return { q: T`Kenarları $|AB|=${a}$ ve $|BC|=${b}$ olan $ABCD$ dikdörtgeni biçimindeki kâğıt, $A$ köşesi $C$ köşesinin üstüne gelecek şekilde katlanıyor. Kat çizgisi $[AB]$ kenarını $E$ noktasında kestiğine göre $|AE|$ kaçtır?`,
      val: x, wrong: [a - x, a / 2, x + 1, x - 1, b, x + 2], why: T`Katlamada $|AE|=|EC|=x$. $EBC$ dik üçgeninde $x^2=(${a}-x)^2+${b}^2$.`,
      ok: () => near(Math.hypot(a - x, b), x) };
  }),
  tyt('geo.ucgen', 2, (r) => {
    const [p, k, h] = until(() => { const v = [r.int(1, 27), r.int(2, 36)]; return [...v, Math.sqrt(v[0] * v[1])]; }, (v) => v[0] < v[1] && Number.isInteger(v[2]) && (v[2] * (v[0] + v[1])) % 2 === 0); const val = (h * (p + k)) / 2;
    return { q: T`$ABC$ üçgeninde $m(\widehat{A})=90^\circ$, $[AH]\perp[BC]$, $|BH|=${p}$ ve $|HC|=${k}$ olduğuna göre üçgenin alanı kaçtır?`,
      val, wrong: [h * (p + k), (p * k) / 2, val + h, val - p, h * k].filter(Number.isInteger), why: T`Öklid: $|AH|^2=${p}\cdot${k}$, $|AH|=${h}$. Alan $\frac{${p + k}\cdot${h}}{2}$.`,
      ok: () => near(Math.sqrt(p * (p + k)) * Math.sqrt(k * (p + k)) / 2, val) };
  }),
  tyt('geo.ucgen', 3, (r) => {
    const [L, x, y, d] = until(() => { const v = [r.int(5, 26), r.int(1, 20), r.int(2, 24)]; return [...v, Math.sqrt(v[0] ** 2 - v[1] * v[2])]; }, (v) => v[1] < v[2] && v[1] + v[2] < 2 * v[0] && Number.isInteger(v[3]));
    return { q: T`$|AB|=|AC|=${L}$ olan ikizkenar üçgende $D\in[BC]$, $|BD|=${x}$ ve $|DC|=${y}$ olduğuna göre $|AD|$ kaçtır?`,
      val: d, wrong: [d + 1, d - 1, d + 2, L - x, L - 1], why: T`Tabana yükseklik inip iki kez Pisagor yazılırsa $|AD|^2=${L}^2-${x}\cdot${y}=${d * d}$.`,
      ok: () => { const half = (x + y) / 2; return near(Math.sqrt(L * L - half * half + (half - x) ** 2), d); } };
  }),
  tyt('geo.cember', 3, (r) => {
    const [m, n] = until(() => [r.int(2, 6), r.int(1, 5)], ([a, b]) => b < a); const s = r.int(1, 4); const [R, q] = [m * m * s, n * n * s]; const val = 2 * m * n * s;
    return { q: T`Yarıçapları $${R}$ ve $${q}$ olan iki çember dıştan teğettir. Bu çemberlerin ortak dış teğetinin değme noktaları arasındaki uzaklık kaçtır?`,
      val, wrong: [R + q, R - q, m * n * s, val + 2, val + s], why: T`Merkezler arası $${R + q}$, yarıçap farkı $${R - q}$: $\sqrt{${R + q}^2-${R - q}^2}=2\sqrt{${R}\cdot${q}}$.`,
      ok: () => near(Math.sqrt((R + q) ** 2 - (R - q) ** 2), val) };
  }),
  tyt('geo.cember', 3, (r) => {
    const k = r.int(2, 26); const fmt = (v) => T`$${v}\pi$`;
    return { q: T`Aynı merkezli iki çemberden büyüğünün $${2 * k}$ birim uzunluğundaki bir kirişi küçük çembere teğettir. İki çember arasında kalan halkanın alanı kaç birimkaredir?`,
      val: k * k, fmt, wrong: [4 * k * k, 2 * k * k, 2 * k, k * k + k, k * k - k], why: T`$R^2-r^2=${k}^2$ (Pisagor). Halkanın alanı $\pi(R^2-r^2)$, yarıçapları bilmek gerekmez.`,
      ok: () => near((Math.hypot(7, k) ** 2 - 49), k * k) };
  }),
  tyt('geo.kati', 3, (r) => {
    const [a, b, c, val] = until(() => { const v = [r.int(1, 12), r.int(1, 14), r.int(3, 28)]; return [...v, Math.sqrt(v[2] ** 2 + (v[0] + v[1]) ** 2)]; }, (v) => v[0] < v[1] && v[1] < v[2] && Number.isInteger(v[3]));
    return { q: T`Ayrıtları $${a}$, $${b}$ ve $${c}$ birim olan dikdörtgenler prizmasının yüzeyinde yürüyen bir karınca, bir köşeden cisim köşegeninin diğer ucundaki köşeye en az kaç birim yol alarak gider?`,
      val, wrong: [a + b + c, val + 1, val + 2, val - 1, c + b], why: T`Açınımda en kısa yol $\sqrt{${c}^2+(${a}+${b})^2}$: en uzun ayrıt tek başına kalır.`,
      ok: () => near(Math.min(Math.hypot(c, a + b), Math.hypot(a, b + c), Math.hypot(b, a + c)), val) };
  }),
  tyt('geo.kati', 3, (r) => {
    const [x, y, z] = r.pick([...TRIPLES, ...TRIPLES.map(([a, b, c]) => [b, a, c])]); const k = r.int(1, 3); const [R, h, l] = [x * k, y * k, z * k];
    return { q: T`Taban yarıçapı $${R}$ cm, yüksekliği $${h}$ cm olan dik koninin içine yerleştirilebilecek en büyük kürenin yarıçapı kaç cm'dir?`,
      val: [R * h, R + l], wrong: [[R, 2], [h, 3], [R * h, h + l], [R * h, 2 * l], [R * h + R, R + l]], why: T`Eksen kesitindeki üçgenin iç teğet çemberi: $r=\frac{\text{alan}}{\text{yarı çevre}}=\frac{${R}\cdot${h}}{${R}+${l}}$.`,
      ok: () => { const q = (R * h) / (R + l); return near(q / (h - q), R / l); } };
  }),
  tyt('geo.ucgen', 3, (r) => {
    const [x, y, z] = r.pick(TRIPLES); const k = r.int(1, 4); const [a, b, c] = [x * k, y * k, z * k]; const q = (a + b - c) / 2;
    return { q: T`Hipotenüsü $${c}$ birim, iç teğet çemberinin yarıçapı $${q}$ birim olan dik üçgenin alanı kaç birimkaredir?`,
      val: (a * b) / 2, wrong: [a * b, c * q, (c * c) / 4, (a * b) / 2 + q, (a * b) / 2 - q].filter(Number.isInteger), why: T`Dik kenarlar toplamı $c+2r=${a + b}$, yarı çevre $${(a + b + c) / 2}$. Alan $=u\cdot r$.`,
      ok: () => near(((a + b + c) / 2) * q, (a * b) / 2) };
  }),
  tyt('geo.cokgen', 2, (r) => {
    const [n, m] = until(() => [r.pick([3, 4, 5, 6, 8, 9, 10, 12]), r.pick([4, 5, 6, 8, 9, 10, 12, 15])], ([a, b]) => a < b && 360 / a + 360 / b < 180); const val = 360 / n + 360 / m; const deg = (v) => T`$${tr(v)}^\circ$`;
    const name = { 3: 'eşkenar üçgen', 4: 'kare' }[n] ?? `düzgün ${n}-gen`;
    return { q: `Bir ${name} ile düzgün ${m}-genin birer kenarı çakışık, kendileri bu kenarın farklı taraflarındadır. Çakışık kenarın bir ucundan çıkan diğer iki kenar arasında, çokgenlerin dışında kalan açı kaç derecedir?`,
      val, fmt: deg, wrong: [180 - val, 360 - val, val + 12, val - 6, 360 / n, 360 / m].filter((v) => v > 0), why: T`$360^\circ-(${tr(180 - 360 / n)}^\circ+${tr(180 - 360 / m)}^\circ)$, yani dış açıların toplamı.`,
      ok: () => near(360 - ((n - 2) * 180) / n - ((m - 2) * 180) / m, val) };
  }),
  tyt('geo.analitik', 2, (r) => {
    const [a, b, k] = [r.int(1, 7), r.int(1, 7), r.int(1, 4)]; const c = a * b * k; const val = (b * k * a * k) / 2;
    return { q: T`$${term(a, 'x', true)}${term(b, 'y')}=${c}$ doğrusunun koordinat eksenleriyle oluşturduğu üçgenin alanı, $${term(a, 'x', true)}${term(b, 'y')}=${2 * c}$ doğrusunun eksenlerle oluşturduğu üçgenin alanından kaç birimkare küçüktür?`,
      val: 3 * val, wrong: [val, 2 * val, 4 * val, 3 * val + 1, 3 * val + 3], why: T`Eksenleri $(${b * k},0)$ ve $(0,${a * k})$ noktalarında keser, alan $${tr(val)}$. İkinci doğruda uzunluklar 2, alan 4 kat olur.`,
      ok: () => near(((2 * c) / a) * ((2 * c) / b) / 2 - ((c / a) * (c / b)) / 2, 3 * val) };
  }),
];
