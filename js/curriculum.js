/* ALPER RUSSIAN — 90 günlük müfredat ve günlük 15 dakikalık ders
   Akış: tekrar (3–5 kart) → yeni ifadeler → dinleme → aktif pratik (Türkçe → Rusça yazma) → mini test
   Uyarlama: tekrar birikirse veya doğruluk düşerse yeni ifade azalır; çok iyi gidiyorsa artar.
   Ders ilerlemesi state.curriculum.session içinde saklanır: uygulama kapansa da kalınan yerden devam edilir. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';
  AR.routes = AR.routes || {};
  AR.lessons = AR.lessons || {};
  const ui = () => AR.ui;
  const esc = s => AR.ui.esc(s);
  const t = (s, p) => AR.t(s, p);

  // 6 faz × 15 gün. İçerik fazlara dengeli dağıtıldı (her fazda ~33–46 ifade, toplamda %70 günlük / %30 inşaat).
  // Bir fazda yalnız o fazın ve önceki fazların ifadeleri öğretilir; sonraki fazdan ifade çekilmez.
  const PHASES = [
    { n: 1, from: 1, to: 15, name: 'Temeller', goal: 'Selamlaşma, tanışma, nezaket, sayılar ve fiyat', cats: ['greet', 'polite', 'num'] },
    { n: 2, from: 16, to: 30, name: 'Konuşmayı sürdürmek', goal: 'Anlamadığını söyleme, soru sorma, acil durumda yardım isteme', cats: ['convo', 'ask', 'help'] },
    { n: 3, from: 31, to: 45, name: 'Şehirde hayat', goal: 'Alışveriş, kafe-restoran, taksi ve ulaşım, yol tarifi', cats: ['shop', 'cafe', 'taxi', 'dir'] },
    { n: 4, from: 46, to: 60, name: 'Telefon, zaman ve şantiyeye giriş', goal: 'Telefon, randevu, şantiye iletişimi, ekip, iş güvenliği', cats: ['phone', 'time', 'site', 'crew', 'safety'] },
    { n: 5, from: 61, to: 75, name: 'Sosyal hayat ve şantiye işleri', goal: 'Arkadaşlar, malzeme, ölçü, iş programı, işçilik, gazbeton', cats: ['social', 'supply', 'measure', 'schedule', 'labor', 'block'] },
    { n: 6, from: 76, to: 90, name: 'İnce işler ve profesyonel iletişim', goal: 'Fikir bildirme, sıva, alçıpan, seramik, kalite, kusur, metraj, toplantı', cats: ['feel', 'plaster', 'drywall', 'tile', 'qc', 'defect', 'boq', 'meeting'] }
  ];
  const MIN_NEW = 3, MAX_NEW = 5;
  const STEPS = ['review', 'new', 'listen', 'practice', 'test'];
  const STEP_NAMES = { review: 'Hızlı tekrar', new: 'Yeni ifadeler', listen: 'Dinleme', practice: 'Aktif pratik', test: 'Mini test', done: 'Bitti' };

  function cur() { return AR.store.state.curriculum; }
  function phaseOf(day) { return PHASES.find(p => day >= p.from && day <= p.to) || PHASES[PHASES.length - 1]; }
  function builtIn() { return AR.data.expressions; }

  function phaseIds(p) { return p.cats.reduce((out, c) => out.concat(builtIn().filter(e => e.cat === c).map(e => e.id)), []); }
  function unseen(ids) { return ids.filter(id => !AR.store.state.cards[id]); }

  // Henüz kartı olmayan hazır ifadeler: önce bu fazınkiler, sonra önceki fazlarda atlananlar. Sonraki fazlar asla.
  function candidates(phase) {
    let ids = phaseIds(phase);
    PHASES.filter(p => p.n < phase.n).forEach(p => { ids = ids.concat(phaseIds(p)); });
    return unseen(ids);
  }

  // Fazın kalan içeriği kalan günlere yayılır (en az 3, en fazla 5). İçerik erken biterse kalan günler pekiştirme günüdür.
  function quota(day, phase) {
    const remain = unseen(phaseIds(phase)).length;
    if (!remain) return 0;
    const daysLeft = Math.max(1, Math.min(phase.to, 90) - day + 1);
    return Math.max(MIN_NEW, Math.min(MAX_NEW, Math.ceil(remain / daysLeft)));
  }

  // Son 3 günün doğruluğu (en az 10 cevap varsa)
  function recentAccuracy() {
    let a = 0, c = 0;
    const today = AR.date.today();
    for (let i = 0; i < 3; i++) {
      const d = AR.store.state.daily[AR.date.addDays(today, -i)];
      if (d) { a += d.answered || 0; c += d.correct || 0; }
    }
    return a >= 10 ? c / a : null;
  }

  function plan(day) {
    const p = phaseOf(day);
    const due = AR.review.dueCount();
    const acc = recentAccuracy();
    const q = quota(day, p);
    const cands = candidates(p);
    // Faz içeriği bittiyse: önceki fazlarda atlanan ifade varsa en fazla 3 tanesi (telafi), yoksa pekiştirme günü.
    let n = q || Math.min(MIN_NEW, cands.length), why = '';
    if (n > 0) {
      if (due > 40) { n = 1; why = t('Çok tekrar birikti: bugün az yeni ifade, ağırlık tekrarda.'); }
      else if (due > 20) { n = Math.max(1, n - 1); why = t('Tekrarlar birikiyor: yeni ifade sayısı bir azaltıldı.'); }
      else if (acc != null && acc < 0.6) { n = Math.max(2, n - 1); why = t('Son günlerde doğruluk %{n}: önce sağlamlaştıralım.', { n: Math.round(acc * 100) }); }
      else if (acc != null && acc >= 0.9 && due <= 10 && q) { n = Math.min(MAX_NEW, n + 1); why = t('Çok iyi gidiyorsun (%{n}): bugün bir ifade fazla.', { n: Math.round(acc * 100) }); }
    }
    return { day, phase: p, newIds: cands.slice(0, n), due, why };
  }

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // Doğru cevap + 2 yanlış seçenek (anlamı farklı olanlardan).
  // Yanlış seçenekler önce şimdiki ve önceki fazların konularından seçilir; öğrenci sırası gelmemiş ifadeleri görmez.
  function options(id, field) {
    const e = AR.data.get(id);
    const type = AR.data.category(e.cat).type;
    const day = (AR.store.state && AR.store.state.curriculum.day) || 1;
    const open = new Set(PHASES.filter(p => p.from <= day).reduce((a, p) => a.concat(p.cats), []));
    const all = builtIn().filter(x => x.id !== id && x[field] !== e[field]);
    const same = x => AR.data.category(x.cat).type === type;
    const near = shuffle(all.filter(x => open.has(x.cat) && same(x))).concat(shuffle(all.filter(x => open.has(x.cat) && !same(x))));
    const far = shuffle(all.filter(x => !open.has(x.cat) && same(x)));
    const picks = [];
    for (const x of near.concat(far)) { if (!picks.some(p => AR.data.get(p)[field] === x[field])) picks.push(x.id); if (picks.length === 2) break; }
    return shuffle([id].concat(picks));
  }

  // ---------- Cevap kontrolü (aktif pratik) ----------
  // Normalleştirme ve harf toleransı kursa göre (course.js): Rusçada ё = е, Türkçede ş = s, ı = i …
  function norm(s) { return AR.course.norm(s); }
  function fold(s) { return AR.course.fold(s); }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const row = [i];
      for (let j = 1; j <= n; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = row;
    }
    return prev[n];
  }
  function sim(a, b) { const L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 1; }

  // Kabul edilen cevaplar: Kiril yazılış ve Latin yazılış (" / " ile ayrılmış her bir seçenek de kabul).
  function check(e, answer) {
    const a = norm(answer);
    const models = [];
    const add = (s, latin) => String(s || '').split(' / ').forEach(v => { if (norm(v)) models.push({ text: v, n: norm(v), latin }); });
    add(e.ru, false); add(e.lat, true);
    (e.alt || []).forEach(v => add(v, /^[\x00-\x7f]*$/.test(v)));
    let best = models[0], score = -1;
    const fa = fold(a);
    for (const m of models) { const s = sim(fa, fold(m.n)); if (s > score) { score = s; best = m; } }
    const res = !a ? 'bad' : score === 1 ? 'good' : score >= 0.8 ? 'mid' : 'bad';
    // Doğru, ama özel harfler (ş, ı, ç …) yazılmamış: kabul edilir, doğru yazılış gösterilir
    const letters = res === 'good' && a !== best.n;
    return { res, score, model: best, letters };
  }

  function diffHTML(answer, model) {
    const mw = new Set(model.n.split(' ').map(fold));
    const aw = norm(answer).split(' ').filter(Boolean);
    const uw = new Set(aw.map(fold));
    const yours = aw.map(w => mw.has(fold(w)) ? esc(w) : '<del>' + esc(w) + '</del>').join(' ');
    const missing = model.n.split(' ').filter(w => !uw.has(fold(w)));
    return '<div class="diff small" style="margin-top:6px">' + t('Senin cevabın:') + ' ' + (yours || '<i>(' + t('boş') + ')</i>') + '</div>' +
      (missing.length ? '<div class="diff small">' + t('Eksik/yanlış kelimeler:') + ' ' + missing.map(w => '<ins>' + esc(w) + '</ins>').join(' ') + '</div>' : '');
  }

  // ---------- Oturum ----------
  function today() { return AR.date.today(); }

  function getSession() {
    const s = cur().session;
    return s && s.date === today() ? s : null;
  }

  function createSession() {
    const c = cur();
    const pl = plan(c.day);
    const reviewIds = AR.review.dueIds(5);
    let practiceIds = pl.newIds.slice();
    if (!practiceIds.length) practiceIds = AR.review.difficultIds(3);
    if (!practiceIds.length) practiceIds = reviewIds.slice(0, 3);
    c.session = {
      date: today(), day: c.day, stage: 'intro', i: 0,
      newIds: pl.newIds, practiceIds, why: pl.why,
      review: AR.flash.newDeck(reviewIds), reviewIds,
      listen: [], listenOpts: {}, practice: [],
      test: null, weak: [], completed: false
    };
    AR.store.save();
    return c.session;
  }

  function hasWork(s, step) {
    if (step === 'review') return s.review.queue.length > 0;
    if (step === 'new' || step === 'listen') return s.newIds.length > 0;
    if (step === 'practice') return s.practiceIds.length > 0;
    if (step === 'test') { if (!s.test) s.test = buildTest(s); return s.test.qs.length > 0; }
    return false;
  }

  function advance(s) {
    let i = s.stage === 'intro' ? 0 : STEPS.indexOf(s.stage) + 1;
    while (i < STEPS.length && !hasWork(s, STEPS[i])) i++;
    s.stage = i < STEPS.length ? STEPS[i] : 'done';
    s.i = 0;
    if (s.stage === 'done') complete(s);
    AR.store.save();
    AR.app.render();
  }

  function buildTest(s) {
    let ids = Array.from(new Set(s.newIds.concat(s.reviewIds, s.practiceIds))).filter(id => AR.data.get(id));
    if (ids.length < 3) {
      const extra = shuffle(Object.keys(AR.store.state.cards).filter(id => AR.data.get(id) && !ids.includes(id)));
      ids = ids.concat(extra).slice(0, 3);
    }
    ids = shuffle(ids).slice(0, 5);
    return {
      qs: ids.map((id, k) => {
        const dir = k % 2 === 0 ? 'ru2tr' : 'tr2ru';
        return { id, dir, opts: options(id, dir === 'ru2tr' ? 'tr' : 'ru'), pick: null };
      }),
      correct: 0
    };
  }

  function complete(s) {
    if (s.completed) return;
    s.completed = true;
    const c = cur();
    if (!c.completedDays.includes(s.day)) c.completedDays.push(s.day);
    c.day = Math.max(c.day, s.day + 1);
    c.lastDate = today();
    AR.store.day(today()).sessions += 1;
  }

  function weak(s, id) { if (!s.weak.includes(id)) s.weak.push(id); }

  function header(s) {
    const steps = STEPS.filter(st => st === s.stage || hasWork(s, st));
    const idx = steps.indexOf(s.stage);
    const pct = Math.round(idx / steps.length * 100);
    return '<div class="step-head"><span>' + t('Adım {a}/{b}', { a: idx + 1, b: steps.length }) + ' · ' + t(STEP_NAMES[s.stage]) + '</span><span>' + t('Gün {n}', { n: s.day }) + '</span></div>' +
      '<div class="progress" style="height:4px;margin-bottom:12px"><i style="width:' + pct + '%"></i></div>';
  }

  // ---------- Adım ekranları ----------
  function drawIntro(view) {
    const c = cur();
    const day = c.day;
    const pl = plan(day);
    const p = pl.phase;
    const lastDone = c.lastDate === today();
    let h = '<div class="card accent stack">';
    h += '<div class="step-head"><span>' + t('Faz {n}/6', { n: p.n }) + ' · ' + esc(t(p.name)) + '</span><span>' + (day > 90 ? t('Ek gün {n}', { n: day - 90 }) : t('Gün {n}/90', { n: day })) + '</span></div>';
    h += '<div class="progress" style="height:4px"><i style="width:' + Math.min(100, Math.round((day - 1) / 90 * 100)) + '%"></i></div>';
    h += '<h2>' + (lastDone ? t('Bugünkü dersi bitirdin ✓') : t('Bugünkü ders')) + '</h2>';
    if (lastDone) h += '<div class="muted small">' + t('İstersen bir sonraki dersi şimdi yapabilirsin. Kısa ve her gün çalışmak, tek günde çok çalışmaktan daha etkilidir.') + '</div>';
    h += '<div class="small">' + t('Konu:') + ' ' + esc(t(p.goal)) + '</div>';
    h += '<dl class="kv"><dt>' + t('Hızlı tekrar') + '</dt><dd>' + t('{n} kart', { n: Math.min(pl.due, 5) }) + '</dd>' +
      '<dt>' + t('Yeni ifade') + '</dt><dd>' + pl.newIds.length + '</dd>' +
      '<dt>' + t('Dinleme + pratik + mini test') + '</dt><dd>~8 ' + t('dk') + '</dd></dl>';
    if (pl.why) h += '<div class="feedback mid small">' + esc(pl.why) + '</div>';
    if (!pl.newIds.length) {
      const allSeen = !AR.data.expressions.some(e => !AR.store.state.cards[e.id]);
      h += '<div class="feedback good small">' + (allSeen ? t('Bütün hazır ifadeleri görmüşsün.') : t('Pekiştirme günü: bu fazın ifadelerini erkenden bitirdin.')) + ' ' +
        t('Bugün yeni ifade yok; tekrar, zor ifadelerin ve yazma pratiği var. Ders sonunda bir senaryo da çözebilirsin.') + '</div>';
    }
    h += '<button class="btn primary block" id="startLesson">' + (lastDone ? t('Gün {n} dersine başla', { n: day }) : t('Derse başla')) + '</button></div>';
    if (day > 90) h += '<p class="muted small" style="margin-top:12px">' + t('90 günlük programı tamamladın! Dersler artık zor ifadelerin ve tekrarların üzerinden devam ediyor.') + '</p>';
    view.innerHTML = h;
    view.querySelector('#startLesson').addEventListener('click', () => { const s = createSession(); advance(s); });
  }

  function drawReview(view, s) {
    view.innerHTML = header(s) + '<div id="deckBox"></div>';
    AR.flash.deck(view.querySelector('#deckBox'), s.review, () => advance(s), () => AR.store.save());
  }

  function drawNew(view, s) {
    const e = AR.data.get(s.newIds[s.i]);
    if (!e) { s.i++; if (s.i >= s.newIds.length) advance(s); else AR.app.render(); return; }
    let h = header(s);
    h += '<div class="muted small">' + t('Yeni ifade {a}/{b} · Dinle, okunuşa bak, yüksek sesle 2–3 kez tekrar et.', { a: s.i + 1, b: s.newIds.length }) + '</div>';
    h += '<div class="card" style="margin-top:8px">' + ui().expressionHTML(e, { big: true, forceTranslit: true }) + '</div>';
    h += '<button class="btn primary block" id="nextBtn" style="margin-top:12px">' + (s.i + 1 < s.newIds.length ? t('Anladım, sonraki') : t('Anladım, dinlemeye geç')) + '</button>';
    view.innerHTML = h;
    if (AR.audio.status().ok) AR.audio.speak(ui().plain(e.ru));
    view.querySelector('#nextBtn').addEventListener('click', () => {
      s.i++;
      AR.store.save();
      if (s.i >= s.newIds.length) advance(s); else AR.app.render();
    });
  }

  function drawListen(view, s) {
    const id = s.newIds[s.i];
    const e = AR.data.get(id);
    if (!s.listenOpts[id]) { s.listenOpts[id] = options(id, 'tr'); AR.store.save(); }
    const opts = s.listenOpts[id].filter(x => AR.data.get(x));
    const ans = s.listen[s.i];
    const voice = AR.audio.status().ok;
    let h = header(s);
    h += '<div class="card stack">';
    if (voice) {
      h += '<div class="muted small">' + t('Dinle ve anlamını seç. ({a}/{b})', { a: s.i + 1, b: s.newIds.length }) + '</div>' + ui().audioButtons(e.ru);
    } else {
      h += '<div class="muted small">' + t('Bu cihazda Rusça ses yok: okuyarak tanı ve anlamını seç. ({a}/{b})', { a: s.i + 1, b: s.newIds.length }) + '</div>' +
        '<div class="ru big" lang="' + AR.course.target + '">' + esc(ui().stress(e.ru)) + '</div>';
    }
    h += '<div class="stack">' + opts.map((o, k) => {
      let cls = 'btn block';
      if (ans != null) cls += o === id ? ' easy' : (k === ans ? ' hard' : '');
      return '<button class="' + cls + '" data-opt="' + k + '"' + (ans != null ? ' disabled' : '') + '>' + esc(AR.data.get(o).tr) + '</button>';
    }).join('') + '</div>';
    if (ans != null) {
      h += '<div class="feedback ' + (opts[ans] === id ? 'good' : 'bad') + '">' + (opts[ans] === id ? t('Doğru!') : t('Doğrusu yeşil olan.')) + ' ' +
        '<div class="ru" lang="' + AR.course.target + '" style="margin-top:6px">' + esc(ui().stress(e.ru)) + '</div><div class="tr-say">' + t('Okunuş') + ': ' + esc(ui().stress(e.say)) + '</div>' +
        '<div class="small" style="margin-top:6px">' + t('Şimdi bir kez daha dinle ve yüksek sesle tekrar et.') + '</div></div>';
      h += '<button class="btn primary block" id="nextBtn">' + t('Devam') + '</button>';
    }
    h += '</div>';
    view.innerHTML = h;
    if (voice && ans == null) AR.audio.speak(ui().plain(e.ru));
    view.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
      const k = Number(b.dataset.opt);
      s.listen[s.i] = k;
      const d = AR.store.day(today());
      d.answered += 1;
      if (opts[k] === id) d.correct += 1; else weak(s, id);
      AR.store.save();
      AR.app.render();
    }));
    const nb = view.querySelector('#nextBtn');
    if (nb) nb.addEventListener('click', () => { s.i++; AR.store.save(); if (s.i >= s.newIds.length) advance(s); else AR.app.render(); });
  }

  function drawPractice(view, s) {
    const id = s.practiceIds[s.i];
    const e = AR.data.get(id);
    if (!e) { s.i++; if (s.i >= s.practiceIds.length) advance(s); else AR.app.render(); return; }
    const done = s.practice[s.i];
    let h = header(s);
    h += '<div class="card stack"><div class="muted small">' + t('Rusçasını yaz ({a}/{b})', { a: s.i + 1, b: s.practiceIds.length }) + '</div>';
    h += '<div class="meaning" style="font-size:20px">' + esc(e.tr) + '</div>';
    if (!done) {
      h += '<label class="field"><span>' + t('Cevabın') + '</span><input type="text" class="answer-input" id="ans" lang="' + AR.course.target + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></label>';
      h += '<div class="faint small">' + esc(t('Rusça klavye yoksa Latin harflerle de yazabilirsin (ör. {x} gibi). Vurgu işareti ve noktalama gerekmez.', { x: AR.course.example(e) })) + '</div>';
      h += '<button class="btn primary block" id="checkBtn">' + t('Kontrol et') + '</button>';
      h += '<button class="btn ghost block" id="hintBtn">' + t('İpucu') + '</button><div id="hint"></div>';
      h += '<button class="btn ghost block" id="dunnoBtn">' + t('Bilmiyorum, cevabı göster') + '</button>';
    } else {
      const r = check(e, done.ans);
      const label = done.res === 'good' ? (done.letters ? t('Doğru! Özel harflerle yazılışı:') : t('Doğru!')) : done.res === 'mid' ? t('Neredeyse doğru — küçük bir hata var.') : t('Bu sefer olmadı. Doğrusu:');
      h += '<div class="feedback ' + done.res + '"><b>' + label + '</b>' +
        '<div class="ru" lang="' + AR.course.target + '" style="margin-top:6px">' + esc(ui().stress(e.ru)) + '</div>' +
        (e.lat ? '<div class="translit">' + esc(e.lat) + '</div>' : '') +
        (done.res !== 'good' ? diffHTML(done.ans, r.model) : '') + '</div>';
      h += ui().audioButtons(e.ru);
      h += '<button class="btn primary block" id="nextBtn">' + t('Devam') + '</button>';
    }
    h += '</div>';
    view.innerHTML = h;

    const finish = ans => {
      const r = check(e, ans);
      s.practice[s.i] = { ans, res: r.res, letters: !!r.letters };
      AR.review.grade(id, r.res === 'bad' ? 'hard' : 'mid');
      if (r.res === 'bad') weak(s, id);
      AR.store.save();
      AR.app.updateBadge();
      AR.app.render();
    };
    const inp = view.querySelector('#ans');
    if (inp) {
      inp.focus();
      inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && inp.value.trim()) finish(inp.value); });
      view.querySelector('#checkBtn').addEventListener('click', () => { if (inp.value.trim()) finish(inp.value); else AR.ui.toast(t('Önce bir cevap yaz veya "Bilmiyorum"a dokun.')); });
      view.querySelector('#dunnoBtn').addEventListener('click', () => finish(''));
      view.querySelector('#hintBtn').addEventListener('click', ev => {
        const first = ui().plain(e.ru).split(/\s+/)[0];
        view.querySelector('#hint').innerHTML = '<div class="feedback mid small">' + t('İlk kelime:') + ' <b lang="' + AR.course.target + '">' + esc(first) + '</b> · ' + t('Okunuşu:') + ' ' + esc(ui().stress(e.say)) + '</div>';
        ev.currentTarget.remove();
      });
    }
    const nb = view.querySelector('#nextBtn');
    if (nb) nb.addEventListener('click', () => { s.i++; AR.store.save(); if (s.i >= s.practiceIds.length) advance(s); else AR.app.render(); });
  }

  function drawTest(view, s) {
    const ts = s.test;
    const q = ts.qs[s.i];
    const e = AR.data.get(q.id);
    const field = q.dir === 'ru2tr' ? 'tr' : 'ru';
    let h = header(s);
    h += '<div class="card stack"><div class="muted small">' + t('Soru {a}/{b}', { a: s.i + 1, b: ts.qs.length }) + ' · ' + (q.dir === 'ru2tr' ? t('Bu ifade ne demek?') : t('Rusçası hangisi?')) + '</div>';
    h += q.dir === 'ru2tr'
      ? '<div class="ru big" lang="' + AR.course.target + '">' + esc(ui().stress(e.ru)) + '</div>'
      : '<div class="meaning" style="font-size:20px">' + esc(e.tr) + '</div>';
    h += '<div class="stack">' + q.opts.map((o, k) => {
      const x = AR.data.get(o);
      if (!x) return '';
      let cls = 'btn block';
      if (q.pick != null) cls += o === q.id ? ' easy' : (k === q.pick ? ' hard' : '');
      const txt = field === 'ru' ? esc(ui().stress(x.ru)) : esc(x.tr);
      return '<button class="' + cls + '" data-opt="' + k + '"' + (field === 'ru' ? ' lang="' + AR.course.target + '"' : '') + (q.pick != null ? ' disabled' : '') + '>' + txt + '</button>';
    }).join('') + '</div>';
    if (q.pick != null) {
      const ok = q.opts[q.pick] === q.id;
      h += '<div class="feedback ' + (ok ? 'good' : 'bad') + ' small">' + (ok ? t('Doğru!') : t('Yanlış. Bu ifade zor ifadelerine eklendi ve bugün tekrar sorulacak.')) + '</div>';
      h += '<button class="btn primary block" id="nextBtn">' + (s.i + 1 < ts.qs.length ? t('Sonraki soru') : t('Sonucu gör')) + '</button>';
    }
    h += '</div>';
    view.innerHTML = h;
    view.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
      if (q.pick != null) return;
      q.pick = Number(b.dataset.opt);
      if (q.opts[q.pick] === q.id) {
        ts.correct += 1;
        const d = AR.store.day(today()); d.answered += 1; d.correct += 1;
      } else {
        weak(s, q.id);
        AR.review.grade(q.id, 'hard');
        AR.app.updateBadge();
      }
      AR.store.save();
      AR.app.render();
    }));
    const nb = view.querySelector('#nextBtn');
    if (nb) nb.addEventListener('click', () => { s.i++; AR.store.save(); if (s.i >= ts.qs.length) advance(s); else AR.app.render(); });
  }

  function drawDone(view, s) {
    const pr = s.practice.filter(Boolean);
    const prGood = pr.filter(x => x.res !== 'bad').length;
    const lsn = s.listen.filter(x => x != null);
    const lsGood = s.newIds.filter((id, k) => s.listen[k] != null && (s.listenOpts[id] || [])[s.listen[k]] === id).length;
    let h = '<div class="card accent stack"><h2>' + t('Gün {n} tamamlandı!', { n: s.day }) + ' ' + (AR.store.course === 'tr' ? 'Aferin!' : 'Молоде́ц!') + '</h2>';
    h += '<div class="stats">' +
      '<div class="stat"><b>' + s.newIds.length + '</b><span>' + t('yeni ifade') + '</span></div>' +
      '<div class="stat"><b>' + s.review.sum.total + '</b><span>' + t('tekrar') + '</span></div>' +
      '<div class="stat"><b>' + (s.test ? s.test.correct + '/' + s.test.qs.length : '–') + '</b><span>' + t('mini test') + '</span></div></div>';
    h += '<dl class="kv">' +
      (lsn.length ? '<dt>' + t('Dinleme') + '</dt><dd>' + t('{a} / {b} doğru', { a: lsGood, b: lsn.length }) + '</dd>' : '') +
      (pr.length ? '<dt>' + t('Yazma pratiği') + '</dt><dd>' + t('{a} / {b} doğru', { a: prGood, b: pr.length }) + '</dd>' : '') + '</dl>';
    if (s.weak.length) {
      h += '<div class="small">' + t('<b>Zorlandıkların</b> (bugün Tekrar ekranında yine sorulacak):') + '</div><div class="list">' +
        s.weak.filter(id => AR.data.get(id)).map(id => { const e = AR.data.get(id); return '<a class="list-item" href="#/expr/' + id + '"><div class="grow"><div class="title" lang="' + AR.course.target + '">' + esc(ui().stress(e.ru)) + '</div><div class="sub">' + esc(e.tr) + '</div></div><span class="chev">›</span></a>'; }).join('') + '</div>';
    } else {
      h += '<div class="feedback good small">' + t('Bugün hiç zorlanmadın. Harika!') + '</div>';
    }
    h += '</div>';
    h += '<a class="btn primary block" style="margin-top:12px" href="#/home">' + t('Ana sayfaya dön') + '</a>';
    if (AR.review.dueCount()) h += '<a class="btn block" style="margin-top:8px" href="#/review">' + t('Tekrar ekranına git ({n} kart)', { n: AR.review.dueCount() }) + '</a>';
    h += '<button class="btn ghost block" style="margin-top:8px" id="nextLesson">' + t('Bir sonraki ders (Gün {n})', { n: cur().day }) + '</button>';
    view.innerHTML = h;
    view.querySelector('#nextLesson').addEventListener('click', () => { cur().session = null; AR.store.save(); AR.app.render(); });
  }

  AR.routes.lesson = {
    get title() { return t('Bugünkü ders'); }, tab: 'learn', study: true,
    render(view) {
      const s = getSession();
      if (!s || s.stage === 'intro') return drawIntro(view);
      const fn = { review: drawReview, new: drawNew, listen: drawListen, practice: drawPractice, test: drawTest, done: drawDone }[s.stage];
      if (!fn) return drawIntro(view);
      fn(view, s);
    }
  };

  // Ana sayfa ve Öğren ekranı için özet
  AR.lessons.todayInfo = function () {
    const c = cur();
    const s = getSession();
    if (s && s.stage === 'done') return { title: t('Bugünkü ders tamamlandı ✓'), sub: t('Gün {n} bitti. Tekrar kartlarına bak veya bir senaryo çöz.', { n: s.day }), started: false, done: true };
    if (s && s.stage !== 'intro') return { title: t('Gün {n}', { n: s.day }) + ' · ' + t(phaseOf(s.day).name), sub: t('Kaldığın yer:') + ' ' + t(STEP_NAMES[s.stage]), started: true };
    const pl = plan(c.day);
    const dayTxt = c.day > 90 ? t('Ek gün {n}', { n: c.day - 90 }) : t('Gün {n}/90', { n: c.day });
    return {
      title: dayTxt + ' · ' + t(pl.phase.name),
      sub: t('{a} yeni ifade · {b} tekrar', { a: pl.newIds.length, b: Math.min(pl.due, 5) }) + ' · ' + t(pl.phase.goal),
      started: false, done: c.lastDate === AR.date.today()
    };
  };
  AR.lessons.PHASES = PHASES;
  AR.lessons.plan = plan;
  AR.lessons.check = check;
})(window.AR);
