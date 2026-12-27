// Sitenin bütün şakaları. Yeni espri eklemek için ilgili listeye satır eklemek yeterli.
// Kural: dalga geçilen şey soru, şık, kantin ya da canavar olur; kimsenin neti değil.

export const pickLine = (lines, key) => {
  const text = String(key);
  const sum = [...text].reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) >>> 0, 7);
  return lines[sum % lines.length];
};

export const RIGHT = [
  'Şık değil, şıkır şıkır doğru.',
  'Soru seni görünce kendini çözdü.',
  'ÖSYM bu soruyu iptal etmeyi düşünüyor.',
  'Kantinci duydu, tost ısmarlıyor.',
  'Bunu çözen bunu da çözer: sıradaki.',
  'Soru şu an terapide.',
  'Hocan görse gözü dolar.',
  'Optik formun gurur duyuyor.',
];
export const WRONG = [
  'İki şık arasında kaldın, ikisi de değildi.',
  'Bu soru bayram ziyaretine de gelir, çöz kurtul.',
  'Cevabı değiştirmeseydin… klasik.',
  'Çeldirici işini yaptı, maaşını hak etti.',
  'Hata yapmadın, soru bankasına bağış yaptın.',
  'Kurşun kalem bile inanmadı.',
  'Bugün burada düş, haziranda düşme.',
  'Şu an yanlış, 19 Haziran’da doğru.',
];
export const TIMEOUT = [
  'Süre bitti. Soru seni bekledi, sen onu bekledin.',
  'Doksan saniye geçti, çay demlendi.',
  'Turlama tekniği diye bir şey vardı hani…',
];

export const quizVerdict = (right) => [
  'Sıfır çekmek de yetenek: hepsinden kaçmayı bildin.',
  'Bir doğru bir doğrudur. Paragraf gibi düşün: ana fikir umut.',
  'Isınma turu diyelim, kimse duymasın.',
  'Üç doğru. Beşiktaş vapuru gibi: yavaş ama gidiyor.',
  'Dört. Bir yanlış daha olsa bir doğruyu götürecekti.',
  'Tam ortadasın. Kantin sırasında da hep oradasın.',
  'Altı! Çeldiriciler seni tanımaya başladı.',
  'Yedi doğru, sağlam. Şımarma.',
  'Sekiz! Odadakiler sessizce mat çözmeye başladı.',
  'Dokuz. O bir taneyi gece yatarken düşüneceksin.',
  '10’da 10. Kopya ihtimaline karşı yastığının altı aranacak.',
][right];

export const boltVerdict = (score) => {
  if (score >= 100) return 'Parmakların fizik kurallarını ihlal etti.';
  if (score >= 60) return 'Hızlısın. Yemekhane sırasındaki kadar değil ama hızlısın.';
  if (score >= 30) return 'Fena değil, parmaklar ısınıyor.';
  return 'Hız felakettir demişler, haklılarmış.';
};

const DAILY_BOSSES = [
  ['Integralus Rex', 'Alanını hesaplayamadığını yer.'],
  ['Kont Çeldirici', 'B şıkkını senin için parlattı.'],
  ['Öncüllü Soru Hacı', 'I, II ve III. Hepsi yalan.'],
  ['Sürtünmeli Yüzey Sürmeli', 'İhmal edilmeyi hiç sevmez.'],
  ['Baron Kök Dışı', 'Eşleniği olmadan sokağa çıkmaz.'],
  ['Mol Kaptan', '6,02 × 10²³ tane sorunu var.'],
  ['Dayı Diskriminant', 'Sıfırdan küçük görürse kök vermez.'],
  ['Genotip Gülizar', 'Dışarıdan sakin, içeriden heterozigot.'],
  ['Paralelkenar Pala', 'Karşılıklı kenarları eşit, niyeti kötü.'],
  ['Logaritma Lokman', 'Tabanı bilinmiyor, tavanı hiç.'],
];
const WEEKLY_BEASTS = [
  ['Uyku Ejderi', 'Bir etüt boyunca esnetir.'],
  ['Telefonzilla', '“Beş dakika bakacağım” diyenleri yutar.'],
  ['Yarın Başlarım Devi', 'Bugüne kadar hiç yenilmedi. Yarın bakarız.'],
  ['Paragraf Kurdu', 'Üç satırlık soru, bir sayfalık metin.'],
  ['Kantin Sırası Canavarı', 'Teneffüsün tamamını tek lokmada yer.'],
  ['Deneme Sonrası Karabasan', '“Şunu da yapsaydım” diye fısıldar.'],
  ['Sarmal Tekrar Yılanı', 'Geçen haftaki konuyu unuttuğunu biliyor.'],
  ['Çalar Saat Titanı', '06.30’da gelir, ertelenmez.'],
];
export const dailyBossOf = (day) => pickLine(DAILY_BOSSES, day);
export const weeklyBeastOf = (seasonWeek) => WEEKLY_BEASTS[seasonWeek % WEEKLY_BEASTS.length];

export const CAMPS = [
  [0, 'Yurt Kantini'], [1000, 'Etüt Odası Kampı'], [2000, 'Paragraf Yaylası'], [3000, 'Kararsız Şıklar Geçidi'],
  [4000, 'Türev Yamacı'], [5000, 'Mol Çukuru'], [6000, 'Optik Form Buzulu'], [7000, 'Sarmal Tekrar Sırtı'],
  [8000, 'Oksijensiz Deneme Kampı'], [9000, 'Son Bir Net Sırtı'], [10000, '10K Zirvesi'],
];
export const campOf = (altitude) => CAMPS.filter(([m]) => m <= altitude).at(-1)[1];

const TITLES = [
  'Uykulu Yolcu', 'Kantin Müdavimi', 'Çay Taşıyıcısı', 'Şık Eleyicisi', 'Etüt Bekçisi', 'Karalama Kâğıdı Ustası',
  'Çeldirici Avcısı', 'Süre Terbiyecisi', 'Paragraf Fısıldayanı', 'Net Mimarı', 'Türev Terbiyecisi', 'Deneme Gladyatörü',
  'Optik Form Ressamı', 'Soru Bankası Müdürü', 'Dağ Keçisi', 'ÖSYM’nin Kâbusu',
];
export const titleOf = (level) => TITLES[Math.min(TITLES.length - 1, Math.floor((level - 1) / 2))];

export const HOME_LINES = [
  'Dağ yerinde duruyor, sen de duruyorsun. Biriniz kımıldasın.',
  'Bugünün sorusu: çay mı önce, kapışma mı?',
  'Bir arkadaşın şu an çalışıyor olabilir. Uykun kaçsın diye söyledik.',
  '10 soru, 10 dakika. Kantin sırası daha uzun.',
  'Çantan ağır ama umudun hafif, tırmanmaya uygunsun.',
  'Motivasyon sözü arıyorsan: hadi.',
  'Zirvede priz var. Şarjın bitmeden çık.',
];
export const DONE_LINES = [
  'Bugünlük tamam. Şimdi asıl kitaplara dön, dağ kaçmaz.',
  'Her şeyi bitirdin. Burada oyalanma, bizi de yakarsın.',
  'Günlük görevler bitti. Uyku da netten sayılır.',
];

/** Hazır laf atmalar. Kayıtta yalnız sıra numarası tutulur: sona ekle, araya sokma. */
export const CHEERS = [
  'Helal be, iyi tırmandın!',
  'Dağ kaçıyor, sen esniyorsun.',
  'Yukarıdan selamlar, manzara güzel.',
  'Çayı demle, geliyorum.',
  'Tuzağıma düştün, afiyet olsun.',
  'Senin seviyene halat uzattım, tutun.',
  'Bu tempoyla beni ancak rüyanda geçersin.',
  'Gel birlikte çözelim şu konuyu.',
  'Kapışmayı unuttun, dağ küstü.',
  'Bugün ben ısmarlıyorum, yarın sen.',
];

export const EXAM_LINES = {
  first: 'Bayrağı dikti. Çay ısmarlaması beklenir.',
  up: 'Eski ortalamasını merdiven yapıp çıkmış.',
  guess: 'Netini rüyasında görmüş olabilir.',
};
export const EMPTY = {
  exams: 'Henüz deneme yok. Dağın bu yüzü çok sessiz.',
  duels: 'Ortada tuzak yok. Fazla huzurlu, şüpheli.',
  cheers: 'Kimse kimseye laf atmamış. Yurtta elektrik mi kesik?',
  analysis: 'Analiz edecek bir şey yok. Şimdilik kusursuz görünüyorsun, tadını çıkar.',
};
