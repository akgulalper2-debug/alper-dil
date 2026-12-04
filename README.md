# ALPER RUSSIAN — İki kurslu dil öğrenme uygulaması

**İnternetsiz çalışan** bir dil öğrenme uygulaması (PWA). Telefonun ana ekranına uygulama gibi kurulur. İçinde iki kurs var:

| Kurs | Kimin için | Arayüz | Renk |
|---|---|---|---|
| **Rusça öğren** | Türkçe konuşanlar (Taşkent'te çalışan Türk mimar/mühendis) | Türkçe | Mavi |
| **Учить турецкий** | Rusça konuşanlar (Türk firmalarında çalışan ekip arkadaşları) | Rusça | Pembe–mor |

Açılışta **profil** seçilir veya oluşturulur. Her profilin ilerlemesi ayrıdır ve **yalnızca o cihazda** saklanır. Sunucu, hesap, reklam ya da veri toplama yoktur.

Sürüm: **v1.8.3** · Telefonda görünen ad: **ALPER DİL**

---

## İçerik

| | Rusça kursu | Türkçe kursu |
|---|---|---|
| Hazır ifadeler | 223 (164 günlük + 59 inşaat) | 224 (164 günlük + 60 inşaat) |
| Her ifadede | Kiril yazı, vurgu, Latin yazılış, Türkçe okunuş, anlam, resmiyet, not, örnek, ses | Türkçe yazı, Kiril okunuş, Rusça anlam, resmiyet, not, örnek, ses |
| Alfabe | 33 Kiril harfi, 4 grup + test | 29 Türk harfi, 4 grup + test |
| Program | 90 gün, 6 faz, günde ~15 dk | Aynı yapı |
| Senaryolar | 33 (20 günlük + 13 inşaat), 69 adım | 33 (20 günlük + 13 inşaat), 90 adım |
| Tekrar | Aralıklı tekrar (SM-2 tabanlı) | Aynı |
| Ek | Haftalık rapor, kişisel kelimeler, yedek | Aynı |

İki kurs da aynı 15 konu başlığını izler: selamlaşma → nezaket → sayılar → konuşma → soru → acil durum → alışveriş → kafe → taksi → yol tarifi → telefon → zaman → **şantiye** (ekip, güvenlik, malzeme, ölçü, iş programı, işçilik, tuğla/gazbeton, sıva, alçıpan, fayans, kalite, kusur, metraj, toplantı).

---

## Günlük kullanım (15 dakika)

1. **Ana Sayfa → "Bugünkü derse başla"**:
   1. Hızlı tekrar (en fazla 5 kart)
   2. Yeni ifadeler (3–5)
   3. Dinleme: sesi dinle, anlamını seç
   4. Aktif pratik: anlamı gör, hedef dilde yaz
   5. Mini test
2. Ders yarıda kalırsa **kaldığın yerden** devam eder.
3. Kalan zamanda **Tekrar** kartları ve bir **Senaryo**.

### 90 günlük program
| Faz | Günler | Konular |
|---|---|---|
| 1 | 1–15 | Selamlaşma, nezaket, sayılar ve fiyat |
| 2 | 16–30 | Konuşmayı sürdürme, soru sorma, acil durum |
| 3 | 31–45 | Alışveriş, kafe, taksi, yol tarifi |
| 4 | 46–60 | Telefon, zaman, **şantiyeye giriş** (ekip, iş güvenliği) |
| 5 | 61–75 | Sosyal hayat, malzeme, ölçü, iş programı, işçilik, gazbeton |
| 6 | 76–90 | Fikirler, sıva, alçıpan, fayans, kalite, kusur, metraj, toplantı |

- Sırası gelmemiş fazdan ifade öğretilmez (test seçeneklerinde de görünmez).
- Faz erken biterse kalan günler **pekiştirme günü** olur.
- Tekrar birikirse veya doğruluk düşerse yeni ifade sayısı azalır; doğruluk çok yüksekse artar.

### Yazarken
- **Rusça kursu:** Rusça klavye yoksa Latin harfle yazılabilir (`spasibo`, `menya zovut Alper`).
- **Türkçe kursu:** Türkçe klavye yoksa özel harfsiz yazılabilir (`tesekkurler` = teşekkürler). Uygulama doğru sayar ve özel harfli yazılışı gösterir.
- Noktalama ve vurgu işareti gerekmez; küçük yazım hataları "Yakın" sayılır.

---

## Ses

Uygulama telefonun kendi metin okuma (TTS) motorunu kullanır; internet gerekmez ama **ilgili dil paketi yüklü olmalıdır**:
- Rusça kursu → **Русский** ses paketi
- Türkçe kursu → **Türkçe** ses paketi

Android: Ayarlar → Erişilebilirlik (veya Sistem) → Metin okuma çıkışı → Google Konuşma Hizmetleri → ⚙ → Ses verilerini yükle → dili indir.
Profil → Ses → "Sesi dene" ile kontrol edilir. Ses yoksa uygulama yine çalışır; dinleme alıştırmaları okuma alıştırmasına dönüşür.

---

## GitHub Pages (şimdilik)

Site hazır olana kadar uygulama GitHub Pages'te yayınlanır:
- Uygulama: **https://akgulalper2-debug.github.io/alper-dil/**
- Depo: https://github.com/akgulalper2-debug/alper-dil
Depo kök klasörü doğrudan uygulamadır (index.html kökte). Güncelleme: sürümü artır → değişiklikleri GitHub'a gönder (`git push`) → 1–2 dakika içinde yeni sürüm yayında.
Depo herkese açıktır; içinde yalnız kod ve ders içeriği var. Kişisel ilerleme hiçbir zaman depoya veya sunucuya gitmez.

## alperakgul.com'a yükleme

Uygulama sitede **ayrı bir klasörde** çalışır: `https://alperakgul.com/dil/`. WordPress'in dosyalarına, temasına veya veritabanına **dokunulmaz**.

### 1. Paketi hazırla (bilgisayarda)
```powershell
& "C:\Users\akgul\OneDrive\Belgeler\KISISEL_PROJELER\alper-russian\paket-hazirla.ps1"
```
Sonuç: `KISISEL_PROJELER\alper-russian-site\dil\` klasörü ve `dil.zip`. Pakette yalnız uygulama dosyaları var (README, PLAN, test raporu ve betik yok).

### 2. Sunucuya yükle
1. Hosting panelinde (cPanel → **Dosya Yöneticisi**) veya FTP ile sitenin kök klasörünü aç (genellikle `public_html`; içinde `wp-config.php` olan klasör).
2. `dil.zip` dosyasını buraya yükle ve **Çıkart** de. Sonuç: `public_html/dil/index.html`.
   - `wp-content` veya tema klasörünün içine **koyma**.
3. `dil` klasöründe gizli `.htaccess` dosyası olmalı (Dosya Yöneticisi → Ayarlar → "Gizli dosyaları göster"). Bu dosya yalnız `/dil/` klasörü için geçerlidir; WordPress'in kendi `.htaccess` dosyası değişmez.

### 3. Kontrol et
- Telefonda Chrome ile `https://alperakgul.com/dil/` aç → açılış ekranı gelmeli.
- "Uygulama bu cihaza indirildi" mesajı → internetsiz mod hazır.
- Chrome menüsü (⋮) → **Ana ekrana ekle / Uygulamayı yükle**.
- Sitede önbellek eklentisi (LiteSpeed Cache, WP Rocket vb.) varsa `/dil/` adresini önbellek dışında bırak veya güncellemeden sonra önbelleği temizle.

### Güncelleme
1. Kodda veya içerikte değişiklik → `sw.js` içindeki `CACHE_VERSION` ve `js/app.js` içindeki `VERSION` artırılır (ör. `1.8.3` → `1.8.4`).
2. Paket betiği yeniden çalıştırılır, `dil` klasörü sunucuda yenisiyle değiştirilir.
3. Telefon internetteyken uygulama açılınca yeni sürümü indirir ve bir kez yenilenir; **ilerleme korunur**.

> HTTPS gerekir: ana ekrana kurulum ve internetsiz mod yalnız `https://` adreslerinde (veya `localhost`'ta) çalışır.

---

## Bilgisayarda deneme

```powershell
python -m http.server 8770 --bind 127.0.0.1 --directory "C:\Users\akgul\OneDrive\Belgeler\KISISEL_PROJELER\alper-russian"
```
Tarayıcıda `http://localhost:8770` adresini aç.

---

## Profiller ve yedekleme

- **Profil:** açılış ekranında oluşturulur (en fazla 12). Profil → "Profil değiştir / Adını değiştir / Sil".
- **Yedek al:** Profil → Yedekleme → Yedeği indir (JSON). Dosyada profil adı ve kursu da vardır.
- **Aynı profile geri yükle:** Profil → Yedekten geri yükle. Başka kursun yedeği bu profile yüklenmez (kartlar karışmasın diye).
- **Başka cihaza taşı:** Açılış ekranı → "Yedekten profil yükle" → yedek yeni bir profil olur.
- Dosya doğrulanmadan mevcut ilerleme değiştirilmez. Bozuk kayıt ayrı saklanır, uygulama çökmez.

İlerleme yalnızca o tarayıcıda durur: **telefon değiştirmeden veya tarayıcı verilerini silmeden önce yedek al.**

---

## Dosya yapısı

```
alper-russian/
├─ index.html              sayfa iskeleti, alt menü
├─ manifest.webmanifest    uygulama adı, ikonlar
├─ sw.js                   çevrimdışı önbellek (service worker)
├─ paket-hazirla.ps1       site paketi (dil/ klasörü + dil.zip)
├─ css/styles.css          koyu/açık tema; Türkçe kursu için pembe–mor renkler
├─ icons/                  192, 512, maskable ikonlar
└─ js/
   ├─ data.js              Rusça kursu: alfabe + 223 ifade + kategoriler
   ├─ data-tr.js           Türkçe kursu: alfabe + 224 ifade
   ├─ scenarios-tr.js      Türkçe kursu: 33 senaryo
   ├─ storage.js           profiller, kayıt, sürümlü şema, yedek
   ├─ i18n.js / i18n-ru.js arayüz dili (Türkçe → Rusça sözlük, Rusça çoğullar, tarih/yüzde)
   ├─ course.js            kurs ayarları (hedef dil, ses, cevap kontrolü)
   ├─ audio.js             ses (speechSynthesis)
   ├─ review.js            aralıklı tekrar hesabı
   ├─ lessons.js           Öğren ekranı, kategori/ifade sayfaları, alfabe
   ├─ flashcards.js        Tekrar ekranı
   ├─ curriculum.js        90 günlük program ve 15 dakikalık ders
   ├─ scenarios.js         Rusça kursu senaryoları + değerlendirme + ekranlar
   ├─ extras.js            alfabe testi, haftalık rapor, kişisel kelimeler
   ├─ progress.js          seri, haftalık etkinlik
   ├─ profiles.js          açılış ekranı ve profil seçimi
   └─ app.js               yönlendirme, Ana Sayfa, Profil, tema
```

Derleme adımı, harici kütüphane, CDN veya internet API'si yoktur.

## Önemli not — dil kontrolü

- **Rusça kursu:** vurgu ve okunuşlar otomatik denetimden geçti; bir anadil konuşucusuna kontrol ettirilmesi önerilir.
- **Türkçe kursu:** Rusça arayüz, açıklamalar, görevler ve Kiril okunuşlar hazırlandı ve otomatik denetlendi. Yayından önce **anadili Rusça olan biri** arayüzü ve açıklamaları okumalı. Vurgu işareti yalnız emin olunan 46 ifadede var.
