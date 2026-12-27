// Türkçe havuzları (TYT). Yanlışlar: [yanlış cümle, açıklama]. Her yanlış cümle sezonda bir kez sorulur.
export const SPELLING_WRONG = [
  ['Toplantıya katılan her kes kendi görüşünü yazılı olarak iletti.', '“Herkes” bitişik yazılır.'],
  ['Bu konuyu birde öğretmenimize soralım, belki farklı düşünür.', '“Bir de” ayrı yazılır, buradaki “de” bağlaçtır.'],
  ['Akşam eve döndüğümde kapının önünde kimsecikler yok tu.', '“Yoktu” bitişik yazılır, “-tu” ektir.'],
  ['Sınavdan sonra hiç bir şey konuşmadan otobüse bindik.', '“Hiçbir” bitişik yazılır.'],
  ['Dedem, 1950 li yıllarda bu kasabada öğretmenlik yapmış.', 'Sayıya gelen ek kesme işaretiyle ayrılır: 1950’li.'],
  ['Kitabı okudumki anlatılanları daha iyi kavrayayım.', 'Bağlaç olan “ki” ayrı yazılır: okudum ki.'],
  ['Yarın ki maça bütün sınıf birlikte gideceğiz.', 'Sıfat yapan “-ki” bitişik yazılır: yarınki.'],
  ['Bu akşam gelirmisin diye defalarca sordu.', 'Soru eki ayrı yazılır: gelir misin.'],
  ['Müze, Pazartesi günleri ziyarete kapalıdır.', 'Belirli bir tarih bildirmeyen gün adı küçük harfle başlar: pazartesi.'],
  ['Tatilde Van gölü çevresinde yürüyüş yaptık.', 'Yer adına dâhil olan “Göl” sözcüğü büyük harfle başlar: Van Gölü.'],
  ['Bu öneriyi herhalukarda değerlendirmeye alacağız.', 'Doğrusu “her hâlükârda” biçimindedir.'],
  ['Yolculuk boyunca bir birimize hikâyeler anlattık.', '“Birbirimize” bitişik yazılır.'],
  ['Şöför, yolun kapalı olduğunu bize önceden söyledi.', 'Doğrusu “şoför”dür.'],
  ['Annem, orjinal tarifi büyükannemden öğrenmiş.', 'Doğrusu “orijinal”dir.'],
  ['Projede yalnış hesaplanan bölümleri baştan yaptık.', 'Doğrusu “yanlış”tır.'],
  ['Bu yanlız senin değil, hepimizin sorumluluğudur.', 'Doğrusu “yalnız”dır.'],
  ['Kütüphanede ki sessizlik çalışmamı kolaylaştırdı.', 'Sıfat yapan “-ki” bitişik yazılır: kütüphanedeki.'],
  ['Bahçedeki ağaçlardan üçde ikisi bu yıl meyve verdi.', 'Sert ünsüzden sonra ek “-te” olur: üçte ikisi.'],
  ['Hava kararınca birden bire yağmur başladı.', '“Birdenbire” bitişik yazılır.'],
  ['Eleştiriler onu yıldırmadı, bilakis daha da güçlendirdi ve süpriz bir başarı getirdi.', 'Doğrusu “sürpriz”dir.'],
  ['Teyzem, sınavı kazandığımı duyunca çok hoşnut oldu; bizide yemeğe çağırdı.', 'Bağlaç olan “de” ayrı yazılır: bizi de.'],
  ['Arkadaşım o kadar yorgunduki ayakkabılarını bile çıkaramadı.', 'Bağlaç olan “ki” ayrı yazılır: yorgundu ki.'],
  ['Bu yıl TÜBİTAK’ın yarışmasına okulumuzdan üç proje katıldı; ikiside finale kaldı.', 'Bağlaç olan “de” ayrı yazılır: ikisi de.'],
];

export const EXPRESSION_WRONG = [
  ['Yaklaşık iki yüze yakın öğrenci bu etkinliğe başvurdu.', '“Yaklaşık” ile “yakın” aynı anlamı veriyor, biri gereksiz.'],
  ['Bu konuyu aramızda karşılıklı tartışarak çözüme ulaştık.', '“Tartışmak” zaten karşılıklı yapılır, sözcük gereksiz.'],
  ['Kesinlikle yarın sizi arayabilir.', '“Kesinlikle” ile olasılık bildiren “arayabilir” çelişiyor.'],
  ['Ona her zaman güvenir ve desteklerdi.', '“Desteklerdi” için “onu” nesnesi eksik.'],
  ['Bu kitabı çok beğendim ve arkadaşlarıma da bahsettim.', '“Bahsettim” için “ondan” tümleci eksik.'],
  ['Herkes sessizce dinliyor, tek kelime etmiyordu.', 'İkinci yüklemin öznesi “hiç kimse” olmalı.'],
  ['Bu yöntemi ne öğretmenler ne de öğrenciler tam olarak benimsemedi.', '“Ne … ne de” bağlacı olumlu yüklem ister: benimsedi.'],
  ['Babam sigarayı hiç, kahveyi ise çok içerdi.', 'Birinci bölümün yüklemi “içmezdi” olmalı.'],
  ['Geri iade edilen ürünlerin parası bir haftada yatırılıyor.', '“İade” zaten geri vermektir, “geri” gereksiz.'],
  ['Yanındaki arkadaşının kulağına sessizce fısıldadı.', '“Fısıldamak” zaten sessiz yapılır, sözcük gereksiz.'],
  ['Düzenli çalışması, sınavda yüksek puan almasına yol açtı.', '“Yol açmak” olumsuz sonuçlar için kullanılır: “almasını sağladı” olmalı.'],
  ['Bu yıl hem kültürel hem de spor etkinliklerine katıldık.', 'Sıfat ve isim tamlaması ortak tamlanana bağlanmış: kültürel etkinliklere ve spor etkinliklerine.'],
  ['Doktor, hastanın tedavisini ve ilaçlarını düzenli kullanmasını istedi.', '“Tedavisini” sözcüğü “kullanmasını” eylemine bağlanamaz.'],
  ['Başarısızlığını, çalışma arkadaşlarının desteği sayesinde açıkladı.', '“Sayesinde” burada yanlış anlamda kullanılmış.'],
  ['Şüphesiz bu işi o yapmış olsa gerek.', '“Şüphesiz” ile olasılık bildiren “olsa gerek” çelişiyor.'],
  ['Genç yazarın ilk öyküleri, kendi öz yaşam öyküsünden izler taşır.', '“Öz” zaten kendi demektir, “kendi” gereksiz.'],
  ['Toplantıda alınan kararlar, üyeler tarafından oylayarak kabul edildi.', 'Çatı uyuşmazlığı var: “oylanarak kabul edildi” olmalı.'],
  ['Bu köprü, kentin iki yakasını birbirine bağlar ve ulaşımı kolaylaşır.', 'İkinci yüklem “kolaylaştırır” olmalı.'],
  ['Hava durumu yarın kar yağacağını ve soğuk olacak diyor.', 'Yan cümleler uyumsuz: “soğuk olacağını söylüyor” olmalı.'],
  ['Öğretmenimiz bizi hem sever hem de çok yardım ederdi.', '“Yardım ederdi” için “bize” tümleci eksik.'],
  ['Müzeyi gezmeye gelen turistlerin sayısı bu yıl epey çoğaldılar.', 'Özne “sayısı” tekildir: “epey arttı” olmalı.'],
  ['Az sonra birazdan toplantı başlayacak, salona geçelim.', '“Az sonra” ile “birazdan” aynı anlamda.'],
  ['Eminim ki bu saatte evde olabilir.', '“Eminim” ile olasılık bildiren “olabilir” çelişiyor.'],
];

/** Yazımı ve anlatımı kusursuz cümleler */
export const CLEAN_SENTENCES = [
  'Bir an önce yola çıkarsak akşam yemeğine yetişebiliriz.', 'Hiçbirimiz bu sorunun kolayca çözüleceğini düşünmemiştik.',
  'Sanatçı, son sergisinde çocukluğunun geçtiği sokakları resmetmiş.', 'Birçok araştırmacı bu bulguyu temkinli bir dille karşıladı.',
  'Sen de gelirsen takımımız tamamlanmış olacak.', 'Akşamki programda eski dostlarla uzun uzun sohbet ettik.',
  'Pek çok kişi bu romanın sonunu şaşırtıcı bulmuş.', 'Ne var ki planladığımız gezi yağmur yüzünden ertelendi.',
  'Çocuklar, bahçedeki kediye bir kap su bıraktılar.', 'Bu kadar az ışıkta kitap okumak gözlerini yorar.',
  'Oysaki bize gelmeden önce haber vereceğini söylemişti.', 'Kasabanın meydanındaki çınar, üç yüz yıldır ayakta duruyor.',
  'Herhangi bir sorun olursa beni aramaktan çekinme.', 'Araştırma, düzenli uykunun öğrenmeyi kolaylaştırdığını gösteriyor.',
  'O gün istasyonda bizi karşılayan kimse yoktu.', 'Yazar, kısa cümlelerle güçlü bir gerilim kurmayı başarıyor.',
  'Mademki geldin, bir çayımızı iç de öyle git.', 'Dün geceden beri aralıksız kar yağıyor.',
  'Bu türkünün sözlerini dedemden öğrenmiştim.', 'Belki de en doğru karar, biraz beklemekti.',
  'Laboratuvardaki deney beklediğimizden kısa sürdü.', 'Kitaplığın en üst rafına uzanmak için tabureye çıktı.',
  'Eleştirmenlerin çoğu, filmin müziklerini övgüyle andı.', 'Ankara’dan İzmir’e giden tren yarım saat gecikti.',
];

/** Tek anlam ilişkisi taşıyan cümleler: [soru kökü, cümleler] */
export const RELATIONS = [
  ['neden-sonuç ilişkisi', ['Yoğun sis nedeniyle vapur seferleri iptal edildi.', 'Çok yorulduğundan toplantının sonunu bekleyemedi.', 'Bahçe aylarca sulanmadığı için çimler sararmış.', 'Sesi kısıldığından şarkıyı yarıda bıraktı.', 'Yol kapalı olduğu için köye ulaşamadık.', 'Uykusuz kaldığından gözleri kızarmıştı.']],
  ['amaç-sonuç ilişkisi', ['Geniş kitlelere ulaşmak için romanını çevirtti.', 'Yarışmaya hazırlanmak üzere erkenden spor salonuna gitti.', 'Dedesinin gönlünü almak için ona mektup yazdı.', 'Çocuklar üşümesin diye sobayı yaktı.', 'Yabancı dilini geliştirmek amacıyla kursa yazıldı.', 'Sessiz bir ortam bulmak için kütüphaneye geçti.']],
  ['koşul-sonuç ilişkisi', ['Biletleri erken alırsak ön sırada otururuz.', 'Düzenli çalışmadıkça bu dili öğrenemezsin.', 'Akşama geri getirmek üzere bisikletimi alabilirsin.', 'Hava açarsa öğleden sonra yürüyüşe çıkarız.', 'Kuralları kabul ettiğin takdirde takıma katılırsın.', 'Ödevini bitirmen şartıyla maçı izleyebilirsin.']],
  ['karşılaştırma', ['Bu yılki sergi, geçen yılkinden daha zengindi.', 'Öyküleri, şiirlerinden çok ilgi gördü.', 'Kentin en eski yapısı bu küçük hamamdır.', 'Kardeşi ondan daha sabırlı davranıyordu.', 'Yeni parkur, eskisine göre epey dik.', 'Sınıfta matematiği en çok seven öğrenci oydu.']],
  ['nesnel bir yargı', ['Roman, 1998 yılında üç bölüm hâlinde yayımlandı.', 'Müzede iki yüz on dört parça eser sergileniyor.', 'Filmin çekimleri Kars ve Ardahan’da yapıldı.', 'Şairin ilk kitabı kırk iki şiirden oluşuyor.', 'Kütüphane hafta içi dokuzda açılıyor.', 'Oyunun başrolünde iki kadın oyuncu var.']],
];
/** Yukarıdaki ilişkilerin hiçbirini taşımayan öznel cümleler */
export const PLAIN_SENTENCES = [
  'Ne güzel bir akşamdı o akşam!', 'Yazarın dili insanın içini ısıtıyor.', 'Bu şarkıda tarifsiz bir hüzün var.', 'Kasaba, sonbaharda bambaşka bir havaya bürünüyor.',
  'Oyuncunun sahnedeki duruşu büyüleyiciydi.', 'Ressamın fırçasından çıkan maviler göz alıcı.', 'Keşke o günler geri gelse.', 'Sanırım bu akşam bize uğrayacak.',
  'Romanın kahramanı içimizden biri gibi sıcacık.', 'Bu köyün ekmeğine doyum olmaz.', 'Anlatımındaki doğallık okuru hemen kavrıyor.', 'Böyle içten bir teşekkürü uzun zamandır duymamıştım.',
];
