/* ALPER RUSSIAN — kurs ayarları: öğrenilen dil, ses dili, cevap kontrolü, kurs verisi
   ru kursu: Türkçe konuşan Rusça öğrenir  → hedef dil Rusça  (ru-RU sesi, Kiril/Latin cevap)
   tr kursu: Rusça konuşan Türkçe öğrenir  → hedef dil Türkçe (tr-TR sesi, Türkçe harfsiz cevap da kabul)

   İç veri biçimi (bütün ekranlar bunu kullanır):
     e.ru  = öğrenilen dildeki metin (hedef)     e.tr  = kullanıcının dilindeki anlam
     e.say = okunuş (ru kursunda Türkçe harflerle, tr kursunda Kiril harflerle)
     e.lat = ru kursunda Latin yazılış; tr kursunda boş
   tr kursunun verisi (js/data-tr.js) doğal alan adlarıyla yazılır ve burada iç biçime çevrilir. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  const id = (AR.store && AR.store.course) === 'tr' ? 'tr' : 'ru';

  function plain(s) { return String(s == null ? '' : s).replace(/[́']/g, ''); }

  // Türkçe özel harfler → Latin karşılığı (klavyesi olmayanlar için)
  const FOLD = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };

  // İki örnekten, sorulan ifadede geçmeyeni seç → "yazılış = asıl yazılış"
  function pick(e, list) {
    const target = plain(e && e.ru).toLowerCase();
    const x = list.find(([, real]) => !target.includes(real.toLowerCase())) || list[0];
    return x[0] + ' = ' + x[1];
  }

  const COURSES = {
    ru: {
      target: 'ru', bcp: 'ru-RU',
      sample: 'Привет! Меня зовут Алпер. Я архитектор.',
      // Kiril + Latin cevap; ё = е
      norm: s => plain(s).toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, ' ').trim(),
      fold: s => s,
      // Klavye ipucundaki örnek: sorulan ifadeden farklı sabit bir kelime (cevabı ele vermesin)
      example: e => pick(e, [['Spasibo', 'Спасибо'], ['Do svidaniya', 'До свидания']]),
      customOk: s => /[а-яё]/i.test(s)
    },
    tr: {
      target: 'tr', bcp: 'tr-TR',
      sample: 'Merhaba! Benim adım Alper. Ben mimarım.',
      // Türkçe küçük harf kuralı (I → ı, İ → i); Türkçe harfler korunur, noktalama atılır
      norm: s => plain(s).toLocaleLowerCase('tr-TR').replace(/[^a-zçğıöşüâîû0-9]+/g, ' ').trim(),
      // Karşılaştırmada ş = s, ı = i, ç = c, ğ = g, ö = o, ü = u
      fold: s => String(s).replace(/[çğıöşüâîû]/g, ch => FOLD[ch]),
      example: e => pick(e, [['tesekkurler', 'teşekkürler'], ['gorusuruz', 'görüşürüz']]),
      customOk: s => /[a-zçğıöşü]/i.test(s)
    }
  };

  const c = COURSES[id];
  AR.course = Object.assign({ id }, c, {
    // Benzerlik karşılaştırması için tek adım: normalleştir + harf katla
    key: s => c.fold(c.norm(s))
  });

  // ---------- tr kursu verisini yükle ----------
  // Kurs verisi varsa (js/data-tr.js) ru verisinin yerine geçer. Diziler yerinde değiştirilir,
  // çünkü data.js içindeki get/all/byCategory aynı dizileri kullanır.
  const src = AR.courseData && AR.courseData[id];
  if (id !== 'ru' && src) {
    if (Array.isArray(src.expressions)) {
      const list = src.expressions.map(x => ({
        id: x.id, cat: x.cat, level: x.level || 'neutral',
        ru: x.tr, tr: x.ru, lat: '', say: x.say || '', use: x.use || '',
        ex: x.ex ? [x.ex[0] || '', x.ex[1] || ''] : ['', ''],
        alt: x.alt || []
      }));
      AR.data.expressions.splice(0, AR.data.expressions.length, ...list);
      AR.data.reindex();
    }
    if (Array.isArray(src.alphabet)) {
      const al = src.alphabet.map(l => ({ up: l.up, low: l.low, group: l.group, sound: l.sound, tr: l.note, word: l.word, say: l.say, mean: l.mean }));
      AR.data.alphabet.splice(0, AR.data.alphabet.length, ...al);
    }
    if (src.alphabetGroups) AR.course.alphabetGroups = src.alphabetGroups;
  }
})(window.AR);
