// Yıldırım turu: [ifade, doğru mu]. Kısa, tartışmasız ve tek bakışta okunur olmalı.
const T = String.raw;

export const STATEMENTS = [
  ['Mitokondri çift zarlı bir organeldir.', true], ['Ribozom zarlı bir organeldir.', false],
  ['Bakterilerin çekirdek zarı vardır.', false], ['Mantarlar heterotroftur.', true],
  ['İnsülin kan şekerini düşürür.', true], ['Glukagon kan şekerini düşürür.', false],
  ['Akciğer toplardamarı oksijence zengin kan taşır.', true], ['Aort sağ karıncıktan çıkar.', false],
  ['Mayoz sonunda 4 hücre oluşur.', true], ['Mitozda tetrat oluşur.', false],
  ['Krossing over kalıtsal çeşitliliği artırır.', true], ['RNA’da timin bulunur.', false],
  ['Glikoliz sitoplazmada gerçekleşir.', true], ['Fotosentezdeki oksijen CO₂’den gelir.', false],
  ['Ksilem su ve mineral taşır.', true], ['Floem ölü hücrelerden oluşur.', false],
  ['Enzimler aktivasyon enerjisini düşürür.', true], ['Bütün bakteriler parazittir.', false],
  ['Alyuvarlar olgunlaşınca çekirdeğini kaybeder (insan).', true], ['Akyuvarlar oksijen taşır.', false],
  ['Safra yağları kimyasal olarak sindirir.', false], ['Safra karaciğerde üretilir.', true],
  ['Protein sindirimi midede başlar.', true], ['Karbonhidrat sindirimi midede başlar.', false],
  ['AB kan grubu genel alıcıdır.', true], ['0 kan grubunun alyuvarında A antijeni vardır.', false],
  ['Refleksler yalnız beyinden yönetilir.', false], ['Beyincik dengeyi sağlar.', true],
  ['Kaslar kasılırken aktin iplikler kısalır.', false], ['D vitamini kalsiyum emilimine yardım eder.', true],
  ['Üreticiler besin zincirinin ilk basamağıdır.', true], ['Enerji besin zincirinde yukarı çıktıkça artar.', false],
  ['Yarasa bir memelidir.', true], ['Balina solungaç solunumu yapar.', false],
  ['Selüloz glikozlardan oluşur.', true], ['Kolesterol bir proteindir.', false],

  ['İzotop atomların proton sayıları eşittir.', true], ['İzotonların kütle numaraları eşittir.', false],
  ['Halojenler 7A grubundadır.', true], ['Soy gazlar kolay tepkime verir.', false],
  ['Aynı grupta aşağı inildikçe atom yarıçapı artar.', true], ['Flor en elektronegatif elementtir.', true],
  ['CO₂ polar bir moleküldür.', false], ['Su molekülü kırık doğru geometrisindedir.', true],
  ['pH’si 3 olan çözelti baziktir.', false], ['Asitler turnusolu kırmızıya çevirir.', true],
  ['25 °C’de pH + pOH = 14’tür.', true], ['HF kuvvetli bir asittir.', false],
  ['Katalizör denge sabitini değiştirir.', false], ['Ekzotermik tepkimede ısı açığa çıkar.', true],
  ['Anotta indirgenme gerçekleşir.', false], ['Katotta indirgenme gerçekleşir.', true],
  ['Metan bir alkandır.', true], ['Etin çift bağ içerir.', false],
  ['Benzen aromatik bir bileşiktir.', true], ['Alkoller –COOH grubu taşır.', false],
  ['1 mol gaz normal koşullarda 22,4 L’dir.', true], ['Homojen karışımlara çözelti denir.', true],
  ['Tuzlu su saf maddedir.', false], ['Süblimleşme katıdan gaza geçiştir.', true],
  ['Grafit elektriği iletir.', true], ['Elmas iyonik bağlıdır.', false],
  ['NaCl katı hâlde elektriği iyi iletir.', false], ['Sıcaklık arttıkça gazların sudaki çözünürlüğü azalır.', true],

  ['Hız vektörel bir büyüklüktür.', true], ['Kütle vektörel bir büyüklüktür.', false],
  ['Newton bir kuvvet birimidir.', true], ['Joule güç birimidir.', false],
  ['Boşlukta tüy ve taş aynı ivmeyle düşer.', true], ['Sabit hızlı cismin net kuvveti sıfırdan büyüktür.', false],
  ['Ses boşlukta yayılmaz.', true], ['Ses enine bir dalgadır (havada).', false],
  ['Işık bir elektromanyetik dalgadır.', true], ['Işık camda havadakinden hızlıdır.', false],
  ['Kırmızı ışığın dalga boyu mordan büyüktür.', true], ['Mor ışığın frekansı kırmızıdan küçüktür.', false],
  ['Çukur ayna gerçek görüntü oluşturabilir.', true], ['Tümsek ayna gerçek cisimden gerçek görüntü oluşturur.', false],
  ['Ampermetre devreye seri bağlanır.', true], ['Voltmetre devreye seri bağlanır.', false],
  ['Paralel dirençlerde gerilimler eşittir.', true], ['Seri dirençlerde akımlar farklıdır.', false],
  ['Esnek çarpışmada kinetik enerji korunur.', true], ['Esnek olmayan çarpışmada momentum korunmaz.', false],
  ['Manyetik kuvvet yüklü parçacık üzerinde iş yapmaz.', true], ['Durgun yük manyetik alanda kuvvet hisseder.', false],
  ['Transformatör doğru akımla sürekli çalışır.', false], ['Alfa parçacığı helyum çekirdeğidir.', true],
  ['Gama ışınları yüklüdür.', false], ['Sıcaklık, taneciklerin ortalama kinetik enerjisinin göstergesidir.', true],
  ['Isı ile sıcaklık aynı büyüklüktür.', false], ['Kaldırma kuvveti batan hacimle artar.', true],

  [T`$\sin 30^\circ=\frac12$`, true], [T`$\cos 60^\circ=\frac{\sqrt3}{2}$`, false],
  [T`$\tan 45^\circ=1$`, true], [T`$\sin 90^\circ=0$`, false],
  [T`$\cos 180^\circ=-1$`, true], [T`$\sin^2x+\cos^2x=1$`, true],
  [T`$\sin 2x=2\sin x$`, false], [T`$\cos 2x=1-2\sin^2x$`, true],
  [T`$\log_2 32=5$`, true], [T`$\log_3 1=1$`, false],
  [T`$\log(a+b)=\log a+\log b$`, false], [T`$\ln e^3=3$`, true],
  [T`$(\sin x)'=\cos x$`, true], [T`$(\cos x)'=\sin x$`, false],
  [T`$(e^x)'=e^x$`, true], [T`$(\ln x)'=\frac1x$`, true],
  [T`$\int 2x\,dx=x^2+C$`, true], [T`$\int \frac1x\,dx=-\frac{1}{x^2}+C$`, false],
  [T`$\lim_{x\to0}\frac{\sin x}{x}=0$`, false], [T`$\sqrt{x^2}=|x|$`, true],
  [T`$(a+b)^2=a^2+b^2$`, false], [T`$2^0=0$`, false],
  [T`$5!=120$`, true], [T`$\binom{6}{2}=15$`, true],
  ['1 asal sayıdır.', false], ['2 tek çift asal sayıdır.', true],
  ['Her türevlenebilir fonksiyon süreklidir.', true], ['Her sürekli fonksiyon türevlenebilirdir.', false],
  ['Üçgenin iç açıları toplamı 180°’dir.', true], ['Eşkenar dörtgenin köşegenleri dik kesişir.', true],
  ['Her dikdörtgen karedir.', false], ['Çapı gören çevre açı 90°’dir.', true],
  ['Altıgenin iç açıları toplamı 720°’dir.', true], ['Kürenin hacmi 4πr²’dir.', false],

  ['“Birçok” bitişik yazılır.', true], ['“Yada” bitişik yazılır.', false],
  ['“Herkes” sonu -s ile yazılır.', true], ['“Şey” sözcüğü önceki sözcüğe bitişik yazılır.', false],
  ['Soru eki “mi” ayrı yazılır.', true], ['TBMM 1923’te açıldı.', false],
  ['Cumhuriyet 29 Ekim 1923’te ilan edildi.', true], ['Türkiye iki kıtada toprağı olan bir ülkedir.', true],
];

const SQUARES = [12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25];

/** Zihinden işlem ifadesi üretir. @returns {[string, boolean]} */
export function mentalMath(r) {
  const truth = r.int(0, 1) === 1;
  const miss = truth ? 0 : r.pick([-10, -2, 2, 10]);
  const kind = r.int(0, 3);
  if (kind === 0) {
    const n = r.pick(SQUARES);
    return [T`$${n}^2=${n * n + miss}$`, truth];
  }
  if (kind === 1) {
    const [a, b] = [r.int(6, 19), r.int(6, 14)];
    return [T`$${a}\cdot${b}=${a * b + miss}$`, truth];
  }
  if (kind === 2) {
    const [n, k] = [r.int(2, 6), r.int(2, 5)];
    return [T`$f(x)=${k}x^${n}\Rightarrow f'(1)=${k * n + miss}$`, truth];
  }
  const [p, base] = [r.pick([10, 15, 20, 25, 30, 40]), r.int(2, 12) * 20];
  return [T`$${base}$ sayısının %$${p}$'i $${(base * p) / 100 + miss}$ eder.`, truth];
}
