/* ALPER RUSSIAN — Tekrar kartları (Tekrar ekranı ve günlük dersin tekrar adımı ortak kullanır)
   Ön yüz: Rusça ifade (+ ses). Arka yüz: anlam, okunuş, örnek.
   ZOR / BİRAZ / BİLİYORUM düğmeleri kartın bir sonraki tekrar zamanını gösterir. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';
  AR.routes = AR.routes || {};
  const ui = () => AR.ui;
  const t = (s, p) => AR.t(s, p);

  function dayText(n) { return n <= 0 ? t('bugün') : n === 1 ? t('yarın') : t('{n} gün sonra', { n }); }

  function gradeButtons(id) {
    const today = AR.date.today();
    const c = AR.store.state.cards[id] || AR.review.newCard(today);
    const when = g => dayText(AR.review.schedule(c, g, today).interval);
    return '<div class="grade-row" style="margin-top:12px">' +
      '<button class="btn hard" data-grade="hard">' + t('ZOR') + '<small>' + when('hard') + '</small></button>' +
      '<button class="btn mid" data-grade="mid">' + t('BİRAZ') + '<small>' + when('mid') + '</small></button>' +
      '<button class="btn easy" data-grade="easy">' + t('BİLİYORUM') + '<small>' + when('easy') + '</small></button></div>';
  }

  function frontHTML(e) {
    return '<div class="muted small">' + t('Bu ifade ne demek? Önce kendin hatırlamaya çalış.') + '</div>' +
      '<div class="ru big" lang="' + AR.course.target + '" style="margin-top:8px">' + ui().esc(ui().stress(e.ru)) + '</div>' + ui().audioButtons(e.ru);
  }

  // Kart destesi. st = { queue:[id], again:{id:n}, sum:{total,hard,mid,easy} } — dışarıda saklanır,
  // böylece ekrandan çıkılıp geri gelindiğinde kalınan yerden devam edilir.
  function newDeck(ids) { return { queue: ids.slice(), again: {}, sum: { total: 0, hard: 0, mid: 0, easy: 0 } }; }

  function deck(el, st, onDone, onChange) {
    let revealed = false;
    function draw() {
      while (st.queue.length && !AR.data.get(st.queue[0])) st.queue.shift();
      if (!st.queue.length) { onDone(st.sum); return; }
      const e = AR.data.get(st.queue[0]);
      let h = '<div class="step-head"><span>' + t('{n} kart tekrarlandı', { n: st.sum.total }) + '</span><span>' + t('Kalan {n}', { n: st.queue.length }) + '</span></div>';
      h += '<div class="card">' + (revealed ? ui().expressionHTML(e, { big: true }) : frontHTML(e)) + '</div>';
      h += revealed ? gradeButtons(e.id) : '<button class="btn primary block" data-reveal style="margin-top:12px">' + t('Cevabı göster') + '</button>';
      el.innerHTML = h;
    }
    el.onclick = ev => {
      if (ev.target.closest('[data-reveal]')) { revealed = true; draw(); return; }
      const b = ev.target.closest('[data-grade]');
      if (!b || !st.queue.length) return;
      const id = st.queue.shift(), g = b.dataset.grade;
      AR.review.grade(id, g);
      st.sum.total++; st.sum[g]++;
      // ZOR denen kart oturum sonunda en fazla 2 kez daha sorulur.
      if (g === 'hard' && (st.again[id] || 0) < 2) { st.again[id] = (st.again[id] || 0) + 1; st.queue.push(id); }
      revealed = false;
      if (onChange) onChange();
      AR.app.updateBadge();
      draw();
    };
    draw();
  }

  function summaryHTML(sum) {
    return '<div class="stats">' +
      '<div class="stat"><b style="color:var(--bad)">' + sum.hard + '</b><span>' + t('ZOR') + '</span></div>' +
      '<div class="stat"><b style="color:var(--warn)">' + sum.mid + '</b><span>' + t('BİRAZ') + '</span></div>' +
      '<div class="stat"><b style="color:var(--good)">' + sum.easy + '</b><span>' + t('BİLİYORUM') + '</span></div></div>';
  }

  AR.flash = { deck, newDeck, gradeButtons, summaryHTML };

  // ---------- TEKRAR EKRANI ----------
  let session = null;   // { date, mode, st, finished }

  function strengthCounts() {
    const out = { 'Öğreniliyor': 0, 'Tekrarda': 0, 'Sağlam': 0 };
    for (const [id, c] of Object.entries(AR.store.state.cards)) {
      if (!AR.data.exists(id)) continue;
      const s = AR.review.strength(c);
      if (s in out) out[s]++;
    }
    return out;
  }

  AR.routes.review = {
    get title() { return t('Tekrar'); }, tab: 'review', isTab: true, study: true,
    render(view) {
      const esc = ui().esc;
      const today = AR.date.today();
      if (session && session.date !== today) session = null;

      if (session && !session.finished) {
        const el = document.createElement('div');
        view.appendChild(el);
        deck(el, session.st, () => { session.finished = true; AR.app.render(); });
        const stop = document.createElement('button');
        stop.className = 'btn ghost block'; stop.style.marginTop = '16px'; stop.textContent = t('Tekrarı bitir');
        stop.addEventListener('click', () => { session.finished = true; AR.app.render(); });
        view.appendChild(stop);
        return;
      }

      let h = '';
      if (session && session.finished) {
        h += '<div class="card accent stack"><h2>' + (session.st.queue.length ? t('Tekrar durduruldu') : t('Tekrar tamamlandı')) + '</h2>' +
          '<div class="muted small">' + t('{n} kart değerlendirildi. ZOR dediklerin bugün yine sorulacak.', { n: session.st.sum.total }) + '</div>' +
          summaryHTML(session.st.sum) + '</div>';
        session = null;
      }

      const due = AR.review.dueIds();
      const hard = AR.review.difficultIds(10);
      const cnt = strengthCounts();
      if (due.length) {
        h += '<div class="card stack"><h2>' + t('Bugün {n} kart tekrar bekliyor', { n: due.length }) + '</h2>' +
          '<div class="muted small">' + t('Kartı gör, anlamını hatırla, sonra kendini dürüstçe değerlendir. Önce en zorlandıkların gelir.') + '</div>' +
          '<button class="btn primary block" data-start="due">' + t('Tekrara başla') + '</button></div>';
      } else {
        h += '<div class="card stack"><h2>' + t('Bugün tekrar bekleyen kart yok') + '</h2>' +
          '<div class="muted small">' + (Object.keys(AR.store.state.cards).length ? t('Harika, bugünkü tekrarların bitti.') : t('Henüz kartın yok. Bugünkü derste öğrendiğin ifadeler buraya gelir.')) + '</div>' +
          '<a class="btn primary block" href="#/lesson">' + t('Bugünkü derse git') + '</a></div>';
      }
      if (hard.length) {
        h += '<div class="card stack" style="margin-top:12px"><h2>' + t('Zor ifadeler') + '</h2>' +
          '<div class="muted small">' + t('En çok zorlandığın {n} ifade. Ekstra çalışmak istersen:', { n: hard.length }) + '</div>' +
          '<button class="btn block" data-start="hard">' + t('Zor ifadeleri çalış') + '</button></div>';
      }
      h += '<div class="section-title">' + t('Kartlarım') + '</div><div class="stats">' +
        '<div class="stat"><b>' + cnt['Öğreniliyor'] + '</b><span>' + t('öğreniliyor') + '</span></div>' +
        '<div class="stat"><b>' + cnt['Tekrarda'] + '</b><span>' + t('tekrarda') + '</span></div>' +
        '<div class="stat"><b>' + cnt['Sağlam'] + '</b><span>' + t('sağlam (21+ gün)') + '</span></div></div>';
      h += '<p class="faint small" style="margin-top:12px">' + esc(t('ZOR: bugün tekrar sorulur · BİRAZ: kısa aralık · BİLİYORUM: aralık uzar (en fazla 120 gün)')) + '</p>';
      view.innerHTML = h;

      view.querySelectorAll('[data-start]').forEach(b => b.addEventListener('click', () => {
        const ids = b.dataset.start === 'hard' ? hard : due;
        session = { date: today, mode: b.dataset.start, st: newDeck(ids), finished: false };
        AR.app.render();
      }));
    }
  };
})(window.AR);
