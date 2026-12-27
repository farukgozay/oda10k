// Kimya kavram havuzları. "+ doğru ifade" ya da "- yanlış ifade => doğrusu".
export const CHEMISTRY_FACTS = [
  ['TYT', 'kim.atom', 'Atom ve periyodik sistem', `
+ Nötr izotop atomların kimyasal özellikleri aynıdır.
+ 2A grubundaki berilyumun 1. iyonlaşma enerjisi 3A'daki bordan büyüktür.
+ İzoelektronik taneciklerde proton sayısı arttıkça yarıçap küçülür.
+ Elektronegatifliği en yüksek element flordur.
+ Thomson atom modelinde çekirdek kavramı yoktur.
- Bir periyotta soldan sağa gidildikçe atom yarıçapı genellikle artar. => Genellikle azalır.
- Bir grupta yukarıdan aşağıya iyonlaşma enerjisi genellikle artar. => Genellikle azalır.
- Bir atom katyona dönüşünce yarıçapı büyür. => Katyonun yarıçapı atomundan küçüktür.
- Elektron ilgisi en yüksek element flordur. => Elektron ilgisi en yüksek element klordur.
- Bohr modeli çok elektronlu atomların spektrumlarını da açıklar. => Yalnız tek elektronlu tanecikleri açıklar.`],
  ['TYT', 'kim.bag', 'Kimyasal türler arası etkileşimler', `
+ CO₂ molekülündeki bağlar polar, molekülün kendisi apolardır.
+ HF'nin kaynama noktasının HCl'den yüksek olmasının nedeni hidrojen bağıdır.
+ Soy gazlarda atom numarası arttıkça kaynama noktası yükselir.
+ NH₃ suda çözünürken su molekülleriyle hidrojen bağı kurar.
+ Etanolün kaynama noktası, izomeri olan dimetil eterden yüksektir.
- Su molekülünün içindeki O–H bağları hidrojen bağıdır. => O–H polar kovalent bağdır, hidrojen bağı moleküller arasındadır.
- CH₄ molekülleri arasındaki temel etkileşim dipol-dipoldür. => CH₄ apolardır, London kuvvetleri etkindir.
- Yemek tuzu katı hâldeyken elektriği iletir. => İyonik katılar sıvı hâlde ya da çözeltide iletir.
- N₂ molekülünde atomlar arasında ikili bağ vardır. => N₂ molekülünde üçlü bağ vardır.
- Değerlik elektronu sayısı arttıkça metalik bağ zayıflar. => Genellikle güçlenir.`],
  ['TYT', 'kim.cozelti', 'Maddenin hâlleri ve karışımlar', `
+ Dış basınç arttıkça sıvının kaynama noktası yükselir.
+ Kaynayan bir sıvının buhar basıncı dış basınca eşittir.
+ Aynı sıcaklıkta buhar basıncı büyük olan sıvı daha uçucudur.
+ Ayrımsal damıtma, kaynama noktası farkından yararlanır.
+ Sıvıların viskozitesi sıcaklık arttıkça genellikle azalır.
- Kapalı kaptaki sıvının miktarı artınca denge buhar basıncı artar. => Denge buhar basıncı sıvının türüne ve sıcaklığa bağlıdır.
- Kolloitler Tyndall etkisi göstermez. => Kolloitler ışığı saçar, Tyndall etkisi gösterir.
- Süt homojen bir karışımdır. => Süt heterojen bir karışımdır.
- Amorf katıların belirli bir erime noktası vardır. => Amorf katılar bir sıcaklık aralığında yumuşar.
- Sabit basınçta saf sıvı kaynarken sıcaklığı artar. => Hâl değişimi süresince sıcaklık sabittir.`],
  ['AYT', 'kim.gaz', 'Gazlar', `
+ Aynı sıcaklıktaki ideal gazların ortalama kinetik enerjileri eşittir.
+ Gerçek gazlar düşük basınç ve yüksek sıcaklıkta ideale yaklaşır.
+ Sabit basınçta sıcaklığı artan gazın yoğunluğu azalır.
+ Kritik sıcaklığın üstündeki bir gaz basınçla sıvılaştırılamaz.
+ Sabit hacim ve sıcaklıkta kaba He eklenmesi, öteki gazların kısmi basıncını değiştirmez.
- Aynı sıcaklıkta He ve CH₄ moleküllerinin ortalama hızları eşittir. => Mol kütlesi küçük olan He daha hızlıdır.
- Sabit hacimde 20 °C'den 40 °C'ye ısıtılan gazın basıncı iki katına çıkar. => Basınç mutlak sıcaklıkla orantılıdır: 293 K'den 313 K'ye çıkar.
- İdeal gaz modelinde taneciklerin öz hacmi önemlidir. => Öz hacim ve çekim kuvvetleri ihmal edilir.
- Mutlak sıcaklık iki katına çıkınca gazın ortalama hızı da iki katına çıkar. => Hız √2 katına çıkar.
- Aynı koşullarda eşit kütleli He ve CH₄ gazlarının hacimleri eşittir. => He'nin mol sayısı ve hacmi 4 kattır.`],
  ['AYT', 'kim.cozelti', 'Çözeltiler ve koligatif özellikler', `
+ Uçucu olmayan katı çözünmüş suyun kaynama noktası saf sudan yüksektir.
+ Gazların sudaki çözünürlüğü basınç arttıkça artar.
+ Molalite sıcaklıkla değişmez.
+ Ters ozmozda su, basınçla derişik taraftan seyreltik tarafa geçirilir.
+ Çözünmesi endotermik olan tuzun çözünürlüğü sıcaklıkla artar.
- Gazların sudaki çözünürlüğü sıcaklık arttıkça artar. => Sıcaklık arttıkça azalır.
- Eşit molaliteli şeker ve yemek tuzu çözeltileri aynı sıcaklıkta donar. => Tuzun tanecik derişimi büyüktür, daha düşük sıcaklıkta donar.
- Bir çözeltinin molaritesi sıcaklıktan etkilenmez. => Hacim değiştiği için molarite değişir.
- Uçucu olmayan katının doymamış çözeltisi kaynarken sıcaklığı sabit kalır. => Su buharlaştıkça derişim ve sıcaklık artar.
- Suda uçucu olmayan katı çözünmesi buhar basıncını artırır. => Buhar basıncını düşürür.`],
  ['AYT', 'kim.hiz', 'Tepkimelerde enerji ve hız', `
+ Katalizör tepkimenin ΔH değerini değiştirmez.
+ Sıcaklık artınca tepkimenin hız sabiti büyür.
+ Basamaklı tepkimede hızı yavaş basamak belirler.
+ Bağ oluşumu ısı veren bir olaydır.
+ Endotermik tepkimede ürünlerin potansiyel enerjisi girenlerden büyüktür.
- Ekzotermik tepkimeler sıcaklık artınca yavaşlar. => Sıcaklık artışı her tepkimeyi hızlandırır.
- Ozonun standart oluşum entalpisi sıfırdır. => Sıfır olan, elementin kararlı hâli O₂'dir.
- Ekzotermik tepkimede ileri aktivasyon enerjisi geri aktivasyon enerjisinden büyüktür. => İleri aktivasyon enerjisi küçüktür.
- Hız denklemindeki üsler her zaman denklem katsayılarına eşittir. => Bu yalnız tek basamaklı tepkimede geçerlidir.
- Katalizör yalnız ileri tepkimenin aktivasyon enerjisini düşürür. => İleri ve geri aktivasyon enerjilerini birlikte düşürür.`],
  ['AYT', 'kim.denge', 'Kimyasal denge', `
+ Belirli bir tepkimenin denge sabitini yalnız sıcaklık değiştirir.
+ N₂ + 3H₂ ⇌ 2NH₃ gaz dengesinde hacim küçülürse NH₃ miktarı artar.
+ Ekzotermik dengede sıcaklık artınca denge sabiti küçülür.
+ Denge denklemi ters çevrilirse yeni sabit 1/K olur.
+ Denge kesri Q, Kc'den küçükse tepkime ürünler yönünde ilerler.
- Kimyasal dengeye ulaşınca ileri ve geri tepkimeler durur. => İkisi eşit hızla sürer.
- H₂ + I₂ ⇌ 2HI gaz dengesinde hacim küçülürse HI miktarı artar. => Gaz mol sayıları eşit olduğundan denge kaymaz.
- Katalizör eklemek denge sabitini büyütür. => Katalizör yalnız dengeye ulaşma süresini kısaltır.
- Denge denklemi 2 ile çarpılırsa denge sabiti de 2 ile çarpılır. => Sabitin karesi alınır.
- Dengede bulunan katıdan biraz daha eklemek dengeyi ürünlere kaydırır. => Saf katının miktarı dengeyi etkilemez.`],
  ['AYT', 'kim.asit', 'Asit-baz dengesi', `
+ NH₄Cl tuzunun sulu çözeltisi asidiktir.
+ Zayıf asidin konjuge bazı, güçlü asidin konjuge bazından kuvvetlidir.
+ CH₃COOH ile CH₃COONa içeren çözelti tampon çözeltidir.
+ Saf suyun sıcaklığı 25 °C'nin üstüne çıkınca pH'ı 7'nin altına düşer.
+ pH'ı 2 olan çözeltinin H⁺ derişimi, pH'ı 4 olanın 100 katıdır.
- 25 °C'de 10⁻⁸ M HCl çözeltisinin pH'ı 8'dir. => Suyun iyonları da katkı verir, pH 7'nin biraz altındadır.
- 25 °C'de NaCl çözeltisinin pH'ı 7'den büyüktür. => Güçlü asit ve güçlü bazın tuzudur, nötrdür.
- Eşit mol CH₃COOH, HCl'ye göre daha az NaOH ile nötrleşir. => İkisi de eşit mol NaOH harcar.
- Güçlü asit ile zayıf bazın titrasyonunda eşdeğerlik noktasının pH'ı 7'den büyüktür. => 7'den küçüktür.
- Tampon çözeltiye az miktarda güçlü asit eklenince pH hızla 1'e düşer. => Tampon, pH'ı yaklaşık sabit tutar.`],
  ['AYT', 'kim.elektro', 'Kimya ve elektrik', `
+ Galvanik pilde anotta yükseltgenme gerçekleşir.
+ Galvanik pilde elektronlar dış devrede anottan katoda akar.
+ Zn-Cu pili çalışırken Cu²⁺ derişimi azalır.
+ Demir boruya bağlanan magnezyum, demiri paslanmadan korur.
+ Zn-Cu pilinde Zn²⁺ çözeltisini seyreltmek pil gerilimini artırır.
- Elektrolizde indirgenme anotta gerçekleşir. => İndirgenme her zaman katotta olur.
- Zn-Cu pili çalıştıkça çinko elektrodun kütlesi artar. => Çinko yükseltgenir, kütlesi azalır.
- Tuz köprüsünden elektronlar geçer. => Tuz köprüsünden iyonlar geçer.
- Yarı tepkimenin katsayıları 2 ile çarpılırsa elektrot potansiyeli de iki katına çıkar. => Elektrot potansiyeli değişmez.
- Standart indirgenme potansiyeli büyük olan metal daha kolay yükseltgenir. => Daha zor yükseltgenir.`],
  ['AYT', 'kim.organik', 'Organik kimya', `
+ Alkenler bromlu suyun rengini giderir.
+ İkincil (sekonder) alkoller yükseltgenince keton oluşur.
+ Aldehitler Tollens ayıracıyla gümüş aynası verir.
+ Dimetil eter ile etanol birbirinin izomeridir.
+ İzomer alkanlarda dallanma arttıkça kaynama noktası düşer.
- Alkanların tipik tepkimesi katılma tepkimesidir. => Alkanlar doymuştur, yer değiştirme tepkimesi verir.
- Asetilendeki karbon atomları sp² hibritleşmesi yapmıştır. => Üçlü bağlı karbonlar sp hibritleşmesi yapar.
- 2-büten cis-trans izomerliği göstermez. => Gösterir; 1-büten göstermez.
- Üçüncül (tersiyer) alkoller kolayca yükseltgenip aldehit oluşturur. => Üçüncül alkoller kolay yükseltgenmez.
- Ketonlar indirgenince birincil alkol oluşur. => İkincil alkol oluşur.`],
];
