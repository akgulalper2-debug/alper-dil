/* ALPER RUSSIAN — Açılış ekranı: profil seç / oluştur / yedekten yükle (iki dilli: Türkçe + Rusça)
   Profiller yalnız bu cihazda saklanır (storage.js → AR.profiles). */
window.AR = window.AR || {};

(function (AR) {
  'use strict';
  AR.routes = AR.routes || {};

  // Kurslar. ready:false olan kurs açılış ekranında "yakında" olarak gösterilir.
  AR.courses = AR.courses || {
    ru: { ready: true, title: 'Rusça öğren', sub: 'Türkçe konuşanlar için · arayüz Türkçe', short: 'Rusça kursu' },
    tr: { ready: true, title: 'Учить турецкий', sub: 'Для русскоговорящих · интерфейс на русском', short: 'Курс турецкого' }
  };

  const esc = s => AR.ui.esc(s);

  function fmtDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  // Profil seçildikten sonra uygulama temiz bir sayfayla yeniden açılır (ekranlardaki eski profil verisi kalmaz).
  function enter(path) {
    location.href = location.pathname + '#/' + (path || 'home');
    location.reload();
  }
  AR.enterProfile = enter;

  function createForm(firstTime) {
    const c = AR.courses;
    const opt = (k) => {
      const x = c[k];
      return '<button type="button" class="list-item course-opt' + (x.ready ? '' : ' disabled') + '" data-course="' + k + '"' + (x.ready ? '' : ' disabled aria-disabled="true"') + '>' +
        '<div class="grow"><div class="title">' + esc(x.title) + (x.ready ? '' : ' <span class="chip">yakında · скоро</span>') + '</div><div class="sub">' + esc(x.sub) + '</div></div>' +
        '<span class="radio" aria-hidden="true"></span></button>';
    };
    return '<div class="card stack">' +
      '<h2>' + (firstTime ? 'Hoş geldin! · Добро пожаловать!' : 'Yeni profil · Новый профиль') + '</h2>' +
      '<label class="field"><span>Adın · Ваше имя</span><input type="text" id="pName" maxlength="24" autocomplete="given-name" placeholder="Alper"></label>' +
      '<div><div class="small muted" style="margin:12px 0 6px">Ne öğrenmek istiyorsun? · Что вы хотите изучать?</div><div class="list">' + opt('ru') + opt('tr') + '</div></div>' +
      '<div id="pErr"></div>' +
      '<button class="btn primary block" id="pCreate">Başla · Начать</button>' +
      '</div>';
  }

  function errText(code) {
    return {
      name: 'Bir ad yaz. · Введите имя.',
      course: 'Bir kurs seç. · Выберите курс.',
      max: 'En fazla ' + AR.profiles.MAX + ' profil oluşturulabilir. · Максимум ' + AR.profiles.MAX + ' профилей.',
      storage: 'Kayıt yapılamadı: tarayıcı depolaması kapalı veya dolu. · Не удалось сохранить: хранилище браузера недоступно.',
      json: 'Dosya geçerli bir yedek değil. · Файл не является резервной копией.',
      app: 'Bu dosya bir ALPER RUSSIAN yedeği değil. · Это не резервная копия ALPER RUSSIAN.'
    }[code] || code;
  }

  AR.routes.welcome = {
    title: 'Rusça · Türkçe', tab: null, isTab: true,
    render(view, arg) {
      const list = AR.profiles.list().sort((a, b) => String(b.lastActive).localeCompare(String(a.lastActive)));
      const creating = arg === 'yeni' || !list.length;
      let h = '<div class="welcome-head"><div class="logo" aria-hidden="true">Р·T</div>' +
        '<div><div class="welcome-title">Rusça · Türkçe</div><div class="muted small">Русский · Турецкий</div></div></div>';

      if (creating) {
        h += createForm(!list.length);
        if (list.length) h += '<button class="btn ghost block" style="margin-top:12px" id="pBack">← Profillere dön · К профилям</button>';
      } else {
        h += '<div class="section-title">Kim çalışıyor? · Кто занимается?</div><div class="list">';
        for (const p of list) {
          const s = AR.profiles.summary(p.id);
          const c = AR.courses[p.course] || AR.courses.ru;
          h += '<button class="list-item" data-use="' + esc(p.id) + '"><div class="avatar" aria-hidden="true">' + esc(p.name.charAt(0).toUpperCase()) + '</div>' +
            '<div class="grow"><div class="title">' + esc(p.name) + '</div><div class="sub">' + esc(c.short) + ' · ' +
            (p.course === 'tr' ? 'день ' + s.day + ' · выучено ' + s.learned : 'Gün ' + s.day + ' · ' + s.learned + ' ifade') +
            (s.lastActive ? ' · ' + fmtDate(s.lastActive) : '') + '</div></div><span class="chev">›</span></button>';
        }
        h += '</div>';
        h += '<a class="btn primary block" style="margin-top:12px" href="#/welcome/yeni">+ Yeni profil · Новый профиль</a>';
      }

      h += '<label class="btn ghost block" style="margin-top:8px;cursor:pointer" for="pImport">Yedekten profil yükle · Загрузить из резервной копии</label>' +
        '<input type="file" id="pImport" accept="application/json,.json" hidden>';
      h += '<p class="faint small center" style="margin-top:16px">İlerleme yalnız bu cihazda saklanır, internete gönderilmez.<br>Прогресс хранится только на этом устройстве и никуда не отправляется.</p>';
      view.innerHTML = h;

      // Profil seçimi
      view.querySelectorAll('[data-use]').forEach(b => b.addEventListener('click', () => {
        if (AR.profiles.use(b.dataset.use)) enter('home');
        else AR.ui.toast(errText('storage'));
      }));

      // Oluşturma formu
      let course = null;
      view.querySelectorAll('.course-opt:not(.disabled)').forEach(b => b.addEventListener('click', () => {
        course = b.dataset.course;
        view.querySelectorAll('.course-opt').forEach(x => x.classList.toggle('selected', x === b));
      }));
      // Tek hazır kurs varsa önceden seçili gelsin
      const ready = Object.keys(AR.courses).filter(k => AR.courses[k].ready);
      if (ready.length === 1) { const b = view.querySelector('.course-opt[data-course="' + ready[0] + '"]'); if (b) b.click(); }
      const back = view.querySelector('#pBack');
      if (back) back.addEventListener('click', () => { location.hash = '#/welcome'; });
      const create = view.querySelector('#pCreate');
      if (create) {
        const nameInp = view.querySelector('#pName');
        const submit = () => {
          const err = m => { view.querySelector('#pErr').innerHTML = '<div class="feedback bad small">' + esc(m) + '</div>'; };
          if (!nameInp.value.trim()) return err(errText('name'));
          if (!course) return err(errText('course'));
          if (list.some(p => p.name.toLowerCase() === nameInp.value.trim().toLowerCase()) &&
              !confirm('Bu adla bir profil zaten var. Yine de oluşturulsun mu?\nПрофиль с таким именем уже есть. Всё равно создать?')) return;
          const r = AR.profiles.create(nameInp.value, course);
          if (!r.ok) return err(errText(r.error));
          enter('home');
        };
        create.addEventListener('click', submit);
        nameInp.addEventListener('keydown', ev => { if (ev.key === 'Enter') submit(); });
        if (!list.length) nameInp.focus();
      }

      // Yedekten yeni profil
      view.querySelector('#pImport').addEventListener('change', ev => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          const r = AR.profiles.importAsNew(String(rd.result), f.name.replace(/\.json$/i, '').slice(0, 24));
          if (r.ok) { AR.ui.toast('Profil yüklendi: ' + r.name + ' · Профиль загружен'); setTimeout(() => enter('home'), 600); }
          else AR.ui.toast(errText(r.errors[0]), 6000);
        };
        rd.onerror = () => AR.ui.toast('Dosya okunamadı. · Не удалось прочитать файл.');
        rd.readAsText(f);
        ev.target.value = '';
      });
    }
  };
})(window.AR);
