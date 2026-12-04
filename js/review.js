/* ALPER RUSSIAN — aralıklı tekrar (SM-2'den uyarlanmış, 3 düğmeli)
   Takvim tarihleriyle çalışır ('YYYY-MM-DD'); uygulama kapansa da doğru kalır.
   ZOR      → bugün tekrar (oturum içinde yeniden sorulur), kolaylık düşer
   BİRAZ    → kısa aralık (aralık × 1,2), kolaylık biraz düşer
   BİLİYORUM→ aralık × kolaylık, kolaylık artar
   Hiçbir kart kalıcı olarak kaybolmaz: en uzun aralık 120 gün. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  const MIN_EASE = 1.3, MAX_EASE = 3.0, START_EASE = 2.5, MAX_INTERVAL = 120;

  function newCard(today) {
    return { status: 'new', reps: 0, success: 0, fail: 0, lapses: 0, ease: START_EASE, interval: 0, last: null, next: today, added: today };
  }

  // Saf hesap: kartın yeni hâlini döndürür (test edilebilir).
  function schedule(card, grade, today) {
    const c = Object.assign({}, card);
    c.last = today;
    if (grade === 'hard') {
      c.fail += 1;
      if (c.status === 'review') c.lapses += 1;
      c.reps = 0;
      c.ease = Math.max(MIN_EASE, +(c.ease - 0.2).toFixed(2));
      c.interval = 0;
      c.next = today;
      c.status = 'learning';
    } else if (grade === 'mid') {
      c.success += 1;
      c.ease = Math.max(MIN_EASE, +(c.ease - 0.05).toFixed(2));
      c.interval = c.reps === 0 ? 1 : Math.max(1, Math.round(c.interval * 1.2));
      c.reps += 1;
      c.status = c.interval >= 3 ? 'review' : 'learning';
    } else if (grade === 'easy') {
      c.success += 1;
      if (c.reps === 0) c.interval = 3;
      else if (c.reps === 1) c.interval = Math.max(7, c.interval + 1);
      else c.interval = Math.round(Math.max(c.interval + 1, c.interval * c.ease));
      c.ease = Math.min(MAX_EASE, +(c.ease + 0.05).toFixed(2));
      c.reps += 1;
      c.status = 'review';
    } else {
      throw new Error('Bilinmeyen değerlendirme: ' + grade);
    }
    c.interval = Math.min(MAX_INTERVAL, c.interval);
    if (grade !== 'hard') c.next = AR.date.addDays(today, c.interval);
    return c;
  }

  function cards() { return AR.store.state.cards; }

  function ensure(id) {
    const today = AR.date.today();
    if (!cards()[id]) cards()[id] = newCard(today);
    return cards()[id];
  }

  function grade(id, g) {
    const today = AR.date.today();
    const before = ensure(id);
    // "Yeni öğrenilen": kartın ilk başarılı cevabı (önce ZOR denmiş olsa bile bir kez sayılır)
    const wasNew = before.success === 0;
    const after = schedule(before, g, today);
    cards()[id] = after;
    const d = AR.store.day(today);
    d.reviews += 1;
    d.answered += 1;
    if (g !== 'hard') d.correct += 1;
    if (wasNew && g !== 'hard') d.newLearned += 1;
    AR.store.save();
    return after;
  }

  function isDue(c, today) { return c.next <= today; }

  // Bugün tekrar edilecek kartlar: önce zor olanlar (düşük kolaylık), sonra en eski tarih.
  function dueIds(limit) {
    const today = AR.date.today();
    const list = Object.entries(cards())
      .filter(([id, c]) => isDue(c, today) && AR.data.exists(id))
      .sort((a, b) => (a[1].ease - b[1].ease) || (a[1].next < b[1].next ? -1 : a[1].next > b[1].next ? 1 : 0))
      .map(([id]) => id);
    return typeof limit === 'number' ? list.slice(0, limit) : list;
  }

  function dueCount() { return dueIds().length; }

  // Zor ifadeler: çok hata yapılan veya kolaylığı düşük olanlar.
  function difficultIds(limit) {
    return Object.entries(cards())
      .filter(([id, c]) => AR.data.exists(id) && (c.fail > 0 || c.ease < 2.2))
      .sort((a, b) => (b[1].fail - b[1].success) - (a[1].fail - a[1].success) || a[1].ease - b[1].ease)
      .slice(0, limit || 999)
      .map(([id]) => id);
  }

  function learnedCount() {
    return Object.entries(cards()).filter(([id, c]) => c.success > 0 && AR.data.exists(id)).length;
  }

  function strength(c) {
    if (!c || (c.reps === 0 && c.fail === 0)) return 'Yeni';
    if (c.status === 'learning') return 'Öğreniliyor';
    if (c.interval >= 21) return 'Sağlam';
    return 'Tekrarda';
  }

  AR.review = { schedule, newCard, ensure, grade, dueIds, dueCount, difficultIds, learnedCount, strength };
})(window.AR);
