# ALPER RUSSIAN — Geliştirme Planı

Kişisel, çevrimdışı Rusça öğrenme PWA'sı (Android Chrome). Vanilla JS, derleme adımı yok.
Her dönem ~30 dk iş; her dönem sonunda tarayıcıda test + rapor.

| Dönem | İş | Durum |
|---|---|---|
| 1 | Klasör yapısı, tasarım sistemi (koyu/açık tema), sayfa iskeleti, alt menü, yönlendirme, kayıt sistemi (sürümlü şema, yedek al/yükle, sıfırlama), ana sayfa ve profil temeli, manifest, ikonlar (+ SM-2 hesap çekirdeği, ses modülü) | ✅ Bitti |
| 2 | İçerik 1: Kiril alfabesi (33 harf) + günlük ifadeler 1. kısım (76) + Öğren ekranı | ✅ Bitti |
| 3 | İçerik 2: günlük ifadeler 2. kısım (toplam 150+) + inşaat ifadeleri (50+) — 164 günlük + 59 inşaat = 223 ifade | ✅ Bitti |
| 4 | 90 günlük müfredat, günlük 15 dk oturum akışı, SM-2 tekrar sistemi, Tekrar ekranı (6 faz, uyarlanabilir yeni ifade sayısı, kaldığın yerden devam) | ✅ Bitti |
| 5 | Senaryolar (30+, 10+ inşaat): metinle cevap, ipucu, örnek cevap, hata açıklaması — 33 senaryo (20 günlük + 13 inşaat), 69 adım | ✅ Bitti |
| 6 | Ses (speechSynthesis ru-RU), alfabe modülü ve testleri, ilerleme/istatistik, haftalık rapor, kişisel kelimeler (ses 1. dönemde bitti; alfabe testi 2 mod, rapor bu hafta/geçen hafta, kişisel kelime ekle/düzenle/sil) | ✅ Bitti |
| 7 | Service worker (çevrimdışı), genel test, README (Türkçe), test raporu | ✅ Bitti |

| Denetim | Eğitim kalitesi + teknik denetim: 9 hata düzeltildi, program 90 güne dengelendi (v1.1.1) | ✅ Bitti |

**Durum: v1.1.1 tamamlandı.**

---

## Sürüm 2 — İki kurs (Rusça / Türkçe) + cihazda profiller + alperakgul.com

Hedef: tek uygulama; açılışta profil seçilir/oluşturulur. Kurslar:
- **ru** — Türkçe konuşan Rusça öğrenir (arayüz Türkçe) — mevcut kurs
- **tr** — Rusça konuşan Türkçe öğrenir (arayüz Rusça) — yeni kurs
İlerleme her profil için ayrı, yalnız o cihazda (localStorage). Yayın: alperakgul.com altında ayrı klasör (WordPress'e dokunulmaz).

| Dönem | İş | Durum |
|---|---|---|
| 2.1 | Profil sistemi: açılış ekranı (iki dilli), profil oluştur/değiştir/yeniden adlandır/sil, profile ayrı kayıt, eski kaydın "Alper" profiline taşınması, yedekten yeni profil | ✅ Bitti (v1.2.1) |
| 2.2 | İki dilli arayüz: bütün metinler Türkçe + Rusça sözlükte, kursa göre otomatik (js/i18n.js + js/i18n-ru.js; 309 sabit + 68 veri metni, Rusça çoğul biçimleri, tarih ve yüzde biçimi; Rusça metinler anadili Rusça biri tarafından okunmalı) | ✅ Bitti (v1.3.2) |
| 2.3 | Türkçe kurs altyapısı: Türk alfabesi (29 harf, 4 grup, Rusça açıklama + Kiril okunuş), tr-TR ses, Türkçe cevap kontrolü (ş/s, ı/i, ç/c, ğ/g, ö/o, ü/u toleransı; Türkçe büyük/küçük harf kuralı), kurs ayarları modülü (js/course.js), Türkçe veri dosyası (js/data-tr.js). Düzeltme: yazma alıştırmasındaki klavye ipucu cevabı ele veriyordu (iki kursta da) | ✅ Bitti (v1.4.1) |
| 2.4 | Türkçe içerik 1: 121 günlük ifade — programın ilk 3 fazı (selam 14, nezaket 13, sayı 12, konuşma 16, soru 11, acil 10, alışveriş 11, kafe 12, ulaşım 11, yol 11). Kiril okunuş, Rusça anlam/not/örnek; vurgu yalnız emin olunan 41 ifadede. Simülasyon: 121 ifadenin hepsi 45. güne kadar, günde 3 | ✅ Bitti (v1.5.0) |
| 2.5 | Türkçe içerik 2: 43 günlük (telefon 10, zaman 11, sosyal 11, duygu 11) + 60 inşaat (15 kategori) → toplam 224 ifade (164 günlük + 60 inşaat, %27). Vurgu yalnız emin olunan 46 ifadede. Simülasyon: 224 ifadenin hepsi 90. güne kadar, hiçbir gün ileri fazdan ifade çekilmiyor | ✅ Bitti (v1.6.0) |
| 2.6 | Türkçe senaryolar: 33 senaryo (20 günlük + 13 inşaat), 90 adım, 230 kabul edilen cevap (js/scenarios-tr.js; kahraman Aisena). Bütün cevaplar özel harfli ve harfsiz yazımla kabul ediliyor; zorlanınca 77 bağlantılı ifade tekrar kartına ekleniyor. 90 günlük program (2.5'te doğrulandı) aynı. Türkçe kurs açıldı ("скоро" kalktı). Rusça kurs gerileme testi tamam | ✅ Bitti (v1.7.0) |
| 2.7 | Öğretmen + geliştirici denetimi (6 sorun düzeltildi: kurs uyuşmaz yedek, ileri fazdan test seçeneği, 1 okunuş, 3 dil/metin), Türkçe kursa pembe–mor tema (kullanıcı isteği), site paketi (paket-hazirla.ps1 → alper-russian-site/dil + dil.zip, /dil/ alt klasöründe ve çevrimdışı test edildi), README ve test raporu | ✅ Bitti (v1.8.2) |

| 2.8 | Rusça kursu eğitim kalitesi denetimi (8 madde; 1 sıra hatası düzeltildi: "Можно?" 1. faza), kısa ad "ALPER DİL", GitHub Pages yayını (depo alper-dil) | ✅ Bitti (v1.8.3) |

**Durum: v1.8.3 tamamlandı.** Kalan adım: `dil` klasörünü alperakgul.com'a yüklemek — yalnız kullanıcı onayıyla. Öneri: yayından önce anadili Rusça biri Rusça metinleri okusun.
