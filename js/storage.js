/* ALPER RUSSIAN — kayıt sistemi (cihazda profiller)
   Her profilin ilerlemesi ayrı bir JSON belgesi olarak localStorage'da tutulur:
     alperRussian.profiles      → profil listesi { version, active, list:[{id,name,course,createdAt,lastActive}] }
     alperRussian.p.<id>        → o profilin ilerlemesi
   Eski tek kullanıcılı kayıt (alperRussian.state) ilk açılışta "Alper" profiline kopyalanır; eski anahtar silinmez.
   Sürümlü şema + geçiş (migration) + doğrulama + yedek al / yükle + sıfırlama. Hiçbir veri sunucuya gönderilmez. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  const LEGACY_KEY = 'alperRussian.state';
  const PROFILES_KEY = 'alperRussian.profiles';
  const PKEY = id => 'alperRussian.p.' + id;
  const MAX_PROFILES = 12;
  const COURSES = ['ru', 'tr'];      // ru: Türkçe konuşan Rusça öğrenir · tr: Rusça konuşan Türkçe öğrenir
  let KEY = null;                    // etkin profilin anahtarı
  const SCHEMA_VERSION = 1;

  // ---------- Tarih yardımcıları (yerel saat: Taşkent) ----------
  function dateKey(d) {
    const x = d ? new Date(d) : new Date();
    const m = String(x.getMonth() + 1).padStart(2, '0');
    const g = String(x.getDate()).padStart(2, '0');
    return x.getFullYear() + '-' + m + '-' + g;
  }
  function parseKey(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
  function addDays(k, n) { const d = parseKey(k); d.setDate(d.getDate() + n); return dateKey(d); }
  function daysBetween(a, b) { return Math.round((parseKey(b) - parseKey(a)) / 86400000); }

  AR.date = { today: () => dateKey(), key: dateKey, parse: parseKey, addDays, daysBetween };

  // ---------- Varsayılan durum ----------
  function defaultState() {
    return {
      app: 'ALPER RUSSIAN',
      schemaVersion: SCHEMA_VERSION,
      createdAt: new Date().toISOString(),
      settings: {
        theme: 'dark',          // 'dark' | 'light'
        audioRate: 0.9,         // normal hız
        slowRate: 0.6,          // yavaş hız
        voiceURI: null,         // seçilen Rusça ses
        translit: 'auto',       // 'auto' | 'always' | 'never'
        dailyGoalMin: 15
      },
      cards: {},                // kartId -> SRS kaydı (review.js)
      custom: [],               // kişisel ifadeler
      daily: {},                // 'YYYY-MM-DD' -> { seconds, newLearned, reviews, correct, answered, sessions }
      scenarios: {},            // senaryoId -> { attempts, bestScore, lastScore, lastDate }
      alphabet: {},             // harf -> { correct, wrong, last }
      curriculum: { day: 1, completedDays: [], lastDate: null, session: null },  // session: o günkü dersin kaldığı yer
      lastActive: null
    };
  }

  // ---------- Geçişler: n -> n+1 ----------
  // Gelecekte şema değişirse buraya eklenir: migrations[1] = s => { ...; s.schemaVersion = 2; return s; }
  const migrations = {};

  function migrate(s) {
    if (!s.schemaVersion || s.schemaVersion < 1) {
      s = deepMerge(defaultState(), s);
      s.schemaVersion = 1;
    }
    let guard = 0;
    while (migrations[s.schemaVersion] && guard++ < 50) s = migrations[s.schemaVersion](s);
    // Eksik alanları varsayılanlarla tamamla (eski yedekler için)
    return deepMerge(defaultState(), s);
  }

  function deepMerge(base, over) {
    if (Array.isArray(base)) return Array.isArray(over) ? over : base;
    if (base && typeof base === 'object') {
      const out = Object.assign({}, base);
      if (over && typeof over === 'object' && !Array.isArray(over)) {
        for (const k of Object.keys(over)) {
          out[k] = (k in base) ? deepMerge(base[k], over[k]) : over[k];
        }
      }
      return out;
    }
    return over === undefined ? base : over;
  }

  // ---------- Doğrulama ----------
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }

  function validate(s) {
    const errors = [];
    if (!isObj(s)) return ['Veri bir nesne değil.'];
    if (typeof s.schemaVersion !== 'number' || s.schemaVersion < 1) errors.push('schemaVersion geçersiz.');
    if (s.schemaVersion > SCHEMA_VERSION) errors.push('Bu yedek uygulamanın daha yeni bir sürümüne ait (şema ' + s.schemaVersion + ').');
    if (!isObj(s.settings)) errors.push('settings eksik.');
    if (!isObj(s.cards)) errors.push('cards eksik.');
    else {
      for (const [id, c] of Object.entries(s.cards)) {
        if (!isObj(c) || typeof c.next !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(c.next) || typeof c.interval !== 'number' || typeof c.ease !== 'number') {
          errors.push('Kart kaydı bozuk: ' + id); break;
        }
      }
    }
    if (!Array.isArray(s.custom)) errors.push('custom bir liste değil.');
    else if (s.custom.some(c => !isObj(c) || typeof c.ru !== 'string' || typeof c.tr !== 'string' || typeof c.id !== 'string')) errors.push('Kişisel ifadelerden biri bozuk.');
    if (!isObj(s.daily)) errors.push('daily eksik.');
    if (!isObj(s.scenarios)) errors.push('scenarios eksik.');
    if (!isObj(s.alphabet)) errors.push('alphabet eksik.');
    if (!isObj(s.curriculum) || typeof s.curriculum.day !== 'number') errors.push('curriculum eksik.');
    return errors;
  }

  // ---------- Yükleme / kaydetme ----------
  let state = null;
  let storageOk = true;

  // ---------- Profiller ----------
  function readIndex() {
    try {
      const x = JSON.parse(localStorage.getItem(PROFILES_KEY));
      if (isObj(x) && Array.isArray(x.list)) return x;
    } catch (e) { /* bozuk veya yok */ }
    return null;
  }
  function writeIndex(ix) {
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(ix)); storageOk = true; return true; }
    catch (e) { storageOk = false; return false; }
  }
  function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  function ensureIndex() {
    let ix = readIndex();
    if (ix) return ix;
    ix = { version: 1, active: null, list: [] };
    let legacy = null;
    try { legacy = localStorage.getItem(LEGACY_KEY); } catch (e) { storageOk = false; }
    if (legacy) {
      const id = newId();
      try {
        localStorage.setItem(PKEY(id), legacy);
        const now = new Date().toISOString();
        ix.list.push({ id, name: 'Alper', course: 'ru', createdAt: now, lastActive: now, migrated: true });
        ix.active = id;
      } catch (e) { storageOk = false; }
    }
    writeIndex(ix);
    return ix;
  }

  function cleanName(name) { return String(name || '').replace(/\s+/g, ' ').trim().slice(0, 24); }

  // Listede göstermek için bir profilin kısa özeti (yüklemeden okur)
  function summary(id) {
    try {
      const s = JSON.parse(localStorage.getItem(PKEY(id)));
      const learned = Object.values(s.cards || {}).filter(c => c && c.success > 0).length;
      return { day: (s.curriculum && s.curriculum.day) || 1, learned, lastActive: s.lastActive || null };
    } catch (e) { return { day: 1, learned: 0, lastActive: null }; }
  }

  const profiles = {
    MAX: MAX_PROFILES,
    list() { return ensureIndex().list.slice(); },
    active() { const ix = ensureIndex(); return ix.list.find(p => p.id === ix.active) || null; },
    summary,
    // Yeni profil: ad 1–24 karakter, kurs 'ru' veya 'tr'. Oluşan profil etkin olur.
    create(name, course, initialState) {
      const ix = ensureIndex();
      const n = cleanName(name);
      if (!n) return { ok: false, error: 'name' };
      if (!COURSES.includes(course)) return { ok: false, error: 'course' };
      if (ix.list.length >= MAX_PROFILES) return { ok: false, error: 'max' };
      const id = newId();
      const st = initialState || defaultState();
      try { localStorage.setItem(PKEY(id), JSON.stringify(st)); }
      catch (e) { storageOk = false; return { ok: false, error: 'storage' }; }
      const now = new Date().toISOString();
      ix.list.push({ id, name: n, course, createdAt: now, lastActive: now });
      ix.active = id;
      if (!writeIndex(ix)) { try { localStorage.removeItem(PKEY(id)); } catch (e) { /* yok say */ } return { ok: false, error: 'storage' }; }
      return { ok: true, id };
    },
    use(id) {
      const ix = ensureIndex();
      const p = ix.list.find(x => x.id === id);
      if (!p) return false;
      ix.active = id; p.lastActive = new Date().toISOString();
      return writeIndex(ix);
    },
    signOut() { if (state) save(); const ix = ensureIndex(); ix.active = null; return writeIndex(ix); },
    rename(id, name) {
      const ix = ensureIndex();
      const p = ix.list.find(x => x.id === id);
      const n = cleanName(name);
      if (!p || !n) return false;
      p.name = n;
      return writeIndex(ix);
    },
    // Profili ve bütün ilerlemesini siler (geri alınamaz; arayüz önce onay ister).
    remove(id) {
      const ix = ensureIndex();
      if (!ix.list.some(x => x.id === id)) return false;
      ix.list = ix.list.filter(x => x.id !== id);
      if (ix.active === id) { ix.active = null; state = null; KEY = null; }
      try { localStorage.removeItem(PKEY(id)); } catch (e) { /* yok say */ }
      return writeIndex(ix);
    },
    // Yedek dosyasından yeni profil oluşturur (başka cihaza taşıma). Dosyadaki ad/kurs kullanılır.
    importAsNew(text, fallbackName) {
      let obj;
      try { obj = JSON.parse(text); } catch (e) { return { ok: false, errors: ['json'] }; }
      if (!isObj(obj) || obj.app !== 'ALPER RUSSIAN' || !isObj(obj.data)) return { ok: false, errors: ['app'] };
      let candidate;
      try { candidate = migrate(JSON.parse(JSON.stringify(obj.data))); } catch (e) { return { ok: false, errors: [e.message] }; }
      const errs = validate(candidate);
      if (errs.length) return { ok: false, errors: errs };
      const meta = isObj(obj.profile) ? obj.profile : {};
      const course = COURSES.includes(meta.course) ? meta.course : 'ru';
      const r = profiles.create(meta.name || fallbackName || 'Profil', course, candidate);
      return r.ok ? { ok: true, id: r.id, name: cleanName(meta.name || fallbackName || 'Profil'), course } : { ok: false, errors: [r.error] };
    }
  };

  function load() {
    const ix = ensureIndex();
    const p = ix.list.find(x => x.id === ix.active);
    if (!p) { state = null; KEY = null; return null; }
    KEY = PKEY(p.id);
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { storageOk = false; }
    if (!raw) { state = defaultState(); return state; }
    try {
      const parsed = JSON.parse(raw);
      const migrated = migrate(parsed);
      const errs = validate(migrated);
      if (errs.length) throw new Error(errs.join(' '));
      state = migrated;
    } catch (e) {
      // Bozuk veriyi kaybetme: ayrı anahtara sakla, temiz başla.
      try { localStorage.setItem(KEY + '.bozuk.' + Date.now(), raw); } catch (_) { /* yer yoksa geç */ }
      console.error('Kayıt okunamadı, yeni kayıt başlatıldı:', e);
      state = defaultState();
      AR.store && (AR.store.loadError = 'Önceki kayıt okunamadı; yedeği ayrı saklandı ve yeni kayıt başlatıldı.');
    }
    return state;
  }

  function save() {
    if (!state || !KEY) return false;
    // Profil bu arada (ör. başka bir sekmede) silindiyse kaydı yeniden oluşturma.
    const ix = readIndex();
    if (!ix || !ix.list.some(p => PKEY(p.id) === KEY)) { state = null; KEY = null; return false; }
    try {
      state.lastActive = new Date().toISOString();
      localStorage.setItem(KEY, JSON.stringify(state));
      storageOk = true;
      return true;
    } catch (e) {
      storageOk = false;
      console.error('Kaydedilemedi:', e);
      AR.ui && AR.ui.toast(AR.t ? AR.t('Uyarı: ilerleme kaydedilemedi (depolama dolu veya kapalı).') : 'Uyarı: ilerleme kaydedilemedi (depolama dolu veya kapalı).');
      return false;
    }
  }

  function update(fn) { fn(state); save(); }

  function day(k) {
    k = k || dateKey();
    if (!state.daily[k]) state.daily[k] = { seconds: 0, newLearned: 0, reviews: 0, correct: 0, answered: 0, sessions: 0 };
    return state.daily[k];
  }

  // ---------- Yedek ----------
  function exportJSON() {
    const p = profiles.active();
    return JSON.stringify({ app: 'ALPER RUSSIAN', exportedAt: new Date().toISOString(), schemaVersion: SCHEMA_VERSION,
      profile: p ? { name: p.name, course: p.course } : null, data: state }, null, 2);
  }

  // Doğrulanmadan mevcut veri DEĞİŞTİRİLMEZ.
  function importJSON(text) {
    let obj;
    try { obj = JSON.parse(text); } catch (e) { return { ok: false, errors: ['Dosya geçerli bir JSON değil.'] }; }
    if (!isObj(obj) || obj.app !== 'ALPER RUSSIAN' || !isObj(obj.data)) return { ok: false, errors: ['Bu dosya bir ALPER RUSSIAN yedeği değil.'] };
    // Başka kursun yedeği bu profile yüklenmez (kart kimlikleri farklıdır). Eski yedeklerde kurs yoksa Rusça kursu sayılır.
    const fileCourse = isObj(obj.profile) && COURSES.includes(obj.profile.course) ? obj.profile.course : 'ru';
    const active = profiles.active();
    if (active && active.course !== fileCourse) return { ok: false, errors: ['Bu yedek başka bir kursa ait. Açılış ekranından "Yedekten profil yükle" ile yeni profil olarak yükleyin.'] };
    let candidate;
    try { candidate = migrate(JSON.parse(JSON.stringify(obj.data))); } catch (e) { return { ok: false, errors: ['Yedek dönüştürülemedi: ' + e.message] }; }
    const errs = validate(candidate);
    if (errs.length) return { ok: false, errors: errs };
    const previous = state;
    state = candidate;
    if (!save()) { state = previous; return { ok: false, errors: ['Yedek yüklenemedi: depolama hatası.'] }; }
    return { ok: true, cards: Object.keys(state.cards).length, custom: state.custom.length };
  }

  function reset() {
    state = defaultState();
    save();
  }

  AR.store = {
    SCHEMA_VERSION,
    load, save, update, day, exportJSON, importJSON, reset, validate, migrate,
    get state() { return state; },
    get ok() { return storageOk; },
    get course() { const p = profiles.active(); return p ? p.course : null; }
  };
  AR.profiles = profiles;
})(window.AR);
