/* ALPER RUSSIAN — service worker: uygulamayı ilk ziyaretten sonra tamamen çevrimdışı çalıştırır.
   GÜNCELLEME: dosyalardan biri değiştiğinde CACHE_VERSION'ı artır (ör. v1.0.1). Tarayıcı yeni sürümü
   indirir, eski önbelleği siler. İlerleme verisi (localStorage) bu işlemden etkilenmez. */
const CACHE_VERSION = 'v1.8.3';
const CACHE = 'alper-russian-' + CACHE_VERSION;

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/data.js',
  './js/storage.js',
  './js/i18n-ru.js',
  './js/i18n.js',
  './js/data-tr.js',
  './js/scenarios-tr.js',
  './js/course.js',
  './js/audio.js',
  './js/review.js',
  './js/lessons.js',
  './js/flashcards.js',
  './js/curriculum.js',
  './js/scenarios.js',
  './js/extras.js',
  './js/progress.js',
  './js/profiles.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  // Dosyaların hepsi önbelleğe alınmadan kurulum tamamlanmaz (yarım önbellek olmaz).
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('alper-russian-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // dış kaynak kullanılmıyor; olursa dokunma

  // Sayfa açılışı: önbellekteki index.html (çevrimdışıyken de açılır)
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then(hit => hit || fetch(req).catch(() => new Response(
        '<!doctype html><meta charset="utf-8"><title>ALPER RUSSIAN</title><p style="font-family:sans-serif;padding:24px">Uygulama henüz bu cihaza indirilmedi. İnternete bağlanıp sayfayı bir kez açın.</p><p style="font-family:sans-serif;padding:0 24px">Приложение ещё не загружено на это устройство. Подключитесь к интернету и откройте страницу один раз.</p>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } })))
    );
    return;
  }

  // Diğer dosyalar: önce önbellek, yoksa ağ (ve önbelleğe ekle)
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
