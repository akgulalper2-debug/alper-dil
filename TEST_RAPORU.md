# ALPER RUSSIAN — Test Raporu

## v1.8.3 — Rusça kursu eğitim kalitesi denetimi (öğretmen + geliştirici) (04.12.2026)

| # | Kontrol | Yöntem | Sonuç |
|---|---|---|---|
| 1 | Türkçe okunuşlar gerçek telaffuza yakın mı | 223 ifadenin okunuşu kelime kelime Rusça yazımla karşılaştırıldı: vurgulu hece = BÜYÜK hece, vurgusuz "о" → "a", kelime sonunda ötümsüzleşme (б→p, в→f, г→k, д→t, ж→ş, з→s), sonraki ünsüzün etkisi | ✅ Hata 0. Bilinçli konuşma biçimleri doğru: пожалуйста → paJAlsta, не за что → NYEzaşta, в наличии → v (ünlü/ötümlü önünde ötümsüzleşme yok) |
| 2 | Vurgu işaretleri doğru mu | ~430 farklı vurgulu kelime tek tek okundu; çok heceli her kelimede tek vurgu, yalnız ünlüde; ё her zaman vurgulu. Hâl ekine göre değişen vurgular ayrıca bakıldı (стены́ / сте́ны, ма́стера / мастера́, здо́рово / здоро́во) | ✅ Hata 0 |
| 3 | Aynı kelime gereksiz tekrar ediliyor mu | Aynı ifade (tam eşleşme): 0. İç içe ifadeler (ör. "Спасибо" → "Спасибо большое") bilinçli kalıp kurma. 90 günlük simülasyonda hiçbir ifade iki kez "yeni" gelmiyor | ✅ Bir sıra hatası düzeltildi: "Можно?" 2. fazdaydı ama onu kullanan "Можно картой?" 1. fazdaydı → "Можно?" nezaket konusuna (1. faz) alındı |
| 4 | 15 dakikalık program uygulanabilir mi | Günde 3–5 yeni ifade (simülasyonda en fazla 5), ders içi tekrar en fazla 5 kart; tahmini süre ~11–14 dk | ✅ |
| 5 | Öğrenilmemiş gramerle karşılaşma | Faz 1–2'nin 75 ifadesi okundu: kalıp cümle (chunk) olarak, kullanım notuyla veriliyor. Sırası gelmemiş fazdan ifade öğretilmiyor; test seçeneklerinde de görünmüyor (v1.8.2) | ✅ |
| 6 | Tekrar sistemine aktarım | Gün 1 dersi doğru cevaplarla oynatıldı → 3 kart, ertesi güne. Bir gün ileri alındı → Ana sayfada "3 tekrar", rozet 3, Gün 2 dersi önce bu 3 kartı sordu, yeni ifadeler g004–g006 (eskiler tekrar öğretilmedi). ZOR → aynı oturumda yeniden, BİRAZ → yarın, BİLİYORUM → 3/7 gün | ✅ |
| 7 | İnternet kesilince | Site paketi `/dil/` altında açıldı, sunucu kapatıldı: ders, senaryo (Latin harfle cevap "Doğru"), alfabe testi, kişisel kelimeler ve kayıt çalıştı | ✅ |
| 8 | Android Chrome ekranları | 375 px'te 15 ekran: yatay taşma 0, 40 px altı dokunma alanı 0, 16 px altı giriş yazısı 0, kırık iç bağlantı 0, JavaScript hatası 0; geri düğmesi bir önceki ekrana dönüyor | ✅ |

Diğer: telefon ana ekranındaki kısa ad "ALPER DİL" yapıldı.

---

## v1.8.2 — Sürüm 2: iki kurs, profiller, site paketi (04.12.2026)

**Ortam:** Windows 11, Chromium tabanlı tarayıcı paneli; yerel sunucular `http://localhost:8770` (proje) ve `http://localhost:8771/dil/` (site paketi, alt klasör denemesi). Test sonrası bütün deneme profilleri, önbellek ve service worker kayıtları silindi.

### Özet
| Alan | Sonuç |
|---|---|
| Profil sistemi (oluştur, değiştir, sil, eski kaydın taşınması) | ✅ Geçti |
| Rusça arayüz: 311 metin, eksik çeviri 0; 19 ekran + geçersiz adresler | ✅ Geçti |
| Türkçe kurs içeriği: 224 ifade, 29 harf, 33 senaryo | ✅ Geçti |
| Kiril okunuş denetimi (468 kelime, harf kuralları) | ✅ 1 hata bulundu, düzeltildi |
| 90 günlük Türkçe program simülasyonu | ✅ 224 ifadenin hepsi öğretiliyor, ileri fazdan çekme 0 |
| Senaryo cevapları (230 cevap, özel harfli ve harfsiz) | ✅ Hepsi "Doğru" |
| Ders akışı (Türkçe kurs, Gün 1) | ✅ Geçti |
| Yedek al / geri yükle, kurs uyuşmazlığı reddi | ✅ Geçti (yeni korumayla) |
| Pembe–mor tema (Türkçe kurs, koyu ve açık), Rusça kurs mavi kaldı | ✅ Geçti |
| Mobil (375 px) | ✅ Taşma yok |
| Rusça kurs gerileme testi | ✅ Geçti |
| Alt klasörde çalışma (`/dil/`): service worker kapsamı yalnız `/dil/` | ✅ Geçti |
| Çevrimdışı (sunucu kapalı) — site paketiyle | ✅ Geçti |
| Gerçek telefonda ses, klavye, ana ekrana kurulum | ⏳ Yayından sonra telefonda denenmeli |
| Rusça metinlerin anadil kontrolü | ⏳ Anadili Rusça biri okumalı |

### Bu denetimde bulunan ve düzeltilen sorunlar
| # | Sorun | Etki | Düzeltme |
|---|---|---|---|
| 1 | Başka kursun yedeği açık profile yüklenebiliyordu (ör. Rusça kurs yedeği → Türkçe profil) | Kartlar karışır, ilerleme bozulurdu | Kurs uyuşmazsa yedek reddediliyor, iki dilde açıklama; mevcut veri değişmiyor. Kursu yazılı olmayan eski yedekler Rusça kursu sayılıyor |
| 2 | Mini test ve dinlemede yanlış seçenekler bazen sırası gelmemiş konulardan geliyordu (Gün 1'de "Katılmıyorum") | Öğrenci tanımadığı ifadelerle karşılaşıyordu | Yanlış seçenekler önce şimdiki ve önceki fazlardan seçiliyor (iki kursta da) |
| 3 | tt001 okunuşu "чаарабилир" | Yanlış telaffuz | "чаырабилир" |
| 4 | "Kaydedilemedi" uyarısı Türkçe kursunda Türkçe çıkıyordu | Arayüz dili karışıyordu | Rusça çevirisi eklendi |
| 5 | Açılış ekranında (profil yokken) "internetsiz çalışır" mesajı yalnız Türkçeydi | Rusça konuşan kullanıcı anlamazdı | Mesaj iki dilde |
| 6 | Sayfa açıklaması, manifest ve çevrimdışı uyarı sayfası "Alper için kişisel, Rusça" diyordu | Herkese açık sitede yanlış tanıtım | İki dilde, iki kursu anlatan metin |

### Türkçe kurs — içerik denetimi (öğretmen gözüyle)
- 224 ifade: kimlikler benzersiz, alanlar dolu, Türkçe alanlarda Kiril yok, okunuşta Latin yok, her ifadede iki dilli örnek.
- Kiril okunuş harf kurallarıyla karşılaştırıldı (ş→ш, ç→ч, c→дж, ı→ы, j→ж, ü→ю, ö→ё, h→х): 468 kelimede 1 hata (düzeltildi).
- Vurgu işareti yalnız emin olunan 46 ifadede, yalnız ünlüden sonra.
- Senaryolar: 33 senaryo (20 günlük + 13 inşaat), 90 adım. Kahraman Aisena (kadın): ustalar "abla" diye hitap ediyor, notta açıklanıyor. Zorlanılan adımlardaki hazır ifadeler (77 bağlantı) tekrar kartlarına ekleniyor.
- Program: 6 faz, günde 3–5 yeni ifade; pekiştirme günleri 14–15, 29–30, 57–60, 72–75, 89–90.

### Bilinen sınırlamalar
- Rusça arayüz metinleri ve açıklamalar anadili Rusça biri tarafından okunmadı.
- Test bilgisayarında Türkçe ses (tr-TR) vardı, Rusça ses yoktu; Rusça ses telefonda denenmeli.
- Manifestteki kısa ad "Rusça" — Türkçe kursu kullananların ana ekranında da bu ad görünür.

---

## v1.1.1 — Eğitim kalitesi ve teknik denetim (04.12.2026)

### Bulunan ve düzeltilen hatalar
| # | Sorun | Etki | Düzeltme |
|---|---|---|---|
| 1 | **w010** "Ну́жна доставка" — vurgu yanlış | Yanlış telaffuz öğretiliyordu | "Нужна́ доставка" + not: "ну́жно" ama "нужна́" |
| 2 | **g052** Latin yazım "deshevo" | Kurala aykırı (ё → yo) | "Eto dyoshevo." + "ё her zaman vurguludur" notu |
| 3 | **90 günlük programda içerik 60. günde bitiyordu**; 61–90. günlerde hiç yeni ifade yoktu | Program 90 güne yayılmıyordu | Fazlar yeniden dengelendi; günlük yeni ifade sayısı fazın kalan içeriğine göre hesaplanıyor (3–5) |
| 4 | Faz içeriği bitince **sonraki fazdan** ifade çekiliyordu (ör. inşaat kelimeleri Gün 42'de) | Öğrenci henüz sırası gelmemiş konuyla karşılaşıyordu | Sonraki fazdan çekme kaldırıldı; faz erken biterse "pekiştirme günü" (tekrar + zor ifadeler + yazma) |
| 5 | İnşaat senaryoları programın başında "önerilen" olabiliyordu | Erken zorluk | Öneri programın fazına göre; Gün 46'dan önce inşaat senaryoları "İleri" etiketli |
| 6 | İfade ve kategori sayfalarında geçen süre günlük hedefe sayılmıyordu | Çalışma süresi eksik görünüyordu | Bu sayfalar da çalışma süresine dahil |
| 7 | Önce "ZOR" deyip sonra öğrenilen ifade "yeni öğrenilen" sayısına eklenmiyordu | Haftalık raporda eksik sayım | İlk başarılı cevapta bir kez sayılıyor |
| 8 | Yeni sürüm yüklendiğinde açık sayfa **eski kodla** çalışmaya devam ediyordu | Güncelleme ancak ikinci açılışta etkin oluyordu | Yeni sürüm gelince ilerleme kaydedilip sayfa bir kez otomatik yenileniyor |
| 9 | Geçersiz kategori adresinde başlık "yok" yazıyordu | Görsel | Başlık "Kategori" |

### Yeni program yapısı (90 gün, 223 ifade)
| Faz | Günler | Konular | Yeni ifade | İnşaat | Pekiştirme günü |
|---|---|---|---|---|---|
| 1 Temeller | 1–15 | Selamlaşma, nezaket, sayılar | 37 | 0 | 2 |
| 2 Konuşmayı sürdürmek | 16–30 | Günlük konuşma, soru sorma, acil durum | 38 | 0 | 2 |
| 3 Şehirde hayat | 31–45 | Alışveriş, kafe, taksi, yol tarifi | 46 | 0 | 0 |
| 4 Telefon, zaman, şantiyeye giriş | 46–60 | Telefon, randevu, şantiye, ekip, güvenlik | 33 | 12 | 4 |
| 5 Sosyal hayat ve şantiye işleri | 61–75 | Arkadaşlar, malzeme, ölçü, program, işçilik, gazbeton | 32 | 21 | 4 |
| 6 İnce işler ve profesyonel iletişim | 76–90 | Fikirler, sıva, alçıpan, seramik, kalite, kusur, metraj, toplantı | 37 | 26 | 2 |

Simülasyon (90 gün): 223 ifadenin tamamı öğretiliyor, **hiçbir ifade sırası gelmeden öğretilmiyor**, hiçbir ifade iki kez "yeni" olarak gelmiyor.

### 15 dakikalık ders — süre tahmini
| Adım | Miktar | Tahmini süre |
|---|---|---|
| Hızlı tekrar | en fazla 5 kart × ~20 sn | ~2 dk |
| Yeni ifadeler | 3–5 × ~60 sn (dinle, oku, sesli tekrar) | ~3–5 dk |
| Dinleme | 3–5 × ~25 sn | ~2 dk |
| Yazma pratiği | 3–5 × ~50 sn | ~3–4 dk |
| Mini test | 3–5 × ~15 sn | ~1 dk |
| **Toplam** | | **~11–14 dk** |
Ders içindeki tekrar 5 kartla sınırlı; biriken tekrarlar ayrıca Tekrar sekmesinde yapılır. Tekrar 20'yi geçerse yeni ifade otomatik azalır.

### İçerik denetimi (öğretmen gözüyle)
- 223 ifade tek tek okundu. Vurgu ↔ okunuş tutarlılığı otomatik karşılaştırıldı: **356 kelimede uyuşmazlık 0** (düzeltmeden sonra).
- Telaffuz kuralları otomatik denetlendi: vurgusuz "о" → "a" (204 örnek, hata 0); vurgusuz "е/я" → "i"; kelime sonunda sertleşme (б→p, в→f, г→k, д→t, ж→ş, з→s) — hata 0. Özel durumlar doğru: сч → şş (счёт), чн → şn (конечно), г → v (сегодня, ничего), вчера → fçiRA, без + sert ünsüz → bis/bes.
- Aynı ifade iki kez yok (tam eşleşme kontrolü: 0).
- Senaryo cevaplarının hepsi Kiril ve Latin yazımla "Doğru" kabul ediliyor (0 hata).

### Teknik test (geliştirici gözüyle)
- **Tekrar aktarımı:** Gün 1'de öğrenilen ifadeler ertesi gün tekrara geldi; zorlanılan ifade aynı gün tekrar soruldu; Gün 2'de daha önce öğretilen ifade yeniden öğretilmedi; seri 2 gün.
- **Android Chrome (Pixel 8 öykünmesi, 375 px):** 14 ekranda yatay taşma 0, 40 px altı dokunma alanı 0, kırık iç bağlantı 0, 16 px altı giriş yazısı 0. Manifest: standalone, 192/512/maskable ikonlar erişilebilir. Geri düğmesi bir önceki ekrana dönüyor.
- **Çevrimdışı (v1.1.0 ile tekrar):** Sunucu kapatıldı → uygulama açıldı; senaryo cevaplandı, ders ekranı açıldı, kişisel kelime kaydedildi (localStorage'a yazıldı), rapor açıldı.
- **Güncelleme:** v1.0.0 → v1.1.0 → v1.1.1 geçişlerinde eski önbellek silindi, yeni sürüm yüklendi, ilerleme (gün, kartlar, kişisel kelimeler) korundu.
- JavaScript hatası: 0.

---

## v1.0.0 — İlk sürüm testi

**Tarih:** 04.12.2026
**Ortam:** Windows 11, Chromium tabanlı tarayıcı paneli, yerel sunucu `http://localhost:8770` (Python http.server)
**Yöntem:** Her geliştirme döneminin sonunda ve en sonda tarayıcıda otomatik betiklerle akış testi + ekran görüntüsüyle görsel kontrol. Testten sonra deneme verisi her seferinde silindi.

## Özet

| Alan | Sonuç |
|---|---|
| İçerik denetimi (223 ifade, 33 alfabe harfi, 33 senaryo) | ✅ Geçti |
| Bütün ekranlar ve geçersiz adresler | ✅ Geçti |
| 15 dakikalık ders akışı (baştan sona) | ✅ Geçti |
| Aralıklı tekrar (ZOR / BİRAZ / BİLİYORUM) | ✅ Geçti |
| Senaryo cevap değerlendirme | ✅ Geçti |
| Alfabe testi, haftalık rapor, kişisel kelimeler | ✅ Geçti |
| Kalıcılık (sayfa yenileme) | ✅ Geçti |
| Yedek al / geri yükle / hatalı dosya reddi | ✅ Geçti |
| Bozuk kayıttan kurtarma | ✅ Geçti |
| Çevrimdışı çalışma (sunucu kapalıyken) | ✅ Geçti |
| Mobil görünüm (375 px) | ✅ Geçti |
| Ses yoksa yedek davranış | ✅ Geçti |
| Gerçek Rusça ses (telefonda) | ⏳ Telefonda denenmeli (test ortamında Rusça ses yok) |
| Ana ekrana kurulum (HTTPS) | ⏳ Yayından sonra telefonda denenmeli |

## Ayrıntılar

### 1. İçerik denetimi
- 223 ifade: kimlikler benzersiz; Rusça, Latin, okunuş ve anlam alanları dolu; kategori ve resmiyet geçerli; her ifadenin örnek cümlesi var.
- Vurgu işareti: bir kelimede en fazla bir tane, yalnızca ünlüden sonra; birden çok heceli ve ё içermeyen her kelimede var. **1 hata bulundu ve düzeltildi** (g153 örnek cümlesinde "Кто-нибудь").
- Senaryolar: 33 senaryo, 69 adım; 13'ü inşaat. Her kabul edilen cevap hem Kiril hem Latin yazımla "Doğru" sayılıyor. Vurgu denetiminde hata yok.
- Örnek değerlendirmeler: `menya zovut Alper` → Doğru · `Алпер` → Yakın · `привет` → Tekrar · `ya budu zelenyy chay i plov` → Doğru · `с ндс` → Doğru.

### 2. Ekranlar
Ana Sayfa, Öğren, kategori, ifade, alfabe, alfabe testi, ders, Tekrar, Senaryolar, senaryo, Profil, rapor, kişisel kelimeler (liste/ekle/düzenle) açıldı. Geçersiz adresler (`#/yokboyle`, `#/expr/yok`, `#/scenario/yok`, `#/cat/yok`) çökmeden uygun mesaj gösterdi. Hiçbir ekranda JavaScript hatası yok.

### 3. Ders akışı
Gün 1 dersi otomatik oynatıldı: 4 yeni ifade → dinleme (1 bilerek yanlış) → yazma (doğru / küçük hatalı / Latin / boş) → mini test (1 bilerek yanlış).
- Değerlendirmeler doğru: doğru → yeşil, küçük hata → sarı, boş → kırmızı.
- Zorlanılan ifadeler listelendi ve aynı gün tekrar kuyruğuna girdi.
- Gün sayacı 1 → 2 ilerledi, günlük istatistik (süre, cevap, doğru, ders) kaydedildi.
- Gün 2 dersinin ortasında sayfa yenilendi → aynı adımdan devam etti.

### 4. Tekrar ekranı
- Kart ön yüzü → "Cevabı göster" → 3 düğme ve sonraki tekrar zamanı (bugün / yarın / 3 gün sonra).
- ZOR denen kart oturum sonunda yeniden soruldu. Ekrandan çıkıp dönünce kalınan yerden devam etti.
- Rozet (Tekrar sekmesindeki sayı) güncellendi; bitince gizlendi.

### 5. Senaryo, alfabe testi, rapor, kişisel kelimeler
- Senaryo puanı kaydedildi (%33 örneği), yanlış adımdaki ifadeler tekrar kartlarına eklendi.
- Alfabe testi iki modda da 10 soru, her soruda 4 farklı seçenek; harf istatistikleri kaydedildi.
- Rapor: bu hafta / geçen hafta karşılaştırması ve Türkçe öneriler. Doğruluk biçimi "%20" olarak düzeltildi.
- Kişisel kelime: boş alan uyarısı, ekleme (Latin otomatik), karta ekleme, düzenleme, silme (onaylı; kartı da silinir).

### 6. Kayıt ve yedek
- Sayfa yenilenince kartlar, kişisel kelimeler ve tema korundu.
- Yedek indir → sıfırla → geri yükle: kartlar, kişisel kelimeler, tema ve senaryo puanları birebir geri geldi.
- Reddedilen dosyalar (mevcut veri değişmeden): geçersiz JSON, başka uygulamanın dosyası, daha yeni şema (99), bozuk kart kaydı.
- Eksik alanlı eski yedek: otomatik tamamlandı (müfredat, alfabe, ayarlar).
- Bozuk kayıt: ayrı anahtarda saklandı, uygulama temiz kayıtla açıldı ve uyarı mesajı verdi.

### 7. Çevrimdışı
- Service worker kuruldu, 18 dosya `alper-russian-v1.0.0` önbelleğine alındı; "artık internetsiz de çalışır" bildirimi göründü.
- **Yerel sunucu durduruldu** (bağlantı denemesi "Uzak sunucuya bağlanılamıyor" verdi), sayfa yenilendi → uygulama ve veriler eksiksiz açıldı, ekranlar arasında gezinildi.

### 8. Mobil ve ses
- 375 px genişlikte 12 ekranda yatay taşma yok; alt menü ve düğmeler parmakla kullanılabilir boyutta.
- Test ortamında Rusça ses olmadığından Profil'de Türkçe kurulum talimatı gösterildi; dinleme adımı otomatik olarak okuma alıştırmasına döndü.

## Bilinen sınırlamalar
- **Vurgu doğruluğu** otomatik olarak kanıtlanamaz; bir anadil konuşucusuna kontrol ettirilmesi önerilir.
- **Ses kalitesi** telefonun TTS motoruna bağlıdır. Rusça ses paketi yüklü olmalıdır (README → Ses).
- İlerleme yalnızca o cihazdaki tarayıcıda saklanır; düzenli yedek alınmalıdır.
- Ana ekrana kurulum ve internetsiz mod için uygulamanın HTTPS adresinden açılması gerekir.
- Testler Android öykünmesiyle yapıldı; gerçek bir Android telefonda (ses, klavye, ana ekrana kurulum) son kontrol yayından sonra yapılmalıdır.
- Uygulama dil bilgisini ayrı dersler olarak öğretmez; kalıp cümlelerle (chunk) öğretir. Gerekli dil bilgisi notları ifadelerin "kullanım" satırında kısaca verilir.
