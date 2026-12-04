/* ALPER RUSSIAN — Öğren ekranları (kategoriler, ifade listesi, ifade ayrıntısı, alfabe tablosu)
   Müfredat ve günlük ders: curriculum.js · Alfabe testi: extras.js */
window.AR = window.AR || {};

(function (AR) {
  'use strict';
  AR.routes = AR.routes || {};
  AR.lessons = AR.lessons || {};
  const ui = () => AR.ui;
  const t = (s, p) => AR.t(s, p);

  function catStats(catId) {
    const list = AR.data.byCategory(catId);
    const cards = AR.store.state.cards;
    const learned = list.filter(e => cards[e.id] && cards[e.id].success > 0).length;
    return { total: list.length, learned };
  }

  function catItem(c) {
    const st = catStats(c.id);
    if (!st.total) return '';
    const pct = Math.round(st.learned / st.total * 100);
    return '<a class="list-item" href="#/cat/' + c.id + '"><div class="grow"><div class="title">' + ui().esc(t(c.name)) + '</div>' +
      '<div class="sub">' + t('{a} / {b} öğrenildi', { a: st.learned, b: st.total }) + '</div>' +
      '<div class="progress" style="margin-top:6px;height:4px"><i style="width:' + pct + '%"></i></div></div><span class="chev">›</span></a>';
  }

  AR.routes.learn = {
    get title() { return t('Öğren'); }, tab: 'learn', isTab: true,
    render(view) {
      const esc = ui().esc;
      const info = AR.lessons.todayInfo ? AR.lessons.todayInfo() : null;
      let h = '<a class="card accent" href="#/lesson" style="display:block;text-decoration:none;color:inherit">' +
        '<h2>' + esc(info ? info.title : t('Bugünkü ders')) + '</h2><div class="muted small">' + esc(info ? info.sub : '') + '</div>' +
        '<div class="faint small" style="margin-top:6px">' + t('15 dakikalık akış: tekrar → yeni ifadeler → dinleme → pratik → mini test') + '</div></a>';
      h += '<div class="section-title">' + t('Okuma') + '</div><div class="list">' +
        '<a class="list-item" href="#/alphabet"><div class="grow"><div class="title">' + t('Kiril alfabesi') + '</div><div class="sub">' + t('33 harf · ses · Türkçe karşılaştırma') + '</div></div><span class="chev">›</span></a></div>';
      h += '<div class="section-title">' + t('Günlük Rusça') + '</div><div class="list">' +
        AR.data.categories.filter(c => c.type === 'daily').map(catItem).join('') + '</div>';
      const work = AR.data.categories.filter(c => c.type === 'work').map(catItem).join('');
      if (work) h += '<div class="section-title">' + t('İnşaat Rusçası') + '</div><div class="list">' + work + '</div>';
      const custom = AR.store.state.custom.length;
      if (AR.routes.custom) h += '<div class="section-title">' + t('Kişisel') + '</div><div class="list"><a class="list-item" href="#/custom"><div class="grow"><div class="title">' + t('Kişisel kelimelerim') + '</div><div class="sub">' + t('{n} ifade', { n: custom }) + '</div></div><span class="chev">›</span></a></div>';
      h += '<p class="faint small center" style="margin-top:16px">' + esc(t('Toplam {n} hazır ifade · vurgu ́ işaretiyle gösterilir', { n: AR.data.expressions.length })) + '</p>';
      view.innerHTML = h;
    }
  };

  AR.routes.cat = {
    title: id => AR.data.categories.some(c => c.id === id) ? t(AR.data.category(id).name) : t('Kategori'), tab: 'learn', study: true,
    render(view, id) {
      const esc = ui().esc;
      const list = AR.data.byCategory(id);
      if (!list.length) { view.innerHTML = '<div class="empty">' + t('Bu kategoride ifade yok.') + '</div>'; return; }
      const cards = AR.store.state.cards;
      let h = '<p class="muted small">' + t('Bir ifadeye dokun: anlamı, okunuşu, kullanımı ve örneği açılır.') + '</p><div class="list">';
      for (const e of list) {
        const st = AR.review.strength(cards[e.id]);
        h += '<a class="list-item" href="#/expr/' + e.id + '"><div class="grow"><div class="title" lang="' + AR.course.target + '">' + esc(ui().stress(e.ru)) + '</div><div class="sub">' + esc(e.tr) + '</div></div>' +
          '<span class="chip' + (st === 'Sağlam' ? ' good' : '') + '">' + t(st) + '</span></a>';
      }
      h += '</div>';
      view.innerHTML = h;
    }
  };

  AR.routes.expr = {
    get title() { return t('İfade'); }, tab: 'learn', study: true,
    render(view, id) {
      const e = AR.data.get(id);
      if (!e) { view.innerHTML = '<div class="empty">' + t('İfade bulunamadı.') + '</div>'; return; }
      const c = AR.store.state.cards[id];
      let h = '<div class="card">' + ui().expressionHTML(e, { big: true, forceTranslit: true }) + '</div>';
      if (c) {
        h += '<div class="card" style="margin-top:12px"><dl class="kv">' +
          '<dt>' + t('Durum') + '</dt><dd>' + t(AR.review.strength(c)) + '</dd>' +
          '<dt>' + t('Doğru / yanlış') + '</dt><dd>' + c.success + ' / ' + c.fail + '</dd>' +
          '<dt>' + t('Sonraki tekrar') + '</dt><dd>' + AR.date.fmt(c.next) + '</dd></dl></div>';
      } else {
        h += '<button class="btn primary block" id="addCard" style="margin-top:12px">' + t('Tekrar kartlarıma ekle') + '</button>';
      }
      view.innerHTML = h;
      const b = view.querySelector('#addCard');
      if (b) b.addEventListener('click', () => { AR.review.ensure(id); AR.store.save(); AR.ui.toast(t('Kart eklendi: bugün tekrarda sorulacak.')); AR.app.render(); });
    }
  };

  // Alfabe tablosu (tanıma testi: extras.js → #/alphaquiz)
  const GROUPS = { kolay: 'Türkçedeki gibi', aldatici: 'Dikkat: Latin harfe benziyor ama farklı okunuyor', yeni: 'Yeni harfler', isaret: 'Sesi olmayan işaretler' };
  AR.routes.alphabet = {
    get title() { return t('Kiril alfabesi'); }, tab: 'learn', study: true,
    render(view) {
      const esc = ui().esc;
      let h = '<p class="muted small">' + esc(t('Harfe dokun: sesini ve örnek kelimeyi dinle. En önemli grup "Dikkat" grubu: bu harfler Latin harflere benziyor ama farklı okunuyor.')) + '</p>';
      if (AR.routes.alphaquiz) h += '<a class="btn primary block" href="#/alphaquiz">' + t('Harf tanıma testi') + '</a>';
      // Grup başlıkları kurs verisinden gelir (tr kursu); yoksa Kiril alfabesi grupları
      const cg = AR.course.alphabetGroups;
      const order = cg ? cg.order : ['aldatici', 'kolay', 'yeni', 'isaret'];
      for (const g of order) {
        if (!AR.data.alphabet.some(x => x.group === g)) continue;
        h += '<div class="section-title">' + esc(cg ? cg.names[g] : t(GROUPS[g])) + '</div><div class="list">';
        for (const l of AR.data.alphabet.filter(x => x.group === g)) {
          h += '<button class="list-item" data-say="' + esc(ui().plain(l.word)) + '">' +
            '<div class="ru" lang="' + AR.course.target + '" style="width:64px;flex:0 0 auto">' + esc(l.up + ' ' + l.low) + '</div>' +
            '<div class="grow"><div class="title">' + esc(l.sound) + ' · <span lang="' + AR.course.target + '">' + esc(ui().stress(l.word)) + '</span> <span class="muted">(' + esc(ui().stress(l.say)) + ' — ' + esc(l.mean) + ')</span></div>' +
            '<div class="sub" style="white-space:normal">' + esc(l.tr) + '</div></div></button>';
        }
        h += '</div>';
      }
      view.innerHTML = h;
    }
  };
})(window.AR);
