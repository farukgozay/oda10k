// Biyoloji kavram havuzları. "+ doğru ifade" ya da "- yanlış ifade => doğrusu".
// Her ifade tek başına da anlaşılır olmalı: yıldırım turunda başlıksız sorulur.
export const BIOLOGY_FACTS = [
  ['TYT', 'bio.hucre', 'Hücre zarından madde geçişi', `
+ Kolaylaştırılmış difüzyonda zar proteinleri görev alır ama ATP harcanmaz.
+ Hipertonik çözeltiye konan bitki hücresinde turgor basıncı azalır.
+ Ekzositoz sırasında hücre zarının yüzey alanı artar.
+ Yağda çözünen küçük moleküller zarın fosfolipit tabakasından geçebilir.
+ Bir hücrenin osmotik basıncı arttıkça su alma eğilimi de artar.
- Aktif taşıma enzim kullanılmadan gerçekleşir. => Aktif taşımada ATP'yi parçalayan enzimler ve taşıyıcı proteinler görev alır.
- Saf suya konan bitki hücresi su alarak patlar. => Hücre çeperi patlamayı önler, yalnız turgor basıncı artar.
- Difüzyon yalnız canlı hücrelerde gerçekleşir. => Difüzyon cansız ortamda da olur, enerji gerektirmez.
- Hücre çeperi olan bitki hücreleri fagositozla besin alır. => Hücre çeperi fagositoza engeldir.
- Glikoz hücre zarının fosfolipit tabakasından basit difüzyonla geçer. => Glikoz taşıyıcı proteinlerle geçer.`],
  ['TYT', 'bio.hucre', 'Hücre organelleri', `
+ Mitokondri kendine ait DNA ve ribozom bulundurur.
+ Ribozom hem prokaryot hem ökaryot hücrelerde bulunur.
+ Granülsüz endoplazmik retikulum lipit sentezinde görev alır.
+ Peroksizomdaki katalaz enzimi hidrojen peroksiti parçalar.
- Lizozom enzimleri Golgi aygıtında sentezlenir. => Enzimler ribozomda sentezlenir, Golgi'de paketlenir.
- Fotosentez yapan bitki hücrelerinde mitokondri bulunmaz. => Bu hücreler de solunum yapar, mitokondrileri vardır.
- Sentrozom, tohumlu bitkilerin hücrelerinde bulunur. => Tohumlu bitkilerde sentrozom yoktur.
- Golgi aygıtı salgı yapan hücrelerde az gelişmiştir. => Salgı yapan hücrelerde çok gelişmiştir.
- Ribozom tek katlı zarla çevrilidir. => Ribozom zarsızdır.`],
  ['TYT', 'bio.canli', 'Canlıların yapısındaki bileşikler ve enzimler', `
+ Dehidrasyon sentezinde kurulan bağ sayısı kadar su açığa çıkar.
+ Enzimler tepkimenin ısı değişimini (ΔH) değiştirmez.
+ Kitin, yapısında azot bulunan bir polisakkarittir.
+ Doymuş yağ asitlerinde karbonlar arasında yalnız tekli bağ bulunur.
+ Vitaminler sindirilmeden kana geçebilir.
- n glikozdan bir nişasta zinciri oluşurken n molekül su açığa çıkar. => n − 1 molekül su çıkar.
- Enzim miktarı sabitken substrat arttıkça tepkime hızı sınırsız artar. => Enzimler doyunca hız sabit kalır.
- A, D, E ve K vitaminleri suda çözünür. => Bu vitaminler yağda çözünür.
- İnsan, selülozu kendi ürettiği enzimlerle glikoza parçalar. => İnsanda selülozu parçalayan enzim üretilmez.
- 0 °C'de enzimlerin yapısı kalıcı olarak bozulur. => Düşük sıcaklık etkinliği durdurur, yapıyı bozmaz.`],
  ['TYT', 'bio.canli', 'Canlıların sınıflandırılması', `
+ Aynı cinste yer alan iki tür, aynı familyada da yer alır.
+ Kromozom sayıları aynı olan iki canlı farklı türlerden olabilir.
+ Siyanobakteriler kloroplastları olmadığı hâlde fotosentez yapar.
+ Kuşlar ve memeliler vücut sıcaklığını sabit tutar.
- Bakterilerde konjugasyon birey sayısını artırır. => Konjugasyon gen çeşitliliğini artırır, birey sayısını değiştirmez.
- Türden âleme gidildikçe canlıların ortak özellikleri artar. => Birey sayısı artar, ortak özellik azalır.
- Mantarlar fotosentez yapabilen ökaryotlardır. => Mantarlar heterotroftur.
- Memelilerin tümü doğurarak çoğalır. => Ornitorenk gibi yumurtlayan memeliler vardır.
- Antibiyotikler virüslerin çoğalmasını durdurur. => Antibiyotikler virüslere etki etmez.`],
  ['TYT', 'bio.bolunme', 'Hücre bölünmeleri ve üreme', `
+ DNA eşlenmesi interfazın S evresinde gerçekleşir.
+ Homolog kromozomlar mayoz I'de birbirinden ayrılır.
+ Mitozun anafazında hücredeki kromozom sayısı geçici olarak iki katına çıkar.
+ Krossing over, homolog kromozomların kardeş olmayan kromatitleri arasında olur.
+ Erkek arılar spermlerini mitozla üretir.
- Mayoz II başlamadan önce DNA yeniden eşlenir. => Mayoz I ile II arasında DNA eşlenmez.
- Mitozun metafazında tetratlar ekvatora dizilir. => Mitozda tetrat oluşmaz.
- Bitki hücrelerinde sitoplazma boğumlanarak bölünür. => Bitkilerde ara lamel (hücre plağı) oluşur.
- Tomurcuklanmayla oluşan bireyin kalıtsal yapısı ata canlıdan farklıdır. => Mutasyon yoksa ata canlıyla aynıdır.
- Partenogenezde döllenmiş yumurtadan yeni birey gelişir. => Partenogenezde birey döllenmemiş yumurtadan gelişir.`],
  ['TYT', 'bio.kalitim', 'Kalıtım', `
+ AB kan gruplu bir bireyin 0 gruplu öz çocuğu olması beklenmez.
+ Renk körü bir kızın babası da renk körüdür.
+ Kontrol çaprazlamasında çekinik homozigot birey kullanılır.
+ Rh− anne ile Rh+ fetüs arasında kan uyuşmazlığı görülebilir.
+ X'e bağlı çekinik hastalıklar erkeklerde daha sık görülür.
- Hemofili hastası bir annenin oğlu sağlam olabilir. => Oğul X kromozomunu anneden alır, hasta olur.
- Erkekler kısmi renk körlüğü için taşıyıcı olabilir. => Tek X taşıyan erkek ya hastadır ya sağlam.
- A ve B gruplu anne babanın çocukları yalnız AB gruplu olur. => İkisi de heterozigotsa A, B, AB ve 0 görülebilir.
- Sağlıklı anne babanın albino çocuğu olamaz. => İkisi de taşıyıcıysa albino çocukları olabilir.
- Bağımsız iki gen için AaBb × AaBb çaprazında fenotip oranı 3:1'dir. => Oran 9:3:3:1'dir.`],
  ['TYT', 'bio.ekoloji', 'Ekoloji', `
+ Besin zincirinde üst basamağa çıkıldıkça aktarılan enerji azalır.
+ Baklagil köklerindeki Rhizobium bakterileri havanın azotunu bağlar.
+ Taşıma kapasitesine yaklaşan popülasyonda çevre direnci artar.
+ Ekotonda tür çeşitliliği komşu komünitelere göre genellikle fazladır.
+ Likenlerde alg ile mantar arasında mutualizm vardır.
- Biyolojik birikim en çok üreticilerde görülür. => Birikim en çok son basamaktaki tüketicidedir.
- Nitrifikasyon bakterileri nitratı azot gazına çevirir. => Bunu denitrifikasyon bakterileri yapar.
- Kommensalizmde birlikte yaşayan türlerden biri zarar görür. => Biri yarar sağlar, diğeri etkilenmez.
- Ekosistemde enerji döngüseldir, madde tek yönlü akar. => Madde döngüseldir, enerji tek yönlü akar.
- Birincil süksesyon, orman yangınından sonra kalan toprakta başlar. => Bu ikincil süksesyondur.`],
  ['AYT', 'bio.sistem', 'Sinir sistemi ve duyu organları', `
+ Miyelinli nöronda impuls, miyelinsiz nörona göre daha hızlı iletilir.
+ Dinlenme hâlindeki nöronda zarın dışı pozitif, içi negatif yüklüdür.
+ Omurilik soğanı solunum ve dolaşımı düzenleyen merkezleri taşır.
+ Miyopluk kalın kenarlı mercekle düzeltilir.
+ Çubuk hücreleri loş ışıkta görmeyi sağlar.
- Uyarı şiddeti arttıkça impulsun iletim hızı artar. => İmpuls sayısı (frekans) artar, hız değişmez.
- Depolarizasyon, potasyumun hücre dışına çıkmasıyla başlar. => Sodyumun hücre içine girmesiyle başlar.
- Açlık ve susama merkezleri beyinciktedir. => Bu merkezler hipotalamustadır.
- Sempatik sinirler sindirimi hızlandırır. => Sempatik sinirler sindirimi yavaşlatır.
- İşitme reseptörleri yarım daire kanallarındadır. => Salyangozdaki Korti organındadır.`],
  ['AYT', 'bio.sistem', 'Endokrin sistem', `
+ Aldosteron böbreklerden sodyum geri emilimini artırır.
+ Adrenalin kan şekerini ve kalp atış hızını artırır.
+ Kanda tiroksin azaldığında TSH salgısı artar.
+ LH, ovulasyonun gerçekleşmesini sağlar.
+ Pankreas hem enzim hem hormon salgılayan karma bir bezdir.
- ADH hipofizde sentezlenir. => ADH hipotalamusta sentezlenir, hipofizin arka lobundan salınır.
- Parathormon kandaki kalsiyum miktarını düşürür. => Parathormon yükseltir, kalsitonin düşürür.
- Glukagon pankreasın beta hücrelerinden salgılanır. => Glukagon alfa, insülin beta hücrelerinden salgılanır.
- Büyüme hormonunun yetişkinlikte fazla salgılanması devliğe yol açar. => Yetişkinlikte akromegaliye yol açar.
- Gebelik boyunca kandaki progesteron düzeyi düşük tutulur. => Gebeliğin sürmesi için progesteron yüksek kalır.`],
  ['AYT', 'bio.sistem', 'Dolaşım ve bağışıklık', `
+ Akciğer atardamarı oksijence fakir kan taşır.
+ Kılcalın atardamar ucunda kan basıncı osmotik basınçtan büyüktür.
+ Aşı aktif, serum pasif bağışıklık sağlar.
+ Kandaki karbondioksitin büyük bölümü bikarbonat iyonu hâlinde taşınır.
+ Uzun zincirli yağ asitleri bağırsaktan önce lenf damarlarına geçer.
- Kan basıncı en düşük kılcal damarlardadır. => En düşük basınç toplardamarlardadır.
- Kan en yavaş toplardamarlarda akar. => Kan en yavaş kılcallarda akar.
- B lenfositleri timüste olgunlaşır. => T lenfositleri timüste, B lenfositleri kemik iliğinde olgunlaşır.
- Lenf sıvısı doğrudan atardamara dökülür. => Lenf, kan dolaşımına toplardamardan katılır.
- Kalbin atımını başlatan sinoatriyal düğüm sol karıncıktadır. => Sağ kulakçıktadır.`],
  ['AYT', 'bio.sistem', 'Sindirim, solunum ve boşaltım', `
+ Pepsin asidik, tripsin bazik ortamda çalışır.
+ Diyafram kasılınca göğüs boşluğunun hacmi artar.
+ Sağlıklı insanın idrarında glikoz bulunmaz.
+ ADH salgısı arttığında idrar daha yoğun olur.
+ Kanda karbondioksit arttığında hemoglobinin oksijene ilgisi azalır.
- Safra, yağları yağ asidi ve gliserole ayıran bir enzimdir. => Safra enzim içermez, yağları fiziksel olarak damlacıklara ayırır.
- Nefes verirken akciğerdeki basınç atmosfer basıncından düşüktür. => Nefes verirken daha yüksektir.
- Glikozun geri emilimi toplama kanalında olur. => Proksimal tüpte olur.
- Üre böbreklerde sentezlenir. => Üre karaciğerde sentezlenir, böbrekte süzülür.
- Sağlıklı insanda alyuvarlar Bowman kapsülüne süzülür. => Kan hücreleri ve büyük proteinler süzülmez.`],
  ['AYT', 'bio.sistem', 'Destek ve hareket sistemi', `
+ Çizgili kas kasılırken A bandının boyu değişmez.
+ Kasın gevşemesi sırasında da ATP harcanır.
+ Kıkırdak dokuda kan damarı bulunmaz.
+ Uzun kemiklerin boyca uzamasını epifiz plağı sağlar.
+ Oksijen yetersizliğinde çizgili kasta laktik asit oluşur.
- Kas kasılırken aktin ve miyozin iplikleri kısalır. => İplikler kısalmaz, birbiri üzerinde kayar.
- Kasılma, kalsiyumun sarkoplazmik retikuluma geri alınmasıyla başlar. => Kalsiyumun sarkoplazmaya salınmasıyla başlar.
- Kalp kası isteğimizle çalışır. => Kalp kası çizgilidir ama istemsiz çalışır.
- Yetişkin insanda alyuvarları sarı kemik iliği üretir. => Alyuvarları kırmızı kemik iliği üretir.
- Düz kas hücreleri çok çekirdeklidir. => Düz kas hücreleri tek çekirdeklidir.`],
  ['AYT', 'bio.gen', 'Genden proteine', `
+ DNA'nın eşlenmesi yarı korunumludur.
+ Durdurucu kodonları okuyan bir tRNA yoktur.
+ mRNA'daki AUG kodonu protein sentezini başlatır.
+ Rekombinant DNA üretiminde kesim enzimi ve ligaz kullanılır.
+ Bir amino asit birden fazla kodonla şifrelenebilir.
- Transkripsiyonu DNA polimeraz enzimi yürütür. => Transkripsiyonu RNA polimeraz yürütür.
- Ökaryotlarda translasyon çekirdekte gerçekleşir. => Translasyon sitoplazmadaki ribozomlarda gerçekleşir.
- Antikodon mRNA üzerinde bulunur. => Antikodon tRNA'da, kodon mRNA'dadır.
- Modifikasyonlar yavru döllere aktarılır. => Modifikasyonlar kalıtsal değildir.
- Transkripsiyonda DNA'nın iki zinciri de aynı mRNA'ya kalıplık yapar. => Bir gen için tek zincir (kalıp zincir) okunur.`],
  ['AYT', 'bio.enerji', 'Fotosentez ve kemosentez', `
+ Fotosentezin ışığa bağımlı tepkimeleri tilakoit zarda gerçekleşir.
+ Calvin döngüsünde ATP ve NADPH tüketilir.
+ Fotosentez yapan kükürt bakterileri oksijen açığa çıkarmaz.
+ Kloroplastta suyun fotolizi tilakoitte gerçekleşir.
- Bitkilerin fotosentezinde açığa çıkan oksijenin kaynağı karbondioksittir. => Kaynağı sudur.
- Işıktan bağımsız tepkimeler yalnız gece gerçekleşir. => Işık varken üretilen ATP ve NADPH ile gündüz sürer.
- Bitkilerde fotosentez en hızlı yeşil ışıkta gerçekleşir. => Yeşil ışık çoğunlukla yansıtılır, hız en düşüktür.
- Kemosentez yapan bakteriler ışık enerjisi kullanır. => İnorganik maddelerin oksidasyonundan enerji elde ederler.
- Bitkiler gündüz hücresel solunum yapmaz. => Bitkiler gece gündüz solunum yapar.`],
  ['AYT', 'bio.enerji', 'Hücresel solunum ve fermantasyon', `
+ Glikolizin gerçekleşmesi için oksijen gerekmez.
+ Krebs döngüsünde karbondioksit açığa çıkar.
+ Laktik asit fermantasyonunda karbondioksit açığa çıkmaz.
+ Ökaryotlarda elektron taşıma sistemi mitokondrinin iç zarındadır.
+ Oksijenli solunumda ATP'nin çoğu elektron taşıma sisteminde üretilir.
- Ökaryotlarda glikoliz mitokondri matriksinde gerçekleşir. => Glikoliz sitoplazmada gerçekleşir.
- Oksijenli solunumda son elektron alıcısı NAD⁺'dır. => Son elektron alıcısı oksijendir.
- Fermantasyonda ATP, elektron taşıma sisteminde üretilir. => Yalnız substrat düzeyinde fosforilasyonla üretilir.
- Mitokondrisi olmayan bakteriler oksijenli solunum yapamaz. => Bazı bakteriler hücre zarındaki enzimlerle yapar.`],
  ['AYT', 'bio.bitki', 'Bitki biyolojisi', `
+ Stomaların bekçi hücreleri kloroplast taşır.
+ Ksilemde su kökten yaprağa doğru tek yönlü taşınır.
+ Fototropizmada oksin, gövdenin gölge tarafında birikir.
+ Etilen meyvelerin olgunlaşmasını hızlandırır.
+ Çift döllenmede oluşan endosperm genellikle triploittir (3n).
- Bekçi hücrelerinde turgor basıncı azalınca stoma açılır. => Turgor artınca stoma açılır.
- Floemde organik madde yalnız yukarıdan aşağıya taşınır. => Floemde taşıma iki yönlüdür.
- Olgun ksilem boruları canlı hücrelerden oluşur. => Ölü hücrelerden oluşur.
- Absisik asit tohumun çimlenmesini hızlandırır. => Absisik asit çimlenmeyi baskılar, giberellin uyarır.
- Nasti hareketinin yönü uyaranın yönüne bağlıdır. => Uyaranın yönüne bağlı olan tropizmadır.`],
];
