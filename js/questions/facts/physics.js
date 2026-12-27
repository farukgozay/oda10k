// Fizik kavram havuzları. "+ doğru ifade" ya da "- yanlış ifade => doğrusu".
export const PHYSICS_FACTS = [
  ['TYT', 'fiz.madde', 'Basınç ve kaldırma kuvveti', `
+ Durgun sıvının bir noktadaki basıncı kabın şekline bağlı değildir.
+ Tamamen batan cisme etki eden kaldırma kuvveti derinlikle değişmez (sıvı sıkıştırılamaz).
+ Yatay boruda akan sıvının hızı arttığı yerde basıncı azalır.
+ Barometredeki cıva yüksekliği borunun kalınlığına bağlı değildir.
- Yüzen cisme etki eden kaldırma kuvveti cismin ağırlığından büyüktür. => Dengede ikisi eşittir.
- Bardaktaki suda yüzen buz eriyince su seviyesi yükselir. => Seviye değişmez.
- Türdeş bir küp düşey olarak ikiye kesilip yarısı alınırsa zemine yaptığı basınç yarıya iner. => Ağırlık ve taban alanı birlikte yarılanır, basınç değişmez.
- Deniz seviyesinden yükseldikçe açık hava basıncı artar. => Azalır.
- Kabın dibine batıp duran cisimde kaldırma kuvveti ağırlığa eşittir. => Kaldırma kuvveti ağırlıktan küçüktür.`],
  ['TYT', 'fiz.isi', 'Isı ve sıcaklık', `
+ Işıma yoluyla ısı boşlukta da yayılır.
+ Metal çubuğun uzama miktarı ilk boyuyla doğru orantılıdır.
+ Basınç arttıkça buzun erime noktası düşer.
+ Sabit basınçta saf madde hâl değiştirirken sıcaklığı değişmez.
- Bir cismin ısı sığası kütlesine bağlı değildir. => Isı sığası kütle ile öz ısının çarpımıdır.
- Eşit kütlelere eşit ısı verilirse öz ısısı büyük olanın sıcaklığı daha çok artar. => Daha az artar.
- Sıcaklık, bir maddenin toplam iç enerjisidir. => Sıcaklık taneciklerin ortalama kinetik enerjisinin göstergesidir.
- Su 0 °C'den 4 °C'ye ısıtılırken hacmi artar. => Bu aralıkta hacmi azalır.
- Dışarıdan ısı alan maddenin sıcaklığı her zaman artar. => Hâl değişimi sırasında artmaz.`],
  ['TYT', 'fiz.kuvvet', 'Hareket ve kuvvet', `
+ Sabit hızla hareket eden cisme etki eden net kuvvet sıfırdır.
+ Bir cismin sürati sabitken hızı değişebilir.
+ Net kuvvet harekete ters yöndeyse cisim yavaşlar.
+ Çembersel yörüngede sabit süratle dönen cisme net kuvvet etki eder.
- Etki ve tepki kuvvetleri aynı cisme uygulanır. => Farklı cisimlere uygulanır, birbirini dengelemez.
- Kinetik sürtünme kuvveti temas yüzeyinin alanıyla doğru orantılıdır. => Yüzeyin cinsine ve tepki kuvvetine bağlıdır.
- Duran cisme etki eden statik sürtünme kuvveti her zaman en büyük değerindedir. => Uygulanan kuvvete göre sıfırdan en büyük değere kadar değişir.
- Hızı artan cismin eylemsizliği de artar. => Günlük hızlarda eylemsizlik yalnız kütleye bağlıdır.
- Konum-zaman grafiğinin altındaki alan hızı verir. => Hızı grafiğin eğimi verir.`],
  ['TYT', 'fiz.elektrik', 'Elektrik', `
+ Paralel bağlı dirençlerden küçük olanı daha çok güç harcar.
+ Voltmetre devreye paralel, ampermetre seri bağlanır.
+ Nötr bir iletken, yaklaştırılan yüklü cismin etkisiyle kutuplanır.
+ Yüklü elektroskoba aynı işaretli yüklü cisim yaklaştırılınca yapraklar daha çok açılır.
+ İç direnci önemsiz üretece paralel ampul eklenince ana kol akımı artar.
- Seri bağlı dirençlerde büyük dirençten küçük akım geçer. => Seri dirençlerin akımı aynıdır.
- İletken telin kesit alanı arttıkça direnci artar. => Direnç kesit alanıyla ters orantılıdır.
- Özdeş pilleri paralel bağlamak toplam emk'yı artırır. => Emk değişmez, pillerin ömrü uzar.
- Metal telde elektronlar akımla aynı yönde hareket eder. => Akımın tersi yönünde hareket eder.
- Birbirine dokundurulan iki iletken küre zıt işaretli yüklenir. => Net yük varsa aynı işaretle yüklenirler.`],
  ['TYT', 'fiz.optik', 'Optik', `
+ Düzlem aynada görüntü sanaldır ve cisimle aynı boydadır.
+ Işık çok kırıcı ortamdan az kırıcı ortama geçerken normalden uzaklaşır.
+ Prizmada kırmızı ışık mor ışıktan daha az kırılır.
+ Çukur aynanın odağı ile tepesi arasındaki cismin görüntüsü düz ve büyüktür.
+ Havuza yukarıdan bakan kişi, tabanı olduğundan daha yakın görür.
- Tümsek ayna gerçek cismin gerçek görüntüsünü oluşturur. => Görüntü sanal, düz ve küçüktür.
- Tam yansıma, ışık az kırıcı ortamdan çok kırıcı ortama geçerken olur. => Çok kırıcıdan az kırıcıya geçişte olur.
- Işık başka ortama geçip kırılınca frekansı değişir. => Hızı ve dalga boyu değişir, frekansı değişmez.
- Havada ıraksak mercek, gerçek cismin gerçek görüntüsünü oluşturur. => Görüntü sanaldır.
- Kırmızı, yeşil ve mavi ışık karışınca siyah elde edilir. => Beyaz ışık elde edilir.`],
  ['TYT', 'fiz.dalga', 'Dalgalar', `
+ Su dalgası derin ortamdan sığ ortama geçince dalga boyu küçülür.
+ Sabit uçtan yansıyan atma ters döner.
+ Gergin yayda gerilme kuvveti artınca atmanın hızı artar.
+ Dalganın frekansını kaynak belirler.
+ Zorlanan sistem doğal frekansında titreşirse genliği büyür (rezonans).
- Ses dalgaları boşlukta da yayılır. => Ses mekanik dalgadır, ortam gerekir.
- Sesin yüksekliği (inceliği) genliğe bağlıdır. => Yükseklik frekansa, şiddet genliğe bağlıdır.
- Depremin P dalgaları enine dalgadır. => P dalgaları boyuna, S dalgaları eninedir.
- Ses havada çelikten daha hızlı yayılır. => Çelikte daha hızlı yayılır.
- Elektromanyetik dalgalar boyuna dalgalardır. => Enine dalgalardır.`],
  ['AYT', 'fiz.momentum', 'Atışlar, itme ve momentum', `
+ Esnek olmayan çarpışmada momentum korunur, kinetik enerji korunmaz.
+ Yatay atılan cismin yere düşme süresi ilk hızına bağlı değildir (hava direnci yok).
+ Eşit kütleli cisimler merkezi esnek çarpışmada hızlarını değiştirir.
+ Limit hıza ulaşan cisme etki eden net kuvvet sıfırdır.
+ Cisme uygulanan itme, momentumundaki değişime eşittir.
- Eğik atılan cismin tepe noktasındaki hızı sıfırdır. => Yatay hız bileşeni sürer.
- Kuvvet-zaman grafiğinin altındaki alan yapılan işi verir. => Bu alan itmeyi verir.
- Aynı hızla 30° ve 60° açıyla atılan cisimlerin menzilleri farklıdır. => Tümler açılarda (toplamı 90°) menziller eşittir.
- Momentumları eşit iki cismin kinetik enerjileri de eşittir. => Kütlesi küçük olanın kinetik enerjisi büyüktür.
- Havada patlayan cismin parçalarının toplam momentumu patlama anında artar. => İç kuvvetler toplam momentumu değiştirmez.`],
  ['AYT', 'fiz.cember', 'Çembersel ve basit harmonik hareket', `
+ Basit harmonik harekette ivmenin büyüklüğü uç noktalarda en büyüktür.
+ Basit sarkacın periyodu asılan cismin kütlesine bağlı değildir.
+ Net dış tork sıfırsa açısal momentum korunur.
+ Yörünge yarıçapı büyüdükçe uydunun çizgisel hızı azalır.
+ Gezegenin dolanma periyodu gezegenin kütlesine bağlı değildir.
- Basit harmonik harekette sürat uç noktalarda en büyüktür. => Sürat denge noktasında en büyüktür.
- Yaylı sarkaç Ay'a götürülünce periyodu artar. => Periyot kütleye ve yay sabitine bağlıdır, değişmez.
- Dönen patenci kollarını kapatınca açısal hızı azalır. => Eylemsizlik momenti azalır, açısal hız artar.
- Düzgün çembersel harekette merkezcil kuvvet iş yapar. => Kuvvet hıza diktir, iş yapmaz.
- Gezegen Güneş'e yaklaştıkça yavaşlar. => Hızlanır.`],
  ['AYT', 'fiz.manyetik', 'Manyetizma ve alternatif akım', `
+ Manyetik alana paralel hareket eden yüke manyetik kuvvet etki etmez.
+ Aynı yönlü akım taşıyan paralel teller birbirini çeker.
+ İndüksiyon akımı, kendini oluşturan akı değişimine karşı koyacak yöndedir.
+ Kapasitif reaktans frekans arttıkça azalır.
+ Seri RLC devresi rezonanstayken empedans dirence eşittir.
- Manyetik kuvvet, yüklü parçacığın kinetik enerjisini artırır. => Hıza dik olduğundan iş yapmaz.
- Akısı sabit kalan halkada indüksiyon akımı oluşur. => Akı değişmedikçe indüksiyon akımı oluşmaz.
- İdeal transformatör sabit doğru gerilimi yükseltebilir. => Transformatör değişen akıyla, alternatif gerilimle çalışır.
- İndüktif reaktans frekans arttıkça azalır. => Frekansla doğru orantılı artar.
- Gerilimi yükselten ideal transformatör akımı da yükseltir. => Güç korunur, akım azalır.`],
  ['AYT', 'fiz.modern', 'Modern fizik', `
+ Fotoelektrik olayda ışık şiddeti artınca elektronların en büyük kinetik enerjisi değişmez.
+ Compton olayında saçılan fotonun dalga boyu gelen fotonunkinden büyüktür.
+ Sıcaklığı artan kara cismin ışımasının tepe dalga boyu küçülür.
+ Alfa ışıması yapan çekirdeğin atom numarası 2 azalır.
+ Hidrojende n = 2 düzeyine inişler Balmer serisini oluşturur.
- Eşik frekansın altındaki ışığın şiddeti yeterince artırılırsa elektron söker. => Eşik frekansın altında şiddet ne olursa olsun sökemez.
- Compton olayında saçılan fotonun hızı azalır. => Enerjisi azalır, hızı ışık hızıdır.
- Özel göreliliğe göre hareketli saat daha hızlı işler. => Durgun gözlemciye göre daha yavaş işler.
- Bir parçacığın momentumu arttıkça de Broglie dalga boyu artar. => Dalga boyu momentumla ters orantılıdır.
- Gama ışıması yapan çekirdeğin proton sayısı bir azalır. => Proton ve nötron sayısı değişmez.`],
];
