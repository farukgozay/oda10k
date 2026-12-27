export const SUBJECTS = {
  mat: { name: 'Matematik' },
  geo: { name: 'Geometri' },
  fiz: { name: 'Fizik' },
  kim: { name: 'Kimya' },
  bio: { name: 'Biyoloji' },
  tr: { name: 'Türkçe' },
  sos: { name: 'Sosyal' },
};

const list = (subject, names) =>
  Object.entries(names).map(([key, name]) => ({ id: `${subject}.${key}`, subject, name }));

export const TOPICS = [
  ...list('mat', {
    temel: 'Temel kavramlar', bolme: 'Bölünebilme, EBOB-EKOK', mutlak: 'Mutlak değer ve eşitsizlik',
    uslu: 'Üslü ve köklü sayılar', problem: 'Problemler', kume: 'Kümeler ve mantık', fonksiyon: 'Fonksiyonlar',
    polinom: 'Polinomlar', denklem: 'İkinci derece denklem', parabol: 'Parabol', sayma: 'Permütasyon ve kombinasyon',
    olasilik: 'Olasılık', trigo: 'Trigonometri', log: 'Logaritma', dizi: 'Diziler', limit: 'Limit ve süreklilik',
    turev: 'Türev', integral: 'İntegral',
  }),
  ...list('geo', {
    ucgen: 'Üçgenler', cokgen: 'Çokgen ve dörtgenler', cember: 'Çember ve daire', analitik: 'Analitik geometri', kati: 'Katı cisimler',
  }),
  ...list('fiz', {
    madde: 'Madde ve kaldırma kuvveti', isi: 'Isı ve sıcaklık', hareket: 'Hareket ve atışlar', kuvvet: 'Kuvvet ve Newton yasaları',
    enerji: 'İş, güç, enerji', momentum: 'İtme ve momentum', tork: 'Tork ve denge', elektrik: 'Elektrik',
    manyetik: 'Manyetizma ve indüksiyon', cember: 'Çembersel ve harmonik hareket', optik: 'Optik', dalga: 'Dalgalar', modern: 'Modern fizik',
  }),
  ...list('kim', {
    atom: 'Atom ve periyodik sistem', bag: 'Kimyasal türler arası etkileşim', mol: 'Mol ve hesaplamalar', gaz: 'Gazlar',
    cozelti: 'Çözeltiler', enerji: 'Tepkimelerde enerji', hiz: 'Tepkime hızı', denge: 'Kimyasal denge', asit: 'Asit-baz dengesi',
    elektro: 'Elektrokimya', organik: 'Organik kimya',
  }),
  ...list('bio', {
    hucre: 'Hücre', canli: 'Canlıların ortak özellikleri ve sınıflandırma', bolunme: 'Hücre bölünmeleri', kalitim: 'Kalıtım',
    ekoloji: 'Ekoloji', sistem: 'İnsan fizyolojisi', gen: 'Genden proteine', enerji: 'Canlılarda enerji dönüşümü', bitki: 'Bitki biyolojisi',
  }),
  ...list('tr', {
    paragraf: 'Paragraf', anlam: 'Sözcükte ve cümlede anlam', yazim: 'Yazım kuralları', noktalama: 'Noktalama', dil: 'Dil bilgisi',
  }),
  ...list('sos', { tarih: 'Tarih', cografya: 'Coğrafya', felsefe: 'Felsefe', din: 'Din kültürü' }),
];

const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

/** @returns {{id: string, subject: string, name: string}} */
export const topicOf = (id) => TOPIC_BY_ID[id] ?? { id, subject: id.split('.')[0], name: id };

/** Deneme bölümleri: total = soru sayısı, topics = yanlış konusu seçilebilecek dersler */
export const EXAMS = {
  TYT: [
    { id: 'tr', name: 'Türkçe', total: 40, topics: ['tr'] },
    { id: 'sos', name: 'Sosyal', total: 20, topics: ['sos'] },
    { id: 'mat', name: 'Matematik', total: 40, topics: ['mat', 'geo'] },
    { id: 'fen', name: 'Fen', total: 20, topics: ['fiz', 'kim', 'bio'] },
  ],
  AYT: [
    { id: 'mat', name: 'Matematik', total: 40, topics: ['mat', 'geo'] },
    { id: 'fiz', name: 'Fizik', total: 14, topics: ['fiz'] },
    { id: 'kim', name: 'Kimya', total: 13, topics: ['kim'] },
    { id: 'bio', name: 'Biyoloji', total: 13, topics: ['bio'] },
  ],
};

export const examTotal = (type) => EXAMS[type].reduce((sum, part) => sum + part.total, 0);
