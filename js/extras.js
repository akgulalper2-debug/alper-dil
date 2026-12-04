/* ALPER RUSSIAN — Alfabe tanıma testi, haftalık rapor ve istatistikler, kişisel kelimeler */
window.AR = window.AR || {};

(function (AR) {
  'use strict';
  AR.routes = AR.routes || {};
  const ui = () => AR.ui;
  const esc = s => AR.ui.esc(s);
  const t = (s, p) => AR.t(s, p);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // =====================================================================
  // ALFABE TANIMA TESTİ
  // =====================================================================
  const QUIZ_LEN = 10;
  let quiz = null;  // { mode, qs:[{up, opts:[up], pick}], i }

  function alphaStat(up) { return AR.store.state.alphabet[up] || { correct: 0, wrong: 0, last: null }; }

  // Zorlanılan ve az görülen harfler daha sık sorulur; "Dikkat" grubu ek ağırlık alır.
  function weight(l) {
    const s = alphaStat(l.up);
    let w = 1 + s.wrong * 2 - s.correct * 0.4;
    if (l.group === 'aldatici') w += 1;
    if (s.correct + s.wrong === 0) w += 1;
    return Math.max(0.2, w);
  }
  function pickWeighted(list, n) {
    const pool = list.slice(), out = [];
    while (out.length < n && pool.length) {
      const tot = pool.reduce((t, l) => t + weight(l), 0);
      let r = Math.random() * tot, k = 0;
      for (; k < pool.length - 1; k++) { r -= weight(pool[k]); if (r <= 0) break; }
      out.push(pool.splice(k, 1)[0]);
    }
    return out;
  }

  function newQuiz(mode) {
    const A = AR.data.alphabet.filter(l => mode === 'letter' || l.group !== 'isaret');
    const qs = pickWeighted(A, QUIZ_LEN).map(l => {
      const field = mode === 'letter' ? 'sound' : 'say';
      const others = shuffle(A.filter(x => x.up !== l.up && x[field] !== l[field]));
      const opts = [l.up];
      for (const x of others) { if (!opts.some(u => AR.data.alphabet.find(y => y.up === u)[field] === x[field])) opts.push(x.up); if (opts.length === 4) break; }
      return { up: l.up, opts: shuffle(opts), pick: null };
    });
    return { mode, qs, i: 0 };
  }

  function letter(up) { return AR.data.alphabet.find(l => l.up === up); }

  function masteryGrid() {
    return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px">' + AR.data.alphabet.map(l => {
      const s = alphaStat(l.up), n = s.correct + s.wrong;
      const acc = n ? s.correct / n : null;
      const col = acc == null ? 'var(--surface-2)' : acc >= 0.8 ? 'var(--good-soft)' : acc >= 0.5 ? 'var(--warn-soft)' : 'var(--bad-soft)';
      const bd = acc == null ? 'var(--border)' : acc >= 0.8 ? 'var(--good)' : acc >= 0.5 ? 'var(--warn)' : 'var(--bad)';
      return '<div lang="' + AR.course.target + '" title="' + (n ? t('%{a} ({n} soru)', { a: Math.round(acc * 100), n }) : t('henüz sorulmadı')) + '" style="text-align:center;padding:6px 0;border-radius:8px;background:' + col + ';border:1px solid ' + bd + ';font-size:18px;font-weight:700">' + esc(l.up + l.low) + '</div>';
    }).join('') + '</div><div class="faint small" style="margin-top:6px">' + t('Yeşil: sağlam · Sarı: orta · Kırmızı: zorlanıyorsun · Gri: henüz sorulmadı') + '</div>';
  }

  AR.routes.alphaquiz = {
    get title() { return t('Harf tanıma testi'); }, tab: 'learn', study: true,
    render(view) {
      if (!quiz) {
        let h = '<div class="card accent stack"><h2>' + t('Kiril harflerini tanı') + '</h2>' +
          '<div class="muted small">' + t('Her turda {n} soru. Zorlandığın harfler daha sık gelir.', { n: QUIZ_LEN }) + '</div>' +
          '<button class="btn primary block" data-mode="letter">' + t('Harf → ses') + '</button>' +
          '<button class="btn block" data-mode="word">' + t('Kelime okuma') + '</button></div>';
        h += '<div class="section-title">' + t('Harf durumun') + '</div><div class="card">' + masteryGrid() + '</div>';
        h += '<a class="btn ghost block" style="margin-top:12px" href="#/alphabet">' + t('Alfabe tablosuna dön') + '</a>';
        view.innerHTML = h;
        view.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { quiz = newQuiz(b.dataset.mode); AR.app.render(); }));
        return;
      }

      if (quiz.i >= quiz.qs.length) {
        const ok = quiz.qs.filter(q => q.opts[q.pick] === q.up).length;
        const wrong = quiz.qs.filter(q => q.opts[q.pick] !== q.up).map(q => letter(q.up));
        let h = '<div class="card accent stack"><h2>' + t('Sonuç:') + ' ' + ok + ' / ' + quiz.qs.length + '</h2>';
        if (wrong.length) {
          h += '<div class="small">' + t('Tekrar bakman gerekenler:') + '</div><div class="list">' + wrong.map(l =>
            '<button class="list-item" data-say="' + esc(ui().plain(l.word)) + '"><div class="ru" lang="' + AR.course.target + '" style="width:56px">' + esc(l.up + ' ' + l.low) + '</div><div class="grow"><div class="title">' + esc(l.sound) + ' · <span lang="' + AR.course.target + '">' + esc(ui().stress(l.word)) + '</span> (' + esc(ui().stress(l.say)) + ')</div><div class="sub" style="white-space:normal">' + esc(l.tr) + '</div></div></button>').join('') + '</div>';
        } else h += '<div class="feedback good small">' + t('Hepsi doğru. Harika!') + '</div>';
        h += '</div><button class="btn primary block" style="margin-top:12px" id="again">' + t('Yeni tur') + '</button><button class="btn ghost block" style="margin-top:8px" id="back">' + t('Test menüsü') + '</button>';
        view.innerHTML = h;
        const mode = quiz.mode;
        view.querySelector('#again').addEventListener('click', () => { quiz = newQuiz(mode); AR.app.render(); });
        view.querySelector('#back').addEventListener('click', () => { quiz = null; AR.app.render(); });
        return;
      }

      const q = quiz.qs[quiz.i];
      const l = letter(q.up);
      const isLetter = quiz.mode === 'letter';
      let h = '<div class="step-head"><span>' + t('Soru {a}/{b}', { a: quiz.i + 1, b: quiz.qs.length }) + '</span><span>' + (isLetter ? t('Bu harf nasıl okunur?') : t('Bu kelime nasıl okunur?')) + '</span></div>';
      h += '<div class="progress" style="height:4px;margin-bottom:12px"><i style="width:' + Math.round(quiz.i / quiz.qs.length * 100) + '%"></i></div>';
      h += '<div class="card stack"><div class="ru big center" lang="' + AR.course.target + '" style="font-size:' + (isLetter ? '64px' : '36px') + '">' + esc(isLetter ? l.up + ' ' + l.low : ui().plain(l.word)) + '</div>';
      h += '<div class="stack">' + q.opts.map((u, k) => {
        const o = letter(u);
        let cls = 'btn block';
        if (q.pick != null) cls += u === q.up ? ' easy' : (k === q.pick ? ' hard' : '');
        return '<button class="' + cls + '" data-opt="' + k + '"' + (q.pick != null ? ' disabled' : '') + '>' + esc(isLetter ? o.sound : ui().stress(o.say)) + '</button>';
      }).join('') + '</div>';
      if (q.pick != null) {
        const ok = q.opts[q.pick] === q.up;
        h += '<div class="feedback ' + (ok ? 'good' : 'bad') + ' small"><b>' + (ok ? t('Doğru!') : t('Yanlış.')) + '</b> ' + esc(l.up + ' = ' + l.sound + '. ' + l.tr) +
          '<div style="margin-top:4px">' + t('Örnek:') + ' <span lang="' + AR.course.target + '">' + esc(ui().stress(l.word)) + '</span> (' + esc(ui().stress(l.say)) + ' — ' + esc(l.mean) + ')</div></div>';
        h += '<div class="audio-row"><button class="btn" data-say="' + esc(ui().plain(l.word)) + '">▶ ' + t('Kelimeyi dinle') + '</button></div>';
        h += '<button class="btn primary block" id="nextBtn">' + (quiz.i + 1 < quiz.qs.length ? t('Sonraki') : t('Sonucu gör')) + '</button>';
      }
      h += '</div><button class="btn ghost block" style="margin-top:12px" id="quit">' + t('Testi bırak') + '</button>';
      view.innerHTML = h;
      view.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
        if (q.pick != null) return;
        q.pick = Number(b.dataset.opt);
        const ok = q.opts[q.pick] === q.up;
        AR.store.update(st => {
          const s = st.alphabet[q.up] || { correct: 0, wrong: 0, last: null };
          if (ok) s.correct += 1; else s.wrong += 1;
          s.last = AR.date.today();
          st.alphabet[q.up] = s;
          const d = AR.store.day(AR.date.today());
          d.answered += 1; if (ok) d.correct += 1;
        });
        AR.app.render();
      }));
      const nb = view.querySelector('#nextBtn');
      if (nb) nb.addEventListener('click', () => { quiz.i += 1; AR.app.render(); });
      view.querySelector('#quit').addEventListener('click', () => { quiz = null; AR.app.render(); });
    }
  };

  // =====================================================================
  // HAFTALIK RAPOR VE İSTATİSTİKLER
  // =====================================================================
  function sumDays(fromOffset, toOffset) {
    const today = AR.date.today();
    const r = { seconds: 0, newLearned: 0, reviews: 0, correct: 0, answered: 0, sessions: 0, activeDays: 0 };
    for (let i = fromOffset; i <= toOffset; i++) {
      const k = AR.date.addDays(today, -i);
      const d = AR.store.state.daily[k];
      if (d) for (const f of ['seconds', 'newLearned', 'reviews', 'correct', 'answered', 'sessions']) r[f] += d[f] || 0;
      if (AR.progress.isActive(k)) r.activeDays += 1;
    }
    r.minutes = Math.round(r.seconds / 60);
    r.accuracy = r.answered ? Math.round(r.correct / r.answered * 100) : null;
    return r;
  }

  function trend(a, b) {
    if (a === b) return '<span class="faint">=</span>';
    return a > b ? '<span style="color:var(--good)">▲</span>' : '<span style="color:var(--bad)">▼</span>';
  }

  function weeklyText(w, p) {
    const out = [];
    if (!w.activeDays) return [t('Bu hafta henüz çalışmadın. Bugün 15 dakikalık dersle başlayabilirsin.')];
    out.push(p.activeDays
      ? t('Bu hafta {a} gün çalıştın (geçen hafta {b} gün), toplam {m} dakika.', { a: w.activeDays, b: p.activeDays, m: w.minutes })
      : t('Bu hafta {a} gün çalıştın, toplam {m} dakika.', { a: w.activeDays, m: w.minutes }));
    if (w.newLearned) out.push(t('{a} yeni ifade öğrendin ve {b} tekrar yaptın.', { a: w.newLearned, b: w.reviews }));
    if (w.accuracy != null) {
      out.push(p.accuracy != null
        ? t('Doğruluk oranın %{a} (geçen hafta %{b}).', { a: w.accuracy, b: p.accuracy })
        : t('Doğruluk oranın %{a}.', { a: w.accuracy }));
      if (w.accuracy < 60) out.push(t('Öneri: bu hafta yeni ifade yerine tekrar ve zor ifadelere ağırlık ver.'));
      else if (w.accuracy >= 85) out.push(t('Çok iyi gidiyorsun; senaryolarda kendini zorlamanın zamanı.'));
    }
    if (w.activeDays < 4) out.push(t('Öneri: kısa da olsa her gün çalışmak, haftada bir uzun çalışmaktan daha etkilidir.'));
    const due = AR.review.dueCount();
    if (due > 20) out.push(t('Bekleyen {n} tekrar kartın var; önce onları bitir.', { n: due }));
    return out;
  }

  AR.routes.report = {
    get title() { return t('Haftalık rapor'); }, tab: 'profile',
    render(view) {
      const w = sumDays(0, 6), p = sumDays(7, 13);
      const s = AR.store.state;
      const tot = AR.progress.totals();
      const cur = s.curriculum;
      const ph = AR.lessons.PHASES ? AR.lessons.PHASES.find(x => cur.day >= x.from && cur.day <= x.to) : null;

      let h = '<div class="card accent stack"><h2>' + t('Bu haftanın özeti') + '</h2>' + weeklyText(w, p).map(x => '<p class="small" style="margin:0">' + esc(x) + '</p>').join('') + '</div>';

      h += '<div class="section-title">' + t('Son 7 gün') + '</div><div class="card"><div class="week">';
      const wk = AR.progress.week();
      const goal = s.settings.dailyGoalMin || 15;
      const maxMin = Math.max(goal, ...wk.map(d => d.minutes));
      for (const d of wk) {
        const hgt = d.minutes ? Math.max(8, Math.round(d.minutes / maxMin * 52)) : 4;
        h += '<div class="day"><div class="bar' + (d.active ? ' on' : '') + (d.today ? ' today' : '') + '" style="height:' + hgt + 'px" title="' + d.minutes + ' ' + t('dk') + '"></div><span class="lbl">' + d.label + '</span></div>';
      }
      h += '</div></div>';

      const fmt = (x, suf) => x == null ? '–' : suf === '%' ? AR.pct(x) : x + (suf || '');
      const row = (name, a, b, suf) => '<dt>' + t(name) + '</dt><dd>' + fmt(a, suf) + ' ' + (a != null && b != null ? trend(a, b) : '') + ' <span class="faint small">(' + t('önceki:') + ' ' + fmt(b, suf) + ')</span></dd>';
      h += '<div class="section-title">' + t('Bu hafta / geçen hafta') + '</div><div class="card"><dl class="kv">' +
        row('Çalışma süresi', w.minutes, p.minutes, ' ' + t('dk')) +
        row('Aktif gün', w.activeDays, p.activeDays) +
        row('Tamamlanan ders', w.sessions, p.sessions) +
        row('Yeni ifade', w.newLearned, p.newLearned) +
        row('Tekrar', w.reviews, p.reviews) +
        row('Doğruluk', w.accuracy, p.accuracy, '%') + '</dl></div>';

      // Genel durum
      const cnt = { 'Öğreniliyor': 0, 'Tekrarda': 0, 'Sağlam': 0 };
      for (const [id, c] of Object.entries(s.cards)) { if (!AR.data.exists(id)) continue; const st = AR.review.strength(c); if (st in cnt) cnt[st]++; }
      const scDone = Object.values(s.scenarios);
      const scAvg = scDone.length ? Math.round(scDone.reduce((a, r) => a + r.bestScore, 0) / scDone.length) : null;
      let aC = 0, aN = 0; for (const v of Object.values(s.alphabet)) { aC += v.correct; aN += v.correct + v.wrong; }
      const total = AR.data.expressions.length;
      h += '<div class="section-title">' + t('Genel durum') + '</div><div class="card"><dl class="kv">' +
        '<dt>' + t('Program') + '</dt><dd>' + (cur.day > 90 ? t('90 gün tamamlandı') : t('Gün {n}/90', { n: cur.day })) + (ph ? ' · ' + esc(t(ph.name)) : '') + '</dd>' +
        '<dt>' + t('Seri') + '</dt><dd>' + t('{n} gün', { n: AR.progress.streak() }) + '</dd>' +
        '<dt>' + t('Toplam süre') + '</dt><dd>' + tot.minutes + ' ' + t('dk') + '</dd>' +
        '<dt>' + t('Öğrenilen ifade') + '</dt><dd>' + t('{a} / {b} hazır ifade', { a: AR.review.learnedCount(), b: total }) + '</dd>' +
        '<dt>' + t('Kart durumu') + '</dt><dd>' + t('{a} öğreniliyor · {b} tekrarda · {c} sağlam', { a: cnt['Öğreniliyor'], b: cnt['Tekrarda'], c: cnt['Sağlam'] }) + '</dd>' +
        '<dt>' + t('Senaryolar') + '</dt><dd>' + t('{a} / {b} denendi', { a: scDone.length, b: AR.scenarios.list ? AR.scenarios.list.length : 0 }) + (scAvg != null ? ' · ' + t('ortalama en iyi %{n}', { n: scAvg }) : '') + '</dd>' +
        '<dt>' + t('Alfabe testi') + '</dt><dd>' + (aN ? t('%{a} doğru ({n} soru)', { a: Math.round(aC / aN * 100), n: aN }) : t('henüz yapılmadı')) + '</dd>' +
        '<dt>' + t('Genel doğruluk') + '</dt><dd>' + (tot.accuracy == null ? '–' : AR.pct(tot.accuracy)) + '</dd></dl></div>';

      // Kategori ilerlemesi
      const catRow = c => {
        const list = AR.data.expressions.filter(e => e.cat === c.id);
        if (!list.length) return '';
        const l = list.filter(e => s.cards[e.id] && s.cards[e.id].success > 0).length;
        const pct = Math.round(l / list.length * 100);
        return '<div style="margin-top:8px"><div class="step-head" style="margin:0"><span>' + esc(t(c.name)) + '</span><span>' + l + '/' + list.length + '</span></div><div class="progress" style="height:4px"><i style="width:' + pct + '%"></i></div></div>';
      };
      h += '<div class="section-title">' + t('Konulara göre') + '</div><div class="card"><div class="small muted">' + t('Günlük Rusça') + '</div>' +
        AR.data.categories.filter(c => c.type === 'daily').map(catRow).join('') +
        '<div class="small muted" style="margin-top:14px">' + t('İnşaat Rusçası') + '</div>' + AR.data.categories.filter(c => c.type === 'work').map(catRow).join('') + '</div>';

      // Zor ifadeler
      const hard = AR.review.difficultIds(8);
      if (hard.length) {
        h += '<div class="section-title">' + t('En zorlandığın ifadeler') + '</div><div class="list">' + hard.map(id => {
          const e = AR.data.get(id), c = s.cards[id];
          return '<a class="list-item" href="#/expr/' + id + '"><div class="grow"><div class="title" lang="' + AR.course.target + '">' + esc(ui().stress(e.ru)) + '</div><div class="sub">' + esc(e.tr) + ' · ' + t('{n} hata', { n: c.fail }) + '</div></div><span class="chev">›</span></a>';
        }).join('') + '</div>';
      }
      view.innerHTML = h;
    }
  };

  // =====================================================================
  // KİŞİSEL KELİMELER
  // =====================================================================
  function translit(ru) {
    if (!AR.scenarios || !AR.scenarios.translit) return '';
    const t = AR.scenarios.translit(ui().plain(ru).toLowerCase().replace(/ё/g, 'е'));
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function form(e) {
    e = e || { ru: '', tr: '', lat: '', say: '', level: 'neutral', use: '', ex: ['', ''] };
    const lv = AR.data.levels;
    return '<div class="card stack">' +
      '<label class="field"><span>' + t('Rusça (zorunlu)') + '</span><input type="text" id="f_ru" lang="' + AR.course.target + '" value="' + esc(e.ru) + '" autocomplete="off" placeholder="Опа\'лубка"></label>' +
      '<div class="faint small">' + esc(t("Vurguyu göstermek için vurgulu ünlüden sonra kesme işareti koy: Спаси'бо → Спаси́бо")) + '</div>' +
      '<label class="field"><span>' + t('Türkçe anlamı (zorunlu)') + '</span><input type="text" id="f_tr" value="' + esc(e.tr) + '" autocomplete="off"></label>' +
      '<label class="field"><span>' + t('Latin yazılış (boş bırakırsan otomatik)') + '</span><input type="text" id="f_lat" value="' + esc(e.lat) + '" autocomplete="off"></label>' +
      '<label class="field"><span>' + t('Türkçe okunuş (isteğe bağlı, vurgulu hece BÜYÜK)') + '</span><input type="text" id="f_say" value="' + esc(e.say) + '" autocomplete="off"></label>' +
      '<label class="field"><span>' + t('Resmiyet') + '</span><select id="f_level">' + Object.keys(lv).map(k => '<option value="' + k + '"' + (e.level === k ? ' selected' : '') + '>' + esc(t(lv[k].name)) + '</option>').join('') + '</select></label>' +
      '<label class="field"><span>' + t('Not / kullanım (isteğe bağlı)') + '</span><input type="text" id="f_use" value="' + esc(e.use) + '" autocomplete="off"></label>' +
      '<label class="field"><span>' + t('Örnek cümle (Rusça, isteğe bağlı)') + '</span><input type="text" id="f_ex0" lang="' + AR.course.target + '" value="' + esc((e.ex || [])[0] || '') + '" autocomplete="off"></label>' +
      '<label class="field"><span>' + t('Örnek cümlenin Türkçesi') + '</span><input type="text" id="f_ex1" value="' + esc((e.ex || [])[1] || '') + '" autocomplete="off"></label>' +
      '<div id="f_err"></div>' +
      '<button class="btn primary block" id="f_save">' + t('Kaydet') + '</button></div>';
  }

  function readForm(view) {
    const v = id => view.querySelector('#' + id).value.trim();
    const ru = v('f_ru'), tr = v('f_tr');
    const errs = [];
    if (!ru) errs.push(t('Rusça alanı boş olamaz.'));
    else if (!AR.course.customOk(ru)) errs.push(t('Rusça alanında Kiril harf olmalı.'));
    if (!tr) errs.push(t('Türkçe anlam boş olamaz.'));
    if (ru.length > 200 || tr.length > 200) errs.push(t('Metin çok uzun (en fazla 200 karakter).'));
    return { errs, data: { ru, tr, lat: v('f_lat') || (AR.course.id === 'ru' ? translit(ru) : ''), say: v('f_say'), level: v('f_level'), use: v('f_use'), ex: [v('f_ex0'), v('f_ex1')] } };
  }

  function bindForm(view, onSave) {
    view.querySelector('#f_save').addEventListener('click', () => {
      const r = readForm(view);
      if (r.errs.length) { view.querySelector('#f_err').innerHTML = '<div class="feedback bad small">' + r.errs.map(esc).join('<br>') + '</div>'; return; }
      onSave(r.data);
    });
  }

  function sameRu(a, b) { return AR.course.key(a) === AR.course.key(b); }

  AR.routes.custom = {
    get title() { return t('Kişisel kelimelerim'); }, tab: 'learn',
    render(view, arg) {
      const list = AR.store.state.custom;
      // Yeni ekleme
      if (arg === 'yeni') {
        view.innerHTML = '<p class="muted small">' + t('Şantiyede, sokakta duyduğun bir ifadeyi ekle. İstersen tekrar kartlarına da eklenir.') + '</p>' + form() +
          '<label class="field" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="f_card" checked style="width:22px;height:22px"><span style="margin:0">' + t('Tekrar kartlarıma da ekle') + '</span></label>';
        bindForm(view, data => {
          const dup = AR.data.all().find(e => sameRu(e.ru, data.ru));
          if (dup && !confirm(t('Bu ifade zaten var: "{a}" ({b}). Yine de eklensin mi?', { a: ui().plain(dup.ru), b: dup.tr }))) return;
          const id = 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
          const addCard = view.querySelector('#f_card').checked;
          AR.store.update(st => {
            st.custom.push(Object.assign({ id, cat: 'custom', added: AR.date.today() }, data));
          });
          if (addCard) { AR.review.ensure(id); AR.store.save(); }
          AR.ui.toast(addCard ? t('Kaydedildi ve tekrar kartlarına eklendi.') : t('Kaydedildi.'));
          AR.app.go('custom');
        });
        return;
      }
      // Düzenleme
      if (arg && arg.indexOf('duzenle-') === 0) {
        const id = arg.slice(8);
        const e = list.find(x => x.id === id);
        if (!e) { view.innerHTML = '<div class="empty">' + t('İfade bulunamadı.') + '</div>'; return; }
        view.innerHTML = form(e) + '<button class="btn danger block" style="margin-top:12px" id="delBtn">' + t('Bu ifadeyi sil') + '</button>';
        bindForm(view, data => {
          AR.store.update(st => { const x = st.custom.find(y => y.id === id); if (x) Object.assign(x, data); });
          AR.ui.toast(t('Değişiklikler kaydedildi.'));
          AR.app.go('custom');
        });
        view.querySelector('#delBtn').addEventListener('click', () => {
          if (!confirm(t('"{a}" silinsin mi? Tekrar kartı ve ilerlemesi de silinir. Geri alınamaz.', { a: ui().plain(e.ru) }))) return;
          AR.store.update(st => { st.custom = st.custom.filter(y => y.id !== id); delete st.cards[id]; });
          AR.ui.toast(t('Silindi.'));
          AR.app.go('custom');
        });
        return;
      }
      // Liste
      let h = '<a class="btn primary block" href="#/custom/yeni">+ ' + t('Yeni ifade ekle') + '</a>';
      if (!list.length) {
        h += '<div class="empty">' + t('Henüz kişisel ifaden yok. Duyduğun ve öğrenmek istediğin ifadeleri buraya ekle.') + '</div>';
      } else {
        h += '<div class="list" style="margin-top:12px">' + list.slice().reverse().map(e => {
          const c = AR.store.state.cards[e.id];
          return '<div class="list-item"><a class="grow" href="#/expr/' + e.id + '" style="color:inherit;text-decoration:none"><div class="title" lang="' + AR.course.target + '">' + esc(ui().stress(e.ru)) + '</div><div class="sub">' + esc(e.tr) + '</div></a>' +
            '<span class="chip' + (c ? '' : ' informal') + '">' + (c ? t(AR.review.strength(c)) : t('Kartta değil')) + '</span>' +
            '<a class="btn ghost small" href="#/custom/duzenle-' + e.id + '" aria-label="' + t('Düzenle') + '">✎</a></div>';
        }).join('') + '</div>';
        h += '<p class="faint small center" style="margin-top:12px">' + t('{n} kişisel ifade · yedeğe dahildir', { n: list.length }) + '</p>';
      }
      view.innerHTML = h;
    }
  };
})(window.AR);
