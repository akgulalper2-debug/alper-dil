/* ALPER RUSSIAN — uygulama çatısı: yönlendirme, ortak arayüz parçaları, Ana Sayfa ve Profil */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  const VERSION = '1.8.3';
  const t = (s, p) => AR.t(s, p);

  // ---------- Ortak arayüz yardımcıları ----------
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ESC[ch]); }

  // "Спаси'бо" → "Спаси́бо" (vurgulu ünlüden sonraki kesme işareti birleşik vurguya döner)
  function stress(s) { return String(s || '').replace(/([аеёиоуыэюяАЕЁИОУЫЭЮЯ])'/g, '$1́'); }
  function plain(s) { return String(s || '').replace(/[́']/g, ''); }

  let toastTimer = null;
  function toast(msg, ms) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms || 3200);
  }

  function levelChip(level) {
    const l = AR.data.levels[level] || AR.data.levels.neutral;
    return '<span class="chip ' + l.cls + '">' + esc(t(l.name)) + '</span>';
  }

  // Latin ve Türkçe okunuş gösterilsin mi? (Ayar + ilerlemeye göre kademeli azaltma)
  function showTranslit(id) {
    const mode = AR.store.state.settings.translit;
    if (mode === 'always') return true;
    if (mode === 'never') return false;
    const c = id && AR.store.state.cards[id];
    // Otomatik: kart sağlamlaştıkça (2+ başarılı tekrar) okunuş gizlenir; "Okunuşu göster" ile açılır.
    return !(c && c.success >= 2 && c.interval >= 7);
  }

  function audioButtons(text) {
    const say = esc(plain(text));
    return '<div class="audio-row">' +
      '<button class="btn" data-say="' + say + '" aria-label="' + t('Dinle') + '">▶ ' + t('Dinle') + '</button>' +
      '<button class="btn ghost" data-say-slow="' + say + '" aria-label="' + t('Yavaş dinle') + '">🐢 ' + t('Yavaş') + '</button>' +
      '</div>';
  }

  // Bir ifadenin tam kartı (Öğren, Tekrar ve listelerde ortak).
  function expressionHTML(e, opts) {
    opts = opts || {};
    const tl = opts.forceTranslit || showTranslit(e.id);
    const okunus = (e.lat || e.say)
      ? '<div class="tl-block"' + (tl ? '' : ' hidden') + '>' +
          (e.lat ? '<div class="translit">' + esc(e.lat) + '</div>' : '') +
          (e.say ? '<div class="tr-say">' + t('Okunuş') + ': ' + esc(stress(e.say)) + '</div>' : '') +
        '</div>' +
        (tl ? '' : '<button class="btn ghost small tl-toggle" data-tl-toggle>' + t('Okunuşu göster') + '</button>')
      : '';
    let h = '<div class="ru' + (opts.big ? ' big' : '') + '" lang="' + AR.course.target + '">' + esc(stress(e.ru)) + '</div>' + okunus;
    h += '<div class="meaning" style="margin-top:8px">' + esc(e.tr) + '</div>';
    h += '<div style="margin-top:6px">' + levelChip(e.level) + ' <span class="chip">' + esc(t(AR.data.category(e.cat).name)) + '</span></div>';
    if (e.use) h += '<div class="note">' + esc(e.use) + '</div>';
    if (e.ex && e.ex[0]) {
      h += '<div class="example"><div class="ru small" lang="' + AR.course.target + '">' + esc(stress(e.ex[0])) + '</div>' +
        (e.ex[1] ? '<div class="muted small">' + esc(e.ex[1]) + '</div>' : '') + '</div>';
    }
    if (opts.audio !== false) h += audioButtons(e.ru);
    return h;
  }

  // Görünüm içindeki ses ve okunuş düğmeleri (olay delegasyonu).
  document.addEventListener('click', ev => {
    const say = ev.target.closest('[data-say]');
    if (say) { AR.audio.speak(say.getAttribute('data-say')); return; }
    const slow = ev.target.closest('[data-say-slow]');
    if (slow) { AR.audio.speak(slow.getAttribute('data-say-slow'), { slow: true }); return; }
    const tl = ev.target.closest('[data-tl-toggle]');
    if (tl) {
      const blk = tl.parentElement.querySelector('.tl-block');
      if (blk) blk.hidden = false;
      tl.remove();
    }
  });

  function download(filename, text) {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  AR.ui = { esc, stress, plain, toast, levelChip, expressionHTML, audioButtons, showTranslit, download };

  // ---------- Tema ----------
  function applyTheme() {
    const s = AR.store.state;
    const t = s && s.settings.theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    // Kurs renkleri: Türkçe kursu pembe–mor (css/styles.css), Rusça kursu mavi
    const tr = AR.course && AR.course.id === 'tr' && AR.profiles && AR.profiles.active && AR.profiles.active();
    if (tr) document.documentElement.setAttribute('data-course', 'tr'); else document.documentElement.removeAttribute('data-course');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', tr ? (t === 'light' ? '#fbf3fa' : '#1a1020') : (t === 'light' ? '#f4f6fa' : '#0f1724'));
  }

  // ---------- Yönlendirme ----------
  // Diğer modüller ekran ekler: AR.routes.ad = { title, tab, study, render(view, arg) }
  AR.routes = AR.routes || {};
  let current = { name: 'home', arg: null };

  function parseHash() {
    const h = (location.hash || '#/home').replace(/^#\/?/, '');
    const [name, ...rest] = h.split('/');
    return { name: name || 'home', arg: rest.length ? decodeURIComponent(rest.join('/')) : null };
  }

  function render() {
    let { name, arg } = parseHash();
    // Etkin profil yoksa yalnız açılış ekranı gösterilir.
    const signedIn = !!AR.store.state;
    if (!signedIn && name !== 'welcome') { name = 'welcome'; arg = null; }
    if (signedIn && name === 'welcome' && arg !== 'yeni') { name = 'home'; }
    document.body.classList.toggle('no-profile', !signedIn || name === 'welcome');
    const route = AR.routes[name] || AR.routes.home;
    current = { name: AR.routes[name] ? name : 'home', arg, route };
    const view = document.getElementById('view');
    AR.audio.stop();
    document.getElementById('title').textContent = typeof route.title === 'function' ? route.title(arg) : (route.title || 'ALPER RUSSIAN');
    const isTab = !!route.isTab;
    document.getElementById('backBtn').hidden = isTab;
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.tab === route.tab));
    try {
      view.innerHTML = '';
      route.render(view, arg);
    } catch (e) {
      console.error(e);
      view.innerHTML = '<div class="card"><h2>' + t('Bir hata oluştu') + '</h2><p class="muted">' + esc(e.message) + '</p><a class="btn" href="#/home">' + t('Ana sayfaya dön') + '</a></div>';
    }
    window.scrollTo(0, 0);
    updateBadge();
  }

  function updateBadge() {
    const b = document.getElementById('dueBadge');
    if (!AR.store.state) { b.hidden = true; return; }
    const n = AR.review.dueCount();
    b.hidden = n === 0;
    b.textContent = n > 99 ? '99+' : String(n);
  }

  function go(path) { if (location.hash === '#/' + path) render(); else location.hash = '#/' + path; }

  AR.app = {
    VERSION, go, render, updateBadge,
    studying: () => !!(current.route && current.route.study)
  };

  document.getElementById('backBtn').addEventListener('click', () => {
    if (history.length > 1) history.back(); else go('home');
  });

  // ---------- ANA SAYFA ----------
  // Profil adıyla selamlama. "Alper" adı Rusça kursta Кирил harfle yazılır; diğer adlar girildiği gibi.
  function greetName() {
    const p = AR.profiles.active();
    const n = p ? p.name : '';
    return /^alper$/i.test(n) ? 'Алпер' : n;
  }
  // Selamlama öğrenilen dilde: Rusça kursunda Rusça, Türkçe kursunda Türkçe.
  function greeting() {
    const h = new Date().getHours();
    const tr = AR.store.course === 'tr';
    const n = tr ? (AR.profiles.active() || {}).name || '' : greetName();
    const i = (h >= 5 && h < 12) ? 0 : (h >= 12 && h < 18) ? 1 : (h >= 18 && h < 23) ? 2 : 3;
    const part = (tr ? ['Günaydın', 'İyi günler', 'İyi akşamlar', 'İyi geceler'] : ['Доброе утро', 'Добрый день', 'Добрый вечер', 'Доброй ночи'])[i];
    return part + (n ? ', ' + n : '') + '!';
  }

  AR.routes.home = {
    title: 'ALPER RUSSIAN', tab: 'home', isTab: true,
    render(view) {
      const s = AR.store.state;
      const goal = s.settings.dailyGoalMin || 15;
      const mins = AR.progress.todayMinutes();
      const pct = Math.min(100, Math.round(mins / goal * 100));
      const due = AR.review.dueCount();
      const learned = AR.review.learnedCount();
      const streak = AR.progress.streak();
      const lessonInfo = AR.lessons.todayInfo ? AR.lessons.todayInfo() : null;

      let h = '<div class="greeting" lang="' + (AR.store.course === 'tr' ? 'tr' : 'ru') + '">' + esc(greeting()) + '</div>';
      h += '<div class="greeting-sub">' + (pct >= 100 ? t('Bugünkü hedefini tamamladın. İstersen pratik yapmaya devam edebilirsin.') : t('Bugün {n} dakika yeterli.', { n: goal })) + '</div>';

      // Bir sonraki yararlı adım
      h += '<div class="card accent stack">';
      h += '<div class="step-head"><span>' + t('Bugün') + '</span><span>' + Math.round(mins) + ' / ' + goal + ' ' + t('dk') + '</span></div>';
      h += '<div class="progress' + (pct >= 100 ? ' good' : '') + '"><i style="width:' + pct + '%"></i></div>';
      if (lessonInfo) h += '<div><h2>' + esc(lessonInfo.title) + '</h2><div class="muted small">' + esc(lessonInfo.sub) + '</div></div>';
      if (lessonInfo && lessonInfo.done) {
        h += '<a class="btn primary block" href="#/review">' + t('Hızlı tekrar') + (due ? ' · ' + t('{n} kart', { n: due }) : '') + '</a>';
        h += '<a class="btn block" href="#/lesson">' + t('Bir sonraki ders') + '</a>';
      } else {
        h += '<a class="btn primary block" href="#/lesson">' + (lessonInfo && lessonInfo.started ? t('Derse devam et') : t('Bugünkü derse başla')) + '</a>';
        h += '<a class="btn block" href="#/review">' + t('Hızlı tekrar') + (due ? ' · ' + t('{n} kart', { n: due }) : '') + '</a>';
      }
      h += '</div>';

      h += '<div class="stats" style="margin-top:12px">' +
        '<div class="stat"><b>' + streak + '</b><span>' + t('gün seri') + '</span></div>' +
        '<div class="stat"><b>' + due + '</b><span>' + t('tekrar bekliyor') + '</span></div>' +
        '<div class="stat"><b>' + learned + '</b><span>' + t('öğrenilen ifade') + '</span></div>' +
        '</div>';

      h += '<div class="section-title">' + t('Bu hafta') + '</div><div class="card"><div class="week">';
      const wk = AR.progress.week();
      const maxMin = Math.max(goal, ...wk.map(d => d.minutes));
      for (const d of wk) {
        const hgt = d.minutes ? Math.max(8, Math.round(d.minutes / maxMin * 52)) : 4;
        h += '<div class="day"><div class="bar' + (d.active ? ' on' : '') + (d.today ? ' today' : '') + '" style="height:' + hgt + 'px" title="' + d.minutes + ' ' + t('dk') + '"></div><span class="lbl">' + d.label + '</span></div>';
      }
      h += '</div></div>';

      if (AR.store.loadError) h += '<div class="feedback mid">' + esc(t(AR.store.loadError)) + '</div>';
      view.innerHTML = h;
    }
  };

  // ---------- PROFİL ----------
  AR.routes.profile = {
    get title() { return t('Profil'); }, tab: 'profile', isTab: true,
    render(view) {
      const s = AR.store.state;
      const tot = AR.progress.totals();
      const prof = AR.profiles.active();
      const others = AR.profiles.list().length - 1;
      let h = '<div class="card stack"><div style="display:flex;gap:12px;align-items:center"><div class="avatar">' + esc(prof.name.charAt(0).toUpperCase()) + '</div>' +
        '<div class="grow"><h2 style="margin:0">' + esc(prof.name) + '</h2><div class="muted small">' + esc((AR.courses[prof.course] || AR.courses.ru).short) + ' · ' + t('Başlangıç (A0–A1)') + '</div></div></div>' +
        '<div class="grade-row" style="grid-template-columns:1fr 1fr">' +
        '<button class="btn" id="switchBtn">' + t('Profil değiştir') + (others > 0 ? ' (' + others + ')' : '') + '</button>' +
        '<button class="btn" id="renameBtn">' + t('Adı değiştir') + '</button></div>' +
        '<a class="btn ghost block" href="#/welcome/yeni">+ ' + t('Yeni profil ekle') + '</a></div>';

      h += '<div class="stats" style="margin-top:12px">' +
        '<div class="stat"><b>' + tot.minutes + '</b><span>' + t('toplam dakika') + '</span></div>' +
        '<div class="stat"><b>' + AR.review.learnedCount() + '</b><span>' + t('öğrenilen') + '</span></div>' +
        '<div class="stat"><b>' + (tot.accuracy == null ? '–' : AR.pct(tot.accuracy)) + '</b><span>' + t('doğruluk') + '</span></div>' +
        '</div>';

      if (AR.routes.report) h += '<a class="btn block" style="margin-top:12px" href="#/report">' + t('Haftalık rapor ve istatistikler') + '</a>';
      if (AR.routes.custom) h += '<a class="btn block" style="margin-top:8px" href="#/custom">' + t('Kişisel kelimelerim') + ' (' + s.custom.length + ')</a>';

      h += '<div class="section-title">' + t('Görünüm') + '</div><div class="card stack">';
      h += '<div><div class="small muted">' + t('Tema') + '</div><div class="seg" id="themeSeg">' +
        '<button data-v="dark" class="' + (s.settings.theme !== 'light' ? 'on' : '') + '">' + t('Koyu') + '</button>' +
        '<button data-v="light" class="' + (s.settings.theme === 'light' ? 'on' : '') + '">' + t('Açık') + '</button></div></div>';
      h += '<div><div class="small muted">' + t('Okunuş (Latin + Türkçe)') + '</div><div class="seg" id="tlSeg">' +
        ['auto:Otomatik', 'always:Her zaman', 'never:Gizli'].map(x => { const [v, n] = x.split(':'); return '<button data-v="' + v + '" class="' + (s.settings.translit === v ? 'on' : '') + '">' + t(n) + '</button>'; }).join('') +
        '</div><div class="faint small" style="margin-top:4px">' + t('Otomatik: bir ifadeyi iyi öğrendikçe okunuş gizlenir, Kiril okumanı güçlendirir.') + '</div></div>';
      h += '</div>';

      h += '<div class="section-title">' + t('Ses') + '</div><div class="card stack" id="audioCard"></div>';

      h += '<div class="section-title">' + t('Yedekleme') + '</div><div class="card stack">';
      h += '<p class="small muted">' + t('İlerlemen yalnız bu telefonda saklanır. Telefon değiştirmeden veya tarayıcı verisini silmeden önce yedek al.') + '</p>';
      h += '<button class="btn block" id="exportBtn">' + t('Yedeği indir (JSON)') + '</button>';
      h += '<label class="btn block" for="importFile" style="cursor:pointer">' + t('Yedekten geri yükle') + '</label><input type="file" id="importFile" accept="application/json,.json" hidden>';
      h += '<button class="btn danger block" id="resetBtn">' + t('İlerlemeyi sıfırla') + '</button>';
      h += '<button class="btn danger block" id="deleteProfileBtn">' + t('Bu profili sil') + '</button>';
      h += '</div>';

      h += '<p class="faint small center" style="margin-top:16px">ALPER RUSSIAN v' + VERSION + ' · ' + t('şema') + ' ' + s.schemaVersion + (AR.store.ok ? '' : ' · <b style="color:var(--bad)">' + t('depolama kullanılamıyor') + '</b>') + '</p>';
      view.innerHTML = h;

      renderAudioCard(view.querySelector('#audioCard'));

      view.querySelector('#themeSeg').addEventListener('click', ev => {
        const b = ev.target.closest('button'); if (!b) return;
        AR.store.update(st => { st.settings.theme = b.dataset.v; });
        applyTheme(); render();
      });
      view.querySelector('#tlSeg').addEventListener('click', ev => {
        const b = ev.target.closest('button'); if (!b) return;
        AR.store.update(st => { st.settings.translit = b.dataset.v; });
        render();
      });
      view.querySelector('#exportBtn').addEventListener('click', () => {
        const safe = prof.name.toLowerCase().replace(/[^a-z0-9а-яёçğıöşü]+/gi, '-').replace(/^-+|-+$/g, '') || 'profil';
        download('alper-russian-' + safe + '-' + AR.date.today() + '.json', AR.store.exportJSON());
        toast(t('Yedek indirildi. İndirilenler klasörüne bak.'));
      });
      view.querySelector('#importFile').addEventListener('change', ev => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          if (!confirm(t('Mevcut ilerlemenin yerine bu yedek yüklensin mi?'))) return;
          const res = AR.store.importJSON(String(r.result));
          if (res.ok) { applyTheme(); toast(t('Yedek yüklendi: {a} kart, {b} kişisel ifade.', { a: res.cards, b: res.custom })); render(); }
          else toast(t('Yedek yüklenmedi:') + ' ' + t(res.errors[0]), 6000);
        };
        r.onerror = () => toast(t('Dosya okunamadı.'));
        r.readAsText(f);
        ev.target.value = '';
      });
      view.querySelector('#switchBtn').addEventListener('click', () => {
        AR.profiles.signOut();
        AR.enterProfile('welcome');
      });
      view.querySelector('#renameBtn').addEventListener('click', () => {
        const n = prompt(t('Yeni ad:'), prof.name);
        if (n == null) return;
        if (!n.trim()) { toast(t('Ad boş olamaz.')); return; }
        AR.profiles.rename(prof.id, n); toast(t('Ad değiştirildi.')); render();
      });
      view.querySelector('#deleteProfileBtn').addEventListener('click', () => {
        if (!confirm(t('"{name}" profili ve bütün ilerlemesi bu cihazdan silinecek. Emin misin?', { name: prof.name }))) return;
        if (!confirm(t('Son onay: geri alınamaz. Önce yedek almak istersen "İptal" de.'))) return;
        AR.profiles.remove(prof.id);
        AR.enterProfile('welcome');
      });
      view.querySelector('#resetBtn').addEventListener('click', () => {
        if (!confirm(t('Bütün ilerleme, kartlar ve kişisel kelimeler silinecek. Emin misin?'))) return;
        if (!confirm(t('Son onay: geri alınamaz. Önce yedek almak istersen "İptal" de.'))) return;
        AR.store.reset(); applyTheme(); toast(t('İlerleme sıfırlandı.')); go('home');
      });
    }
  };

  function renderAudioCard(el) {
    const draw = () => {
      const st = AR.audio.status();
      const s = AR.store.state.settings;
      let h = '';
      if (st.ok) {
        h += '<div class="small">' + t('Rusça ses:') + ' <b>' + esc(st.voice.name) + '</b> ' + (st.offline ? '<span class="chip good">' + t('çevrimdışı') + '</span>' : '<span class="chip informal">' + t('internet gerekebilir') + '</span>') + '</div>';
        const vs = AR.audio.russianVoices();
        if (vs.length > 1) {
          h += '<label class="field"><span>' + t('Ses seçimi') + '</span><select id="voiceSel">' + vs.map(v => '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === st.voice.voiceURI ? ' selected' : '') + '>' + esc(v.name) + (v.localService ? ' (' + t('çevrimdışı') + ')' : '') + '</option>').join('') + '</select></label>';
        }
      } else {
        h += '<div class="feedback mid small">' + esc(st.reason) + '</div><p class="small muted" style="margin-top:8px">' + t('Ses olmadan da bütün özellikler çalışır.') + '</p>';
      }
      h += '<div><div class="small muted">' + t('Normal hız') + '</div><div class="seg" id="rateSeg">' +
        [0.8, 0.9, 1.0].map(r => '<button data-v="' + r + '" class="' + (s.audioRate === r ? 'on' : '') + '">' + r.toFixed(1) + '×</button>').join('') + '</div></div>';
      h += '<button class="btn block" data-say="' + esc(AR.course.sample) + '">▶ ' + t('Sesi dene') + '</button>';
      el.innerHTML = h;
      const sel = el.querySelector('#voiceSel');
      if (sel) sel.addEventListener('change', () => { AR.store.update(st2 => { st2.settings.voiceURI = sel.value; }); draw(); });
      el.querySelector('#rateSeg').addEventListener('click', ev => {
        const b = ev.target.closest('button'); if (!b) return;
        AR.store.update(st2 => { st2.settings.audioRate = Number(b.dataset.v); }); draw();
      });
    };
    draw();
    AR.audio.onReady(draw);
  }

  // ---------- Başlat ----------
  AR.store.load();
  applyTheme();
  // Arayüz dili: sayfa dili ve alt menü yazıları
  document.documentElement.lang = AR.lang();
  { const navT = { home: 'Ana Sayfa', learn: 'Öğren', review: 'Tekrar', scenarios: 'Senaryolar', profile: 'Profil' };
    document.querySelectorAll('#nav a').forEach(a => { const sp = a.querySelector('span'); if (sp && navT[a.dataset.tab]) sp.textContent = t(navT[a.dataset.tab]); });
    const bb = document.getElementById('backBtn'); if (bb) bb.setAttribute('aria-label', t('Geri'));
    const nav = document.getElementById('nav'); if (nav) nav.setAttribute('aria-label', t('Ana menü')); }
  AR.progress.startTimer();
  window.addEventListener('hashchange', render);
  render();

  // Service worker: çevrimdışı çalışma. Yalnız HTTPS veya localhost üzerinde çalışır (file:// adresinde çalışmaz).
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register('sw.js').catch(e => console.warn('Service worker kaydedilemedi:', e));
      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController) {
          // Profil seçilmemişse (açılış ekranı) mesaj iki dilde
          const msg = 'Uygulama bu cihaza indirildi: artık internetsiz de çalışır.';
          toast(AR.profiles.active() ? t(msg) : msg + ' · ' + AR.dict.ru[msg], 6000);
          return;
        }
        // Yeni sürüm yüklendi: ilerlemeyi kaydet ve sayfayı bir kez yenile (ilerleme localStorage'da korunur).
        if (reloading) return;
        reloading = true;
        AR.store.save();
        sessionStorage.setItem('ar.updated', VERSION);
        location.reload();
      });
      if (sessionStorage.getItem('ar.updated')) {
        sessionStorage.removeItem('ar.updated');
        toast(t('Uygulama güncellendi (v{v}). İlerlemen korundu.', { v: VERSION }), 5000);
      }
    });
  }
})(window.AR);
