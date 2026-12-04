/* ALPER RUSSIAN — ses (Web Speech API, speechSynthesis)
   Uzak ses dosyası veya harici API YOK. Ses, telefonda yüklü Rusça sese bağlıdır.
   Rusça ses yoksa uygulama sessizce çalışmaya devam eder ve kullanıcıya nedenini söyler. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  let voices = [];
  let ready = false;
  const listeners = [];

  function refresh() {
    if (!supported) return;
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
    if (voices.length) { ready = true; listeners.splice(0).forEach(f => { try { f(); } catch (e) { } }); }
  }

  if (supported) {
    refresh();
    try { window.speechSynthesis.addEventListener('voiceschanged', refresh); } catch (e) {
      window.speechSynthesis.onvoiceschanged = refresh;
    }
    // Bazı Android sürümlerinde olay gelmez: birkaç kez yokla.
    let tries = 0;
    const t = setInterval(() => { refresh(); if (ready || ++tries > 20) clearInterval(t); }, 250);
  }

  // Öğrenilen dilin sesleri: ru kursunda Rusça, tr kursunda Türkçe
  function target() { return (AR.course && AR.course.target) || 'ru'; }
  function russianVoices() {
    const tl = target();
    return voices.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(tl));
  }

  function pickVoice() {
    const ru = russianVoices();
    if (!ru.length) return null;
    const pref = AR.store && AR.store.state && AR.store.state.settings.voiceURI;
    return ru.find(v => v.voiceURI === pref) || ru.find(v => v.localService) || ru[0];
  }

  function status() {
    if (!supported) return { ok: false, reason: AR.t('Bu tarayıcı konuşma sentezini desteklemiyor.') };
    if (!ready) return { ok: false, pending: true, reason: AR.t('Sesler yükleniyor…') };
    const v = pickVoice();
    if (!v) return { ok: false, reason: AR.t('Telefonda Rusça ses yüklü değil. Android: Ayarlar → Erişilebilirlik / Sistem → Metin okuma (TTS) → Google Konuşma Hizmetleri → Ses verilerini yükle → Rusça.') };
    return { ok: true, voice: v, offline: !!v.localService };
  }

  function plain(text) { return String(text || '').replace(/[́']/g, ''); }

  // slow: true → yavaş hız
  function speak(text, opts) {
    opts = opts || {};
    const st = status();
    if (!st.ok) {
      if (!opts.silent && AR.ui) AR.ui.toast(st.reason);
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(plain(text));
      u.lang = (AR.course && AR.course.bcp) || 'ru-RU';
      u.voice = st.voice;
      const s = AR.store.state.settings;
      u.rate = opts.slow ? (s.slowRate || 0.6) : (s.audioRate || 0.9);
      u.pitch = 1;
      if (opts.onend) u.onend = opts.onend;
      u.onerror = () => { if (AR.ui && !opts.silent) AR.ui.toast(AR.t('Ses çalınamadı.')); };
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      if (AR.ui && !opts.silent) AR.ui.toast(AR.t('Ses çalınamadı.'));
      return false;
    }
  }

  function stop() { if (supported) { try { window.speechSynthesis.cancel(); } catch (e) { } } }

  function onReady(fn) { if (ready || !supported) fn(); else listeners.push(fn); }

  AR.audio = { supported, speak, stop, status, russianVoices, onReady, plain };
})(window.AR);
