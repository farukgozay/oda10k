// Sitenin tek ayar dosyası. Kurulum adımları KURULUM.md içinde.

// Firebase konsolundaki "Web uygulaması" ekranından kopyalanır.
// Bu değerler gizli değildir; erişimi firestore.rules denetler.
// apiKey boş kaldığı sürece site DEMO modunda açılır (veriler sadece o cihazda durur).
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCgjYaZQhHm4SGFGqUOjRC-Lmss-veHJKs',
  authDomain: 'oda10k-tirmanis.firebaseapp.com',
  projectId: 'oda10k-tirmanis',
  appId: '1:64136287615:web:950a9be1db53c157f5764a',
};

// Firebase her hesap için e-posta ister; kullanıcı adından bu uzantıyla uydurma bir adres üretilir.
export const LOGIN_DOMAIN = 'oda10k.example';

export const SEASON = {
  start: '2026-12-28',
  tyt: '2027-06-19',
  ayt: '2027-06-20',
};

// Analiz ekranındaki ilk hedefler. Herkes profilinden kendi hedefini değiştirebilir.
export const DEFAULT_GOALS = { TYT: 100, AYT: 68 };
