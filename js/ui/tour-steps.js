import { RULES } from '../core/scoring.js';

const fmt = (n) => n.toLocaleString('tr-TR');

/** Öğreticinin adımları: hangi sekme, ekranda neresi aydınlanacak, ne yazacak. */
export const TOUR_STEPS = [
  { route: 'dag', target: '.peak', title: 'Burası dağ',
    text: `Hepiniz aynı dağdasınız. Puan topladıkça karakterin yukarı çıkar, ${fmt(RULES.summitXp)} puan zirve demek. Sarı bayrak, sınava kadar zirveye yetişmek için bugün olman gereken yer. Bayrağın altındaysan telaş yok, biraz hızlan.` },
  { route: 'dag', target: '.signs li:nth-child(1)', title: 'Günün kapışması',
    text: `Her gün herkese aynı 10 soru, TYT ve AYT karışık. Doğru cevap ${RULES.quizRight} puan, hızlıysan ${RULES.quizSpeed} puana kadar ek var. Pazar günü puanlar iki kat. Her gün bitirirsen serin uzar, haftada bir kaçırdığın gün affedilir.` },
  { route: 'dag', target: '.signs li:nth-child(2)', title: 'Yıldırım turu',
    text: `${RULES.boltSeconds} saniyen var, cümle doğru mu yanlış mı? Doğru ${RULES.boltPoint} puan kazandırır, yanlış ${RULES.boltPoint} puan götürür. Günde tek hak, o yüzden otobüste başlatma.` },
  { route: 'dag', target: '.signs li:nth-child(3)', title: 'Günün canavarı',
    text: `Tek ama zor bir soru. Soruyu görmeden ${RULES.stakes.join(', ')} puandan birini yatırırsın. Bilirsen ${RULES.bossWin} puan ve yatırdığın kadarı senin. Bilemezsen yatırdığını canavar yer.` },
  { route: 'dag', target: '.signs li:nth-child(4)', title: 'Emek defteri',
    text: `Bugün ne çalıştığını yaz: ders, konu, süre, doğru ve yanlış. Hem puan verir (günde en çok ${RULES.logMinutesMax + RULES.logQuestionsMax}) hem de analizini besler.` },
  { route: 'dag', target: '.panel:has(.board)', title: 'Sıralama',
    text: 'Bugün, hafta ve sezon sıralaması burada. Birine dokunursan profilini görür, hazır laflardan birini atabilirsin. Haftayı birinci bitiren şampiyon olur.' },
  { route: 'dag', target: '.beast', title: 'Haftanın canavarı',
    text: `Bunu tek başına yenemezsin. Herkesin o hafta topladığı puan ortak canavara vurur. Pazar bitmeden devrilirse o hafta puan alan herkese ${RULES.beastBonus} puan.` },
  { route: 'dag', target: '.prize', title: 'Haftanın iddiası',
    text: 'Kaybeden ne yapacak? Çay mı demleyecek, bulaşık mı yıkayacak? Buraya yazın, sonra kimse “öyle dememiştim” diyemesin.' },
  { route: 'deneme', target: '.screen-head', title: 'Deneme arenası',
    text: `Okulda deneme mi oldunuz? Biri “Yeni deneme” ile açar, herkes doğru ve yanlışını girer. Kendi ortalamanı geçtiğin her net ${RULES.perNetGain} puan. Netini önceden tahmin et, en yakın bilen ${RULES.bestGuess} puan alır.` },
  { route: 'tuzak', target: '.screen-head', title: 'Tuzak sorular',
    text: `Seni kandıran soruyu bul, fotoğrafını çek, arkadaşlarının önüne bırak. Düşen her kişi sana ${RULES.duelFooled} puan yazar, doğru bilen kendine ${RULES.duelRight} puan alır. Günde bir tuzak kurabilirsin.` },
  { route: 'analiz', target: '.recipe', title: 'Analiz',
    text: 'Netlerin, sürelerin ve konu yanlışların burada toplanır. Reçete kutusu bu hafta bakman gereken 3 konuyu söyler. Deneme ve emek defteri girdikçe akıllanır, boş bırakırsan o da boş boş bakar.' },
  { route: 'ben', target: '.shop-panel', title: 'Kantin ve karakterin',
    text: `Her 10 puan 1 jeton, her rozet ${RULES.badgeCoins} jeton. Jetonla ördek, çay, taç gibi şapkalar alırsın. Rozetlerin ve net hedefin de bu sayfada.` },
  { route: 'dag', target: '.signs', title: 'Hepsi bu',
    text: 'Günde 15-20 dakika yeter, sonra ders başına. İlk işin Günün kapışması. Bu turu tekrar görmek istersen Ben sekmesinin en altında.' },
];
