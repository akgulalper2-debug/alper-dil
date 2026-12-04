/* ALPER RUSSIAN — ilerleme takibi (seri, haftalık etkinlik, özetler) */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  function daily() { return AR.store.state.daily; }

  function isActive(k) {
    const d = daily()[k];
    return !!d && (d.seconds >= 60 || d.answered > 0);
  }

  // Seri: bugünden (bugün henüz çalışılmadıysa dünden) geriye kesintisiz aktif gün sayısı.
  function streak() {
    let k = AR.date.today();
    if (!isActive(k)) k = AR.date.addDays(k, -1);
    let n = 0;
    while (isActive(k) && n < 3650) { n++; k = AR.date.addDays(k, -1); }
    return n;
  }

  // Son 7 gün (bugün dahil), Pazartesi başlangıçlı etiketlerle.
  const GUN = { tr: ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'], ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'] };
  function week() {
    const out = [];
    const today = AR.date.today();
    for (let i = 6; i >= 0; i--) {
      const k = AR.date.addDays(today, -i);
      const d = daily()[k] || { seconds: 0, answered: 0 };
      out.push({ key: k, label: (GUN[AR.lang ? AR.lang() : 'tr'] || GUN.tr)[AR.date.parse(k).getDay()], minutes: Math.round(d.seconds / 60), answered: d.answered, active: isActive(k), today: i === 0 });
    }
    return out;
  }

  function todayMinutes() {
    const d = daily()[AR.date.today()];
    return d ? d.seconds / 60 : 0;
  }

  function totals() {
    let seconds = 0, answered = 0, correct = 0;
    for (const d of Object.values(daily())) { seconds += d.seconds || 0; answered += d.answered || 0; correct += d.correct || 0; }
    return { minutes: Math.round(seconds / 60), answered, correct, accuracy: answered ? Math.round(correct / answered * 100) : null };
  }

  // Etkin çalışma süresi: sayfa görünürken ve son 90 sn içinde dokunma varsa saniye eklenir.
  let lastInteraction = Date.now();
  let tracking = false;
  function touch() { lastInteraction = Date.now(); }
  function startTimer() {
    if (tracking) return;
    tracking = true;
    ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, touch, { passive: true }));
    let pending = 0;
    setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - lastInteraction > 90000) return;
      if (!AR.app || !AR.app.studying()) return;
      pending += 5;
      AR.store.day().seconds += 5;
      if (pending >= 30) { pending = 0; AR.store.save(); }
    }, 5000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') AR.store.save(); });
  }

  AR.progress = { streak, week, todayMinutes, totals, startTimer, isActive };
})(window.AR);
