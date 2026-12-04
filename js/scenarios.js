/* ALPER RUSSIAN — Senaryolar: gerçek hayattan kısa konuşmalar.
   Her adımda karşındaki kişi bir şey söyler (Rusça + ses), sen cevabını yazarsın.
   Birden fazla doğru cevap kabul edilir; Rusça klavye yoksa Latin harflerle de yazılabilir.
   Sonuçlar state.scenarios içinde saklanır; zorlandığın ifadeler tekrar kartlarına eklenir. */
window.AR = window.AR || {};

(function (AR) {
  'use strict';
  AR.routes = AR.routes || {};
  const ui = () => AR.ui;
  const esc = s => AR.ui.esc(s);
  const t = (s, p) => AR.t(s, p);

  // ST(karşı tarafın sözü, Türkçesi, görev, kabul edilen cevaplar, anahtar kelimeler, ipucu, açıklama)
  function ST(npc, npcTr, task, answers, keys, hint, note) { return { npc, npcTr, task, answers, keys, hint, note }; }
  function SC(id, type, title, situation, steps) { return { id, type, title, situation, steps }; }

  // Rusça kursunun senaryoları. Türkçe kursunda js/scenarios-tr.js'teki liste kullanılır (aşağıda).
  const LIST_RU = [
    // ================= GÜNLÜK HAYAT =================
    SC('s01', 'daily', 'Yeni komşuyla tanışma', 'Apartmanın girişinde yeni komşunla karşılaştın.', [
      ST("Здра'вствуйте! Как вас зову'т?", 'Merhaba! Adınız ne?', 'Adını söyle.', ["Меня' зову'т Алпе'р.", "Я Алпе'р.", "Меня' зову'т Алпе'р. О'чень прия'тно."], ['алпер'], '"Меня зовут…" kalıbını kullan.', 'Rusçada "adım …" yerine "beni … diye çağırırlar" denir: Меня зовут Алпер.'),
      ST("О'чень прия'тно! Отку'да вы?", 'Çok memnun oldum! Nerelisiniz?', 'Türkiye\'den olduğunu söyle.', ["Я из Ту'рции.", "Я из Ту'рции, из Стамбу'ла."], ['из', 'турции'], '"из" = -den.', '"из"den sonra ülke adı -ии ile biter: Турция → из Турции.'),
      ST("А кем вы рабо'таете?", 'Peki ne iş yapıyorsunuz?', 'Mimar olduğunu söyle.', ["Я архите'ктор.", "Я рабо'таю архите'ктором.", "Я архите'ктор, рабо'таю на стро'йке."], ['архитектор'], 'Mimar = архитектор.', 'Rusçada şimdiki zamanda "olmak" fiili kullanılmaz: "Я архитектор" = Ben mimarım.')
    ]),
    SC('s02', 'daily', 'Kafede sipariş', 'Bir çayhanedesin, garson masana geldi.', [
      ST("Что бу'дете зака'зывать?", 'Ne sipariş edeceksiniz?', 'Yeşil çay ve pilav iste.', ["Я бу'ду зелёный чай и плов.", "Зелёный чай и плов, пожа'луйста.", "Мне зелёный чай и плов, пожа'луйста."], ['чай', 'плов'], '"Я буду…" ile başla.', 'Siparişte en doğal kalıp "Я буду…" (… alacağım) veya "Мне…, пожалуйста".'),
      ST("Что'-нибудь ещё?", 'Başka bir şey?', 'Hayır de, teşekkür et ve hesabı iste.', ["Нет, спаси'бо. Счёт, пожа'луйста.", "Нет, спаси'бо. Мо'жно счёт?"], ['счет'], 'Hesap = счёт.', '"Счёт" okunuşu "şşot": "сч" birlikte "şş" gibi okunur.')
    ]),
    SC('s03', 'daily', 'Taksiye binmek', 'Uygulamasız bir taksiye bindin.', [
      ST("Куда' е'дем?", 'Nereye gidiyoruz?', 'Chorsu pazarına gitmek istediğini söyle.', ["На Чорсу', пожа'луйста.", "Мне ну'жно на база'р Чорсу'.", "На база'р Чорсу', пожа'луйста."], ['чорсу'], '"На …, пожалуйста."', 'Yer belirtirken "на" + yer adı yeterli.'),
      ST("Хорошо'.", 'Tamam.', 'Ne kadar tutacağını sor.', ["Ско'лько сто'ит?", "Ско'лько до Чорсу'?", "Ско'лько бу'дет сто'ить?"], ['сколько'], '"Ne kadar" = сколько.', 'Uygulamasız taksiye binmeden önce mutlaka fiyatı sor.'),
      ST("Вот база'р.", 'İşte pazar.', 'Burada durmasını iste.', ["Останови'те здесь, пожа'луйста.", "Здесь, пожа'луйста."], ['здесь'], '"Burada" = здесь.', '"Остановите" (durun) resmî/kibar emir kipidir.')
    ]),
    SC('s04', 'daily', 'Metroyu bulmak', 'Sokakta yolunu kaybettin, metroyu arıyorsun.', [
      ST('', '', 'Birine kibarca metronun nerede olduğunu sor.', ["Извини'те, где метро'?", "Извини'те, где ближа'йшая ста'нция метро'?", "Извини'те, где здесь метро'?"], ['где', 'метро'], 'Önce "Affedersiniz" de: Извините.', 'Yabancıya soru sormadan önce "Извините" demek kibarlıktır.'),
      ST("Иди'те пря'мо, пото'м нале'во.", 'Düz gidin, sonra sola.', 'Uzak olup olmadığını sor.', ["Э'то далеко'?", "Далеко'?", "Э'то далеко' отсю'да?"], ['далеко'], 'Uzak = далеко.', 'Soru cümlesinde kelime sırası değişmez; sadece ses tonu yükselir.'),
      ST("Нет, пять мину'т пешко'м.", 'Hayır, yürüyerek beş dakika.', 'Çok teşekkür et.', ["Спаси'бо большо'е!", "Большо'е спаси'бо!", "Спаси'бо!"], ['спасибо'], '', '"Спасибо большое" = çok teşekkürler.')
    ]),
    SC('s05', 'daily', 'Markette ödeme', 'Kasadasın, kasiyer fiyatı söylüyor.', [
      ST("Пятьдеся'т ты'сяч сум.", 'Elli bin sum.', 'Kartla ödeyip ödeyemeyeceğini sor.', ["Мо'жно ка'ртой?", "Мо'жно оплати'ть ка'ртой?", "Ка'ртой мо'жно?"], ['картой'], '"Можно…?" = … olabilir mi?', '"Картой" = kartla. Nakit = наличными.'),
      ST("Да, коне'чно. Паке'т ну'жен?", 'Evet, tabii. Poşet lazım mı?', 'Evet, bir poşet iste.', ["Да, оди'н паке'т, пожа'луйста.", "Да, пожа'луйста.", "Да, ну'жен."], ['да'], '', 'Kısa cevap da yeterli: "Да, пожалуйста".')
    ]),
    SC('s06', 'daily', 'Telefonda görüşme', 'Bir tedarikçiyi arıyorsun.', [
      ST("Алло'!", 'Alo!', 'Alper olduğunu söyle ve konuşmaya uygun olup olmadığını sor.', ["Алло', э'то Алпе'р. Вам удо'бно говори'ть?", "Здра'вствуйте, э'то Алпе'р. Вам удо'бно говори'ть?", "Алло', э'то Алпе'р."], ['это', 'алпер'], 'Telefonda "Это Алпер" denir.', 'Telefonda kendini "Я Алпер" değil "Это Алпер" diye tanıtırsın.'),
      ST("Извини'те, пло'хо слы'шно.", 'Affedersiniz, ses kötü geliyor.', 'Geri arayacağını söyle.', ["Я перезвоню'.", "Я вам перезвоню'.", "Хорошо', я перезвоню'."], ['перезвоню'], 'Geri aramak = перезвонить.', '"Перезвоню" = geri ararım (gelecek zaman anlamı taşır).')
    ]),
    SC('s07', 'daily', 'Arkadaşı davet etmek', 'Yeni tanıştığın bir arkadaşla buluşmak istiyorsun.', [
      ST('', '', 'Cumartesi buluşmayı teklif et (samimi).', ["Дава'й встре'тимся в суббо'ту!", "Дава'й встре'тимся в суббо'ту?", "Встре'тимся в суббо'ту?"], ['встретимся', 'субботу'], '"Давай…" = hadi …', 'Gün adıyla "в" kullanılır ve gün -у ile biter: суббота → в субботу.'),
      ST("Дава'й! Во ско'лько?", 'Olur! Saat kaçta?', 'Akşam yedide de.', ["В семь часо'в ве'чера.", "В семь ве'чера.", "В семь."], ['семь'], 'Yedi = семь.', '5 ve üstü saatlerde "часов" denir: в семь часов.')
    ]),
    SC('s08', 'daily', 'Eczanede', 'Başın ağrıyor, eczaneye girdin.', [
      ST("Здра'вствуйте! Чем могу' помо'чь?", 'Merhaba! Nasıl yardımcı olabilirim?', 'Başının ağrıdığını söyle.', ["У меня' боли'т голова'.", "Голова' боли'т."], ['болит', 'голова'], '"У меня болит…" = … ağrıyor.', 'Ağrıyan yer cümlenin öznesidir: голова болит (baş ağrıyor).'),
      ST("Вот, э'то от головно'й бо'ли.", 'Buyurun, bu baş ağrısı için.', 'Fiyatını sor.', ["Ско'лько сто'ит?", "Ско'лько с меня'?"], ['сколько'], '', '"Сколько с меня?" = Borcum ne kadar?')
    ]),
    SC('s09', 'daily', 'Acil durum', 'Sokakta biri fenalaştı.', [
      ST('', '', 'Etraftakilere ambulans çağırmalarını söyle.', ["Вы'зовите ско'рую!", "Вы'зовите ско'рую, пожа'луйста!", "Помоги'те! Вы'зовите ско'рую!"], ['скорую'], '"Скорая" = ambulans.', 'Özbekistan\'da ambulans 103, genel acil 112.'),
      ST("Что случи'лось?", 'Ne oldu?', 'Adamın fenalaştığını söyle.', ["Челове'ку пло'хо!", "Ему' пло'хо!"], ['плохо'], '"… kötü" = … плохо.', '"Мне плохо" = kendimi kötü hissediyorum; "человеку плохо" = adam fenalaştı.')
    ]),
    SC('s10', 'daily', 'Toplantıya gecikmek', 'Trafikteysin, toplantıya geç kalıyorsun.', [
      ST('', '', 'Karşı tarafa on dakika geciktiğini söyle ve özür dile.', ["Извини'те, я опа'здываю на де'сять мину'т.", "Я опа'здываю на де'сять мину'т, извини'те."], ['опаздываю', 'десять'], '"Опаздывать" = gecikmek.', 'Süre "на" ile söylenir: на десять минут.'),
      ST("Ничего' стра'шного.", 'Önemli değil.', 'Teşekkür et ve yakında orada olacağını söyle.', ["Спаси'бо! Ско'ро бу'ду.", "Спаси'бо, я ско'ро бу'ду."], ['скоро'], '"Скоро буду" = birazdan oradayım.', '')
    ]),
    SC('s11', 'daily', 'Restoranda masa', 'Arkadaşınla bir restorana girdin.', [
      ST("До'брый ве'чер!", 'İyi akşamlar!', 'İki kişilik masa olup olmadığını sor.', ["У вас есть сто'лик на двои'х?", "Сто'лик на двои'х, пожа'луйста."], ['столик', 'двоих'], '"На двоих" = iki kişilik.', '"У вас есть…?" = sizde … var mı?'),
      ST("Да, проходи'те.", 'Evet, buyurun.', 'Menü iste.', ["Меню', пожа'луйста.", "Мо'жно меню'?"], ['меню'], '', '"Меню" kelimesinin vurgusu sondadır: миню́.')
    ]),
    SC('s12', 'daily', 'Anlamadığında', 'Biri sana çok hızlı bir şey söyledi.', [
      ST("Вы не зна'ете, где здесь ближа'йший банкома'т?", 'En yakın ATM nerede biliyor musunuz?', 'Anlamadığını söyle ve yavaş konuşmasını rica et.', ["Я не понима'ю. Говори'те ме'дленнее, пожа'луйста.", "Извини'те, я не понима'ю. Мо'жно ме'дленнее?", "Повтори'те, пожа'луйста, ме'дленнее."], ['медленнее'], '"Медленнее" = daha yavaş.', 'Bu cümle hayat kurtarır: Говорите медленнее, пожалуйста.'),
      ST("Вы говори'те по-ру'сски?", 'Rusça konuşuyor musunuz?', 'Biraz konuştuğunu söyle.', ["Немно'го.", "Да, немно'го.", "Я немно'го говорю' по-ру'сски."], ['немного'], 'Biraz = немного.', '')
    ]),
    SC('s13', 'daily', 'Hafta sonu sohbeti', 'Pazartesi sabahı bir arkadaşınla karşılaştın.', [
      ST("Приве'т! Как прошли' выходны'е?", 'Selam! Hafta sonu nasıl geçti?', 'Harika geçtiğini söyle.', ["Бы'ло здо'рово!", "Отли'чно!", "Хорошо', спаси'бо!"], ['здорово'], '"Здорово" = harika.', '"Здо́рово" (vurgu başta) = harika; "здоро́во" (vurgu ortada) = samimi selam.'),
      ST("А что ты де'лал?", 'Peki ne yaptın?', 'Kulüpte set çaldığını söyle.', ["Я игра'л сет в клу'бе.", "Игра'л сет в клу'бе."], ['клубе'], '"В клубе" = kulüpte.', 'Geçmiş zaman erkek için -л ile biter: играл.')
    ]),
    SC('s14', 'daily', 'Müzik zevki', 'Bir partide yeni biriyle sohbet ediyorsun.', [
      ST("Каку'ю му'зыку ты лю'бишь?", 'Ne tür müzik seversin?', 'Elektronik müziği sevdiğini söyle.', ["Я люблю' электро'нную му'зыку.", "Электро'нную му'зыку.", "Электро'нную, осо'бенно те'хно."], ['электронную'], '', 'Sevilen şey -у ile biter: музыка → люблю музыку.'),
      ST("Пра'вда? А ты сам игра'ешь?", 'Gerçekten mi? Kendin de çalıyor musun?', 'Boş zamanlarında DJ\'lik yaptığını söyle.', ["Да, в свобо'дное вре'мя я ди-дже'й.", "Да, я ди-дже'й.", "Да, иногда' игра'ю се'ты."], ['да'], 'DJ = ди-джей.', '')
    ]),
    SC('s15', 'daily', 'Kayıp telefon', 'Telefonunu kaybettin, otel resepsiyonundasın.', [
      ST("Чем могу' помо'чь?", 'Nasıl yardımcı olabilirim?', 'Telefonunu kaybettiğini söyle.', ["Я потеря'л телефо'н.", "Я потеря'л свой телефо'н."], ['потерял', 'телефон'], '"Потерять" = kaybetmek.', 'Kadın konuşursa "потеряла" der.'),
      ST("Где вы его' потеря'ли?", 'Nerede kaybettiniz?', 'Takside kaybettiğini söyle.', ["В такси'.", "Наве'рное, в такси'."], ['такси'], '', '"Такси" kelimesi hiç değişmez: в такси.')
    ]),
    SC('s16', 'daily', 'Randevu ayarlamak', 'Bir müşteriyle görüşme günü belirliyorsun.', [
      ST("Когда' вам удо'бно?", 'Size ne zaman uygun?', 'Pazartesi saat onda de.', ["В понеде'льник в де'сять.", "В понеде'льник в де'сять часо'в."], ['понедельник', 'десять'], 'Pazartesi = понедельник.', 'Gün ve saat ikisi de "в" ile söylenir.'),
      ST("Хорошо', в понеде'льник в де'сять.", 'Tamam, pazartesi onda.', 'Anlaştık de.', ["Договори'лись!", "Хорошо', договори'лись."], ['договорились'], '"Anlaştık" = договорились.', '')
    ]),
    SC('s17', 'daily', 'Hesabı ödemek', 'Arkadaşınla yemek yediniz.', [
      ST("Ско'лько я до'лжен?", 'Ne kadar borcum var?', 'Senden olduğunu söyle.', ["Я угоща'ю!", "Ничего', я угоща'ю."], ['угощаю'], '"Угощать" = ısmarlamak.', ''),
      ST("Спаси'бо большо'е!", 'Çok teşekkürler!', '"Rica ederim" de.', ["Не за что!", "Пожа'луйста!"], ['не', 'за', 'что'], 'Üç kelime: не за что.', '"Не за что" tek nefeste okunur: "NYEzaşta".')
    ]),
    SC('s18', 'daily', 'Taşkent hakkında', 'Bir taksici sana Taşkent\'i soruyor.', [
      ST("Как вам Ташке'нт?", 'Taşkent nasıl buldunuz?', 'Çok beğendiğini söyle.', ["Мне о'чень нра'вится.", "О'чень нра'вится!", "Мне о'чень нра'вится Ташке'нт."], ['нравится'], '"Мне нравится" = hoşuma gidiyor.', 'Beğenen kişi "мне" (bana) olur: Мне нравится.'),
      ST("А пого'да?", 'Peki hava?', 'Yazın çok sıcak olduğunu söyle.', ["Ле'том о'чень жа'рко.", "Ле'том сли'шком жа'рко."], ['жарко'], 'Sıcak = жарко.', '"Летом" = yazın.')
    ]),
    SC('s19', 'daily', 'Havalimanı yolu', 'Otelde resepsiyondasın.', [
      ST('', '', 'Havalimanına nasıl gidileceğini sor.', ["Как дое'хать до аэропо'рта?", "Как добра'ться до аэропо'рта?"], ['аэропорта'], '"Доехать" = araçla varmak.', '"до" kelimesinden sonra -а eki gelir: аэропорт → до аэропорта.'),
      ST("Лу'чше на такси', мину'т два'дцать.", 'En iyisi taksiyle, yirmi dakika kadar.', 'Taksi çağırmasını rica et.', ["Вы'зовите, пожа'луйста, такси'.", "Мо'жно вы'звать такси'?"], ['такси'], '', '')
    ]),
    SC('s20', 'daily', 'Telegram\'dan yazışmak', 'Yeni tanıştığın biriyle iletişim bilgisi alıyorsun.', [
      ST('', '', 'Telegram\'ı olup olmadığını sor (samimi).', ["У тебя' есть Телегра'м?", "У тебя' есть телегра'м?"], ['телеграм'], '"У тебя есть…?" = senin … var mı?', 'Samimi konuşmada "у тебя", resmî konuşmada "у вас".'),
      ST("Есть. Запиши' мой но'мер.", 'Var. Numaramı kaydet.', 'Ona sana yazmasını söyle.', ["Напиши' мне, пожа'луйста.", "Напиши' мне в Телегра'м."], ['напиши'], 'Yaz = напиши.', '')
    ]),

    // ================= İNŞAAT =================
    SC('k01', 'work', 'Sabah şantiye turu', 'Sabah şantiyeye geldin, ustabaşıyla konuşuyorsun.', [
      ST("До'брое у'тро!", 'Günaydın!', 'Bugün ne yapacaklarını sor.', ["Что сего'дня де'лаем?", "До'брое у'тро! Что сего'дня де'лаем?"], ['сегодня', 'делаем'], '"Ne yapıyoruz" = что делаем.', ''),
      ST("Кла'дку на тре'тьем этаже'.", 'Üçüncü katta duvar örüyoruz.', 'Kaç işçi olduğunu sor.', ["Ско'лько рабо'чих?", "Ско'лько рабо'чих сего'дня?"], ['рабочих'], '', '"Сколько" sonrasında çoğul -их: рабочих.')
    ]),
    SC('k02', 'work', 'Malzeme teslimatı', 'Gazbeton tedarikçisini arıyorsun.', [
      ST("Алло', слу'шаю.", 'Alo, dinliyorum.', 'Gazbetonun ne zaman geleceğini sor.', ["Когда' привезу'т газобето'н?", "Когда' бу'дет газобето'н?"], ['когда', 'газобетон'], '"Ne zaman" = когда.', ''),
      ST("За'втра по'сле обе'да.", 'Yarın öğleden sonra.', 'Sabah dokuza kadar lazım olduğunu söyle.', ["Нам ну'жно до девяти' утра'.", "Ну'жно до девяти' утра'."], ['девяти'], '"До девяти" = dokuza kadar.', '"До" kelimesinden sonra sayı da değişir: девять → до девяти.')
    ]),
    SC('k03', 'work', 'Fiyat sormak', 'Bir malzeme deposundasın.', [
      ST('', '', 'Gazbetonun metreküp fiyatını sor.', ["Ско'лько сто'ит газобето'н за куб?", "Ско'лько сто'ит куб газобето'на?"], ['куб'], '"За куб" = metreküpü.', ''),
      ST("Семьсо'т ты'сяч.", 'Yedi yüz bin.', 'KDV dahil mi diye sor.', ["С НДС?", "С НДС и'ли без НДС?", "Цена' с НДС?"], ['ндс'], 'KDV = НДС (en-de-es).', 'Özbekistan\'da KDV %12. Teklifleri karşılaştırırken mutlaka sor.')
    ]),
    SC('k04', 'work', 'Eğri duvar', 'Yeni örülen bir duvar eğri çıkmış.', [
      ST('', '', 'Duvarın eğri olduğunu söyle ve yeniden yapılmasını iste.', ["Стена' крива'я, переде'лайте, пожа'луйста.", "Стена' крива'я. На'до переде'лать."], ['кривая'], 'Eğri = кривая.', '"Переделайте" = yeniden yapın (kibar emir).'),
      ST("Хорошо', сде'лаем.", 'Tamam, yaparız.', 'Yarın birlikte kontrol edeceğinizi söyle.', ["За'втра прове'рим вме'сте.", "Дава'йте за'втра прове'рим вме'сте."], ['проверим'], 'Kontrol edelim = проверим.', '')
    ]),
    SC('k05', 'work', 'İş güvenliği', 'Bir işçi baretsiz çalışıyor.', [
      ST('', '', 'Baretini takmasını söyle.', ["Наде'ньте ка'ску!", "Наде'нь ка'ску!"], ['каску'], 'Baret = каска.', '"Наденьте" resmî, "надень" samimi emir.'),
      ST("Да ла'дно, я бы'стро.", 'Boş ver, hemen bitiririm.', 'Bunun tehlikeli olduğunu söyle.', ["Э'то опа'сно!", "Нет, э'то опа'сно!"], ['опасно'], 'Tehlikeli = опасно.', 'Güvenlik konusunda kısa ve net ol.')
    ]),
    SC('k06', 'work', 'İş programı', 'Taşeronla iş programını konuşuyorsun.', [
      ST('', '', 'Ne zaman bitireceklerini sor.', ["Когда' зако'нчите?", "Когда' вы зако'нчите?"], ['закончите'], 'Bitirmek = закончить.', ''),
      ST("Че'рез две неде'ли.", 'İki hafta sonra.', 'Programın gerisinde olduğunuzu söyle.', ["Мы отстаём от гра'фика.", "Но мы отстаём от гра'фика."], ['графика'], '"График" = iş programı.', ''),
      ST("Что де'лать?", 'Ne yapalım?', 'Daha fazla adam gerektiğini söyle.', ["Ну'жно бо'льше люде'й.", "Нам ну'жно бо'льше рабо'чих."], ['больше'], 'Daha fazla = больше.', '')
    ]),
    SC('k07', 'work', 'Verim ve ödeme', 'Yeni bir duvar ustası ekibiyle görüşüyorsun.', [
      ST('', '', 'Günde ne kadar iş yaptıklarını sor.', ["Ско'лько вы де'лаете в день?", "Ско'лько квадра'тов в день?"], ['день'], '"Günde" = в день.', ''),
      ST("Два'дцать квадра'тов.", 'Yirmi metrekare.', 'Ödemenin iş başına mı saatlik mi olduğunu sor.', ["Опла'та сде'льная и'ли почасова'я?", "Опла'та за квадра'т и'ли за час?"], ['оплата'], 'Ödeme = оплата.', '"Сдельная" = yapılan iş miktarına göre ödeme.')
    ]),
    SC('k08', 'work', 'Sıva kurumadı', 'Boyacı ekip başı boyaya başlamak istiyor.', [
      ST("Мо'жно уже' кра'сить?", 'Artık boyayabilir miyiz?', 'Hayır de, sıvanın hâlâ nemli olduğunu söyle.', ["Нет, штукату'рка ещё сыра'я.", "Нет, ещё ра'но, штукату'рка сыра'я."], ['штукатурка', 'сырая'], 'Nemli = сырая.', ''),
      ST("А пото'м?", 'Peki sonra?', 'Önce astar yapılacağını söyle.', ["Сна'чала грунто'вка.", "Сна'чала грунто'вка, пото'м покра'ска."], ['грунтовка'], 'Astar = грунтовка.', '')
    ]),
    SC('k09', 'work', 'Seramik kontrolü', 'Banyoda seramik işini kontrol ediyorsun.', [
      ST('', '', 'Derzlerin düzgün olup olmadığını sor.', ["Швы ро'вные?", "Швы ро'вные? Прове'рьте, пожа'луйста."], ['швы'], 'Derz = шов, çoğulu швы.', ''),
      ST("Да, всё ро'вно.", 'Evet, hepsi düzgün.', 'İyi iş olduğunu söyle.', ["Хоро'шая рабо'та!", "Отли'чная рабо'та!"], ['работа'], '', 'Ekibi takdir etmek motivasyonu artırır.')
    ]),
    SC('k10', 'work', 'Haftalık toplantı', 'Şantiye toplantısını sen yönetiyorsun.', [
      ST('', '', 'İş programını görüşmeyi teklif et.', ["Дава'йте обсу'дим гра'фик.", "Дава'йте обсу'дим гра'фик рабо'т."], ['обсудим'], '"Обсудим" = görüşelim.', ''),
      ST("Кла'дка сде'лана на со'рок проце'нтов.", 'Duvar örgüsü yüzde kırk tamamlandı.', 'Cumaya kadar rapor hazırlamasını iste.', ["Подгото'вьте отчёт к пя'тнице.", "Подгото'вьте, пожа'луйста, отчёт к пя'тнице."], ['отчет', 'пятнице'], '"К пятнице" = cumaya kadar.', '')
    ]),
    SC('k11', 'work', 'Çatlak bildirimi', 'Bir duvarda çatlak gördün.', [
      ST('', '', 'Duvarda çatlak olduğunu söyle.', ["На стене' тре'щина.", "Здесь тре'щина."], ['трещина'], 'Çatlak = трещина.', ''),
      ST("Где?", 'Nerede?', '"İşte burada" de.', ["Вот здесь.", "Здесь."], ['здесь'], '', '')
    ]),
    SC('k12', 'work', 'Keşif istemek', 'Taşeronla teklif aşamasındasın.', [
      ST('', '', 'Keşif (maliyet hesabı) göndermesini iste.', ["Пришли'те, пожа'луйста, сме'ту.", "Пришли'те сме'ту, пожа'луйста."], ['смету'], 'Keşif = смета.', '"Смета" → "смету" (gönderilen şey -у eki alır).'),
      ST("По каки'м рабо'там?", 'Hangi işler için?', 'İnce işler (finishing) için de.', ["По отде'лке.", "По отде'лочным рабо'там."], ['отделке'], 'İnce işler = отделка.', '')
    ]),
    SC('k13', 'work', 'Banyoda alçıpan', 'Alçıpan ustası soru soruyor.', [
      ST("Како'й гипсокарто'н в ва'нную?", 'Banyoya hangi alçıpan?', 'Sadece suya dayanıklı olanın kullanılacağını söyle.', ["То'лько влагосто'йкий.", "Влагосто'йкий гипсокарто'н."], ['влагостойкий'], 'Suya dayanıklı = влагостойкий.', 'Islak hacimlerde yeşil (влагостойкий) alçıpan kullanılır.')
    ])
  ];
  const TR = AR.courseData && AR.courseData.tr && AR.courseData.tr.scenarios;
  const LIST = (AR.course.id === 'tr' && TR && TR.length) ? TR : LIST_RU;

  // ---------- Değerlendirme ----------
  const TL = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
  const VOW = 'аеиоуыэюяьъ';
  // Normalleştirilmiş Kiril metni Latin harfe çevirir (uygulamadaki Latin yazılış kurallarıyla).
  function translit(s) {
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i], prev = i ? s[i - 1] : ' ';
      if (ch === 'е') out += (prev === ' ' || VOW.includes(prev)) ? 'ye' : 'e';
      else out += ch in TL ? TL[ch] : ch;
    }
    return out;
  }
  // Normalleştirme kursa göre (course.js)
  function norm(s) { return AR.course.norm(s); }
  // Latin yazımda y/i, kh/h gibi farkları tolere et
  function softLat(s) { return s.replace(/kh/g, 'h').replace(/yy\b/g, 'y').replace(/iy\b/g, 'y').replace(/j/g, 'zh'); }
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

  function evaluate(step, input) {
    let a = norm(input);
    if (!a) return { res: 'bad', score: 0, best: step.answers[0] };
    // Rusça kursunda Latin harfle yazılan cevap Kiril cevaplarla karşılaştırılır.
    // Türkçe kursunda özel harfler katlanır (ş = s, ı = i …).
    const tr = AR.course.id === 'tr';
    const latin = !tr && !/[а-я]/.test(a);
    const conv = s => tr ? AR.course.fold(norm(s)) : latin ? softLat(translit(norm(s))) : norm(s);
    if (latin) a = softLat(a);
    if (tr) a = AR.course.fold(a);
    let best = step.answers[0], score = -1;
    for (const ans of step.answers) { const s = sim(a, conv(ans)); if (s > score) { score = s; best = ans; } }
    if (score >= 0.9) return { res: 'good', score, best };
    if (score >= 0.72) return { res: 'mid', score, best };
    // Anahtar kelimelerin hepsi varsa: anlaşılır ama tam doğal değil
    const words = a.split(' ');
    const hasAll = step.keys.length && step.keys.every(k => { const kk = conv(k); return words.some(w => sim(w, kk) >= 0.8); });
    return { res: hasAll ? 'mid' : 'bad', score, best, keysOnly: hasAll };
  }

  // Cevapta geçen hazır ifadeler (zorlanınca tekrar kartlarına eklenir)
  function relatedIds(step) {
    if (step._rel) return step._rel;
    const target = ' ' + step.answers.map(norm).join(' | ') + ' ';
    step._rel = AR.data.expressions.filter(e => {
      const n = norm(e.ru);
      return n.length >= 5 && target.includes(' ' + n + ' ');
    }).map(e => e.id);
    return step._rel;
  }

  function get(id) { return LIST.find(s => s.id === id); }
  AR.scenarios = { list: LIST, get, evaluate, translit, relatedIds };

  // ---------- LİSTE EKRANI ----------
  // İnşaat konuları müfredatın 4. fazında (Gün 46) başlar; öncesinde inşaat senaryoları "ileri" sayılır.
  const WORK_FROM_DAY = 46;
  function workEarly() { return AR.store.state.curriculum.day < WORK_FROM_DAY; }

  function item(sc) {
    const r = AR.store.state.scenarios[sc.id];
    const chip = r ? '<span class="chip' + (r.bestScore >= 80 ? ' good' : '') + '">' + AR.pct(r.bestScore) + '</span>'
      : (sc.type === 'work' && workEarly() ? '<span class="chip informal">' + t('İleri') + '</span>' : '<span class="chip">' + t('Yeni') + '</span>');
    return '<a class="list-item" href="#/scenario/' + sc.id + '"><div class="grow"><div class="title">' + esc(sc.title) + '</div>' +
      '<div class="sub">' + esc(sc.situation) + '</div></div>' + chip + '</a>';
  }

  AR.routes.scenarios = {
    get title() { return t('Senaryolar'); }, tab: 'scenarios', isTab: true,
    render(view) {
      const res = AR.store.state.scenarios;
      const done = LIST.filter(s => res[s.id]).length;
      // Öneri: programdaki faza uygun, henüz denenmemiş ilk senaryo; hepsi denendiyse en düşük puanlı.
      const prefType = workEarly() ? 'daily' : 'work';
      const next = LIST.find(s => !res[s.id] && s.type === prefType) || LIST.find(s => !res[s.id]) ||
        LIST.slice().sort((a, b) => res[a.id].bestScore - res[b.id].bestScore)[0];
      let h = '<div class="card accent stack"><div class="step-head"><span>' + t('{a} / {b} senaryo denendi', { a: done, b: LIST.length }) + '</span></div>' +
        '<div class="progress" style="height:4px"><i style="width:' + Math.round(done / LIST.length * 100) + '%"></i></div>' +
        '<div class="muted small">' + t('Karşındaki kişinin sözünü dinle, cevabını yaz. Birden fazla doğru cevap kabul edilir; Rusça klavye yoksa Latin harfle yazabilirsin.') + '</div>' +
        '<a class="btn primary block" href="#/scenario/' + next.id + '">' + t('Önerilen:') + ' ' + esc(next.title) + '</a></div>';
      h += '<div class="section-title">' + t('Günlük hayat') + '</div><div class="list">' + LIST.filter(s => s.type === 'daily').map(item).join('') + '</div>';
      h += '<div class="section-title">' + t('İnşaat ve şantiye') + '</div>' +
        (workEarly() ? '<p class="faint small" style="margin:0 0 8px">' + t('İnşaat kelimeleri programda Gün {n}\'da başlar. Önceden denemek serbest; zorlandığın ifadeler tekrar kartlarına eklenir.', { n: WORK_FROM_DAY }) + '</p>' : '') +
        '<div class="list">' + LIST.filter(s => s.type === 'work').map(item).join('') + '</div>';
      view.innerHTML = h;
    }
  };

  // ---------- OYNATMA EKRANI ----------
  let play = null;   // { id, i, results:[{input,res,best}], saved }

  function finish(sc) {
    const pts = play.results.reduce((t, r) => t + (r.res === 'good' ? 1 : r.res === 'mid' ? 0.5 : 0), 0);
    const score = Math.round(pts / sc.steps.length * 100);
    if (!play.saved) {
      play.saved = true;
      AR.store.update(st => {
        const r = st.scenarios[sc.id] || { attempts: 0, bestScore: 0, lastScore: 0, lastDate: null };
        r.attempts += 1; r.lastScore = score; r.bestScore = Math.max(r.bestScore, score); r.lastDate = AR.date.today();
        st.scenarios[sc.id] = r;
      });
    }
    return score;
  }

  AR.routes.scenario = {
    title: id => (get(id) || { title: t('Senaryo') }).title, tab: 'scenarios', study: true,
    render(view, id) {
      const sc = get(id);
      if (!sc) { view.innerHTML = '<div class="empty">' + t('Senaryo bulunamadı.') + '</div><a class="btn block" href="#/scenarios">' + t('Senaryolara dön') + '</a>'; return; }
      if (!play || play.id !== id) play = { id, i: -1, results: [], saved: false };

      // Giriş
      if (play.i < 0) {
        const r = AR.store.state.scenarios[id];
        view.innerHTML = '<div class="card accent stack"><div class="chip">' + (sc.type === 'work' ? t('İnşaat') : t('Günlük hayat')) + '</div><h2>' + esc(sc.title) + '</h2>' +
          '<div>' + esc(sc.situation) + '</div><div class="muted small">' + t('{n} adım', { n: sc.steps.length }) + (r ? ' · ' + t('en iyi sonucun %{a} ({n} deneme)', { a: r.bestScore, n: r.attempts }) : '') + '</div>' +
          '<button class="btn primary block" id="go">' + t('Başla') + '</button></div>';
        view.querySelector('#go').addEventListener('click', () => { play.i = 0; AR.app.render(); });
        return;
      }

      // Sonuç
      if (play.i >= sc.steps.length) {
        const score = finish(sc);
        let h = '<div class="card accent stack"><h2>' + t('Sonuç:') + ' ' + AR.pct(score) + '</h2><div class="muted small">' +
          (score >= 80 ? t('Çok iyi! Bu konuşmayı gerçek hayatta rahatça yapabilirsin.') : score >= 50 ? t('İyi gidiyor. Bir kez daha denersen sağlamlaşır.') : t('Zorlandığın ifadeler tekrar kartlarına eklendi. Birkaç gün sonra tekrar dene.')) + '</div>';
        h += '<div class="list">' + sc.steps.map((st, k) => {
          const r = play.results[k];
          const c = r.res === 'good' ? 'good' : r.res === 'mid' ? 'informal' : 'slang';
          return '<div class="list-item"><div class="grow"><div class="sub">' + esc(st.task) + '</div><div class="title" lang="' + AR.course.target + '">' + esc(ui().stress(st.answers[0])) + '</div></div><span class="chip ' + c + '">' + (r.res === 'good' ? t('Doğru') : r.res === 'mid' ? t('Yakın') : t('Tekrar')) + '</span></div>';
        }).join('') + '</div></div>';
        h += '<button class="btn primary block" style="margin-top:12px" id="again">' + t('Tekrar dene') + '</button>';
        const idx = LIST.indexOf(sc);
        if (LIST[idx + 1]) h += '<a class="btn block" style="margin-top:8px" href="#/scenario/' + LIST[idx + 1].id + '">' + t('Sonraki:') + ' ' + esc(LIST[idx + 1].title) + '</a>';
        h += '<a class="btn ghost block" style="margin-top:8px" href="#/scenarios">' + t('Senaryo listesi') + '</a>';
        view.innerHTML = h;
        view.querySelector('#again').addEventListener('click', () => { play = { id, i: 0, results: [], saved: false }; AR.app.render(); });
        return;
      }

      // Adım
      const st = sc.steps[play.i];
      const done = play.results[play.i];
      let h = '<div class="step-head"><span>' + t('Adım {a}/{b}', { a: play.i + 1, b: sc.steps.length }) + '</span><span>' + esc(sc.title) + '</span></div>';
      h += '<div class="progress" style="height:4px;margin-bottom:12px"><i style="width:' + Math.round(play.i / sc.steps.length * 100) + '%"></i></div>';
      h += '<div class="card stack">';
      if (st.npc) {
        h += '<div class="muted small">' + t('Karşındaki kişi:') + '</div><div class="ru" lang="' + AR.course.target + '" style="font-size:22px">' + esc(ui().stress(st.npc)) + '</div>' + ui().audioButtons(st.npc) +
          '<div class="tl-block" hidden><div class="muted small">' + esc(st.npcTr) + '</div></div><button class="btn ghost small" data-tl-toggle>' + t('Türkçesini göster') + '</button>';
      }
      h += '<div class="meaning">' + t('Görev:') + ' ' + esc(st.task) + '</div>';
      if (!done) {
        h += '<label class="field"><span>' + t('Cevabın (Rusça)') + '</span><input type="text" class="answer-input" id="ans" lang="' + AR.course.target + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></label>';
        h += '<button class="btn primary block" id="checkBtn">' + t('Kontrol et') + '</button>';
        h += '<button class="btn ghost block" id="hintBtn">' + t('İpucu') + '</button><div id="hint"></div>';
        h += '<button class="btn ghost block" id="showBtn">' + t('Örnek cevabı göster') + '</button>';
      } else {
        const lbl = done.res === 'good' ? t('Doğru!') : done.res === 'mid' ? (done.keysOnly ? t('Anlaşılır, ama daha doğal hali şöyle:') : t('Neredeyse doğru, küçük bir fark var:')) : (done.input ? t('Bu sefer olmadı. Örnek cevap:') : t('Örnek cevap:'));
        h += '<div class="feedback ' + done.res + '"><b>' + lbl + '</b>' +
          '<div class="ru" lang="' + AR.course.target + '" style="margin-top:6px">' + esc(ui().stress(done.best)) + '</div>' +
          (done.input ? '<div class="small muted" style="margin-top:4px">' + t('Senin cevabın:') + ' ' + esc(done.input) + '</div>' : '') +
          (st.note ? '<div class="note small">' + esc(st.note) + '</div>' : '') + '</div>';
        const others = st.answers.filter(x => x !== done.best);
        if (others.length) h += '<div class="small muted">' + t('Şöyle de diyebilirsin:') + '</div><div>' + others.map(x => '<div class="ru small" lang="' + AR.course.target + '">' + esc(ui().stress(x)) + '</div>').join('') + '</div>';
        h += ui().audioButtons(done.best);
        h += '<button class="btn primary block" id="nextBtn">' + (play.i + 1 < sc.steps.length ? t('Devam') : t('Sonucu gör')) + '</button>';
      }
      h += '</div>';
      view.innerHTML = h;
      if (st.npc && !done && AR.audio.status().ok) AR.audio.speak(ui().plain(st.npc));

      const submit = input => {
        const r = input ? evaluate(st, input) : { res: 'bad', best: st.answers[0] };
        play.results[play.i] = { input, res: r.res, best: r.best, keysOnly: !!r.keysOnly };
        const d = AR.store.day(AR.date.today());
        d.answered += 1; if (r.res !== 'bad') d.correct += 1;
        if (r.res === 'bad') relatedIds(st).forEach(eid => AR.review.grade(eid, 'hard'));
        AR.store.save();
        AR.app.updateBadge();
        AR.app.render();
      };
      const inp = view.querySelector('#ans');
      if (inp) {
        inp.focus();
        inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && inp.value.trim()) submit(inp.value); });
        view.querySelector('#checkBtn').addEventListener('click', () => { if (inp.value.trim()) submit(inp.value); else AR.ui.toast(t('Önce bir cevap yaz veya "Örnek cevabı göster"e dokun.')); });
        view.querySelector('#showBtn').addEventListener('click', () => submit(''));
        view.querySelector('#hintBtn').addEventListener('click', ev => {
          const first = ui().plain(st.answers[0]).split(/\s+/).slice(0, 2).join(' ');
          view.querySelector('#hint').innerHTML = '<div class="feedback mid small">' + (st.hint ? esc(st.hint) + '<br>' : '') + t('Başlangıç:') + ' <b lang="' + AR.course.target + '">' + esc(first) + '…</b></div>';
          ev.currentTarget.remove();
        });
      }
      const nb = view.querySelector('#nextBtn');
      if (nb) nb.addEventListener('click', () => { play.i += 1; AR.app.render(); });
    }
  };
})(window.AR);
