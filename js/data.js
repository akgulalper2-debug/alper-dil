/* ALPER RUSSIAN — öğrenme içeriği
   Vurgu işareti: vurgulu ünlüden hemen sonra kesme işareti ( ' ). Ekranda birleşik vurgu
   işaretine (́) çevrilir, ses ve cevap kontrolünde kaldırılır. "ё" her zaman vurguludur.
   Biçim seviyeleri: formal (resmî) · neutral (nötr) · informal (samimi) · slang (argo/sokak) */
window.AR = window.AR || {};

(function (AR) {
  'use strict';

  const categories = [
    // Günlük Rusça (%70)
    { id: 'greet',    type: 'daily', name: 'Selamlaşma ve tanışma' },
    { id: 'convo',    type: 'daily', name: 'Günlük konuşma' },
    { id: 'ask',      type: 'daily', name: 'Soru sorma' },
    { id: 'shop',     type: 'daily', name: 'Alışveriş' },
    { id: 'cafe',     type: 'daily', name: 'Kafe ve restoran' },
    { id: 'taxi',     type: 'daily', name: 'Taksi ve ulaşım' },
    { id: 'dir',      type: 'daily', name: 'Yol tarifi' },
    { id: 'num',      type: 'daily', name: 'Sayılar ve fiyatlar' },
    { id: 'polite',   type: 'daily', name: 'Rica ve nezaket' },
    { id: 'phone',    type: 'daily', name: 'Telefon konuşmaları' },
    { id: 'social',   type: 'daily', name: 'Arkadaşlar ve sosyal hayat' },
    { id: 'time',     type: 'daily', name: 'Zaman ve randevu' },
    { id: 'help',     type: 'daily', name: 'Acil durum ve yardım' },
    { id: 'feel',     type: 'daily', name: 'Duygular ve fikirler' },
    // İnşaat Rusçası (%30)
    { id: 'site',     type: 'work', name: 'Şantiye iletişimi' },
    { id: 'crew',     type: 'work', name: 'İşçiler ve şefler' },
    { id: 'supply',   type: 'work', name: 'Malzeme ve tedarikçi' },
    { id: 'measure',  type: 'work', name: 'Ölçü ve miktar' },
    { id: 'schedule', type: 'work', name: 'İş programı' },
    { id: 'labor',    type: 'work', name: 'İşçilik ve verim' },
    { id: 'block',    type: 'work', name: 'Tuğla ve gazbeton' },
    { id: 'plaster',  type: 'work', name: 'Sıva ve boya' },
    { id: 'drywall',  type: 'work', name: 'Alçıpan' },
    { id: 'tile',     type: 'work', name: 'Seramik' },
    { id: 'qc',       type: 'work', name: 'Kalite kontrol' },
    { id: 'defect',   type: 'work', name: 'Kusur ve düzeltme' },
    { id: 'safety',   type: 'work', name: 'İş güvenliği' },
    { id: 'boq',      type: 'work', name: 'Metraj ve birim fiyat' },
    { id: 'meeting',  type: 'work', name: 'Toplantı ve raporlama' },
    // Kullanıcının kendi eklediği ifadeler
    { id: 'custom',   type: 'custom', name: 'Kişisel' }
  ];

  const levels = {
    formal:   { name: 'Resmî',  cls: 'formal' },
    neutral:  { name: 'Nötr',   cls: 'neutral' },
    informal: { name: 'Samimi', cls: 'informal' },
    slang:    { name: 'Argo',   cls: 'slang' }
  };

  // E(id, kategori, seviye, Rusça, Latin (yazım), Türkçe okunuş (BÜYÜK hece = vurgu), anlam, kullanım, [örnek RU, örnek TR])
  // Latin yazım kuralları: е→e (başta/ünlüden sonra ye), ё→yo, ж→zh, й→y, х→kh, ц→ts, ч→ch, ш→sh, щ→shch, ы→y, ю→yu, я→ya, ь/ъ yazılmaz.
  // Türkçe okunuş: gerçek telaffuz (vurgusuz o→a, sonda b/d/g/z→p/t/k/s vb.); ' = önceki ünsüz ince.
  function E(id, cat, level, ru, lat, say, tr, use, ex) { return { id, cat, level, ru, lat, say, tr, use, ex }; }

  const expressions = [
    // ---------- Selamlaşma ve tanışma ----------
    E('g001', 'greet', 'informal', "Приве'т!", 'Privet!', 'priVYET', 'Merhaba! / Selam!', 'Arkadaşlar, yaşıtlar ve tanıdıklar arasında. Yabancılara ve büyüklere "Здравствуйте" de.', ["Приве'т! Как дела'?", 'Selam! Nasılsın?']),
    E('g002', 'greet', 'formal', "Здра'вствуйте!", 'Zdravstvuyte!', 'ZDRASTvuytye', 'Merhaba / İyi günler (resmî)', 'İlk "в" okunmaz. Yabancılara, büyüklere, iş ortamında güvenli selam.', ["Здра'вствуйте! Меня' зову'т Алпе'р.", 'Merhaba! Benim adım Alper.']),
    E('g003', 'greet', 'neutral', "До'брое у'тро!", 'Dobroye utro!', 'DObraye Utra', 'Günaydın!', 'Sabahtan öğlene kadar.', ["До'брое у'тро, колле'ги!", 'Günaydın, arkadaşlar (meslektaşlar)!']),
    E('g004', 'greet', 'neutral', "До'брый день!", 'Dobryy den!', 'DObrıy dyen\'', 'İyi günler!', 'Öğleden akşama kadar; mağazada, ofiste, telefonda.', ["До'брый день! Чем могу' помо'чь?", 'İyi günler! Nasıl yardımcı olabilirim?']),
    E('g005', 'greet', 'neutral', "До'брый ве'чер!", 'Dobryy vecher!', 'DObrıy VYEçir', 'İyi akşamlar!', 'Akşam selamı (vedalaşma değil).', ["До'брый ве'чер! У вас есть свобо'дный сто'лик?", 'İyi akşamlar! Boş masanız var mı?']),
    E('g006', 'greet', 'informal', "Пока'!", 'Poka!', 'paKA', 'Hoşça kal! / Görüşürüz!', 'Samimi vedalaşma.', ["Пока'! До за'втра!", 'Görüşürüz! Yarın görüşmek üzere!']),
    E('g007', 'greet', 'formal', "До свида'ния!", 'Do svidaniya!', 'da sviDAniya', 'Hoşça kalın! / Güle güle!', 'Resmî ve nötr vedalaşma; her yerde kullanılabilir.', ["Спаси'бо, до свида'ния!", 'Teşekkürler, hoşça kalın!']),
    E('g008', 'greet', 'neutral', "Меня' зову'т Алпе'р.", 'Menya zovut Alper.', 'miNYA zaVUT alPYER', 'Benim adım Alper.', 'Kelimesi kelimesine: "Bana Alper derler."', ["Приве'т! Меня' зову'т Алпе'р. А тебя'?", 'Selam! Benim adım Alper. Ya seninki?']),
    E('g009', 'greet', 'formal', "Как вас зову'т?", 'Kak vas zovut?', 'kak vas zaVUT', 'Adınız ne?', 'Resmî. Samimi hâli: "Как тебя\' зову\'т?"', ["Извини'те, как вас зову'т?", 'Affedersiniz, adınız ne?']),
    E('g010', 'greet', 'neutral', "О'чень прия'тно!", 'Ochen priyatno!', 'Oçin\' priYATna', 'Memnun oldum!', 'Tanışınca söylenir.', ["— Меня' зову'т О'льга. — О'чень прия'тно, Алпе'р.", '— Benim adım Olga. — Memnun oldum, ben Alper.']),
    E('g011', 'greet', 'neutral', "Я из Ту'рции.", 'Ya iz Turtsii.', 'ya is TURtsıi', 'Türkiye\'denim.', '"из" + ülke = -den. "из" sert ünsüzden önce "is" okunur.', ["Я из Ту'рции, но живу' в Ташке'нте.", 'Türkiye\'denim ama Taşkent\'te yaşıyorum.']),
    E('g012', 'greet', 'neutral', "Я живу' в Ташке'нте.", 'Ya zhivu v Tashkente.', 'ya jıVU f taşKYENtye', 'Taşkent\'te yaşıyorum.', '"в" (içinde) sert ünsüzden önce "f" okunur.', ["Я живу' в Ташке'нте уже' два го'да.", 'İki yıldır Taşkent\'te yaşıyorum.']),
    E('g013', 'greet', 'neutral', "Я архите'ктор.", 'Ya arkhitektor.', 'ya arhiTYEKtar', 'Ben mimarım.', 'Rusçada şimdiki zamanda "olmak" fiili kullanılmaz: "Ben mimar."', ["Я архите'ктор, рабо'таю на стро'йке.", 'Mimarım, şantiyede çalışıyorum.']),

    // ---------- Günlük konuşma ----------
    E('g014', 'convo', 'neutral', "Как дела'?", 'Kak dela?', 'kak diLA', 'Nasılsın? / İşler nasıl?', 'Tanıdıklara. Resmî hâli: "Как у вас дела\'?"', ["Приве'т! Как дела'?", 'Selam! Nasılsın?']),
    E('g015', 'convo', 'informal', "Хорошо', спаси'бо. А у тебя'?", 'Khorosho, spasibo. A u tebya?', 'haraŞO, spaSİba. a u tiBYA', 'İyiyim, teşekkürler. Ya sen?', '"Как дела?" sorusuna doğal cevap.', ["— Как дела'? — Хорошо', спаси'бо. А у тебя'?", '— Nasılsın? — İyiyim, teşekkürler. Ya sen?']),
    E('g016', 'convo', 'informal', "Норма'льно.", 'Normalno.', 'narMAL\'na', 'İdare eder. / Fena değil.', 'Çok sık kullanılan nötr cevap.', ["— Как дела' на рабо'те? — Норма'льно.", '— İş nasıl gidiyor? — Fena değil.']),
    E('g017', 'convo', 'neutral', "Да, коне'чно.", 'Da, konechno.', 'da, kaNYEŞna', 'Evet, tabii.', '"конечно" kelimesinde "чн" → "şn" okunur.', ["— Вы архите'ктор? — Да, коне'чно.", '— Mimar mısınız? — Evet, tabii.']),
    E('g018', 'convo', 'neutral', "Нет, спаси'бо.", 'Net, spasibo.', 'nyet, spaSİba', 'Hayır, teşekkürler.', 'Kibarca reddetmek.', ["— Ещё ча'ю? — Нет, спаси'бо.", '— Biraz daha çay? — Hayır, teşekkürler.']),
    E('g019', 'convo', 'neutral', "Я не понима'ю.", 'Ya ne ponimayu.', 'ya ni paniMAyu', 'Anlamıyorum.', 'En önemli cümlelerden biri. "не" vurgusuzdur: "ni".', ["Извини'те, я не понима'ю.", 'Affedersiniz, anlamıyorum.']),
    E('g020', 'convo', 'neutral', "Я понима'ю.", 'Ya ponimayu.', 'ya paniMAyu', 'Anlıyorum.', '', ["Да, я понима'ю. Спаси'бо.", 'Evet, anlıyorum. Teşekkürler.']),
    E('g021', 'convo', 'neutral', "Повтори'те, пожа'луйста.", 'Povtorite, pozhaluysta.', 'paftaRİtye, paJAlsta', 'Tekrar eder misiniz, lütfen?', '"пожалуйста" konuşmada "pajalsta" diye kısalır.', ["Повтори'те, пожа'луйста, ме'дленнее.", 'Lütfen daha yavaş tekrar eder misiniz?']),
    E('g022', 'convo', 'neutral', "Говори'те ме'дленнее, пожа'луйста.", 'Govorite medlenneye, pozhaluysta.', 'gavaRİtye MYEDlinniye, paJAlsta', 'Lütfen daha yavaş konuşun.', '', ["Я пло'хо понима'ю. Говори'те ме'дленнее, пожа'луйста.", 'Pek iyi anlamıyorum. Lütfen daha yavaş konuşun.']),
    E('g023', 'convo', 'neutral', "Я немно'го говорю' по-ру'сски.", 'Ya nemnogo govoryu po-russki.', 'ya nimNOga gavaRYU pa-RUSki', 'Biraz Rusça konuşuyorum.', '', ["Я немно'го говорю' по-ру'сски, но учу'сь ка'ждый день.", 'Biraz Rusça konuşuyorum ama her gün öğreniyorum.']),
    E('g024', 'convo', 'neutral', "Как э'то по-ру'сски?", 'Kak eto po-russki?', 'kak Eta pa-RUSki', 'Bu Rusçada nasıl denir?', 'Bir şeyi gösterip sor; kelime öğrenmenin en hızlı yolu.', ["Извини'те, как э'то по-ру'сски?", 'Affedersiniz, bu Rusçada nasıl denir?']),
    E('g025', 'convo', 'neutral', "Что э'то зна'чит?", 'Chto eto znachit?', 'şto Eta ZNAçit', 'Bu ne demek?', '"что" kelimesi "şto" okunur.', ["«Ла'дно» — что э'то зна'чит?", '"Ladno" ne demek?']),
    E('g026', 'convo', 'informal', "Ла'дно.", 'Ladno.', 'LADna', 'Tamam. / Peki.', 'Konuşmada çok sık; razı olmak, kabul etmek.', ["— Встре'тимся в шесть? — Ла'дно.", '— Altıda buluşalım mı? — Tamam.']),
    E('g027', 'convo', 'neutral', "Хорошо'.", 'Khorosho.', 'haraŞO', 'İyi. / Tamam.', 'Onaylamak için de kullanılır.', ["Хорошо', я позвоню' за'втра.", 'Tamam, yarın ararım.']),
    E('g028', 'convo', 'neutral', "Мо'жет быть.", 'Mozhet byt.', 'MOjıt bıt\'', 'Belki.', '', ["Мо'жет быть, за'втра.", 'Belki yarın.']),
    E('g029', 'convo', 'neutral', "Я не зна'ю.", 'Ya ne znayu.', 'ya ni ZNAyu', 'Bilmiyorum.', '', ["Извини'те, я не зна'ю, где э'то.", 'Affedersiniz, bunun nerede olduğunu bilmiyorum.']),
    E('g030', 'convo', 'neutral', "Всё хорошо'.", 'Vsyo khorosho.', 'fsyo haraŞO', 'Her şey yolunda.', '"всё" (her şey) "fsyo" okunur.', ["Не волну'йся, всё хорошо'.", 'Merak etme, her şey yolunda.']),

    // ---------- Soru sorma ----------
    E('g031', 'ask', 'neutral', "Что вы сказа'ли?", 'Chto vy skazali?', 'şto vı skaZAli', 'Ne dediniz?', '', ["Извини'те, что вы сказа'ли?", 'Affedersiniz, ne dediniz?']),
    E('g032', 'ask', 'neutral', "Где туале'т?", 'Gde tualet?', 'gdye tuaLYET', 'Tuvalet nerede?', '"где" = nerede.', ["Извини'те, где здесь туале'т?", 'Affedersiniz, buralarda tuvalet nerede?']),
    E('g033', 'ask', 'neutral', "Когда' вы свобо'дны?", 'Kogda vy svobodny?', 'kagDA vı svaBODnı', 'Ne zaman müsaitsiniz?', '"когда" = ne zaman.', ["Когда' вы свобо'дны? За'втра мо'жно?", 'Ne zaman müsaitsiniz? Yarın olur mu?']),
    E('g034', 'ask', 'neutral', "Почему'?", 'Pochemu?', 'paçiMU', 'Neden?', '', ["Почему' ты не пришёл?", 'Neden gelmedin?']),
    E('g035', 'ask', 'neutral', "Кто э'то?", 'Kto eto?', 'kto Eta', 'Bu kim?', '"кто" = kim, "что" = ne.', ["— Кто э'то? — Э'то наш прора'б.", '— Bu kim? — Bu bizim şantiye şefimiz.']),
    E('g036', 'ask', 'formal', "Вы говори'те по-англи'йски?", 'Vy govorite po-angliyski?', 'vı gavaRİtye pa-anGLİyski', 'İngilizce konuşuyor musunuz?', '', ["Извини'те, вы говори'те по-англи'йски?", 'Affedersiniz, İngilizce konuşuyor musunuz?']),
    E('g037', 'ask', 'formal', "Вы говори'те по-туре'цки?", 'Vy govorite po-turetski?', 'vı gavaRİtye pa-tuRYETski', 'Türkçe konuşuyor musunuz?', 'Özbekçe Türkçeye yakın olduğu için birçok kişi biraz anlar.', ["Вы говори'те по-туре'цки? Хотя' бы немно'го?", 'Türkçe konuşuyor musunuz? Biraz da olsa?']),
    E('g038', 'polite', 'neutral', "Мо'жно?", 'Mozhno?', 'MOJna', 'Olur mu? / Mümkün mü?', 'Çok kullanışlı: izin istemek, bir şeyi göstermek.', ["Мо'жно войти'?", 'Girebilir miyim?']),
    E('g039', 'ask', 'formal', "Отку'да вы?", 'Otkuda vy?', 'atKUda vı', 'Nerelisiniz?', 'Samimi hâli: "Откуда ты?"', ["— Отку'да вы? — Я из Ту'рции.", '— Nerelisiniz? — Türkiye\'denim.']),
    E('g040', 'ask', 'formal', "Чем вы занима'етесь?", 'Chem vy zanimayetes?', 'çem vı zaniMAyitis\'', 'Ne iş yapıyorsunuz?', '', ["— Чем вы занима'етесь? — Я архите'ктор.", '— Ne iş yapıyorsunuz? — Mimarım.']),
    E('g041', 'ask', 'informal', "Что ты де'лаешь?", 'Chto ty delayesh?', 'şto tı DYElayiş', 'Ne yapıyorsun?', 'Arkadaşa. Plan sormak için de kullanılır.', ["Что ты де'лаешь в суббо'ту?", 'Cumartesi ne yapıyorsun?']),

    // ---------- Sayılar ve fiyatlar ----------
    E('g042', 'num', 'neutral', "Оди'н, два, три", 'Odin, dva, tri', 'aDİN, dva, tri', 'Bir, iki, üç', '', ["Оди'н ко'фе и два ча'я, пожа'луйста.", 'Bir kahve ve iki çay, lütfen.']),
    E('g043', 'num', 'neutral', "Четы'ре, пять, шесть", 'Chetyre, pyat, shest', 'çiTIrye, pyat\', şest\'', 'Dört, beş, altı', '', ["У нас пять рабо'чих.", 'Beş işçimiz var.']),
    E('g044', 'num', 'neutral', "Семь, во'семь, де'вять, де'сять", 'Sem, vosem, devyat, desyat', 'syem\', VOsim\', DYEvit\', DYEsit\'', 'Yedi, sekiz, dokuz, on', '', ["Рабо'таем с восьми' до шести'.", 'Sekizden altıya kadar çalışıyoruz.']),
    E('g045', 'num', 'neutral', "Два'дцать, три'дцать, со'рок, пятьдеся'т", 'Dvadtsat, tridtsat, sorok, pyatdesyat', 'DVAtsat\', TRİtsat\', SOrak, pidiSYAT', 'Yirmi, otuz, kırk, elli', '"дц" → "ts" okunur.', ["Ему' три'дцать лет.", 'O otuz yaşında.']),
    E('g046', 'num', 'neutral', "Сто, две'сти, пятьсо'т", 'Sto, dvesti, pyatsot', 'sto, DVYEsti, pitSOT', 'Yüz, iki yüz, beş yüz', '', ["Сто до'лларов — э'то до'рого.", 'Yüz dolar — bu pahalı.']),
    E('g047', 'num', 'neutral', "Ты'сяча", 'Tysyacha', 'TIsiça', 'Bin', 'Özbekistan\'da fiyatlar binlerle söylenir: "сто тысяч" = 100.000 sum.', ["Такси' сто'ит два'дцать ты'сяч.", 'Taksi yirmi bin tutuyor.']),
    E('g048', 'num', 'neutral', "Ско'лько э'то сто'ит?", 'Skolko eto stoit?', 'SKOL\'ka Eta STOit', 'Bu ne kadar?', 'Kısaca "Сколько?" da yeterli.', ["Извини'те, ско'лько э'то сто'ит?", 'Affedersiniz, bu ne kadar?']),
    E('g049', 'num', 'neutral', "Мо'жно ка'ртой?", 'Mozhno kartoy?', 'MOJna KARtay', 'Kartla ödeyebilir miyim?', '', ["Мо'жно ка'ртой и'ли то'лько нали'чными?", 'Kartla olur mu, yoksa sadece nakit mi?']),
    E('g050', 'num', 'neutral', "Нали'чными.", 'Nalichnymi.', 'naLİçnımi', 'Nakit (olarak).', '', ["Я заплачу' нали'чными.", 'Nakit ödeyeceğim.']),
    E('g051', 'num', 'neutral', "Э'то до'рого.", 'Eto dorogo.', 'Eta DOraga', 'Bu pahalı.', '', ["Э'то сли'шком до'рого для меня'.", 'Bu benim için çok pahalı.']),
    E('g052', 'num', 'neutral', "Э'то дёшево.", 'Eto dyoshevo.', 'Eta DYOşıva', 'Bu ucuz.', '"ё" her zaman vurguludur. "ш"den sonraki "е" kalın okunur: "şı".', ["Здесь всё о'чень дёшево!", 'Burada her şey çok ucuz!']),

    // ---------- Rica ve nezaket ----------
    E('g053', 'polite', 'neutral', "Спаси'бо!", 'Spasibo!', 'spaSİba', 'Teşekkürler!', '', ["Спаси'бо за по'мощь!", 'Yardımın için teşekkürler!']),
    E('g054', 'polite', 'neutral', "Спаси'бо большо'е!", 'Spasibo bolshoye!', 'spaSİba balŞOye', 'Çok teşekkür ederim!', '', ["Спаси'бо большо'е, вы о'чень помогли'!", 'Çok teşekkürler, çok yardımcı oldunuz!']),
    E('g055', 'polite', 'neutral', "Пожа'луйста.", 'Pozhaluysta.', 'paJAlsta', 'Lütfen. / Rica ederim.', 'Hem "lütfen" hem de teşekküre cevap olarak "rica ederim".', ["— Спаси'бо! — Пожа'луйста!", '— Teşekkürler! — Rica ederim!']),
    E('g056', 'polite', 'formal', "Извини'те.", 'Izvinite.', 'izviNİtye', 'Affedersiniz. / Özür dilerim.', 'Birine seslenmek ve özür dilemek için. Samimi hâli: "Извини\'."', ["Извини'те, вы не подска'жете, где метро'?", 'Affedersiniz, metronun nerede olduğunu söyler misiniz?']),
    E('g057', 'polite', 'neutral', "Прости'те.", 'Prostite.', 'praSTİtye', 'Özür dilerim. / Pardon.', 'Bir hata için özür.', ["Прости'те, я опозда'л.", 'Özür dilerim, geç kaldım.']),
    E('g058', 'polite', 'neutral', "Ничего' стра'шного.", 'Nichego strashnogo.', 'niçiVO STRAŞnava', 'Önemli değil. / Sorun değil.', '"-ого / -его" eklerinde "г" → "v" okunur!', ["— Извини'те! — Ничего' стра'шного.", '— Özür dilerim! — Önemli değil.']),
    E('g059', 'polite', 'neutral', "Не' за что.", 'Ne za chto.', 'NYEzaşta', 'Bir şey değil.', 'Teşekküre cevap. Vurgu "не" üzerinde; tek kelime gibi okunur.', ["— Спаси'бо! — Не' за что.", '— Teşekkürler! — Bir şey değil.']),
    E('g060', 'polite', 'formal', "Вы не могли' бы помо'чь?", 'Vy ne mogli by pomoch?', 'vı ni magLİ bı paMOç', 'Yardım edebilir misiniz acaba?', 'Çok kibar rica kalıbı: "Вы не могли бы + fiil?"', ["Вы не могли' бы мне помо'чь?", 'Bana yardım edebilir misiniz acaba?']),
    E('g061', 'polite', 'neutral', "Мо'жно вопро'с?", 'Mozhno vopros?', 'MOJna vaPROS', 'Bir şey sorabilir miyim?', '', ["Извини'те, мо'жно вопро'с?", 'Affedersiniz, bir şey sorabilir miyim?']),
    E('g062', 'polite', 'neutral', "Да'йте, пожа'луйста…", 'Dayte, pozhaluysta…', 'DAYtye, paJAlsta', '… verir misiniz, lütfen', 'Mağazada, kafede, her yerde istemek için.', ["Да'йте, пожа'луйста, во'ду.", 'Su verir misiniz, lütfen?']),
    E('g063', 'polite', 'formal', "Бу'дьте добры'…", 'Budte dobry…', 'BUt\'tye dabRI', 'Rica etsem… (çok kibar)', 'Kelimesi kelimesine: "İyi olun…"', ["Бу'дьте добры', счёт.", 'Hesabı rica edebilir miyim?']),
    E('g064', 'polite', 'informal', "Без пробле'м!", 'Bez problem!', 'bes prabLYEM', 'Sorun değil! / Tabii!', '', ["— Мо'жешь помо'чь? — Без пробле'м!", '— Yardım edebilir misin? — Tabii!']),
    E('g065', 'polite', 'neutral', "Подожди'те, пожа'луйста.", 'Podozhdite, pozhaluysta.', 'padaJDİtye, paJAlsta', 'Bekleyin lütfen.', 'Samimi hâli: "Подожди\'!"', ["Подожди'те, пожа'луйста, одну' мину'ту.", 'Bir dakika bekleyin lütfen.']),

    // ---------- Alışveriş ----------
    E('g066', 'shop', 'neutral', "У вас есть…?", 'U vas yest…?', 'u vas yest\'', 'Sizde … var mı?', 'Mağazada en çok kullanılan soru.', ["У вас есть хлеб?", 'Ekmeğiniz var mı?']),
    E('g067', 'shop', 'neutral', "Мне ну'жно…", 'Mne nuzhno…', 'mnye NUJna', '… lazım. / … ihtiyacım var.', '', ["Мне ну'жно молоко' и хлеб.", 'Süt ve ekmek lazım.']),
    E('g068', 'shop', 'neutral', "Я хочу' купи'ть…", 'Ya khochu kupit…', 'ya haÇU kuPİt\'', '… almak istiyorum.', '', ["Я хочу' купи'ть сим-ка'рту.", 'SIM kart almak istiyorum.']),
    E('g069', 'shop', 'neutral', "Мо'жно посмотре'ть?", 'Mozhno posmotret?', 'MOJna pasmaTRYET\'', 'Bakabilir miyim?', '', ["Мо'жно посмотре'ть э'ту ку'ртку?", 'Bu monta bakabilir miyim?']),
    E('g070', 'shop', 'neutral', "Я про'сто смотрю'.", 'Ya prosto smotryu.', 'ya PROsta smaTRYU', 'Sadece bakıyorum.', 'Satıcı yardım teklif edince.', ["Спаси'бо, я про'сто смотрю'.", 'Teşekkürler, sadece bakıyorum.']),
    E('g071', 'shop', 'neutral', "Да'йте вот э'то.", 'Dayte vot eto.', 'DAYtye vot Eta', 'Şunu verin.', 'Göstererek istemek için.', ["Да'йте вот э'то, пожа'луйста, два килогра'мма.", 'Şundan iki kilo verin, lütfen.']),
    E('g072', 'shop', 'informal', "Мо'жно подеше'вле?", 'Mozhno podeshevle?', 'MOJna padiŞEVlye', 'Biraz daha ucuz olur mu?', 'Pazarda (Чорсу, Алайский базар) pazarlık normaldir; büyük mağazada yapılmaz.', ["Э'то до'рого. Мо'жно подеше'вле?", 'Bu pahalı. Biraz daha ucuz olur mu?']),
    E('g073', 'shop', 'neutral', "Паке'т ну'жен?", 'Paket nuzhen?', 'paKYET NUjın', 'Poşet ister misiniz?', 'Kasada sorulur.', ["— Паке'т ну'жен? — Нет, спаси'бо.", '— Poşet ister misiniz? — Hayır, teşekkürler.']),
    E('g074', 'shop', 'neutral', "Где ка'сса?", 'Gde kassa?', 'gdye KAsa', 'Kasa nerede?', '', ["Извини'те, где ка'сса?", 'Affedersiniz, kasa nerede?']),
    E('g075', 'shop', 'neutral', "Я возьму' э'то.", 'Ya vozmu eto.', 'ya vaz\'MU Eta', 'Bunu alıyorum.', 'Karar verdiğinde.', ["Хорошо', я возьму' два.", 'Tamam, iki tane alıyorum.']),
    E('g076', 'shop', 'neutral', "Мо'жно чек?", 'Mozhno chek?', 'MOJna çek', 'Fiş alabilir miyim?', '', ["Мо'жно чек, пожа'луйста?", 'Fiş alabilir miyim, lütfen?']),

    // ---------- Kafe ve restoran ----------
    E('g077', 'cafe', 'neutral', "Меню', пожа'луйста.", 'Menyu, pozhaluysta.', 'miNYU, paJAlsta', 'Menü, lütfen.', '', ["Здра'вствуйте! Меню', пожа'луйста.", 'Merhaba! Menü, lütfen.']),
    E('g078', 'cafe', 'neutral', "Я бу'ду…", 'Ya budu…', 'ya BUdu', 'Ben … alacağım.', 'Sipariş verirken en doğal kalıp.', ["Я бу'ду плов и чай.", 'Ben pilav ve çay alacağım.']),
    E('g079', 'cafe', 'neutral', "Мо'жно заказа'ть?", 'Mozhno zakazat?', 'MOJna zakaZAT\'', 'Sipariş verebilir miyim?', '', ["Извини'те, мо'жно заказа'ть?", 'Affedersiniz, sipariş verebilir miyim?']),
    E('g080', 'cafe', 'neutral', "Счёт, пожа'луйста.", 'Schyot, pozhaluysta.', 'şşot, paJAlsta', 'Hesap, lütfen.', '"сч" birlikte "şş" okunur.', ["Мо'жно счёт, пожа'луйста?", 'Hesabı alabilir miyim, lütfen?']),
    E('g081', 'cafe', 'neutral', "Чёрный чай без са'хара", 'Chyornyy chay bez sakhara', 'ÇORnıy çay bis SAhara', 'Şekersiz siyah çay', '"без" = -sız. Sert ünsüzden önce "bis" okunur.', ["Мне чёрный чай без са'хара, пожа'луйста.", 'Bana şekersiz siyah çay, lütfen.']),
    E('g082', 'cafe', 'neutral', "Зелёный чай", 'Zelyonyy chay', 'ziLYOnıy çay', 'Yeşil çay', 'Taşkent çayhanelerinde en çok içilen çay.', ["Принеси'те, пожа'луйста, ча'йник зелёного ча'я.", 'Bir demlik yeşil çay getirir misiniz, lütfen?']),
    E('g083', 'cafe', 'neutral', "Без мя'са, пожа'луйста.", 'Bez myasa, pozhaluysta.', 'bis MYAsa, paJAlsta', 'Etsiz, lütfen.', '', ["Э'тот сала'т без мя'са?", 'Bu salata etsiz mi?']),
    E('g084', 'cafe', 'neutral', "О'чень вку'сно!", 'Ochen vkusno!', 'Oçin\' FKUSna', 'Çok lezzetli!', '"вк" → "fk" okunur.', ["Плов о'чень вку'сный!", 'Pilav çok lezzetli!']),
    E('g085', 'cafe', 'neutral', "Мо'жно с собо'й?", 'Mozhno s soboy?', 'MOJna s saBOY', 'Paket (götürmek için) olabilir mi?', '', ["Ко'фе с собо'й, пожа'луйста.", 'Kahve, götürmek için, lütfen.']),
    E('g086', 'cafe', 'neutral', "Принеси'те, пожа'луйста…", 'Prinesite, pozhaluysta…', 'priniSİtye, paJAlsta', '… getirir misiniz, lütfen?', '', ["Принеси'те, пожа'луйста, ещё хле'ба.", 'Biraz daha ekmek getirir misiniz, lütfen?']),
    E('g087', 'cafe', 'neutral', "Сто'лик на двои'х", 'Stolik na dvoikh', 'STOlik na dvaİH', 'İki kişilik masa', '"на троих" = üç kişilik.', ["У вас есть сто'лик на двои'х?", 'İki kişilik masanız var mı?']),
    E('g088', 'cafe', 'neutral', "Где мо'жно помы'ть ру'ки?", 'Gde mozhno pomyt ruki?', 'gdye MOJna paMIT\' RUki', 'Ellerimi nerede yıkayabilirim?', 'Tuvaleti kibarca sormanın bir yolu.', ["Извини'те, где мо'жно помы'ть ру'ки?", 'Affedersiniz, ellerimi nerede yıkayabilirim?']),

    // ---------- Taksi ve ulaşım ----------
    E('g089', 'taxi', 'neutral', "Мне ну'жно такси'.", 'Mne nuzhno taksi.', 'mnye NUJna takSİ', 'Taksiye ihtiyacım var.', 'Taşkent\'te çoğunlukla Yandex Go uygulaması kullanılır.', ["Мне ну'жно такси' до аэропо'рта.", 'Havalimanına taksi lazım.']),
    E('g090', 'taxi', 'neutral', "Отвези'те меня', пожа'луйста…", 'Otvezite menya, pozhaluysta…', 'atviZİtye miNYA, paJAlsta', 'Beni … götürür müsünüz, lütfen?', '', ["Отвези'те меня', пожа'луйста, в гости'ницу «Хи'лтон».", 'Beni Hilton oteline götürür müsünüz, lütfen?']),
    E('g091', 'taxi', 'neutral', "Ско'лько до…?", 'Skolko do…?', 'SKOL\'ka da', '… kadar ne tutar?', 'Uygulamasız taksiye binmeden önce fiyatı sor.', ["Ско'лько до Чорсу'?", 'Chorsu\'ya ne kadar?']),
    E('g092', 'taxi', 'neutral', "Останови'те здесь, пожа'луйста.", 'Ostanovite zdes, pozhaluysta.', 'astanaVİtye zdyes\', paJAlsta', 'Burada durun, lütfen.', '', ["Останови'те здесь, у магази'на.", 'Burada, mağazanın yanında durun.']),
    E('g093', 'taxi', 'neutral', "Мо'жно быстре'е? Я опа'здываю.", 'Mozhno bystreye? Ya opazdyvayu.', 'MOJna bıstRYEye? ya aPAZdıvayu', 'Biraz hızlı gidebilir miyiz? Geç kalıyorum.', '', ["Мо'жно быстре'е? Я опа'здываю на встре'чу.", 'Biraz hızlı gidebilir miyiz? Toplantıya geç kalıyorum.']),
    E('g094', 'taxi', 'neutral', "Где остано'вка авто'буса?", 'Gde ostanovka avtobusa?', 'gdye astaNOFka afTObusa', 'Otobüs durağı nerede?', '', ["Извини'те, где остано'вка авто'буса?", 'Affedersiniz, otobüs durağı nerede?']),
    E('g095', 'taxi', 'neutral', "Как дое'хать до…?", 'Kak doyekhat do…?', 'kak daYEhat\' da', '…\'e (araçla) nasıl gidilir?', '"доехать" araçla, "дойти" yürüyerek.', ["Как дое'хать до ста'нции «Чорсу'»?", 'Chorsu istasyonuna nasıl gidilir?']),
    E('g096', 'taxi', 'neutral', "Э'тот авто'бус идёт до…?", 'Etot avtobus idyot do…?', 'Etat afTObus iDYOT da', 'Bu otobüs …\'e gidiyor mu?', '', ["Э'тот авто'бус идёт до це'нтра?", 'Bu otobüs merkeze gidiyor mu?']),
    E('g097', 'taxi', 'neutral', "Оди'н биле'т, пожа'луйста.", 'Odin bilet, pozhaluysta.', 'aDİN biLYET, paJAlsta', 'Bir bilet, lütfen.', '', ["Оди'н биле'т на метро', пожа'луйста.", 'Bir metro bileti, lütfen.']),
    E('g098', 'taxi', 'neutral', "Я вы'йду здесь.", 'Ya vyydu zdes.', 'ya VIYdu zdyes\'', 'Burada ineceğim.', 'Minibüste (маршрутка) ve otobüste.', ["Останови'те, пожа'луйста, я вы'йду здесь.", 'Durun lütfen, burada ineceğim.']),
    E('g099', 'taxi', 'neutral', "Включи'те, пожа'луйста, кондиционе'р.", 'Vklyuchite, pozhaluysta, konditsioner.', 'fklyuÇİtye, paJAlsta, kanditsıaNYER', 'Klimayı açar mısınız, lütfen?', 'Taşkent yazları çok sıcak!', ["Жа'рко. Включи'те, пожа'луйста, кондиционе'р.", 'Sıcak. Klimayı açar mısınız, lütfen?']),
    E('g100', 'taxi', 'informal', "Сда'чи не на'до.", 'Sdachi ne nado.', 'ZDAçi ni NAda', 'Üstü kalsın.', '"сд" → "zd" okunur.', ["Вот две'сти ты'сяч, сда'чи не на'до.", 'Buyurun iki yüz bin, üstü kalsın.']),

    // ---------- Yol tarifi ----------
    E('g101', 'dir', 'neutral', "Где нахо'дится…?", 'Gde nakhoditsya…?', 'gdye naHOditsa', '… nerede (bulunuyor)?', '"-тся" sonu "tsa" okunur.', ["Извини'те, где нахо'дится апте'ка?", 'Affedersiniz, eczane nerede?']),
    E('g102', 'dir', 'neutral', "Напра'во", 'Napravo', 'naPRAva', 'Sağa / Sağda', '', ["Пото'м поверни'те напра'во.", 'Sonra sağa dönün.']),
    E('g103', 'dir', 'neutral', "Нале'во", 'Nalevo', 'naLYEva', 'Sola / Solda', '', ["Апте'ка нале'во, ря'дом с ба'нком.", 'Eczane solda, bankanın yanında.']),
    E('g104', 'dir', 'neutral', "Пря'мо", 'Pryamo', 'PRYAma', 'Düz / Dümdüz', '', ["Иди'те пря'мо две'сти ме'тров.", 'İki yüz metre düz gidin.']),
    E('g105', 'dir', 'neutral', "Далеко'?", 'Daleko?', 'daliKO', 'Uzak mı?', '', ["Э'то далеко' отсю'да?", 'Buradan uzak mı?']),
    E('g106', 'dir', 'neutral', "Бли'зко / ря'дом", 'Blizko / ryadom', 'BLİSka / RYAdam', 'Yakın / yakında', '', ["Метро' совсе'м бли'зко, пять мину'т пешко'м.", 'Metro çok yakın, yürüyerek beş dakika.']),
    E('g107', 'dir', 'neutral', "Покажи'те на ка'рте, пожа'луйста.", 'Pokazhite na karte, pozhaluysta.', 'pakaJItye na KARtye, paJAlsta', 'Haritada gösterir misiniz, lütfen?', 'Telefondaki haritayı uzatıp sor. "жи" → "jı" okunur.', ["Я не понима'ю. Покажи'те на ка'рте, пожа'луйста.", 'Anlamıyorum. Haritada gösterir misiniz, lütfen?']),
    E('g108', 'dir', 'neutral', "Я заблуди'лся.", 'Ya zabludilsya.', 'ya zabluDİlsa', 'Kayboldum.', 'Kadın konuşursa: "заблудилась".', ["Извини'те, я заблуди'лся. Где здесь метро'?", 'Affedersiniz, kayboldum. Buralarda metro nerede?']),
    E('g109', 'dir', 'neutral', "Как пройти' к…?", 'Kak proyti k…?', 'kak prayTİ k', '…\'e (yürüyerek) nasıl gidilir?', '', ["Как пройти' к рестора'ну?", 'Restorana nasıl gidilir?']),
    E('g110', 'dir', 'neutral', "На углу'", 'Na uglu', 'na ugLU', 'Köşede', '', ["Магази'н на углу', напро'тив ба'нка.", 'Mağaza köşede, bankanın karşısında.']),
    E('g111', 'dir', 'neutral', "Сле'ва / спра'ва", 'Sleva / sprava', 'SLYEva / SPRAva', 'Solda / sağda', '', ["Вход спра'ва.", 'Giriş sağda.']),

    // ---------- Telefon konuşmaları ----------
    E('g112', 'phone', 'neutral', "Алло'!", 'Allo!', 'aLO', 'Alo!', 'Telefonu açarken.', ["Алло'! Слу'шаю вас.", 'Alo! Sizi dinliyorum.']),
    E('g113', 'phone', 'neutral', "Э'то Алпе'р.", 'Eto Alper.', 'Eta alPYER', '(Telefonda) Ben Alper.', 'Telefonda "Я Алпер" yerine "Это Алпер" denir.', ["До'брый день, э'то Алпе'р из строи'тельной компа'нии.", 'İyi günler, ben inşaat şirketinden Alper.']),
    E('g114', 'phone', 'neutral', "Вы меня' слы'шите?", 'Vy menya slyshite?', 'vı miNYA SLIşıtye', 'Beni duyuyor musunuz?', '', ["Алло'? Вы меня' слы'шите?", 'Alo? Beni duyuyor musunuz?']),
    E('g115', 'phone', 'neutral', "Пло'хо слы'шно.", 'Plokho slyshno.', 'PLOha SLIŞna', 'Ses kötü geliyor.', '', ["Пло'хо слы'шно, перезвони'те, пожа'луйста.", 'Ses kötü geliyor, lütfen tekrar arayın.']),
    E('g116', 'phone', 'neutral', "Перезвони'те, пожа'луйста.", 'Perezvonite, pozhaluysta.', 'pirizvaNİtye, paJAlsta', 'Lütfen geri arayın.', '', ["Я сейча'с за рулём, перезвони'те че'рез час.", 'Şu an araba kullanıyorum, bir saat sonra arayın.']),
    E('g117', 'phone', 'neutral', "Мо'жно поговори'ть с…?", 'Mozhno pogovorit s…?', 'MOJna pagavaRİt\' s', '… ile görüşebilir miyim?', '', ["Мо'жно поговори'ть с дире'ктором?", 'Müdürle görüşebilir miyim?']),
    E('g118', 'phone', 'neutral', "Я перезвоню'.", 'Ya perezvonyu.', 'ya pirizvaNYU', 'Ben geri ararım.', '', ["Сейча'с не могу' говори'ть, я перезвоню'.", 'Şu an konuşamıyorum, geri ararım.']),
    E('g119', 'phone', 'neutral', "Напиши'те мне, пожа'луйста.", 'Napishite mne, pozhaluysta.', 'napiŞItye mnye, paJAlsta', 'Bana yazar mısınız, lütfen?', 'Özbekistan\'da en yaygın mesajlaşma Telegram.', ["Напиши'те мне в Телегра'м, пожа'луйста.", 'Bana Telegram\'dan yazar mısınız, lütfen?']),
    E('g120', 'phone', 'neutral', "Како'й у вас но'мер телефо'на?", 'Kakoy u vas nomer telefona?', 'kaKOY u vas NOmir tiliFOna', 'Telefon numaranız ne?', '', ["Како'й у вас но'мер? Я вам позвоню'.", 'Numaranız ne? Sizi arayacağım.']),
    E('g121', 'phone', 'neutral', "Я не могу' сейча'с говори'ть.", 'Ya ne mogu seychas govorit.', 'ya ni maGU siÇAS gavaRİt\'', 'Şu an konuşamam.', '', ["Извини'те, я не могу' сейча'с говори'ть, я на совеща'нии.", 'Affedersiniz, şu an konuşamam, toplantıdayım.']),

    // ---------- Arkadaşlar ve sosyal hayat ----------
    E('g122', 'social', 'informal', "Дава'й встре'тимся!", 'Davay vstretimsya!', 'daVAY FSTRYEtimsa', 'Hadi buluşalım!', '', ["Дава'й встре'тимся в суббо'ту?", 'Cumartesi buluşalım mı?']),
    E('g123', 'social', 'informal', "Ты свобо'ден ве'чером?", 'Ty svoboden vecherom?', 'tı svaBOdin VYEçiram', 'Akşam boş musun?', 'Kadına sorarken: "свободна".', ["Ты свобо'ден сего'дня ве'чером?", 'Bu akşam boş musun?']),
    E('g124', 'social', 'neutral', "Я люблю' электро'нную му'зыку.", 'Ya lyublyu elektronnuyu muzyku.', 'ya lyuBLYU elikTROnuyu MUzıku', 'Elektronik müziği severim.', '', ["Я люблю' электро'нную му'зыку, осо'бенно те'хно.", 'Elektronik müziği severim, özellikle tekno.']),
    E('g125', 'social', 'neutral', "В свобо'дное вре'мя я ди-дже'й.", 'V svobodnoye vremya ya di-dzhey.', 'f svaBODnaye VRYEmya ya di-DJEY', 'Boş zamanlarımda DJ\'lik yapıyorum.', '', ["Иногда' я игра'ю се'ты в клу'бах.", 'Bazen kulüplerde set çalıyorum.']),
    E('g126', 'social', 'informal', "Что ты лю'бишь де'лать?", 'Chto ty lyubish delat?', 'şto tı LYUbiş DYElat\'', 'Ne yapmayı seversin?', '', ["Что ты лю'бишь де'лать в выходны'е?", 'Hafta sonları ne yapmayı seversin?']),
    E('g127', 'social', 'informal', "Дава'й на ты?", 'Davay na ty?', 'daVAY na tı', '"Sen" diye konuşalım mı?', 'Resmî "вы"dan samimi "ты"ya geçme teklifi.', ["Мы же колле'ги — дава'й на ты?", 'Meslektaşız sonuçta — "sen" diye konuşalım mı?']),
    E('g128', 'social', 'informal', "Как прошли' выходны'е?", 'Kak proshli vykhodnyye?', 'kak praşLİ vıhadNIye', 'Hafta sonu nasıl geçti?', '', ["Приве'т! Как прошли' выходны'е?", 'Selam! Hafta sonu nasıl geçti?']),
    E('g129', 'social', 'informal', "Бы'ло здо'рово!", 'Bylo zdorovo!', 'BIla ZDOrava', 'Harikaydı!', '', ["Вчера' бы'ло здо'рово, спаси'бо!", 'Dün harikaydı, teşekkürler!']),
    E('g130', 'social', 'informal', "Пойдём куда'-нибудь?", 'Poydyom kuda-nibud?', 'payDYOM kuDA-nibut\'', 'Bir yere gidelim mi?', '', ["Пойдём куда'-нибудь в пя'тницу?", 'Cuma bir yere gidelim mi?']),
    E('g131', 'social', 'informal', "Я угоща'ю!", 'Ya ugoshchayu!', 'ya ugaŞŞAyu', 'Benden! (Ben ısmarlıyorum.)', '', ["Сего'дня я угоща'ю!", 'Bugün benden!']),
    E('g132', 'social', 'informal', "У тебя' есть Телегра'м?", 'U tebya yest Telegram?', 'u tiBYA yest\' tiliGRAM', 'Telegram\'ın var mı?', '', ["У тебя' есть Телегра'м? Скинь но'мер.", 'Telegram\'ın var mı? Numaranı at.']),

    // ---------- Zaman ve randevu ----------
    E('g133', 'time', 'neutral', "Ско'лько вре'мени?", 'Skolko vremeni?', 'SKOL\'ka VRYEmini', 'Saat kaç?', 'Diğer yolu: "Который час?"', ["Извини'те, ско'лько вре'мени?", 'Affedersiniz, saat kaç?']),
    E('g134', 'time', 'neutral', "Сейча'с три часа'.", 'Seychas tri chasa.', 'siÇAS tri çiSA', 'Şimdi saat üç.', '1 → час, 2–4 → часа, 5 ve üstü → часов.', ["Сейча'с три часа', встре'ча в пять.", 'Şimdi saat üç, toplantı beşte.']),
    E('g135', 'time', 'neutral', "Сего'дня / за'втра / вчера'", 'Segodnya / zavtra / vchera', 'siVODnya / ZAftra / fçiRA', 'Bugün / yarın / dün', '"сегодня" kelimesinde "г" → "v" okunur.', ["Сего'дня я рабо'таю, а за'втра выходно'й.", 'Bugün çalışıyorum, yarın izinliyim.']),
    E('g136', 'time', 'neutral', "В како'е вре'мя?", 'V kakoye vremya?', 'f kaKOye VRYEmya', 'Saat kaçta?', '', ["В како'е вре'мя вам удо'бно?", 'Size hangi saat uygun?']),
    E('g137', 'time', 'formal', "Вам удо'бно…?", 'Vam udobno…?', 'vam uDOBna', '… size uygun mu?', 'Randevu ayarlarken.', ["Вам удо'бно за'втра в де'сять?", 'Yarın saat onda size uygun mu?']),
    E('g138', 'time', 'formal', "Дава'йте встре'тимся в понеде'льник.", 'Davayte vstretimsya v ponedelnik.', 'daVAYtye FSTRYEtimsa f paniDYEL\'nik', 'Pazartesi buluşalım.', '', ["Дава'йте встре'тимся в понеде'льник в офи'се.", 'Pazartesi ofiste buluşalım.']),
    E('g139', 'time', 'neutral', "Я опа'здываю на де'сять мину'т.", 'Ya opazdyvayu na desyat minut.', 'ya aPAZdıvayu na DYEsit\' miNUT', 'On dakika gecikiyorum.', '', ["Извини'те, я опа'здываю на де'сять мину'т — про'бка.", 'Affedersiniz, on dakika gecikiyorum — trafik var.']),
    E('g140', 'time', 'neutral', "Понеде'льник, вто'рник, среда'", 'Ponedelnik, vtornik, sreda', 'paniDYEL\'nik, FTORnik, sriDA', 'Pazartesi, salı, çarşamba', '"в среду" derken vurgu başa kayar: "в сре\'ду".', ["Встре'ча в сре'ду.", 'Toplantı çarşamba günü.']),
    E('g141', 'time', 'neutral', "Четве'рг, пя'тница, суббо'та, воскресе'нье", 'Chetverg, pyatnitsa, subbota, voskresenye', 'çitVYERK, PYATnitsa, suBOta, vaskriSYEn\'ye', 'Perşembe, cuma, cumartesi, pazar', '', ["В воскресе'нье я не рабо'таю.", 'Pazar günü çalışmıyorum.']),
    E('g142', 'time', 'neutral', "Ка'ждый день", 'Kazhdyy den', 'KAJdıy dyen\'', 'Her gün', '', ["Я учу' ру'сский ка'ждый день по пятна'дцать мину'т.", 'Her gün on beş dakika Rusça çalışıyorum.']),
    E('g143', 'time', 'neutral', "Че'рез час / че'рез неде'лю", 'Cherez chas / cherez nedelyu', 'ÇEris ças / ÇEris niDYElyu', 'Bir saat sonra / bir hafta sonra', '', ["Материа'л привезу'т че'рез неде'лю.", 'Malzemeyi bir hafta sonra getirecekler.']),

    // ---------- Acil durum ve yardım ----------
    E('g144', 'help', 'neutral', "Помоги'те!", 'Pomogite!', 'pamaGİtye', 'İmdat! / Yardım edin!', '', ["Помоги'те! Челове'ку пло'хо!", 'Yardım edin! Biri fenalaştı!']),
    E('g145', 'help', 'neutral', "Вы'зовите ско'рую!", 'Vyzovite skoruyu!', 'VIzavitye SKOruyu', 'Ambulans çağırın!', 'Özbekistan: ambulans 103, polis 102, itfaiye 101, genel acil 112.', ["Вы'зовите ско'рую, пожа'луйста! Бы'стро!", 'Ambulans çağırın lütfen! Çabuk!']),
    E('g146', 'help', 'neutral', "Вы'зовите поли'цию!", 'Vyzovite politsiyu!', 'VIzavitye paLİtsıyu', 'Polisi çağırın!', 'Polis: 102.', ["Вы'зовите поли'цию, меня' огра'били!", 'Polisi çağırın, soyuldum!']),
    E('g147', 'help', 'neutral', "Мне пло'хо.", 'Mne plokho.', 'mnye PLOha', 'Kendimi kötü hissediyorum.', '', ["Мне пло'хо, где ближа'йшая больни'ца?", 'Kendimi kötü hissediyorum, en yakın hastane nerede?']),
    E('g148', 'help', 'neutral', "Где апте'ка?", 'Gde apteka?', 'gdye apTYEka', 'Eczane nerede?', '', ["Где ближа'йшая апте'ка?", 'En yakın eczane nerede?']),
    E('g149', 'help', 'neutral', "У меня' боли'т…", 'U menya bolit…', 'u miNYA baLİT', '… ağrıyor.', 'голова = baş, живот = karın, зуб = diş.', ["У меня' боли'т голова'.", 'Başım ağrıyor.']),
    E('g150', 'help', 'neutral', "Я потеря'л телефо'н.", 'Ya poteryal telefon.', 'ya patiRYAL tiliFON', 'Telefonumu kaybettim.', 'Kadın konuşursa: "потеряла".', ["Я потеря'л телефо'н в такси'. Что де'лать?", 'Telefonumu takside kaybettim. Ne yapmalıyım?']),
    E('g151', 'help', 'neutral', "Пожа'р!", 'Pozhar!', 'paJAR', 'Yangın!', 'İtfaiye: 101.', ["Пожа'р! Все на у'лицу!", 'Yangın! Herkes dışarı!']),
    E('g152', 'help', 'neutral', "Осторо'жно!", 'Ostorozhno!', 'astaROJna', 'Dikkat!', 'Şantiyede de çok kullanılır.', ["Осторо'жно, ско'льзко!", 'Dikkat, kaygan!']),
    E('g153', 'help', 'neutral', "Мне ну'жен врач.", 'Mne nuzhen vrach.', 'mnye NUjın vraç', 'Doktora ihtiyacım var.', '', ["Мне ну'жен врач. Кто-нибудь говори'т по-англи'йски?", 'Doktora ihtiyacım var. İngilizce konuşan biri var mı?']),

    // ---------- Duygular ve fikirler ----------
    E('g154', 'feel', 'neutral', "Мне нра'вится…", 'Mne nravitsya…', 'mnye NRAvitsa', '… hoşuma gidiyor.', '', ["Мне о'чень нра'вится Ташке'нт.", 'Taşkent\'i çok seviyorum (çok hoşuma gidiyor).']),
    E('g155', 'feel', 'neutral', "Я ду'маю, что…", 'Ya dumayu, chto…', 'ya DUmayu, şta', 'Bence … / Sanırım …', '', ["Я ду'маю, что э'то хоро'шая иде'я.", 'Bence bu iyi bir fikir.']),
    E('g156', 'feel', 'neutral', "Я согла'сен.", 'Ya soglasen.', 'ya saGLAsin', 'Katılıyorum.', 'Kadın konuşursa: "согласна".', ["Да, я согла'сен с ва'ми.", 'Evet, size katılıyorum.']),
    E('g157', 'feel', 'neutral', "Я не согла'сен.", 'Ya ne soglasen.', 'ya ni saGLAsin', 'Katılmıyorum.', '', ["Извини'те, но я не согла'сен.", 'Affedersiniz ama katılmıyorum.']),
    E('g158', 'feel', 'neutral', "Я уста'л.", 'Ya ustal.', 'ya usTAL', 'Yorgunum.', 'Kadın konuşursa: "устала".', ["Сего'дня я о'чень уста'л.", 'Bugün çok yorgunum.']),
    E('g159', 'feel', 'neutral', "Я рад.", 'Ya rad.', 'ya rat', 'Sevindim. / Memnunum.', 'Kadın konuşursa: "рада". Sondaki "д" → "t".', ["Я рад тебя' ви'деть!", 'Seni gördüğüme sevindim!']),
    E('g160', 'feel', 'slang', "Кру'то!", 'Kruto!', 'KRUta', 'Süper! / Harika!', 'Gençler arasında çok yaygın; iş toplantısında kullanma.', ["— Я купи'л но'вый контро'ллер. — Кру'то!", '— Yeni DJ kontrolcüsü aldım. — Süper!']),
    E('g161', 'feel', 'neutral', "Жаль.", 'Zhal.', 'jal\'', 'Yazık. / Ne yazık.', '', ["Жаль, что ты не придёшь.", 'Gelmeyecek olman ne yazık.']),
    E('g162', 'feel', 'neutral', "Не волну'йтесь.", 'Ne volnuytes.', 'ni valNUYtis\'', 'Merak etmeyin.', 'Samimi hâli: "Не волнуйся."', ["Не волну'йтесь, мы всё сде'лаем во'время.", 'Merak etmeyin, her şeyi zamanında yapacağız.']),
    E('g163', 'feel', 'neutral', "По-мо'ему…", 'Po-moyemu…', 'pa-MOyimu', 'Bence… / Bana göre…', '', ["По-мо'ему, э'то сли'шком до'рого.", 'Bence bu çok pahalı.']),
    E('g164', 'feel', 'informal', "Мне всё равно'.", 'Mne vsyo ravno.', 'mnye fsyo ravNO', 'Bana fark etmez.', 'Ses tonuna dikkat: ilgisizlik gibi de duyulabilir.', ["— Чай и'ли ко'фе? — Мне всё равно'.", '— Çay mı kahve mi? — Bana fark etmez.']),

    // ================= İNŞAAT RUSÇASI =================
    // ---------- Şantiye iletişimi ----------
    E('w001', 'site', 'neutral', "Где прора'б?", 'Gde prorab?', 'gdye praRAP', 'Şantiye şefi nerede?', '"прораб" = iş/şantiye şefi. Sondaki "б" → "p".', ["Здра'вствуйте, где прора'б? Мне ну'жно с ним поговори'ть.", 'Merhaba, şantiye şefi nerede? Onunla konuşmam lazım.']),
    E('w002', 'site', 'neutral', "Что сего'дня де'лаем?", 'Chto segodnya delayem?', 'şto siVODnya DYElayim', 'Bugün ne yapıyoruz?', 'Sabah ekip toplantısında.', ["Ребя'та, что сего'дня де'лаем на тре'тьем этаже'?", 'Arkadaşlar, bugün üçüncü katta ne yapıyoruz?']),
    E('w003', 'site', 'neutral', "Покажи'те, пожа'луйста.", 'Pokazhite, pozhaluysta.', 'pakaJItye, paJAlsta', 'Gösterin, lütfen.', '', ["Покажи'те, пожа'луйста, где тре'щина.", 'Çatlağın nerede olduğunu gösterin, lütfen.']),
    E('w004', 'site', 'neutral', "Всё поня'тно?", 'Vsyo ponyatno?', 'fsyo paNYATna', 'Her şey anlaşıldı mı?', 'Talimat verdikten sonra kontrol için.', ["Всё поня'тно? Вопро'сы есть?", 'Her şey anlaşıldı mı? Sorusu olan var mı?']),

    // ---------- İşçiler ve şefler ----------
    E('w005', 'crew', 'neutral', "Ско'лько рабо'чих сего'дня?", 'Skolko rabochikh segodnya?', 'SKOL\'ka raBOçih siVODnya', 'Bugün kaç işçi var?', '"объект" = şantiye (proje sahası).', ["Ско'лько рабо'чих сего'дня на объе'кте?", 'Bugün şantiyede kaç işçi var?']),
    E('w006', 'crew', 'neutral', "Ма'стер / бригади'р", 'Master / brigadir', 'MAstir / brigaDİR', 'Usta / ekip başı', '"бригада" = ekip.', ["Бригади'р, ско'лько челове'к в брига'де?", 'Ekip başı, ekipte kaç kişi var?']),
    E('w007', 'crew', 'neutral', "Кто отвеча'ет за…?", 'Kto otvechayet za…?', 'kto atviÇAyit za', '…\'dan kim sorumlu?', '', ["Кто отвеча'ет за электри'ку?", 'Elektrik işlerinden kim sorumlu?']),
    E('w008', 'crew', 'neutral', "Позови'те, пожа'луйста…", 'Pozovite, pozhaluysta…', 'pazaVİtye, paJAlsta', '… çağırır mısınız, lütfen?', '', ["Позови'те, пожа'луйста, ма'стера по пли'тке.", 'Seramik ustasını çağırır mısınız, lütfen?']),

    // ---------- Malzeme ve tedarikçi ----------
    E('w009', 'supply', 'neutral', "Когда' привезу'т материа'л?", 'Kogda privezut material?', 'kagDA priviZUT matiriAL', 'Malzeme ne zaman gelecek?', '', ["Когда' привезу'т цеме'нт? Нам ну'жно за'втра.", 'Çimento ne zaman gelecek? Yarın lazım.']),
    E('w010', 'supply', 'neutral', "Нужна' доста'вка на объе'кт.", 'Nuzhna dostavka na obyekt.', 'nuJNA daSTAFka na abYEKT', 'Şantiyeye teslimat lazım.', 'Dikkat: "ну́жно" (vurgu başta) ama "нужна́" (vurgu sonda).', ["Нужна' доста'вка на объе'кт до девяти' утра'.", 'Sabah dokuza kadar şantiyeye teslimat lazım.']),
    E('w011', 'supply', 'neutral', "Ско'лько сто'ит за куб?", 'Skolko stoit za kub?', 'SKOL\'ka STOit za kup', 'Metreküpü ne kadar?', '"куб" = m³; konuşmada "квадрат" = m².', ["Ско'лько сто'ит газобето'н за куб?", 'Gazbetonun metreküpü ne kadar?']),
    E('w012', 'supply', 'neutral', "Есть в нали'чии?", 'Yest v nalichii?', 'yest\' v naLİçii', 'Stokta var mı?', '', ["Гипсокарто'н есть в нали'чии?", 'Alçıpan stokta var mı?']),
    E('w013', 'supply', 'formal', "Пришли'те счёт, пожа'луйста.", 'Prishlite schyot, pozhaluysta.', 'priŞLİtye şşot, paJAlsta', 'Faturayı gönderin, lütfen.', '"счёт на оплату" = ödeme faturası; "коммерческое предложение" = fiyat teklifi.', ["Пришли'те счёт на опла'ту, пожа'луйста.", 'Ödeme faturasını gönderin, lütfen.']),

    // ---------- Ölçü ve miktar ----------
    E('w014', 'measure', 'neutral', "Како'й разме'р?", 'Kakoy razmer?', 'kaKOY razMYER', 'Ölçüsü ne?', '', ["Како'й разме'р у э'того бло'ка?", 'Bu bloğun ölçüsü ne?']),
    E('w015', 'measure', 'neutral', "Ско'лько квадра'тных ме'тров?", 'Skolko kvadratnykh metrov?', 'SKOL\'ka kvaDRATnıh MYEtraf', 'Kaç metrekare?', '', ["Ско'лько квадра'тных ме'тров штукату'рки?", 'Kaç metrekare sıva?']),
    E('w016', 'measure', 'neutral', "Изме'рьте, пожа'луйста.", 'Izmerte, pozhaluysta.', 'izMYER\'tye, paJAlsta', 'Ölçün, lütfen.', '', ["Изме'рьте, пожа'луйста, длину' стены'.", 'Duvarın uzunluğunu ölçün, lütfen.']),
    E('w017', 'measure', 'neutral', "Сантиме'тр / миллиме'тр", 'Santimetr / millimetr', 'santiMYETR / miliMYETR', 'Santimetre / milimetre', '', ["Толщина' — сто миллиме'тров.", 'Kalınlık yüz milimetre.']),

    // ---------- İş programı ----------
    E('w018', 'schedule', 'neutral', "Когда' зако'нчите?", 'Kogda zakonchite?', 'kagDA zaKONçitye', 'Ne zaman bitirirsiniz?', '', ["Когда' зако'нчите кла'дку на второ'м этаже'?", 'İkinci kattaki duvar örmeyi ne zaman bitirirsiniz?']),
    E('w019', 'schedule', 'neutral', "Мы отстаём от гра'фика.", 'My otstayom ot grafika.', 'mı atstaYOM at GRAfika', 'Programın gerisindeyiz.', '"график" = iş programı.', ["Мы отстаём от гра'фика на неде'лю.", 'Programın bir hafta gerisindeyiz.']),
    E('w020', 'schedule', 'neutral', "Срок — до пя'тницы.", 'Srok — do pyatnitsy.', 'srok — da PYATnitsı', 'Son tarih cuma.', '', ["Срок — до пя'тницы, рабо'таем без выходны'х.", 'Son tarih cuma, tatil yapmadan çalışıyoruz.']),

    // ---------- İşçilik ve verim ----------
    E('w021', 'labor', 'neutral', "Ско'лько вы де'лаете в день?", 'Skolko vy delayete v den?', 'SKOL\'ka vı DYElayitye v dyen\'', 'Günde ne kadar yapıyorsunuz?', 'Üretim normunu (günlük verimi) öğrenmek için.', ["Ско'лько квадра'тов кла'дки вы де'лаете в день?", 'Günde kaç metrekare duvar örüyorsunuz?']),
    E('w022', 'labor', 'neutral', "Опла'та сде'льная и'ли почасова'я?", 'Oplata sdelnaya ili pochasovaya?', 'aPLAta ZDYEL\'naya İli paçisaVAya', 'Ödeme iş başına mı, saatlik mi?', '"сдельная" = yapılan iş miktarına göre ödeme.', ["Опла'та сде'льная — за квадра'тный метр.", 'Ödeme iş başına — metrekare üzerinden.']),
    E('w023', 'labor', 'neutral', "Рабо'чий день с восьми' до шести'.", 'Rabochiy den s vosmi do shesti.', 'raBOçiy dyen\' s vas\'Mİ da şisTİ', 'İş günü sekizden altıya.', '', ["Рабо'чий день с восьми' до шести', обе'д в час.", 'İş günü sekizden altıya, öğle yemeği saat birde.']),
    E('w024', 'labor', 'neutral', "Ну'жно бо'льше люде'й.", 'Nuzhno bolshe lyudey.', 'NUJna BOL\'şı lyuDYEY', 'Daha fazla adam lazım.', '', ["Мы не успева'ем, ну'жно бо'льше люде'й.", 'Yetiştiremiyoruz, daha fazla adam lazım.']),

    // ---------- Tuğla ve gazbeton ----------
    E('w025', 'block', 'neutral', "Газобето'нный блок", 'Gazobetonnyy blok', 'gazabiTOnıy blok', 'Gazbeton blok', 'Konuşmada "газоблок" da denir.', ["Ну'жно три'ста газобето'нных бло'ков D500.", 'Üç yüz adet D500 gazbeton blok lazım.']),
    E('w026', 'block', 'neutral', "Кла'дка", 'Kladka', 'KLATka', 'Duvar örme (örgü)', '"кладка стен" = duvar örgüsü.', ["Кла'дка стен из газобето'на, толщина' сто миллиме'тров.", 'Duvarlar gazbetondan, kalınlık yüz milimetre.']),
    E('w027', 'block', 'neutral', "Клей для газобето'на", 'Kley dlya gazobetona', 'kley dlya gazabiTOna', 'Gazbeton yapıştırıcısı', 'Gazbeton harçla değil, ince yapıştırıcıyla örülür.', ["Ско'лько мешко'в кле'я ну'жно на куб?", 'Metreküp başına kaç torba yapıştırıcı lazım?']),
    E('w028', 'block', 'neutral', "Кирпи'ч", 'Kirpich', 'kirPİç', 'Tuğla', '', ["Кирпи'ч привезли'? Ско'лько поддо'нов?", 'Tuğla geldi mi? Kaç palet?']),
    E('w029', 'block', 'neutral', "Прове'рьте у'ровнем.", 'Proverte urovnem.', 'praVYER\'tye Uravnim', 'Su terazisiyle kontrol edin.', '"уровень" = su terazisi.', ["Стена' крива'я, прове'рьте у'ровнем.", 'Duvar eğri, su terazisiyle kontrol edin.']),

    // ---------- Sıva ve boya ----------
    E('w030', 'plaster', 'neutral', "Штукату'рка", 'Shtukaturka', 'ştukaTURka', 'Sıva', '', ["Штукату'рка ещё сыра'я, кра'сить нельзя'.", 'Sıva hâlâ nemli, boyanamaz.']),
    E('w031', 'plaster', 'neutral', "Шпаклёвка", 'Shpaklyovka', 'şpakLYOFka', 'Macun (alçı macunu)', '', ["Пото'м шпаклёвка в два сло'я.", 'Sonra iki kat macun.']),
    E('w032', 'plaster', 'neutral', "Покра'ска в два сло'я", 'Pokraska v dva sloya', 'paKRASka v dva SLOya', 'İki kat boya', '', ["Покра'ска в два сло'я, пе'рвый слой — грунто'вка.", 'İki kat boya, ilk kat astar.']),
    E('w033', 'plaster', 'neutral', "Грунто'вка", 'Gruntovka', 'grunTOFka', 'Astar', '', ["Пе'ред покра'ской обяза'тельно грунто'вка.", 'Boyadan önce astar mutlaka gerekli.']),

    // ---------- Alçıpan ----------
    E('w034', 'drywall', 'neutral', "Гипсокарто'н", 'Gipsokarton', 'gipsakarTON', 'Alçıpan', 'Kısaltması "ГКЛ".', ["Перегоро'дка из гипсокарто'на в два сло'я.", 'Çift kat alçıpan bölme duvar.']),
    E('w035', 'drywall', 'neutral', "Влагосто'йкий гипсокарто'н", 'Vlagostoykiy gipsokarton', 'vlagaSTOYkiy gipsakarTON', 'Suya dayanıklı (yeşil) alçıpan', 'Islak hacimlerde kullanılır.', ["В ва'нной — то'лько влагосто'йкий гипсокарто'н.", 'Banyoda sadece suya dayanıklı alçıpan.']),
    E('w036', 'drywall', 'neutral', "Про'филь", 'Profil', 'PROfil\'', 'Profil (metal)', '', ["Шаг про'филя — шестьсо'т миллиме'тров.", 'Profil aralığı altı yüz milimetre.']),

    // ---------- Seramik ----------
    E('w037', 'tile', 'neutral', "Пли'тка", 'Plitka', 'PLİTka', 'Seramik / fayans', '"кафель" daha çok duvar fayansı için kullanılır.', ["Пли'тку кладём на клей, шов два миллиме'тра.", 'Seramiği yapıştırıcıyla döşüyoruz, derz iki milimetre.']),
    E('w038', 'tile', 'neutral', "Шов", 'Shov', 'şof', 'Derz', 'Çoğulu: "швы".', ["Швы ро'вные? Прове'рьте, пожа'луйста.", 'Derzler düzgün mü? Kontrol edin, lütfen.']),
    E('w039', 'tile', 'neutral', "Зати'рка", 'Zatirka', 'zaTİRka', 'Derz dolgusu', '', ["Зати'рка се'рого цве'та.", 'Gri renk derz dolgusu.']),

    // ---------- Kalite kontrol ----------
    E('w040', 'qc', 'neutral', "Э'то не по прое'кту.", 'Eto ne po proyektu.', 'Eta ni pa praYEKtu', 'Bu projeye uygun değil.', '', ["Э'то не по прое'кту, на'до переде'лать.", 'Bu projeye uygun değil, yeniden yapmak lazım.']),
    E('w041', 'qc', 'neutral', "Прове'рим вме'сте.", 'Proverim vmeste.', 'praVYErim VMYEstye', 'Birlikte kontrol edelim.', '', ["Дава'йте прове'рим вме'сте за'втра у'тром.", 'Yarın sabah birlikte kontrol edelim.']),
    E('w042', 'qc', 'neutral', "Хоро'шая рабо'та!", 'Khoroshaya rabota!', 'haROşaya raBOta', 'İyi iş!', 'Ekibi takdir etmek motivasyonu artırır.', ["Хоро'шая рабо'та, ребя'та!", 'İyi iş, arkadaşlar!']),
    E('w043', 'qc', 'neutral', "Ну'жно испра'вить.", 'Nuzhno ispravit.', 'NUJna isPRAvit\'', 'Düzeltilmesi gerekiyor.', '', ["Здесь кри'во, ну'жно испра'вить.", 'Burası eğri, düzeltilmesi gerekiyor.']),

    // ---------- Kusur ve düzeltme ----------
    E('w044', 'defect', 'neutral', "Тре'щина", 'Treshchina', 'TRYEşşina', 'Çatlak', '', ["На стене' тре'щина, ну'жно посмотре'ть.", 'Duvarda çatlak var, bakmak lazım.']),
    E('w045', 'defect', 'neutral', "Стена' крива'я.", 'Stena krivaya.', 'stiNA kriVAya', 'Duvar eğri.', '', ["Стена' крива'я — переде'лайте.", 'Duvar eğri — yeniden yapın.']),
    E('w046', 'defect', 'neutral', "Переде'лайте, пожа'луйста.", 'Peredelayte, pozhaluysta.', 'piriDYElaytye, paJAlsta', 'Yeniden yapın, lütfen.', '', ["Э'тот уча'сток переде'лайте, пожа'луйста.", 'Bu bölümü yeniden yapın, lütfen.']),
    E('w047', 'defect', 'neutral', "Штукату'рка отсла'ивается.", 'Shtukaturka otslaivayetsya.', 'ştukaTURka atSLAivayitsa', 'Sıva kabarıyor / ayrılıyor.', '', ["Здесь штукату'рка отсла'ивается — почему'?", 'Burada sıva kabarıyor — neden?']),

    // ---------- İş güvenliği ----------
    E('w048', 'safety', 'neutral', "Наде'ньте ка'ску!", 'Nadente kasku!', 'naDYEN\'tye KASku', 'Baretinizi takın!', '', ["Без ка'ски на объе'кт нельзя'. Наде'ньте ка'ску!", 'Baretsiz şantiyeye girilmez. Baretinizi takın!']),
    E('w049', 'safety', 'neutral', "Э'то опа'сно!", 'Eto opasno!', 'Eta aPASna', 'Bu tehlikeli!', '', ["Не стой там, э'то опа'сно!", 'Orada durma, tehlikeli!']),
    E('w050', 'safety', 'neutral', "Пристегни'те страхо'вку.", 'Pristegnite strakhovku.', 'pristigNİtye straHOFku', 'Emniyet kemerini bağlayın.', 'Yüksekte çalışırken. "леса" = iskele.', ["На леса'х пристегни'те страхо'вку!", 'İskelede emniyet kemerini bağlayın!']),
    E('w051', 'safety', 'neutral', "Где огнетуши'тель?", 'Gde ognetushitel?', 'gdye agnituŞItil\'', 'Yangın söndürücü nerede?', '', ["Где огнетуши'тель на э'том этаже'?", 'Bu kattaki yangın söndürücü nerede?']),

    // ---------- Metraj ve birim fiyat ----------
    E('w052', 'boq', 'neutral', "Сме'та", 'Smeta', 'SMYEta', 'Keşif / maliyet hesabı', 'BOQ karşılığı. "Ведомость объёмов работ" = metraj cetveli.', ["Пришли'те, пожа'луйста, сме'ту по отде'лке.", 'İnce işler keşfini gönderin, lütfen.']),
    E('w053', 'boq', 'neutral', "Цена' за едини'цу", 'Tsena za yedinitsu', 'tsıNA za yidiNİtsu', 'Birim fiyat', '', ["Кака'я цена' за едини'цу?", 'Birim fiyat ne?']),
    E('w054', 'boq', 'neutral', "С НДС и'ли без НДС?", 'S NDS ili bez NDS?', 's en-de-ES İli bis en-de-ES', 'KDV dahil mi, hariç mi?', 'Özbekistan\'da KDV (НДС) %12.', ["Цена' с НДС и'ли без?", 'Fiyat KDV dahil mi, hariç mi?']),
    E('w055', 'boq', 'neutral', "Объём рабо'т", 'Obyom rabot', 'abYOM raBOT', 'İş miktarı (metraj)', '', ["Объём рабо'т — пятьсо'т квадра'тных ме'тров.", 'İş miktarı beş yüz metrekare.']),

    // ---------- Toplantı ve raporlama ----------
    E('w056', 'meeting', 'formal', "Дава'йте обсу'дим.", 'Davayte obsudim.', 'daVAYtye apSUdim', 'Görüşelim. / Konuşalım.', '', ["Дава'йте обсу'дим гра'фик на сле'дующую неде'лю.", 'Gelecek haftanın programını görüşelim.']),
    E('w057', 'meeting', 'neutral', "Как продвига'ется рабо'та?", 'Kak prodvigayetsya rabota?', 'kak pradviGAyitsa raBOta', 'İş nasıl ilerliyor?', '', ["Как продвига'ется рабо'та на объе'кте?", 'Şantiyede iş nasıl ilerliyor?']),
    E('w058', 'meeting', 'formal', "Подгото'вьте отчёт.", 'Podgotovte otchyot.', 'padgaTOF\'tye aÇOT', 'Rapor hazırlayın.', '', ["Подгото'вьте, пожа'луйста, отчёт к пя'тнице.", 'Cumaya kadar bir rapor hazırlayın, lütfen.']),
    E('w059', 'meeting', 'neutral', "Сде'лано на со'рок проце'нтов.", 'Sdelano na sorok protsentov.', 'ZDYElana na SOrak praTSENtaf', 'Yüzde kırkı tamamlandı.', '', ["Кла'дка сде'лана на со'рок проце'нтов.", 'Duvar örgüsü yüzde kırk tamamlandı.'])
  ];

  // Kiril alfabesi. group: kolay (Türkçedeki gibi) · aldatici (Latin harfe benzeyip farklı okunan) ·
  // yeni (Türkçede olmayan şekil/ses) · isaret (sesi olmayan işaretler)
  // L(büyük, küçük, grup, ses, Türkçe karşılaştırma, örnek kelime, örnek okunuş, örnek anlam)
  function L(up, low, group, sound, tr, word, say, mean) { return { up, low, group, sound, tr, word, say, mean }; }
  const alphabet = [
    L('А', 'а', 'kolay', 'a', 'Türkçe "a" gibi. Vurgusuz "о" da çoğu zaman "a" gibi okunur.', "ма'ма", 'MAma', 'anne'),
    L('Б', 'б', 'yeni', 'b', 'Türkçe "b". Kelime sonunda "p" olur: хлеб → hlyep.', "брат", 'brat', 'erkek kardeş'),
    L('В', 'в', 'aldatici', 'v', 'Latin B\'ye benzer ama "v" okunur! Sert ünsüzden önce "f" olur.', "вода'", 'vaDA', 'su'),
    L('Г', 'г', 'yeni', 'g', 'Her zaman sert "g" (gölge). "-ого/-его" eklerinde "v" okunur: его → yiVO.', "го'род", 'GOrat', 'şehir'),
    L('Д', 'д', 'yeni', 'd', 'Türkçe "d". Kelime sonunda "t" olur.', "дом", 'dom', 'ev'),
    L('Е', 'е', 'aldatici', 'ye / e', 'Kelime başında ve ünlüden sonra "ye"; ünsüzden sonra "e" ve o ünsüzü inceltir. Vurgusuzken "i"ye yaklaşır.', "нет", 'nyet', 'hayır'),
    L('Ё', 'ё', 'yeni', 'yo', '"yo" okunur ve her zaman vurguludur. Yazıda çoğu zaman noktasız "е" yazılır.', "ёлка", 'YOlka', 'çam ağacı'),
    L('Ж', 'ж', 'yeni', 'j', 'Türkçe "j" (jilet) gibi ama daha kalın. Sonra gelen "и", "ı" gibi okunur.', "журна'л", 'jurNAL', 'dergi'),
    L('З', 'з', 'yeni', 'z', 'Türkçe "z". Kelime sonunda "s" olur. 3 rakamına benzer.', "зима'", 'ziMA', 'kış'),
    L('И', 'и', 'aldatici', 'i', 'Ters N gibi görünür ama "i" okunur.', "и'мя", 'İmya', 'isim'),
    L('Й', 'й', 'yeni', 'y (kısa)', '"ay, oy" daki kısa "y". Hep ünlüden sonra gelir.', "чай", 'çay', 'çay'),
    L('К', 'к', 'kolay', 'k', 'Türkçe "k".', "ко'фе", 'KOfye', 'kahve'),
    L('Л', 'л', 'yeni', 'l', 'Kalın "l" (kalem değil, "kal" daki gibi). "ь" veya "е, и, я, ю" önünde ince "l".', "лифт", 'lift', 'asansör'),
    L('М', 'м', 'kolay', 'm', 'Türkçe "m".', "метро'", 'miTRO', 'metro'),
    L('Н', 'н', 'aldatici', 'n', 'Latin H\'ye benzer ama "n" okunur!', "нет", 'nyet', 'hayır'),
    L('О', 'о', 'kolay', 'o / a', 'Vurguluyken "o", vurgusuzken "a" okunur: молоко → malaKO.', "окно'", 'akNO', 'pencere'),
    L('П', 'п', 'yeni', 'p', 'Türkçe "p". Yunanca pi (π) gibi görünür.', "па'па", 'PApa', 'baba'),
    L('Р', 'р', 'aldatici', 'r', 'Latin P\'ye benzer ama "r" okunur! Dil ucu titrer, Türkçeden biraz daha güçlü.', "рестора'н", 'ristaRAN', 'restoran'),
    L('С', 'с', 'aldatici', 's', 'Latin C\'ye benzer ama "s" okunur!', "сок", 'sok', 'meyve suyu'),
    L('Т', 'т', 'kolay', 't', 'Türkçe "t".', "такси'", 'takSİ', 'taksi'),
    L('У', 'у', 'aldatici', 'u', 'Latin Y\'ye benzer ama "u" okunur!', "у'тро", 'Utra', 'sabah'),
    L('Ф', 'ф', 'yeni', 'f', 'Türkçe "f".', "фо'то", 'FOta', 'fotoğraf'),
    L('Х', 'х', 'aldatici', 'h (gırtlaktan)', 'Latin X\'e benzer ama hırıltılı "h" okunur (Almanca "Bach").', "хлеб", 'hlyep', 'ekmek'),
    L('Ц', 'ц', 'yeni', 'ts', '"ts" sesi (pizza). Sonra gelen "и", "ı" gibi okunur.', "центр", 'tsentr', 'merkez'),
    L('Ч', 'ч', 'yeni', 'ç', 'Türkçe "ç" (ince). 4 rakamına benzer.', "час", 'ças', 'saat'),
    L('Ш', 'ш', 'yeni', 'ş', 'Türkçe "ş" ama daha kalın. Sonra gelen "и", "ı" gibi okunur.', "шко'ла", 'ŞKOla', 'okul'),
    L('Щ', 'щ', 'yeni', 'şş (ince)', 'Uzun ve ince "ş": şşş. Ш\'nin kuyruklusu.', "борщ", 'borşş', 'pancar çorbası'),
    L('Ъ', 'ъ', 'isaret', '— (ses yok)', 'Sert işaret. Ses vermez; ünsüzle sonraki "ye/yo/yu/ya" arasında küçük bir ayrım yapar.', "подъе'зд", 'padYEST', 'apartman girişi'),
    L('Ы', 'ы', 'yeni', 'ı', 'Türkçe "ı"ya benzer ama dil daha geride. Türkçe konuşanlar için kolay sayılır!', "мы", 'mı', 'biz'),
    L('Ь', 'ь', 'isaret', '— (inceltir)', 'Yumuşatma işareti. Ses vermez; önceki ünsüzü inceltir (okunuşta \' ile gösterilir).', "соль", 'sol\'', 'tuz'),
    L('Э', 'э', 'yeni', 'e', 'Açık "e" (önceki ünsüzü inceltmez). Ters C gibi.', "э'то", 'Eta', 'bu'),
    L('Ю', 'ю', 'yeni', 'yu', '"yu" okunur.', "юг", 'yuk', 'güney'),
    L('Я', 'я', 'aldatici', 'ya', 'Ters R gibi görünür; "ya" okunur. Tek başına "ben" demektir.', "я", 'ya', 'ben')
  ];

  const byId = new Map();
  function index() {
    byId.clear();
    for (const e of expressions) byId.set(e.id, e);
  }
  index();

  function customList() {
    return (AR.store && AR.store.state) ? AR.store.state.custom : [];
  }

  function get(id) {
    if (byId.has(id)) return byId.get(id);
    return customList().find(c => c.id === id) || null;
  }

  function exists(id) { return !!get(id); }

  function all() { return expressions.concat(customList()); }

  function byCategory(cat) { return all().filter(e => e.cat === cat); }

  function category(id) { return categories.find(c => c.id === id) || { id, name: id, type: 'daily' }; }

  AR.data = { categories, levels, expressions, alphabet, get, exists, all, byCategory, category, reindex: index };
})(window.AR);
