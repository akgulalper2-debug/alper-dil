/* ALPER RUSSIAN — arayüz dili (Türkçe / Rusça)
   Arayüz dili kursa göre seçilir:
     ru kursu (Türkçe konuşan Rusça öğrenir)  → arayüz Türkçe
     tr kursu (Rusça konuşan Türkçe öğrenir)  → arayüz Rusça
   Kullanım: AR.t('Türkçe metin {n}', { n: 5 })
   Anahtar, metnin Türkçe hâlidir; Rusça karşılığı js/i18n-ru.js sözlüğündedir.
   Rusça çoğul biçimi: {n|карточка|карточки|карточек} → 1 карточка, 2 карточки, 5 карточек. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  const missing = new Set();

  // Arayüz dili: etkin profilin kursuna göre ('ru' arayüz yalnız tr kursunda).
  AR.lang = function () {
    const c = AR.store && AR.store.course;
    return c === 'tr' ? 'ru' : 'tr';
  };
  AR.locale = function () { return AR.lang() === 'ru' ? 'ru-RU' : 'tr-TR'; };
  // Yüzde: Türkçede %22, Rusçada 22%
  AR.pct = function (n) { return AR.lang() === 'ru' ? n + '%' : '%' + n; };

  // Rusça çoğul: 1 / 2–4 / 5+ (11–14 hep "çok" biçimi)
  function plural(n, one, few, many) {
    n = Math.abs(Math.trunc(Number(n) || 0)) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  const PH = /\{(\w+)(?:\|([^|}]*)\|([^|}]*)\|([^|}]*))?\}/g;

  AR.t = function (s, p) {
    let out = s;
    if (AR.lang() === 'ru') {
      const dict = (AR.dict && AR.dict.ru) || {};
      if (Object.prototype.hasOwnProperty.call(dict, s)) out = dict[s];
      else missing.add(s);
    }
    if (p) {
      out = out.replace(PH, (m, k, a, b, c) => {
        if (a !== undefined) return plural(p[k], a, b, c);
        return p[k] != null ? String(p[k]) : m;
      });
    }
    return out;
  };

  // 'YYYY-MM-DD' veya ISO tarih → arayüz dilinde gün.ay.yıl
  function fmtDate(k) {
    if (!k) return '';
    const d = /^\d{4}-\d{2}-\d{2}$/.test(k) && AR.date ? AR.date.parse(k) : new Date(k);
    return isNaN(d) ? String(k) : d.toLocaleDateString(AR.locale(), { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
  if (AR.date) AR.date.fmt = fmtDate;

  AR.i18n = { plural, fmtDate, missing: () => Array.from(missing) };
})(window.AR);
