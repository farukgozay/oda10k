# Oda 10K

Yarışma ve deneme analizi sitesi. Skorlar **Firebase**'de (ücretsiz Spark planı), site **GitHub Pages**'te durur.

## Üyelik

Herkes sitede kullanıcı adı ve şifre yazıp **Üye ol**'a basar. Mail istenmez, uzunluk ya da karakter kuralı yoktur. Sonra takma adını yazıp karakterini yapar.

- Siteyi bulan herkes üye olabilir ve odadaki skorları görür. Bağlantıyı sadece arkadaşlarla paylaş.
- Unutulan şifre sıfırlanamaz. Yeni bir adla tekrar üye olmak gerekir, eski puanlar eski hesapta kalır.

## Baştan kurmak gerekirse

1. https://console.firebase.google.com adresinde proje aç, kart isterse kabul etme (Spark planında kal).
2. **Authentication** içinde **E-posta/Şifre** yöntemini etkinleştir. Hesap oluşturma izni açık kalmalı.
3. **Firestore Database** oluştur, **Kurallar** sekmesine `firestore.rules` dosyasının tamamını yapıştırıp yayınla.
4. **Proje ayarları → Web uygulaması** ekranındaki `apiKey`, `authDomain`, `projectId`, `appId` değerlerini `js/config.js` içine yaz. Bunlar gizli değildir.
5. Bu klasörün içindekileri herkese açık bir GitHub reposuna yükle, **Settings → Pages → main / (root)** seç.

## Sonradan

- **Espri eklemek:** `js/ui/jokes.js` içindeki listelere satır ekle.
- **Soru eklemek:** `js/questions/bank-fen.js` ve `bank-sozel.js`. Doğru şık hep ilk sıraya yazılır, site karıştırır.
- **Üye olmadan denemek:** Site adresinin sonuna `?demo` ekle. Gerçek odaya hiçbir şey yazılmaz.
- **Bilgisayarda denemek:** `npm run serve`, sonra `http://127.0.0.1:5174/?demo`. `?demo` yazılmazsa gerçek odaya bağlanır.
- **Testler:** `npm test`
