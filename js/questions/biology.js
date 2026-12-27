// Biyoloji hesap soruları. "ok" cevabı ikinci bir yoldan doğrular.
import { near, until, brute } from './build.js';

const T = String.raw;
const GENES = ['A', 'B', 'D', 'E'];
const CROSSES = ['Hh|Hh', 'Hh|hh', 'HH|Hh', 'hh|Hh', 'Hh|HH'];
const showPair = (g, type) => [...type].map((c) => (c === 'H' ? g : g.toLowerCase())).join('');
/** Çaprazlamada istenen fenotipin [kaç, dörtte] olasılığı */
const share = (cross, recessive) => { const [x, y] = cross.split('|'); return [...x].flatMap((a) => [...y].map((b) => (a + b).includes('H'))).filter((dominant) => dominant !== recessive).length; };
const ODDS = [[1, 16], [3, 16], [9, 16], [1, 8], [3, 8], [1, 4], [9, 32], [3, 32], [27, 64], [3, 64]];

export const BIOLOGY = [
  { exam: 'TYT', topic: 'bio.kalitim', diff: 3, make(r) {
    const count = r.pick([3, 4]); const [pairs, recessive] = until(() => [brute(1, count).map(() => r.pick(CROSSES)), brute(1, count).map(() => r.int(0, 1) === 1)], ([p, z]) => p.every((x, i) => share(x, z[i]) > 0) && p.filter((x, i) => share(x, z[i]) < 4).length >= 2);
    const parent = (k) => pairs.map((p, i) => showPair(GENES[i], p.split('|')[k])).join(''); const child = recessive.map((x, i) => (x ? GENES[i].toLowerCase() : GENES[i])).join('');
    const hits = pairs.map((p, i) => share(p, recessive[i])); const val = [hits.reduce((a, b) => a * b, 1), 4 ** count];
    return { q: `Genler bağımsız olduğuna göre ${parent(0)} × ${parent(1)} çaprazlamasından ${child} fenotipli bir bireyin oluşma olasılığı kaçtır?`, val, prob: true, wrong: ODDS,
      why: T`Her karakteri ayrı hesapla, sonra çarp: $${hits.map((n) => T`\frac{${n}}{4}`).join(T`\cdot`)}$.`,
      ok: () => { const kids = pairs.reduce((all, p) => { const [x, y] = p.split('|'); return all.flatMap((k) => [...x].flatMap((a) => [...y].map((b) => [...k, a !== 'H' && b !== 'H']))); }, [[]]); return near(kids.filter((k) => k.every((v, i) => v === recessive[i])).length / kids.length, val[0] / val[1]); } };
  } },
  { exam: 'TYT', topic: 'bio.kalitim', diff: 3, make(r) {
    const groups = [['A', 'A0'], ['B', 'B0'], ['AB', 'AB'], ['0', '00']]; const phen = (g) => { const s = new Set([...g].filter((c) => c !== '0')); return s.size === 0 ? '0' : [...s].sort().join(''); };
    const [x, y, want, odds] = until(() => { const a = r.pick(groups)[1]; const b = r.pick(groups)[1]; const w = r.pick(['0', 'A', 'B', 'AB']); return [a, b, w, [...a].flatMap((p) => [...b].map((q) => phen(p + q))).filter((g) => g === w).length]; }, (q) => q[3] > 0 && q[3] < 4);
    const [neg, sex] = [r.pick([true, false]), r.pick(['kız', 'erkek'])]; const name = (g) => (g.includes('0') && g !== '00' ? `heterozigot ${g[0]}` : g === '00' ? '0' : 'AB'); const rh = neg ? 1 : 3;
    return { q: `Kan grupları ${name(x)} ve ${name(y)} olan, ikisi de Rh faktörü bakımından heterozigot (Rr) anne babanın ${want} Rh${neg ? '(−)' : '(+)'} kan gruplu bir ${sex} çocuğunun olma olasılığı kaçtır?`, val: [odds * rh, 32], prob: true, wrong: [[odds * rh, 16], [odds * (4 - rh), 32], [odds, 4], [rh, 32], [odds, 8], [1, 2]],
      why: T`$\frac{${odds}}{4}$ (${want} grubu) $\cdot\frac{${rh}}{4}$ (Rh) $\cdot\frac12$ (cinsiyet).`, ok: () => { const all = [...x].flatMap((a) => [...y].flatMap((b) => ['RR', 'Rr', 'rR', 'rr'].flatMap((g) => ['kız', 'erkek'].map((s) => phen(a + b) === want && (g === 'rr') === neg && s === sex)))); return near(all.filter(Boolean).length / all.length, (odds * rh) / 32); } };
  } },
  { exam: 'TYT', topic: 'bio.kalitim', diff: 3, make(r) {
    const mothers = { 'taşıyıcı': 'Xx', 'renk körü': 'xx' }; const [m, f, skin, sex, blind, white] = until(() => [r.pick(Object.keys(mothers)), r.pick(['sağlam', 'renk körü']), r.pick(['Hh|Hh', 'Hh|hh']), r.pick(['kız', 'erkek']), r.pick([true, false]), r.pick([true, false])], (q) => { const g = [...mothers[q[0]]].map((c) => (q[3] === 'kız' ? c + (q[1] === 'sağlam' ? 'X' : 'x') : c)); return g.some((c) => !c.includes('X') === q[4]); });
    const eggs = [...mothers[m]]; const hit = eggs.filter((c) => (sex === 'kız' ? !(c + (f === 'sağlam' ? 'X' : 'x')).includes('X') : c === 'x') === blind).length; const w = share(skin, white); const val = [hit * w, 16]; const skinText = skin === 'Hh|Hh' ? 'ikisi de albinizm taşıyıcısı' : 'anne albinizm taşıyıcısı, baba albino';
    return { q: `Anne ${m}, baba renk görme bakımından ${f}; ayrıca ${skinText}. Bu çiftin ${blind ? 'renk körü' : 'renkleri normal gören'} ve ${white ? 'albino' : 'albino olmayan'} bir ${sex} çocuğunun olma olasılığı kaçtır? (Renk körlüğü X'e bağlı çekinik, albinizm otozomal çekiniktir.)`.replace('Anne taşıyıcı', 'Anne renk körlüğü taşıyıcısı'), val, prob: true, wrong: [[hit * w, 8], [w, 4], [hit, 4], [hit * (4 - w), 16], [1, 16], [3, 16], [1, 32], [3, 32]],
      why: T`${sex === 'kız' ? 'Kız' : 'Erkek'} ve istenen görme durumu $\frac{${hit}}{4}$, deri durumu $\frac{${w}}{4}$. Bağımsız oldukları için çarpılır.`,
      ok: () => { const sperms = [f === 'sağlam' ? 'X' : 'x', 'Y']; const [p, q] = skin.split('|'); const all = eggs.flatMap((e) => sperms.flatMap((s) => [...p].flatMap((a) => [...q].map((b) => (s === 'Y') === (sex === 'erkek') && !(e + s).includes('X') === blind && !(a + b).includes('H') === white)))); return near(all.filter(Boolean).length / all.length, val[0] / val[1]); } };
  } },
  { exam: 'AYT', topic: 'bio.gen', diff: 3, make(r) {
    const n = 100 * r.int(5, 40); const a = 50 * r.int(1, n / 50 - 1); const g = n - a; const bonds = 2 * a + 3 * g;
    return { q: `Toplam ${2 * n} nükleotit içeren çift zincirli bir DNA molekülünde ${bonds} hidrojen bağı bulunuyor. Bu moleküldeki adenin sayısı kaçtır?`, val: a, wrong: [g, 2 * a, a / 2, a + 100, a + 50, 2 * g].filter(Number.isInteger), why: `${n} çift vardır: A + G = ${n} ve 2A + 3G = ${bonds}. Buradan G = ${g}, A = ${a}.`, ok: () => 3 * n - bonds === a };
  } },
  { exam: 'AYT', topic: 'bio.gen', diff: 3, make(r) {
    const chains = r.pick([1, 2, 3, 4]); const aa = 10 * r.int(4, 45); const nt = 3 * (aa + 1); const val = chains * (aa - 1);
    return { q: `Başlangıç ve bitiş kodonları dâhil ${nt} nükleotitlik kodlayan bölgeye sahip bir mRNA'dan sentezlenen polipeptitten ${chains} tane üretiliyor. Bu sırada toplam kaç peptit bağı kurulur? (Zincirden amino asit koparılmıyor.)`, val, wrong: [chains * aa, chains * (aa + 1), chains * nt, val + 2, chains * (aa - 2), val + 1], why: `${nt} / 3 = ${aa + 1} kodon. Bitiş kodonu amino asit getirmez: ${aa} amino asit, zincir başına ${aa - 1} bağ.`, ok: () => (nt - 3) / 3 - 1 === val / chains };
  } },
  { exam: 'AYT', topic: 'bio.enerji', diff: 3, make(r) {
    const [x, y] = [r.int(2, 20), r.int(2, 20)]; const [co2, ethanol] = [2 * x + 6 * y, 2 * x];
    return { q: `Bir maya kültüründe glikozların bir kısmı oksijenli solunumda, bir kısmı etil alkol fermantasyonunda kullanılıyor. Toplam ${co2} molekül CO₂ ve ${ethanol} molekül etil alkol oluştuğuna göre kaç glikoz oksijenli solunumda kullanılmıştır?`, val: y, wrong: [x, x + y, y + 1, y + 2, y - 1, 2 * y], why: `Fermantasyonda glikoz başına 2 CO₂ ve 2 etil alkol çıkar: ${x} glikoz. Kalan ${6 * y} CO₂, glikoz başına 6'dan gelir.`, ok: () => (co2 - ethanol) / 6 === y };
  } },
  { exam: 'TYT', topic: 'bio.bolunme', diff: 3, make(r) {
    const n = 2 * r.int(4, 30); const k = r.int(1, 4); const cells = 2 ** k * 4; const val = (cells * n) / 2;
    return { q: `2n = ${n} kromozomlu bir üreme ana hücresi art arda ${k} mitoz geçiriyor, oluşan hücrelerin tamamı mayoz bölünüyor. Oluşan hücrelerdeki toplam kromozom sayısı kaçtır? (Bütün hücreler canlı kalıyor.)`, val, wrong: [cells * n, val / 2, 2 ** k * n, n / 2, val + n, val - n], why: `${2 ** k} hücrenin her biri 4 hücre verir: ${cells} hücre, her birinde n = ${n / 2} kromozom.`, ok: () => val === 2 * n * 2 ** k };
  } },
];
