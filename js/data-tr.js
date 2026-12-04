/* ALPER RUSSIAN — Türkçe kursu verisi (Rusça konuşanlar için)
   Bu dosya yalnız "tr" kursundaki profillerde kullanılır; course.js iç biçime çevirir.

   İfade alanları:
     id    'tg001' gibi (ru kursundaki kimliklerle çakışmasın diye "t" ile başlar)
     cat   kategori (data.js'teki kategoriler: greet, polite, num, … site, crew …)
     level formal | neutral | informal | slang
     tr    Türkçe ifade (öğrenilen)            ru   Rusça anlam
     say   Kiril harflerle okunuş; vurgulu ünlüden sonra ' (ör. мэрхаба'). Vurgusundan emin olunmayan
           kelimede (alıntı kelimeler, akrabalık adları) işaret konmaz.
     use   Rusça kullanım notu                  ex   [Türkçe örnek, Rusça çevirisi]
     alt   (isteğe bağlı) kabul edilen başka Türkçe cevaplar

   Okunuş kuralları: Türkçe e → э (ünsüzü yumuşatmaz), ı → ы, ö → ё, ü → ю, c → дж, ş → ш, ç → ч,
   ğ → önceki ünlüyü uzatır (dağ → даа), h → х, o vurgusuzken de "о" okunur.
   NOT: Yayından önce Türkçe ve Rusçayı iyi bilen biri okumalı. */
window.AR = window.AR || {};
AR.courseData = AR.courseData || {};

(function () {
  'use strict';

  function E(id, cat, level, tr, say, ru, use, ex, alt) { return { id, cat, level, tr, say, ru, use, ex, alt }; }

  const expressions = [
    // ---------- Selamlaşma ve tanışma / Приветствие и знакомство ----------
    E('tg001', 'greet', 'neutral', 'Merhaba!', "мэрхаба'", 'Здравствуйте! / Привет!', 'Универсальное приветствие: подходит почти везде — и коллегам, и в магазине.', ['Merhaba! Nasılsın?', 'Привет! Как дела?']),
    E('tg002', 'greet', 'informal', 'Selam!', "сэла'м", 'Привет!', 'Неформально: друзьям и ровесникам.', ['Selam, ne haber?', 'Привет, что нового?']),
    E('tg003', 'greet', 'neutral', 'Günaydın!', "гюнайды'н", 'Доброе утро!', 'Утром, примерно до 11–12 часов.', ['Günaydın! Kahvaltı hazır.', 'Доброе утро! Завтрак готов.']),
    E('tg004', 'greet', 'neutral', 'İyi günler!', "ийи' гюнлэ'р", 'Добрый день! / Всего доброго!', 'Днём — и при встрече, и при прощании.', ['İyi günler, size nasıl yardımcı olabilirim?', 'Добрый день, чем могу помочь?']),
    E('tg005', 'greet', 'neutral', 'İyi akşamlar!', "ийи' акшамла'р", 'Добрый вечер!', 'Вечером — при встрече и при прощании.', ['İyi akşamlar, hoş geldiniz.', 'Добрый вечер, добро пожаловать.']),
    E('tg006', 'greet', 'formal', 'Nasılsınız?', "на'сылсыныз", 'Как вы поживаете?', 'Вежливо, на «вы». Другу: «Nasılsın?»', ['Merhaba, nasılsınız?', 'Здравствуйте, как вы?']),
    E('tg007', 'greet', 'neutral', 'İyiyim, teşekkürler.', "ийи'йим, тэшэккюрлэ'р", 'Хорошо, спасибо.', 'Обычный ответ на «Nasılsın?».', ['İyiyim, teşekkürler. Siz nasılsınız?', 'Хорошо, спасибо. А вы как?'], ['İyiyim, teşekkür ederim.']),
    E('tg008', 'greet', 'neutral', 'Benim adım Alper.', "бэ'ним ады'м алпэ'р", 'Меня зовут Алпер.', 'Вместо «Alper» скажите своё имя.', ['Merhaba, benim adım Alper. Ben mimarım.', 'Здравствуйте, меня зовут Алпер. Я архитектор.'], ['Adım Alper.']),
    E('tg009', 'greet', 'neutral', 'Memnun oldum.', "мэмну'н олду'м", 'Очень приятно.', 'Говорят при знакомстве. Ответ: «Ben de memnun oldum.»', ['Memnun oldum, Alper Bey.', 'Очень приятно, господин Алпер.']),
    E('tg010', 'greet', 'neutral', 'Görüşürüz!', "гёрюшюрю'з", 'Увидимся!', 'Самое обычное прощание.', ['Yarın görüşürüz!', 'Увидимся завтра!']),
    E('tg011', 'greet', 'neutral', 'Hoşça kal!', "хо'шча кал", 'Пока! / Счастливо!', 'Говорит тот, кто уходит. Оставшийся отвечает «Güle güle!».', ['Hoşça kal, yarın görüşürüz.', 'Пока, увидимся завтра.']),
    E('tg012', 'greet', 'neutral', 'Güle güle!', "гюлэ' гюлэ'", 'Счастливо! / Пока!', 'Говорит тот, кто остаётся, — в ответ на «Hoşça kal!».', ['— Hoşça kal! — Güle güle!', '— Пока! — Счастливо!']),
    E('tg013', 'greet', 'neutral', 'Hoş geldiniz!', 'хош гэлдиниз', 'Добро пожаловать!', 'Говорят гостю. Гость отвечает: «Hoş bulduk!».', ['Hoş geldiniz, buyurun içeri.', 'Добро пожаловать, проходите.']),
    E('tg014', 'greet', 'neutral', 'Ben de memnun oldum.', "бэн дэ мэмну'н олду'м", 'Мне тоже очень приятно.', 'Ответ на «Memnun oldum».', ['— Memnun oldum. — Ben de memnun oldum.', '— Очень приятно. — Мне тоже.']),

    // ---------- Rica ve nezaket / Просьбы и вежливость ----------
    E('tp001', 'polite', 'neutral', 'Lütfen.', "лю'тфэн", 'Пожалуйста (просьба).', 'Только для просьбы. Когда что-то подаёте — «Buyurun».', ['Bir çay, lütfen.', 'Один чай, пожалуйста.']),
    E('tp002', 'polite', 'neutral', 'Teşekkür ederim.', "тэшэккю'р эдэ'рим", 'Спасибо.', 'Стандартная вежливая форма. Короче: «Teşekkürler».', ['Yardımınız için teşekkür ederim.', 'Спасибо за вашу помощь.'], ['Teşekkürler.', 'Sağ olun.']),
    E('tp003', 'polite', 'informal', 'Sağ ol!', 'саа ол', 'Спасибо!', 'Разговорно, очень часто. На «вы»: «Sağ olun».', ['— Buyur, çayın. — Sağ ol!', '— Держи, твой чай. — Спасибо!'], ['Sağ olun!']),
    E('tp004', 'polite', 'neutral', 'Rica ederim.', "риджа' эдэ'рим", 'Не за что. / Пожалуйста (в ответ).', 'Ответ на «спасибо».', ['— Teşekkürler! — Rica ederim.', '— Спасибо! — Не за что.']),
    E('tp005', 'polite', 'neutral', 'Buyurun.', 'буюрун', 'Пожалуйста (вот, держите / проходите / слушаю вас).', 'Когда что-то подаёте, приглашаете войти или готовы выслушать.', ['Buyurun, menü.', 'Пожалуйста, вот меню.']),
    E('tp006', 'polite', 'neutral', 'Özür dilerim.', "ёзю'р дилэ'рим", 'Извините. / Простите.', 'Настоящее извинение за ошибку.', ['Özür dilerim, geç kaldım.', 'Извините, я опоздал.']),
    E('tp007', 'polite', 'neutral', 'Pardon.', 'пардон', 'Простите (пропустите / минутку).', 'Чтобы пройти, привлечь внимание или за мелкую неловкость.', ['Pardon, geçebilir miyim?', 'Простите, можно пройти?']),
    E('tp008', 'polite', 'formal', 'Affedersiniz.', "аффэдэ'рсиниз", 'Извините (обращение к незнакомому).', 'Чтобы вежливо обратиться к незнакомому человеку.', ['Affedersiniz, metro nerede?', 'Извините, где метро?']),
    E('tp009', 'polite', 'neutral', 'Önemli değil.', "ёнэмли' дэ'иль", 'Ничего страшного.', 'Ответ на извинение.', ['— Özür dilerim! — Önemli değil.', '— Извините! — Ничего страшного.']),
    E('tp010', 'polite', 'neutral', 'Bir dakika, lütfen.', "бир дакика, лю'тфэн", 'Минутку, пожалуйста.', '', ['Bir dakika lütfen, hemen geliyorum.', 'Минутку, пожалуйста, сейчас подойду.']),
    E('tp011', 'polite', 'formal', 'Yardım edebilir misiniz?', 'ярдым эдэбилир мисиниз', 'Вы не могли бы помочь?', 'Вежливая просьба. Частица вопроса «mi / mı / mu / mü» пишется отдельно.', ['Affedersiniz, bana yardım edebilir misiniz?', 'Извините, вы не могли бы мне помочь?']),
    E('tp012', 'polite', 'neutral', 'Kolay gelsin!', 'колай гэлсин', 'Лёгкой работы! / Бог в помощь!', 'Говорят работающим людям — очень пригодится на стройке и в магазине.', ['Kolay gelsin, usta!', 'Бог в помощь, мастер!']),
    E('tp013', 'polite', 'neutral', 'Afiyet olsun!', 'афийэт олсун', 'Приятного аппетита!', '', ['Yemek hazır, afiyet olsun!', 'Еда готова, приятного аппетита!']),

    // ---------- Sayılar ve fiyatlar / Числа и цены ----------
    E('tn001', 'num', 'neutral', 'bir, iki, üç', "бир, ики', юч", 'один, два, три', '', ['Bir, iki, üç — başla!', 'Раз, два, три — начинай!']),
    E('tn002', 'num', 'neutral', 'dört, beş, altı', "дёрт, бэш, алты'", 'четыре, пять, шесть', '', ['Beş dakika bekleyin.', 'Подождите пять минут.']),
    E('tn003', 'num', 'neutral', 'yedi, sekiz, dokuz, on', "йэди', сэки'з, доку'з, он", 'семь, восемь, девять, десять', '', ['Saat sekizde buluşalım.', 'Встретимся в восемь.']),
    E('tn004', 'num', 'neutral', 'yirmi, otuz, kırk, elli', "йирми', оту'з, кырк, элли'", 'двадцать, тридцать, сорок, пятьдесят', 'Дальше: altmış (60), yetmiş (70), seksen (80), doksan (90).', ['Kırk yaşındayım.', 'Мне сорок лет.']),
    E('tn005', 'num', 'neutral', 'yüz, bin', 'юз, бин', 'сто, тысяча', 'Без «bir»: 100 — yüz, 1000 — bin. Но 1 000 000 — bir milyon.', ['Bin metrekare.', 'Тысяча квадратных метров.']),
    E('tn006', 'num', 'informal', 'Kaç para?', 'кач пара', 'Сколько стоит?', 'Разговорно. Нейтрально: «Ne kadar?»', ['Bu ekmek kaç para?', 'Сколько стоит этот хлеб?'], ['Ne kadar?']),
    E('tn007', 'num', 'neutral', 'Ne kadar?', 'нэ кадар', 'Сколько? (стоит / нужно)', '', ['Bu ceket ne kadar?', 'Сколько стоит эта куртка?'], ['Kaç para?']),
    E('tn008', 'num', 'neutral', 'Çok pahalı.', 'чок пахалы', 'Очень дорого.', '', ['Bu fiyat çok pahalı.', 'Эта цена очень высокая.']),
    E('tn009', 'num', 'neutral', 'Ucuz', "уджу'з", 'Дёшево / дешёвый', '', ['Burada meyve ucuz.', 'Здесь фрукты дешёвые.']),
    E('tn010', 'num', 'neutral', 'İndirim var mı?', 'индирим вар мы', 'Есть скидка?', '', ['İki tane alırsam indirim var mı?', 'Если возьму две штуки, будет скидка?']),
    E('tn011', 'num', 'neutral', 'Kaç tane?', 'кач танэ', 'Сколько штук?', '', ['Kaç tane istiyorsunuz?', 'Сколько штук вы хотите?']),
    E('tn012', 'num', 'neutral', 'Yarım', 'ярым', 'Половина / пол-', 'Yarım saat — полчаса, yarım kilo — полкило. «Полтора» — bir buçuk.', ['Yarım kilo peynir, lütfen.', 'Полкило сыра, пожалуйста.']),

    // ---------- Günlük konuşma / Повседневный разговор ----------
    E('tc001', 'convo', 'neutral', 'Anlamadım.', "анла'мадым", 'Я не понял(а).', 'Ударение перед отрицанием «-ma-».', ['Özür dilerim, anlamadım.', 'Извините, я не понял.']),
    E('tc002', 'convo', 'formal', 'Tekrar eder misiniz?', 'тэкрар эдэр мисиниз', 'Повторите, пожалуйста?', '', ['Anlamadım, tekrar eder misiniz?', 'Я не понял, повторите, пожалуйста?'], ['Tekrar söyler misiniz?']),
    E('tc003', 'convo', 'formal', 'Daha yavaş konuşur musunuz?', 'даха яваш конушур мусунуз', 'Говорите, пожалуйста, медленнее.', '', ['Türkçem iyi değil, daha yavaş konuşur musunuz?', 'Мой турецкий слабый, говорите помедленнее, пожалуйста.']),
    E('tc004', 'convo', 'neutral', 'Biraz Türkçe konuşuyorum.', 'бираз тюркчэ конушуйорум', 'Я немного говорю по-турецки.', '', ['Biraz Türkçe konuşuyorum, öğreniyorum.', 'Я немного говорю по-турецки, учу.']),
    E('tc005', 'convo', 'neutral', 'Rusça biliyor musunuz?', 'русча билийор мусунуз', 'Вы знаете русский?', '', ['Affedersiniz, Rusça biliyor musunuz?', 'Извините, вы знаете русский?'], ['Rusça konuşuyor musunuz?']),
    E('tc006', 'convo', 'neutral', 'Evet.', 'эвэт', 'Да.', '', ['— Çay ister misin? — Evet, lütfen.', '— Хочешь чаю? — Да, пожалуйста.']),
    E('tc007', 'convo', 'neutral', 'Hayır.', "ха'йыр", 'Нет.', '', ['— Şeker? — Hayır, teşekkürler.', '— Сахар? — Нет, спасибо.']),
    E('tc008', 'convo', 'neutral', 'Tamam.', 'тамам', 'Хорошо. / Ладно. / Окей.', 'Очень частое слово: согласие или «понял».', ['Tamam, yarın görüşürüz.', 'Хорошо, увидимся завтра.']),
    E('tc009', 'convo', 'neutral', 'Anladım.', "анлады'м", 'Понял(а).', '', ['Tamam, anladım.', 'Хорошо, понял.']),
    E('tc010', 'convo', 'neutral', 'Bilmiyorum.', "би'лмийорум", 'Не знаю.', 'Ударение перед отрицанием «-mi-».', ['Bilmiyorum, bir sorayım.', 'Не знаю, сейчас спрошу.']),
    E('tc011', 'convo', 'neutral', 'Ne demek?', 'нэ дэмэк', 'Что это значит?', 'Спросить значение слова: «… ne demek?»', ['«Usta» ne demek?', 'Что значит «usta»?']),
    E('tc012', 'convo', 'neutral', 'Bunun Türkçesi ne?', 'бунун тюркчэси нэ', 'Как это по-турецки?', 'Можно показать на предмет.', ['Bunun Türkçesi ne? Kalem mi?', 'Как это по-турецки? «Kalem»?']),
    E('tc013', 'convo', 'slang', 'Aynen!', 'айнэн', 'Точно! / Именно!', 'Разговорное согласие среди друзей и молодёжи.', ['— Hava çok sıcak. — Aynen!', '— Очень жарко. — Точно!']),
    E('tc014', 'convo', 'neutral', 'Sanırım.', 'санырым', 'Наверное. / Кажется.', '', ['Sanırım yarın yağmur yağacak.', 'Кажется, завтра будет дождь.']),
    E('tc015', 'convo', 'neutral', 'Belki.', 'бэлки', 'Может быть.', '', ['Belki akşam gelirim.', 'Может быть, приду вечером.']),
    E('tc016', 'convo', 'formal', 'Haklısınız.', 'хаклысыныз', 'Вы правы.', 'На «ты»: «Haklısın».', ['Haklısınız, hata bizde.', 'Вы правы, ошибка с нашей стороны.'], ['Haklısın.']),

    // ---------- Soru sorma / Вопросы ----------
    E('ta001', 'ask', 'neutral', 'Ne?', 'нэ', 'Что?', '', ['Ne istiyorsun?', 'Что ты хочешь?']),
    E('ta002', 'ask', 'neutral', 'Nerede?', "нэ'рэдэ", 'Где?', 'В вопросительных словах ударение обычно на первом слоге.', ['Tuvalet nerede?', 'Где туалет?']),
    E('ta003', 'ask', 'neutral', 'Ne zaman?', 'нэ заман', 'Когда?', '', ['Toplantı ne zaman?', 'Когда совещание?']),
    E('ta004', 'ask', 'neutral', 'Neden?', "нэ'дэн", 'Почему?', 'Разговорно также «Niye?».', ['Neden geç kaldın?', 'Почему ты опоздал?'], ['Niye?', 'Niçin?']),
    E('ta005', 'ask', 'neutral', 'Kim?', 'ким', 'Кто?', '', ['Bu kim?', 'Кто это?']),
    E('ta006', 'ask', 'neutral', 'Hangisi?', "ха'нгиси", 'Который? / Какой из них?', '', ['Hangisi daha iyi?', 'Какой лучше?']),
    E('ta007', 'ask', 'neutral', 'Nasıl?', "на'сыл", 'Как?', '', ['Bu nasıl çalışıyor?', 'Как это работает?']),
    E('ta008', 'ask', 'neutral', 'Bu ne?', 'бу нэ', 'Что это?', '', ['Bu ne? Çok güzel kokuyor.', 'Что это? Очень вкусно пахнет.']),
    E('ta009', 'ask', 'neutral', 'Saat kaç?', 'саат кач', 'Который час?', '', ['Affedersiniz, saat kaç?', 'Извините, который час?']),
    E('ta010', 'ask', 'formal', 'Nerelisiniz?', 'нэрэлисиниз', 'Откуда вы (родом)?', 'На «ты»: «Nerelisin?»', ['— Nerelisiniz? — Rusyalıyım.', '— Откуда вы? — Я из России.'], ['Nerelisin?']),
    E('ta011', 'ask', 'neutral', 'Burada Wi-Fi var mı?', 'бурада вай-фай вар мы', 'Здесь есть Wi-Fi?', '«… var mı?» — «есть ли …?». Очень удобная конструкция.', ['Şifre ne? Burada Wi-Fi var mı?', 'Какой пароль? Здесь есть Wi-Fi?']),

    // ---------- Acil durum ve yardım / Срочная помощь ----------
    E('th001', 'help', 'neutral', 'İmdat!', "имда'т", 'Помогите!', 'Крик о помощи в опасности.', ['İmdat! Biri yardım etsin!', 'Помогите! Кто-нибудь, помогите!']),
    E('th002', 'help', 'neutral', 'Yardım edin!', 'ярдым эдин', 'Помогите!', '', ['Lütfen yardım edin, kaza oldu!', 'Пожалуйста, помогите, произошла авария!']),
    E('th003', 'help', 'neutral', 'Ambulans çağırın!', 'амбуланс чаарын', 'Вызовите скорую!', 'Единый номер экстренных служб в Турции — 112.', ['Biri düştü, ambulans çağırın!', 'Человек упал, вызовите скорую!']),
    E('th004', 'help', 'neutral', 'Polisi arayın!', 'полиси арайын', 'Позвоните в полицию!', '', ['Hırsız var, polisi arayın!', 'Здесь вор, звоните в полицию!']),
    E('th005', 'help', 'neutral', 'Doktora ihtiyacım var.', 'доктора ихтияджым вар', 'Мне нужен врач.', '', ['Kendimi kötü hissediyorum, doktora ihtiyacım var.', 'Мне плохо, мне нужен врач.']),
    E('th006', 'help', 'neutral', 'Hastane nerede?', 'хастанэ нэрэдэ', 'Где больница?', '', ['En yakın hastane nerede?', 'Где ближайшая больница?']),
    E('th007', 'help', 'neutral', 'Kayboldum.', 'кайболдум', 'Я заблудился (заблудилась).', '', ['Kayboldum, bana yardım eder misiniz?', 'Я заблудился, вы мне не поможете?']),
    E('th008', 'help', 'neutral', 'Başım ağrıyor.', 'башым аарыйор', 'У меня болит голова.', '«Болит» — «… ağrıyor»: karnım — живот, dişim — зуб, sırtım — спина.', ['Başım çok ağrıyor, ilaç var mı?', 'У меня сильно болит голова, есть лекарство?']),
    E('th009', 'help', 'neutral', 'Dikkat!', "дикка'т", 'Осторожно! / Внимание!', '', ['Dikkat, araba geliyor!', 'Осторожно, машина едет!']),
    E('th010', 'help', 'neutral', 'Telefonum çalındı.', 'тэлэфонум чалынды', 'У меня украли телефон.', 'К полицейскому обращаются «Memur bey».', ['Memur bey, telefonum çalındı.', 'Господин полицейский, у меня украли телефон.']),

    // ---------- Alışveriş / Покупки ----------
    E('ts001', 'shop', 'neutral', 'Bunu istiyorum.', 'буну истийорум', 'Я хочу это.', '', ['Bunu istiyorum, kaç para?', 'Я хочу вот это, сколько стоит?']),
    E('ts002', 'shop', 'neutral', 'Sadece bakıyorum.', 'садэдже бакыйорум', 'Я просто смотрю.', 'Ответ продавцу, если пока не собираетесь покупать.', ['Teşekkürler, sadece bakıyorum.', 'Спасибо, я просто смотрю.']),
    E('ts003', 'shop', 'neutral', 'Kartla ödeyebilir miyim?', 'картла ёдэйэбилир мийим', 'Можно оплатить картой?', '', ['Nakit yok, kartla ödeyebilir miyim?', 'Наличных нет, можно картой?']),
    E('ts004', 'shop', 'neutral', 'Nakit', 'накит', 'Наличные', '', ['Sadece nakit kabul ediyoruz.', 'Принимаем только наличные.']),
    E('ts005', 'shop', 'neutral', 'Poşet ister misiniz?', 'пошэт истэр мисиниз', 'Пакет нужен?', 'Вопрос на кассе.', ['— Poşet ister misiniz? — Hayır, gerek yok.', '— Пакет нужен? — Нет, не нужно.']),
    E('ts006', 'shop', 'neutral', 'Başka rengi var mı?', 'башка рэнги вар мы', 'Есть другого цвета?', '', ['Bu gömleğin başka rengi var mı?', 'Есть эта рубашка другого цвета?']),
    E('ts007', 'shop', 'neutral', 'Daha büyük', 'даха бююк', 'Побольше / больше', 'Меньше — «daha küçük».', ['Daha büyük beden var mı?', 'Есть размер побольше?']),
    E('ts008', 'shop', 'neutral', 'Deneyebilir miyim?', 'дэнэйэбилир мийим', 'Можно примерить?', '', ['Bu ceketi deneyebilir miyim?', 'Можно примерить эту куртку?']),
    E('ts009', 'shop', 'neutral', 'Fiş alabilir miyim?', 'фиш алабилир мийим', 'Можно чек?', '', ['Fiş alabilir miyim, lütfen?', 'Можно чек, пожалуйста?']),
    E('ts010', 'shop', 'neutral', 'Bir kilo domates', 'бир кило доматэс', 'Килограмм помидоров', 'После числа — единственное число: iki kilo elma (два кило яблок).', ['Bir kilo domates, yarım kilo peynir lütfen.', 'Килограмм помидоров и полкило сыра, пожалуйста.']),
    E('ts011', 'shop', 'neutral', 'Market nerede?', 'маркэт нэрэдэ', 'Где магазин (продуктовый)?', '', ['En yakın market nerede?', 'Где ближайший магазин?']),

    // ---------- Kafe ve restoran / Кафе и ресторан ----------
    E('tk001', 'cafe', 'neutral', 'Menüyü alabilir miyim?', 'мэнюйю алабилир мийим', 'Можно меню?', '', ['Affedersiniz, menüyü alabilir miyim?', 'Извините, можно меню?']),
    E('tk002', 'cafe', 'neutral', 'Bir çay, lütfen.', "бир чай, лю'тфэн", 'Один чай, пожалуйста.', '', ['İki çay, bir kahve lütfen.', 'Два чая и один кофе, пожалуйста.']),
    E('tk003', 'cafe', 'neutral', 'Hesap, lütfen.', "хэсап, лю'тфэн", 'Счёт, пожалуйста.', '', ['Hesap lütfen, kartla ödeyeceğim.', 'Счёт, пожалуйста, я заплачу картой.'], ['Hesabı alabilir miyim?']),
    E('tk004', 'cafe', 'formal', 'Ne tavsiye edersiniz?', 'нэ тавсийэ эдэрсиниз', 'Что вы посоветуете?', '', ['Bugün ne tavsiye edersiniz?', 'Что вы сегодня посоветуете?']),
    E('tk005', 'cafe', 'neutral', 'Bir şişe su', 'бир шишэ су', 'Бутылка воды', '', ['Bir şişe su alabilir miyim?', 'Можно бутылку воды?']),
    E('tk006', 'cafe', 'neutral', 'Bu masa boş mu?', 'бу маса бош му', 'Этот стол свободен?', '', ['Affedersiniz, bu masa boş mu?', 'Извините, этот стол свободен?']),
    E('tk007', 'cafe', 'neutral', 'Çok lezzetli!', 'чок лэззэтли', 'Очень вкусно!', '', ['Yemek çok lezzetliydi, teşekkürler.', 'Еда была очень вкусной, спасибо.']),
    E('tk008', 'cafe', 'neutral', 'Etsiz yemek var mı?', 'этсиз йэмэк вар мы', 'Есть блюда без мяса?', '«-siz / -sız» — «без»: şekersiz — без сахара.', ['Vejetaryenim, etsiz yemek var mı?', 'Я вегетарианец, есть блюда без мяса?']),
    E('tk009', 'cafe', 'neutral', 'Şekersiz, lütfen.', "шэкэрсиз, лю'тфэн", 'Без сахара, пожалуйста.', '', ['Kahvem şekersiz olsun lütfen.', 'Мне кофе без сахара, пожалуйста.']),
    E('tk010', 'cafe', 'neutral', 'Paket yapar mısınız?', 'пакэт япар мысыныз', 'Заверните с собой, пожалуйста.', '', ['Bunu paket yapar mısınız?', 'Можно это с собой?']),
    E('tk011', 'cafe', 'neutral', 'Kahvaltı', 'кахвалты', 'Завтрак', 'Обед — öğle yemeği, ужин — akşam yemeği.', ['Kahvaltı saat kaçta?', 'Во сколько завтрак?']),
    E('tk012', 'cafe', 'neutral', 'Bakar mısınız?', 'бакар мысыныз', 'Можно вас? (позвать официанта)', 'Вежливо подозвать официанта или продавца. Дословно: «Не посмотрите ли?»', ['Bakar mısınız? Sipariş vermek istiyoruz.', 'Можно вас? Мы хотим сделать заказ.']),

    // ---------- Taksi ve ulaşım / Такси и транспорт ----------
    E('tt001', 'taxi', 'formal', 'Taksi çağırabilir misiniz?', 'такси чаырабилир мисиниз', 'Можете вызвать такси?', '', ['Otelden taksi çağırabilir misiniz?', 'Можете вызвать такси из отеля?']),
    E('tt002', 'taxi', 'neutral', 'Havalimanına, lütfen.', "хавалиманына, лю'тфэн", 'В аэропорт, пожалуйста.', 'Куда — окончание «-a / -e»: otele — в отель, merkeze — в центр.', ['Havalimanına lütfen, acelem var.', 'В аэропорт, пожалуйста, я спешу.']),
    E('tt003', 'taxi', 'neutral', 'Bu adrese gidelim.', 'бу адрэсэ гидэлим', 'Поедем по этому адресу.', '', ['Bu adrese gidelim, haritada gösteriyorum.', 'Поедем по этому адресу, покажу на карте.']),
    E('tt004', 'taxi', 'neutral', 'Ne kadar sürer?', 'нэ кадар сюрэр', 'Сколько времени займёт?', '', ['Merkeze ne kadar sürer?', 'Сколько ехать до центра?']),
    E('tt005', 'taxi', 'neutral', 'Burada durun, lütfen.', "бурада дурун, лю'тфэн", 'Остановитесь здесь, пожалуйста.', '', ['Şu köşede durun, lütfen.', 'Остановитесь вон на том углу, пожалуйста.']),
    E('tt006', 'taxi', 'neutral', 'Taksimetreyi açar mısınız?', 'таксимэтрэйи ачар мысыныз', 'Включите, пожалуйста, счётчик.', '', ['Lütfen taksimetreyi açar mısınız?', 'Включите, пожалуйста, счётчик.']),
    E('tt007', 'taxi', 'neutral', 'Otobüs durağı nerede?', 'отобюс дураы нэрэдэ', 'Где автобусная остановка?', '', ['En yakın otobüs durağı nerede?', 'Где ближайшая автобусная остановка?']),
    E('tt008', 'taxi', 'neutral', 'İki bilet, lütfen.', "ики' билэт, лю'тфэн", 'Два билета, пожалуйста.', 'После числа — единственное число: iki bilet, а не «biletler».', ['İki bilet lütfen, Ankara\'ya.', 'Два билета до Анкары, пожалуйста.']),
    E('tt009', 'taxi', 'neutral', 'Bu otobüs merkeze gider mi?', 'бу отобюс мэркэзэ гидэр ми', 'Этот автобус идёт в центр?', '', ['Affedersiniz, bu otobüs merkeze gider mi?', 'Извините, этот автобус идёт в центр?']),
    E('tt010', 'taxi', 'neutral', 'Hangi durakta inmeliyim?', 'ханги дуракта инмэлийим', 'На какой остановке мне выходить?', '', ['Pazara gitmek için hangi durakta inmeliyim?', 'На какой остановке выйти, чтобы попасть на рынок?']),
    E('tt011', 'taxi', 'neutral', 'Trafik çok yoğun.', 'трафик чок йоун', 'Очень сильные пробки.', '', ['Bugün trafik çok yoğun, geç kalabilirim.', 'Сегодня сильные пробки, могу опоздать.']),

    // ---------- Yol tarifi / Как пройти ----------
    E('td001', 'dir', 'neutral', 'Sağa dönün.', 'саа дёнюн', 'Поверните направо.', '', ['Işıklardan sağa dönün.', 'На светофоре поверните направо.']),
    E('td002', 'dir', 'neutral', 'Sola dönün.', 'сола дёнюн', 'Поверните налево.', '', ['İkinci sokaktan sola dönün.', 'На второй улице поверните налево.']),
    E('td003', 'dir', 'neutral', 'Düz gidin.', 'дюз гидин', 'Идите прямо.', '', ['Yüz metre düz gidin.', 'Идите прямо сто метров.'], ['Dümdüz gidin.']),
    E('td004', 'dir', 'neutral', 'Uzak mı?', 'узак мы', 'Это далеко?', '', ['Metro istasyonu uzak mı?', 'Станция метро далеко?']),
    E('td005', 'dir', 'neutral', 'Yakın', 'якын', 'Близко', '', ['Çok yakın, yürüyerek beş dakika.', 'Очень близко, пять минут пешком.']),
    E('td006', 'dir', 'formal', 'Haritada gösterebilir misiniz?', 'харитада гёстэрэбилир мисиниз', 'Можете показать на карте?', '', ['Otel nerede? Haritada gösterebilir misiniz?', 'Где отель? Можете показать на карте?']),
    E('td007', 'dir', 'neutral', 'Karşısında', 'каршысында', 'Напротив (чего-то)', '«X-in karşısında» — напротив X.', ['Eczane bankanın karşısında.', 'Аптека напротив банка.']),
    E('td008', 'dir', 'neutral', 'Köşede', 'кёшэдэ', 'На углу', '', ['Market köşede.', 'Магазин на углу.']),
    E('td009', 'dir', 'neutral', 'Yürüyerek', 'юрюйэрэк', 'Пешком', '', ['Yürüyerek on dakika.', 'Десять минут пешком.']),
    E('td010', 'dir', 'neutral', 'Merkeze nasıl gidebilirim?', 'мэркэзэ насыл гидэбилирим', 'Как мне добраться до центра?', '', ['Affedersiniz, merkeze nasıl gidebilirim?', 'Извините, как мне добраться до центра?']),
    E('td011', 'dir', 'neutral', 'Burası neresi?', 'бурасы нэрэси', 'Где мы находимся? / Что это за место?', '', ['Kayboldum, burası neresi?', 'Я заблудился, где это я?']),

    // ---------- Telefon konuşmaları / Разговор по телефону ----------
    E('tph001', 'phone', 'neutral', 'Alo?', 'ало', 'Алло?', 'Так отвечают на звонок. Дальше часто: «Buyurun?» — «Слушаю».', ['Alo, buyurun?', 'Алло, слушаю?']),
    E('tph002', 'phone', 'formal', 'Kiminle görüşüyorum?', 'киминлэ гёрюшюйорум', 'С кем я говорю?', '', ['Affedersiniz, kiminle görüşüyorum?', 'Простите, с кем я говорю?']),
    E('tph003', 'phone', 'neutral', 'Ben Alper, şantiyeden arıyorum.', 'бэн алпэр, шантийэдэн арыйорум', 'Это Алпер, звоню со стройки.', 'Вместо «Alper» — своё имя.', ['Merhaba, ben Alper, şantiyeden arıyorum.', 'Здравствуйте, это Алпер, звоню со стройки.']),
    E('tph004', 'phone', 'neutral', 'Sizi duyamıyorum.', 'сизи дуямыйорум', 'Я вас не слышу.', '«Çekmiyor» — плохая связь (нет сигнала).', ['Alo? Sizi duyamıyorum, çekmiyor.', 'Алло? Я вас не слышу, связь плохая.']),
    E('tph005', 'phone', 'neutral', 'Sonra ararım.', 'сонра арарым', 'Я перезвоню позже.', '', ['Şu an toplantıdayım, sonra ararım.', 'Я сейчас на совещании, перезвоню позже.'], ['Sizi sonra ararım.']),
    E('tph006', 'phone', 'formal', 'Beni arar mısınız?', 'бэни арар мысыныз', 'Перезвоните мне, пожалуйста.', '', ['Müsait olunca beni arar mısınız?', 'Перезвоните мне, когда будете свободны?']),
    E('tph007', 'phone', 'formal', 'Telefon numaranız nedir?', 'тэлэфон нумараныз нэдир', 'Какой у вас номер телефона?', '', ['Telefon numaranız nedir? Kaydedeyim.', 'Какой у вас номер? Я запишу.'], ['Numaranız ne?']),
    E('tph008', 'phone', 'informal', 'Mesaj atarım.', 'мэсаж атарым', 'Я напишу сообщение.', '', ['Adresi sana mesaj atarım.', 'Я пришлю тебе адрес сообщением.']),
    E('tph009', 'phone', 'neutral', 'Hat düştü.', 'хат дюштю', 'Связь оборвалась.', '', ['Pardon, hat düştü. Ne diyordunuz?', 'Простите, связь оборвалась. Что вы говорили?']),
    E('tph010', 'phone', 'formal', 'Müsait misiniz?', 'мюсаит мисиниз', 'Вам удобно говорить? / Вы свободны?', '', ['Merhaba, müsait misiniz? İki dakika konuşabilir miyiz?', 'Здравствуйте, вам удобно? Можем поговорить две минуты?']),

    // ---------- Zaman ve randevu / Время и встречи ----------
    E('tti001', 'time', 'neutral', 'Bugün', "бугю'н", 'Сегодня', '', ['Bugün çok işimiz var.', 'Сегодня у нас много работы.']),
    E('tti002', 'time', 'neutral', 'Yarın', "я'рын", 'Завтра', '', ['Yarın sabah görüşelim.', 'Давайте встретимся завтра утром.']),
    E('tti003', 'time', 'neutral', 'Dün', 'дюн', 'Вчера', '', ['Dün beton döküldü.', 'Вчера залили бетон.']),
    E('tti004', 'time', 'neutral', 'Şimdi', "ши'мди", 'Сейчас', '', ['Şimdi geliyorum.', 'Сейчас иду.']),
    E('tti005', 'time', 'neutral', 'Saat üçte', 'саат ючтэ', 'В три часа', 'Во сколько — «saat … -de / -da / -te / -ta»: saat beşte, saat onda.', ['Toplantı saat üçte başlıyor.', 'Совещание начинается в три часа.']),
    E('tti006', 'time', 'neutral', 'Saat kaçta?', 'саат качта', 'Во сколько?', 'Не путайте: «Saat kaç?» — который час.', ['Yarın saat kaçta buluşuyoruz?', 'Во сколько мы завтра встречаемся?']),
    E('tti007', 'time', 'neutral', 'Geç kaldım.', 'гэч калдым', 'Я опоздал(а).', '', ['Özür dilerim, trafik yüzünden geç kaldım.', 'Извините, я опоздал из-за пробок.']),
    E('tti008', 'time', 'neutral', 'Bu hafta', 'бу хафта', 'На этой неделе', 'Следующая неделя — gelecek hafta, прошлая — geçen hafta.', ['Bu hafta bitirmemiz lazım.', 'Нам нужно закончить на этой неделе.']),
    E('tti009', 'time', 'neutral', 'Pazartesi', 'пазартэси', 'Понедельник', 'Дни недели: pazartesi, salı, çarşamba, perşembe, cuma, cumartesi, pazar.', ['Pazartesi sabah başlıyoruz.', 'Начинаем в понедельник утром.']),
    E('tti010', 'time', 'neutral', 'Randevu almak istiyorum.', 'рандэву алмак истийорум', 'Я хочу записаться (на приём).', '', ['Doktordan randevu almak istiyorum.', 'Я хочу записаться к врачу.']),
    E('tti011', 'time', 'formal', 'Ne zaman müsaitsiniz?', 'нэ заман мюсаитсиниз', 'Когда вам удобно?', '', ['Görüşmek için ne zaman müsaitsiniz?', 'Когда вам удобно встретиться?']),

    // ---------- Arkadaşlar ve sosyal hayat / Друзья и общение ----------
    E('tso001', 'social', 'informal', 'Nasılsın?', "на'сылсын", 'Как дела? (на «ты»)', 'На «вы»: «Nasılsınız?».', ['Selam Ahmet, nasılsın?', 'Привет, Ахмет, как дела?']),
    E('tso002', 'social', 'informal', 'Ne haber?', 'нэ хабэр', 'Что нового? / Как жизнь?', '', ['Selam, ne haber?', 'Привет, как жизнь?']),
    E('tso003', 'social', 'informal', 'Evli misin?', 'эвли мисин', 'Ты женат? / Ты замужем?', 'На «вы»: «Evli misiniz?».', ['— Evli misin? — Evet, iki çocuğum var.', '— Ты женат? — Да, у меня двое детей.']),
    E('tso004', 'social', 'informal', 'Hafta sonu ne yapıyorsun?', 'хафта сону нэ япыйорсун', 'Что делаешь на выходных?', '', ['Hafta sonu ne yapıyorsun? Maç izleyelim mi?', 'Что делаешь на выходных? Посмотрим матч?']),
    E('tso005', 'social', 'neutral', 'Çay içelim mi?', 'чай ичэлим ми', 'Попьём чаю?', 'Чай — важная часть турецкого общения: отказываться каждый раз невежливо.', ['Mola verdik, çay içelim mi?', 'У нас перерыв, попьём чаю?']),
    E('tso006', 'social', 'informal', 'Ailen nasıl?', 'аилэн насыл', 'Как семья?', '', ['Ailen nasıl, herkes iyi mi?', 'Как семья, все здоровы?']),
    E('tso007', 'social', 'neutral', 'Tebrikler!', 'тэбриклэр', 'Поздравляю!', '', ['Tebrikler, yeni işin hayırlı olsun!', 'Поздравляю, удачи на новой работе!']),
    E('tso008', 'social', 'neutral', 'Doğum günün kutlu olsun!', 'доум гюнюн кутлу олсун', 'С днём рождения!', '', ['Doğum günün kutlu olsun, nice yıllara!', 'С днём рождения, долгих лет!']),
    E('tso009', 'social', 'neutral', 'Geçmiş olsun!', 'гэчмиш олсун', 'Выздоравливай! / Сочувствую!', 'Говорят заболевшему или тому, у кого случилась неприятность.', ['Hasta olduğunu duydum, geçmiş olsun.', 'Слышал, ты заболел, — выздоравливай.']),
    E('tso010', 'social', 'informal', 'Bize gel!', 'бизэ гэл', 'Приходи к нам (в гости)!', '', ['Akşam bize gel, yemek yiyelim.', 'Приходи вечером к нам, поужинаем.']),
    E('tso011', 'social', 'informal', 'Kaç yaşındasın?', 'кач яшындасын', 'Сколько тебе лет?', 'Вежливо: «Kaç yaşındasınız?» — но взрослых об этом спрашивают редко.', ['Oğlun kaç yaşında?', 'Сколько лет твоему сыну?']),

    // ---------- Duygular ve fikirler / Чувства и мнения ----------
    E('tfe001', 'feel', 'neutral', 'Bence', 'бэнджэ', 'По-моему', '', ['Bence bu plan daha iyi.', 'По-моему, этот план лучше.']),
    E('tfe002', 'feel', 'neutral', 'Katılıyorum.', 'катылыйорум', 'Я согласен (согласна).', '', ['Haklısınız, katılıyorum.', 'Вы правы, я согласен.']),
    E('tfe003', 'feel', 'neutral', 'Katılmıyorum.', 'катылмыйорум', 'Я не согласен (не согласна).', '', ['Üzgünüm, bu konuda katılmıyorum.', 'Извините, тут я не согласен.']),
    E('tfe004', 'feel', 'neutral', 'Çok mutluyum.', 'чок мутлуйум', 'Я очень рад(а).', '', ['Sizinle çalıştığım için çok mutluyum.', 'Я очень рад работать с вами.']),
    E('tfe005', 'feel', 'neutral', 'Yorgunum.', 'йоргунум', 'Я устал(а).', '', ['Bugün çok yorgunum, erken yatacağım.', 'Сегодня я очень устал, лягу пораньше.']),
    E('tfe006', 'feel', 'formal', 'Endişelenmeyin.', 'эндишэлэнмэйин', 'Не волнуйтесь.', 'Также часто: «Merak etmeyin».', ['Endişelenmeyin, yarına kadar biter.', 'Не волнуйтесь, к завтрашнему дню закончим.'], ['Merak etmeyin.']),
    E('tfe007', 'feel', 'neutral', 'Harika!', 'харика', 'Отлично! / Замечательно!', '', ['Harika, iş çok güzel olmuş!', 'Отлично, работа получилась очень хорошо!']),
    E('tfe008', 'feel', 'neutral', 'Üzgünüm.', 'юзгюнюм', 'Мне жаль.', '', ['Üzgünüm, bugün gelemiyorum.', 'Мне жаль, сегодня я не могу прийти.']),
    E('tfe009', 'feel', 'neutral', 'Emin değilim.', 'эмин дэилим', 'Я не уверен(а).', '', ['Emin değilim, bir kontrol edeyim.', 'Я не уверен, сейчас проверю.']),
    E('tfe010', 'feel', 'neutral', 'Bence de.', 'бэнджэ дэ', 'Я тоже так думаю.', '', ['— Bu renk daha güzel. — Bence de.', '— Этот цвет красивее. — Я тоже так думаю.']),
    E('tfe011', 'feel', 'neutral', 'Hiç fark etmez.', 'хич фарк этмэз', 'Без разницы. / Мне всё равно.', '', ['— Çay mı kahve mi? — Hiç fark etmez.', '— Чай или кофе? — Без разницы.']),

    // ======================= İNŞAAT / СТРОЙКА =======================
    // ---------- Şantiye iletişimi / Общение на стройке ----------
    E('tw001', 'site', 'neutral', 'Şantiye şefi nerede?', 'шантийэ шэфи нэрэдэ', 'Где начальник участка?', '«Şantiye şefi» — начальник стройки или участка.', ['Günaydın, şantiye şefi nerede?', 'Доброе утро, где начальник участка?']),
    E('tw002', 'site', 'neutral', 'Bugün ne yapıyoruz?', 'бугюн нэ япыйоруз', 'Что мы сегодня делаем?', '', ['Usta, bugün ne yapıyoruz?', 'Мастер, что мы сегодня делаем?']),
    E('tw003', 'site', 'neutral', 'Her şey anlaşıldı mı?', 'хэр шэй анлашылды мы', 'Всё понятно?', '', ['Plan bu, her şey anlaşıldı mı?', 'Вот план, всё понятно?']),
    E('tw004', 'site', 'neutral', 'Çizime göre yapın.', 'чизимэ гёрэ япын', 'Делайте по чертежу.', '«Çizim», «proje» — чертёж, проект.', ['Lütfen tam çizime göre yapın.', 'Пожалуйста, делайте строго по чертежу.']),

    // ---------- İşçiler ve şefler / Рабочие и бригадиры ----------
    E('tw005', 'crew', 'neutral', 'Usta', 'уста', 'Мастер', 'Уважительное обращение к квалифицированному рабочему. Бригадир — «ustabaşı» или «ekip şefi».', ['Usta, bu duvarı yarın bitirir misin?', 'Мастер, закончишь эту стену завтра?']),
    E('tw006', 'crew', 'neutral', 'Kaç kişisiniz?', 'кач кишисиниз', 'Сколько вас человек?', '', ['Yarın kaç kişisiniz?', 'Сколько вас будет завтра?']),
    E('tw007', 'crew', 'neutral', 'Ekip', 'экип', 'Бригада', '', ['Sıva ekibi yarın geliyor.', 'Бригада штукатуров приходит завтра.']),
    E('tw008', 'crew', 'neutral', 'Mola verelim.', 'мола вэрэлим', 'Сделаем перерыв.', '', ['Saat on oldu, mola verelim.', 'Уже десять, сделаем перерыв.']),

    // ---------- İş güvenliği / Техника безопасности ----------
    E('tw009', 'safety', 'neutral', 'Baretinizi takın!', 'барэтинизи такын', 'Наденьте каску!', '', ['Baretsiz şantiyeye girilmez, baretinizi takın!', 'Без каски на стройку нельзя, наденьте каску!']),
    E('tw010', 'safety', 'neutral', 'Bu tehlikeli!', 'бу тэхликэли', 'Это опасно!', '', ['Orada durma, bu tehlikeli!', 'Не стой там, это опасно!']),
    E('tw011', 'safety', 'neutral', 'Emniyet kemerini bağlayın.', 'эмнийэт кэмэрини баалайын', 'Пристегните страховочный пояс.', 'Работа на высоте. «İskele» — леса.', ['İskelede emniyet kemerini bağlayın!', 'На лесах пристегните страховочный пояс!']),
    E('tw012', 'safety', 'neutral', 'Yangın tüpü nerede?', 'янгын тюпю нэрэдэ', 'Где огнетушитель?', '', ['Bu kattaki yangın tüpü nerede?', 'Где огнетушитель на этом этаже?']),

    // ---------- Malzeme ve tedarikçi / Материалы и поставщики ----------
    E('tw013', 'supply', 'neutral', 'Malzeme geldi mi?', 'малзэмэ гэлди ми', 'Материал привезли?', '', ['Sabahki malzeme geldi mi?', 'Утренний материал привезли?']),
    E('tw014', 'supply', 'neutral', 'Malzeme bitti.', 'малзэмэ битти', 'Материал закончился.', '', ['Malzeme bitti, sipariş vermemiz lazım.', 'Материал закончился, надо заказать.']),
    E('tw015', 'supply', 'neutral', 'Sipariş vermemiz lazım.', 'сипариш вэрмэмиз лазым', 'Нам нужно сделать заказ.', '«… lazım» — «нужно».', ['Çimento için sipariş vermemiz lazım.', 'Нам нужно заказать цемент.']),
    E('tw016', 'supply', 'formal', 'Ne zaman teslim edersiniz?', 'нэ заман тэслим эдэрсиниз', 'Когда вы доставите?', '', ['Gazbetonu ne zaman teslim edersiniz?', 'Когда доставите газоблок?']),
    E('tw017', 'supply', 'neutral', 'Teklif', 'тэклиф', 'Коммерческое предложение', '', ['Tedarikçiden yeni teklif aldık.', 'Мы получили новое предложение от поставщика.']),

    // ---------- Ölçü ve miktar / Размеры и количество ----------
    E('tw018', 'measure', 'neutral', 'Metrekare', 'мэтрэкарэ', 'Квадратный метр', 'm² — metrekare, m³ — metreküp, mm — milimetre.', ['Toplam beş yüz metrekare.', 'Всего пятьсот квадратных метров.']),
    E('tw019', 'measure', 'neutral', 'Kalınlığı ne kadar?', 'калынлыы нэ кадар', 'Какая толщина?', '', ['Sıvanın kalınlığı ne kadar olacak?', 'Какой будет толщина штукатурки?']),
    E('tw020', 'measure', 'neutral', 'Ölçüyü kontrol edin.', 'ёлчюйю контрол эдин', 'Проверьте размер.', '', ['Kesmeden önce ölçüyü kontrol edin.', 'Перед резкой проверьте размер.']),
    E('tw021', 'measure', 'neutral', 'Su terazisiyle kontrol edin.', 'су тэразисийлэ контрол эдин', 'Проверьте уровнем.', '«Su terazisi» — строительный уровень.', ['Duvar düz mü? Su terazisiyle kontrol edin.', 'Стена ровная? Проверьте уровнем.']),

    // ---------- İş programı / График работ ----------
    E('tw022', 'schedule', 'neutral', 'Ne zaman biter?', 'нэ заман битэр', 'Когда закончится?', '', ['Bu kat ne zaman biter?', 'Когда закончится этот этаж?']),
    E('tw023', 'schedule', 'neutral', 'Programın gerisindeyiz.', 'програмын гэрисиндэйиз', 'Мы отстаём от графика.', 'Опережаем график — «programın önündeyiz».', ['İki gün programın gerisindeyiz.', 'Мы отстаём от графика на два дня.']),
    E('tw024', 'schedule', 'neutral', 'Cumaya kadar bitirin.', 'джумая кадар битирин', 'Закончите к пятнице.', '«… -e / -a kadar» — «до …, к …».', ['Bu odaları cumaya kadar bitirin.', 'Закончите эти комнаты к пятнице.']),

    // ---------- İşçilik ve verim / Работа и выработка ----------
    E('tw025', 'labor', 'neutral', 'Günde kaç metrekare yapıyorsunuz?', 'гюндэ кач мэтрэкарэ япыйорсунуз', 'Сколько квадратных метров делаете в день?', '', ['Sıvada günde kaç metrekare yapıyorsunuz?', 'Сколько метров штукатурки делаете в день?']),
    E('tw026', 'labor', 'neutral', 'Daha hızlı çalışmamız lazım.', 'даха хызлы чалышмамыз лазым', 'Нам нужно работать быстрее.', '', ['Program sıkışık, daha hızlı çalışmamız lazım.', 'График плотный, нужно работать быстрее.']),
    E('tw027', 'labor', 'neutral', 'Mesai', 'мэсаи', 'Рабочее время', '«Fazla mesai» — сверхурочная работа.', ['Bu hafta cumartesi de mesai var.', 'На этой неделе работаем и в субботу.']),
    E('tw028', 'labor', 'neutral', 'Yevmiye', 'йэвмийэ', 'Дневная оплата', 'Оплата рабочему за один день.', ['Ustanın yevmiyesi ne kadar?', 'Сколько мастер получает в день?']),

    // ---------- Tuğla ve gazbeton / Кирпич и газоблок ----------
    E('tw029', 'block', 'neutral', 'Gazbeton', 'газбэтон', 'Газоблок / газобетон', '', ['Bu duvar gazbetonla örülecek.', 'Эта стена будет из газоблока.']),
    E('tw030', 'block', 'neutral', 'Tuğla', 'туула', 'Кирпич', '', ['Tuğlalar ıslak, bekleyelim.', 'Кирпичи мокрые, подождём.']),
    E('tw031', 'block', 'neutral', 'Duvar örmek', 'дувар ёрмэк', 'Класть стену', '', ['Yarın ikinci katta duvar öreceğiz.', 'Завтра будем класть стены на втором этаже.']),
    E('tw032', 'block', 'neutral', 'Harç', 'харч', 'Раствор', '', ['Harç çok sulu olmuş.', 'Раствор получился слишком жидким.']),
    E('tw033', 'block', 'neutral', 'Derzler düzgün olsun.', 'дэрзлэр дюзгюн олсун', 'Швы должны быть ровными.', '«Derz» — шов (в кладке и в плитке).', ['Usta, derzler düzgün olsun lütfen.', 'Мастер, пожалуйста, чтобы швы были ровными.']),

    // ---------- Sıva ve boya / Штукатурка и покраска ----------
    E('tw034', 'plaster', 'neutral', 'Sıva', 'сыва', 'Штукатурка', '', ['Sıva kurudu mu?', 'Штукатурка высохла?']),
    E('tw035', 'plaster', 'neutral', 'Boya', 'боя', 'Краска / покраска', '', ['İki kat boya yapılacak.', 'Будет два слоя краски.']),
    E('tw036', 'plaster', 'neutral', 'Astar', 'астар', 'Грунтовка', '', ['Boyadan önce astar sürün.', 'Перед покраской нанесите грунтовку.']),
    E('tw037', 'plaster', 'neutral', 'Kurumasını bekleyin.', 'курумасыны бэклэйин', 'Подождите, пока высохнет.', '', ['Sıvanın kurumasını bekleyin, sonra boyayın.', 'Подождите, пока высохнет штукатурка, потом красьте.']),

    // ---------- Alçıpan / Гипсокартон ----------
    E('tw038', 'drywall', 'neutral', 'Alçıpan', 'алчыпан', 'Гипсокартон', '', ['Bu duvar alçıpan olacak.', 'Эта стена будет из гипсокартона.']),
    E('tw039', 'drywall', 'neutral', 'Profil', 'профил', 'Профиль (металлический каркас)', '', ['Profiller arası altmış santim olsun.', 'Расстояние между профилями — шестьдесят сантиметров.']),
    E('tw040', 'drywall', 'neutral', 'Vida', 'вида', 'Саморез / шуруп', '', ['Vidaları fazla sıkmayın.', 'Не перетягивайте саморезы.']),

    // ---------- Seramik / Плитка ----------
    E('tw041', 'tile', 'neutral', 'Seramik', 'сэрамик', 'Плитка', '', ['Banyoya seramik döşenecek.', 'В ванной будут класть плитку.']),
    E('tw042', 'tile', 'neutral', 'Yapıştırıcı', 'япыштырыджы', 'Плиточный клей', '', ['Seramik yapıştırıcısı bitti.', 'Плиточный клей закончился.']),
    E('tw043', 'tile', 'neutral', 'Derz dolgusu', 'дэрз долгусу', 'Затирка (для швов)', '', ['Derz dolgusu beyaz mı olacak?', 'Затирка будет белой?']),

    // ---------- Kalite kontrol / Контроль качества ----------
    E('tw044', 'qc', 'formal', 'Bu kabul edilemez.', 'бу кабул эдилэмэз', 'Это неприемлемо.', '', ['Bu kalite kabul edilemez, yeniden yapın.', 'Такое качество неприемлемо, переделайте.']),
    E('tw045', 'qc', 'neutral', 'Kontrol ettim, iyi.', 'контрол эттим, ийи', 'Я проверил, всё хорошо.', '', ['Duvarı kontrol ettim, iyi.', 'Я проверил стену — всё хорошо.']),
    E('tw046', 'qc', 'neutral', 'Fotoğraf çekin.', 'фотоораф чэкин', 'Сфотографируйте.', '', ['Bitince fotoğraf çekin, rapora koyalım.', 'Когда закончите, сфотографируйте — добавим в отчёт.']),
    E('tw047', 'qc', 'neutral', 'Tolerans', 'толэранс', 'Допуск', '', ['Tolerans kaç milimetre?', 'Какой допуск в миллиметрах?']),

    // ---------- Kusur ve düzeltme / Дефекты и исправление ----------
    E('tw048', 'defect', 'neutral', 'Burada çatlak var.', 'бурада чатлак вар', 'Здесь трещина.', '', ['Burada çatlak var, neden oldu?', 'Здесь трещина — почему она появилась?']),
    E('tw049', 'defect', 'neutral', 'Yeniden yapın, lütfen.', "йэнидэн япын, лю'тфэн", 'Переделайте, пожалуйста.', '', ['Bu bölümü yeniden yapın, lütfen.', 'Переделайте этот участок, пожалуйста.']),
    E('tw050', 'defect', 'neutral', 'Sıva kabarmış.', 'сыва кабармыш', 'Штукатурка вздулась.', '', ['Köşede sıva kabarmış, bakar mısınız?', 'В углу штукатурка вздулась, посмотрите?']),
    E('tw051', 'defect', 'neutral', 'Eğri olmuş.', 'эри олмуш', 'Получилось криво.', '', ['Bu kapı kasası eğri olmuş.', 'Эта дверная коробка стоит криво.']),

    // ---------- Metraj ve birim fiyat / Объёмы и расценки ----------
    E('tw052', 'boq', 'neutral', 'Metraj', 'мэтраж', 'Объём работ / ведомость объёмов', '', ['Metrajı tekrar kontrol edelim.', 'Давайте ещё раз проверим объёмы.']),
    E('tw053', 'boq', 'neutral', 'Birim fiyat', 'бирим фият', 'Цена за единицу', '', ['Sıvanın birim fiyatı ne kadar?', 'Какая цена за единицу по штукатурке?']),
    E('tw054', 'boq', 'neutral', 'KDV dahil mi?', 'кадэвэ дахил ми', 'С НДС?', 'KDV — НДС. «KDV hariç» — без НДС.', ['Bu fiyat KDV dahil mi, hariç mi?', 'Эта цена с НДС или без?']),
    E('tw055', 'boq', 'neutral', 'Hakediş', 'хакэдиш', 'Акт выполненных работ (промежуточный платёж)', '', ['Bu ayın hakedişini hazırlayın.', 'Подготовьте акт выполненных работ за этот месяц.']),

    // ---------- Toplantı ve raporlama / Совещания и отчёты ----------
    E('tw056', 'meeting', 'neutral', 'Toplantı saat kaçta?', 'топланты саат качта', 'Во сколько совещание?', '', ['Yarınki toplantı saat kaçta?', 'Во сколько завтрашнее совещание?']),
    E('tw057', 'meeting', 'neutral', 'İş nasıl gidiyor?', 'иш насыл гидийор', 'Как идёт работа?', '', ['Şantiyede iş nasıl gidiyor?', 'Как идёт работа на стройке?']),
    E('tw058', 'meeting', 'formal', 'Rapor hazırlayın.', 'рапор хазырлайын', 'Подготовьте отчёт.', '', ['Cumaya kadar rapor hazırlayın, lütfen.', 'Подготовьте отчёт к пятнице, пожалуйста.']),
    E('tw059', 'meeting', 'neutral', 'Yüzde kırkı bitti.', 'юздэ кыркы битти', 'Готово на сорок процентов.', '«Yüzde …» — «… процентов»: yüzde elli — пятьдесят процентов.', ['Duvar örgüsünün yüzde kırkı bitti.', 'Кладка готова на сорок процентов.']),
    E('tw060', 'meeting', 'neutral', 'Tutanak', 'тутанак', 'Протокол (акт)', '', ['Toplantı tutanağını herkese gönderin.', 'Разошлите всем протокол совещания.'])
  ];

  // Türk alfabesi: 29 harf. group:
  //   kolay    — Rusça harfe benzer ve aynı okunur
  //   aldatici — tanıdık görünür ama farklı okunur
  //   yeni     — Türkçeye özgü harfler
  //   latin    — Latin harfler, beklendiği gibi okunur
  // L(büyük, küçük, grup, ses (Kiril), Rusça açıklama, örnek kelime, Kiril okunuş, Rusça anlam)
  function L(up, low, group, sound, note, word, say, mean) { return { up, low, group, sound, note, word, say, mean }; }
  const alphabet = [
    L('A', 'a', 'kolay', 'а', 'Как русская «а».', 'anne', 'аннэ', 'мама'),
    L('B', 'b', 'aldatici', 'б', 'Похожа на русскую «В», но читается «б».', 'baba', 'баба', 'папа'),
    L('C', 'c', 'aldatici', 'дж', 'Похожа на русскую «С», но читается «дж», как в слове «джинсы».', 'cami', "джами'", 'мечеть'),
    L('Ç', 'ç', 'yeni', 'ч', 'Читается «ч».', 'çay', 'чай', 'чай'),
    L('D', 'd', 'latin', 'д', 'Как «д».', 'deniz', "дэни'з", 'море'),
    L('E', 'e', 'aldatici', 'э', 'Похожа на «Е», но читается как «э» и не смягчает согласную: ev — «эв», а не «ев».', 'ev', 'эв', 'дом'),
    L('F', 'f', 'latin', 'ф', 'Как «ф».', 'fiyat', "фия'т", 'цена'),
    L('G', 'g', 'latin', 'г', 'Как «г». Рядом с e, i, ö, ü звучит мягче.', 'gün', 'гюн', 'день'),
    L('Ğ', 'ğ', 'yeni', '— (удлиняет гласную)', '«Мягкое г». Сама почти не звучит, а удлиняет предыдущую гласную: dağ — «даа». Слова с ğ не начинаются.', 'dağ', 'даа', 'гора'),
    L('H', 'h', 'aldatici', 'х', 'Похожа на русскую «Н», но читается как лёгкое «х» — мягкий выдох.', 'hayır', "ха'йыр", 'нет'),
    L('I', 'ı', 'yeni', 'ы', 'Буква без точки — звук «ы». Заглавная I тоже без точки!', 'kız', 'кыз', 'девушка, дочь'),
    L('İ', 'i', 'yeni', 'и', 'Буква с точкой — «и». Заглавная тоже с точкой: İstanbul.', 'iş', 'иш', 'работа'),
    L('J', 'j', 'aldatici', 'ж', 'Читается «ж», а не «дж», как в английском. Встречается редко.', 'jandarma', "жанда'рма", 'жандармерия'),
    L('K', 'k', 'kolay', 'к', 'Как «к».', 'kapı', "капы'", 'дверь'),
    L('L', 'l', 'latin', 'л', 'Как «л»; рядом с e, i, ö, ü — мягче, ближе к «ль».', 'limon', "лимо'н", 'лимон'),
    L('M', 'm', 'kolay', 'м', 'Как «м».', 'masa', 'маса', 'стол'),
    L('N', 'n', 'latin', 'н', 'Как «н». Внимание: строчная n похожа на русскую «п».', 'nane', 'нанэ', 'мята'),
    L('O', 'o', 'kolay', 'о', 'Всегда «о», даже без ударения (не «а», как в русском).', 'oda', "ода'", 'комната'),
    L('Ö', 'ö', 'yeni', 'ё (без «й»)', 'Губы как для «о», язык как для «э». Похоже на «ё» в слове «мёд», но без «й» в начале.', 'göz', 'гёз', 'глаз'),
    L('P', 'p', 'aldatici', 'п', 'Похожа на русскую «Р», но читается «п».', 'para', 'пара', 'деньги'),
    L('R', 'r', 'latin', 'р', 'Как «р», но мягче; в конце слова почти шёпотом. Строчная r похожа на «г».', 'resim', "рэси'м", 'картина, рисунок'),
    L('S', 's', 'latin', 'с', 'Всегда «с», никогда не «з».', 'su', 'су', 'вода'),
    L('Ş', 'ş', 'yeni', 'ш', 'Читается «ш».', 'şehir', "шэхи'р", 'город'),
    L('T', 't', 'kolay', 'т', 'Как «т».', 'taksi', 'такси', 'такси'),
    L('U', 'u', 'latin', 'у', 'Читается «у». Строчная u похожа на «и» — не путайте.', 'un', 'ун', 'мука'),
    L('Ü', 'ü', 'yeni', 'ю (без «й»)', 'Губы как для «у», язык как для «и». Похоже на «ю» в слове «люк», но без «й».', 'üç', 'юч', 'три'),
    L('V', 'v', 'latin', 'в', 'Как «в», но легче — между «в» и английским «w».', 'var', 'вар', 'есть, имеется'),
    L('Y', 'y', 'aldatici', 'й', 'Похожа на русскую «У», но читается «й»: ya — «я», yu — «ю».', 'yol', 'йол', 'дорога'),
    L('Z', 'z', 'latin', 'з', 'Как «з».', 'zaman', "зама'н", 'время')
  ];

  // Alfabe ekranındaki grup başlıkları (Rusça; arayüz zaten Rusça) ve sırası
  const alphabetGroups = {
    order: ['aldatici', 'yeni', 'kolay', 'latin'],
    names: {
      aldatici: 'Внимание: выглядят знакомо, но читаются иначе',
      yeni: 'Особые турецкие буквы',
      kolay: 'Как в русском',
      latin: 'Латинские буквы'
    }
  };

  AR.courseData.tr = { expressions, alphabet, alphabetGroups };
})();
