/* ALPER RUSSIAN — Türkçe kursunun senaryoları (Rusça konuşanlar için).
   Karşıdaki kişi Türkçe konuşur, görev ve açıklamalar Rusçadır; cevap Türkçe yazılır.
   Kahraman: Aisena (Айсена) — Türk inşaat firmasında çalışan, Rusça konuşan mühendis.
   Biçim scenarios.js ile aynı: ST(söz, çevirisi, görev, cevaplar, anahtar kelimeler, ipucu, açıklama). */
window.AR = window.AR || {};

(function (AR) {
  'use strict';
  function ST(npc, npcTr, task, answers, keys, hint, note) { return { npc, npcTr, task, answers, keys, hint, note }; }
  function SC(id, type, title, situation, steps) { return { id, type, title, situation, steps }; }

  const LIST = [
    // ================= ПОВСЕДНЕВНАЯ ЖИЗНЬ =================
    SC("ts01", "daily", "Знакомство с соседом", "У входа в дом вы встретили нового соседа-турка.", [
      ST("Merhaba! Adınız ne?", "Здравствуйте! Как вас зовут?", "Назовите своё имя.", ["Benim adım Aisena.", "Adım Aisena.", "Ben Aisena.", "Benim adım Aisena. Memnun oldum."], ["aisena"], "Шаблон: «Benim adım …».", "«Benim adım …» — дословно «моё имя …»."),
      ST("Memnun oldum! Nerelisiniz?", "Очень приятно! Откуда вы?", "Скажите, что вы из России.", ["Rusya'dan.", "Rusyalıyım.", "Ben Rusya'dan geliyorum.", "Rusya'danım."], ["rusya"], "«Из» — окончание -dan / -den.", "Апостроф отделяет окончание от названия страны или города: Rusya'dan — из России. Писать апостроф в ответе не обязательно."),
      ST("Ne iş yapıyorsunuz?", "Кем вы работаете?", "Скажите, что вы инженер.", ["Mühendisim.", "Ben mühendisim.", "İnşaat mühendisiyim."], ["mühendis"], "Инженер — mühendis.", "Слово «есть / являюсь» передаётся окончанием: mühendis — инженер, mühendisim — я инженер.")
    ]),
    SC("ts02", "daily", "Заказ в кафе", "Вы в кафе, официант подошёл к столику.", [
      ST("Ne alırsınız?", "Что будете заказывать?", "Закажите чай и тост.", ["Bir çay ve bir tost, lütfen.", "Çay ve tost, lütfen.", "Bir çay, bir tost alayım.", "Bir çay ve bir tost alabilir miyim?"], ["çay", "tost"], "«…, lütfen» или «… alayım».", "Чай подают в маленьком стаканчике; один стакан — «bir çay»."),
      ST("Başka bir şey?", "Что-нибудь ещё?", "Скажите «нет, спасибо» и попросите счёт.", ["Hayır, teşekkürler. Hesap, lütfen.", "Yok, teşekkürler. Hesabı alabilir miyim?", "Hayır, teşekkür ederim. Hesap, lütfen."], ["hesap"], "Счёт — hesap.", "«Hesabı alabilir miyim?» — «Можно счёт?» Перед гласной p меняется на b: hesap → hesabı.")
    ]),
    SC("ts03", "daily", "Поездка на такси", "Вы сели в такси в Стамбуле.", [
      ST("Nereye gidiyoruz?", "Куда едем?", "Скажите, что вам нужно на Таксим.", ["Taksim'e, lütfen.", "Taksim'e gidelim.", "Taksim'e gitmek istiyorum."], ["taksime"], "«Куда» — окончание -e / -a.", "Taksim'e — на Таксим, havalimanına — в аэропорт."),
      ST("Tamam.", "Хорошо.", "Спросите, сколько это будет стоить.", ["Ne kadar tutar?", "Ne kadar?", "Kaç lira tutar?", "Taksim'e ne kadar?"], ["kadar"], "«Сколько» — ne kadar.", "Лучше заранее спросить цену или попросить включить счётчик: «Taksimetreyi açar mısınız?»"),
      ST("Geldik.", "Приехали.", "Попросите остановиться здесь.", ["Burada durabilir misiniz?", "Burada inebilir miyim?", "Burada, lütfen.", "Burada durun, lütfen."], ["burada"], "Здесь — burada.", "«İnebilir miyim?» — можно выйти?")
    ]),
    SC("ts04", "daily", "Где метро?", "Вы заблудились и ищете метро.", [
      ST("", "", "Вежливо спросите прохожего, где метро.", ["Affedersiniz, metro nerede?", "Pardon, metro nerede?", "Affedersiniz, en yakın metro nerede?", "Affedersiniz, metroya nasıl gidebilirim?"], ["metro"], "Начните с «Affedersiniz» — «извините».", "Слово «nerede» (где) ставится в конце: Metro nerede?"),
      ST("Düz gidin, sonra sola dönün.", "Идите прямо, потом поверните налево.", "Спросите, далеко ли это.", ["Uzak mı?", "Buradan uzak mı?", "Çok uzak mı?"], ["uzak"], "Далеко — uzak.", "Вопрос задаёт частица mı / mi / mu / mü, она пишется отдельно: Uzak mı?"),
      ST("Hayır, beş dakika yürüme mesafesi.", "Нет, пять минут пешком.", "Поблагодарите.", ["Çok teşekkürler!", "Teşekkür ederim!", "Çok teşekkür ederim!", "Sağ olun!"], ["teşekkür"], "", "«Sağ olun» — тоже «спасибо», очень употребительно.")
    ]),
    SC("ts05", "daily", "На кассе", "Вы у кассы в магазине, кассир называет сумму.", [
      ST("Yüz elli lira.", "Сто пятьдесят лир.", "Спросите, можно ли заплатить картой.", ["Kartla ödeyebilir miyim?", "Kartla olur mu?", "Kredi kartı geçiyor mu?"], ["kart"], "Картой — kartla.", "Наличными — nakit."),
      ST("Tabii. Poşet ister misiniz?", "Конечно. Пакет нужен?", "Скажите: да, один, пожалуйста.", ["Evet, bir tane, lütfen.", "Evet, bir poşet, lütfen.", "Evet, lütfen."], ["evet"], "Один (штука) — bir tane.", "Пакеты в магазинах платные, поэтому кассир спрашивает.")
    ]),
    SC("ts06", "daily", "На рынке", "Вы покупаете фрукты на рынке.", [
      ST("Buyurun, ne istersiniz?", "Пожалуйста, что желаете?", "Спросите, сколько стоит килограмм яблок.", ["Elmanın kilosu ne kadar?", "Elma kaç lira?", "Bir kilo elma ne kadar?", "Elmanın kilosu kaç lira?"], ["elma"], "Яблоко — elma.", "Цена за килограмм — «kilosu»: Elmanın kilosu kırk lira."),
      ST("Kilosu kırk lira.", "Сорок лир за килограмм.", "Попросите два килограмма.", ["İki kilo verin, lütfen.", "İki kilo alayım.", "İki kilo, lütfen."], ["iki", "kilo"], "", "«Verin» — дайте (вежливо), «alayım» — возьму."),
      ST("Başka?", "Ещё что-нибудь?", "Спросите, не сделает ли он скидку.", ["Biraz indirim yapar mısınız?", "İndirim var mı?", "Biraz indirim olur mu?"], ["indirim"], "Скидка — indirim.", "На рынке торговаться можно; в магазинах обычно нет.")
    ]),
    SC("ts07", "daily", "В аптеке", "У вас болит голова, вы зашли в аптеку.", [
      ST("Merhaba, nasıl yardımcı olabilirim?", "Здравствуйте, чем могу помочь?", "Скажите, что у вас болит голова.", ["Başım ağrıyor.", "Başım çok ağrıyor.", "Baş ağrım var."], ["başım"], "Голова — baş.", "Дословно «моя голова болит»: baş — голова, -ım — моя."),
      ST("Bu ilacı günde iki kez alın.", "Принимайте это лекарство два раза в день.", "Спросите: до еды или после?", ["Yemekten önce mi, sonra mı?", "Yemekten önce mi yoksa sonra mı?", "Aç karnına mı, tok karnına mı?"], ["önce", "sonra"], "До — önce, после — sonra.", "«Yemekten önce» — до еды, «yemekten sonra» — после еды.")
    ]),
    SC("ts08", "daily", "В гостинице", "Вы приехали в гостиницу.", [
      ST("Hoş geldiniz! Rezervasyonunuz var mı?", "Добро пожаловать! У вас есть бронь?", "Скажите: да, на имя Айсена.", ["Evet, Aisena adına.", "Evet, Aisena adına rezervasyonum var.", "Evet, var. Aisena adına."], ["aisena"], "«На имя …» — «… adına».", ""),
      ST("Pasaportunuzu alabilir miyim?", "Можно ваш паспорт?", "Дайте паспорт: «Конечно, пожалуйста».", ["Tabii, buyurun.", "Tabii ki, buyurun.", "Buyurun."], ["buyurun"], "", "«Buyurun» — универсальное «пожалуйста / вот, возьмите / проходите»."),
      ST("Odanız 305 numara.", "Ваш номер — 305.", "Спросите, во сколько завтрак.", ["Kahvaltı saat kaçta?", "Kahvaltı kaçta?", "Kahvaltı saat kaçta başlıyor?"], ["kahvaltı"], "Завтрак — kahvaltı.", "«Saat kaçta?» — во сколько? А «Saat kaç?» — который час?")
    ]),
    SC("ts09", "daily", "Звонок другу", "Вы звоните турецкому другу Ахмету.", [
      ST("Alo?", "Алло?", "Поздоровайтесь и спросите, как у него дела.", ["Merhaba Ahmet, nasılsın?", "Selam Ahmet, nasılsın?", "Alo Ahmet, nasılsın?", "Merhaba, nasılsın?"], ["nasılsın"], "", "С другом — на «ты»: nasılsın; на «вы» — nasılsınız."),
      ST("İyiyim, sağ ol. Sen nasılsın?", "Хорошо, спасибо. А ты как?", "Скажите, что тоже хорошо, и спросите, свободен ли он вечером.", ["Ben de iyiyim. Akşam müsait misin?", "Ben de iyiyim. Bu akşam boş musun?", "İyiyim. Akşam müsait misin?"], ["akşam"], "Вечером — akşam.", "«Müsait misin?» — ты свободен? / тебе удобно?"),
      ST("Evet, müsaitim.", "Да, свободен.", "Предложите встретиться в семь часов.", ["Saat yedide buluşalım mı?", "Saat yedide buluşalım.", "Yedide görüşelim mi?"], ["yedide"], "В семь — saat yedide.", "«Buluşalım» — давай встретимся.")
    ]),
    SC("ts10", "daily", "У врача", "Вы на приёме у врача.", [
      ST("Şikâyetiniz nedir?", "На что жалуетесь?", "Скажите, что у вас температура и болит горло.", ["Ateşim var ve boğazım ağrıyor.", "Ateşim var, boğazım ağrıyor.", "Ateşim ve boğaz ağrım var."], ["ateşim"], "Температура — ateş, горло — boğaz.", "«Ateşim var» — дословно «у меня есть жар»."),
      ST("Ne zamandan beri?", "С какого времени?", "Скажите: уже два дня.", ["İki gündür.", "İki günden beri.", "İki gün oldu."], ["iki"], "", "«İki gündür» — уже два дня (окончание -dür / -dır значит «в течение»)."),
      ST("Size ilaç yazıyorum.", "Я выпишу вам лекарство.", "Спросите, можно ли вам ходить на работу.", ["İşe gidebilir miyim?", "Çalışabilir miyim?", "İşe gitmemde sakınca var mı?"], ["işe"], "На работу — işe.", "")
    ]),
    SC("ts11", "daily", "Новый коллега", "В офисе вас знакомят с новым коллегой.", [
      ST("Merhaba, ben Mehmet. Yeni muhasebeciyim.", "Здравствуйте, я Мехмет, новый бухгалтер.", "Скажите, что вам очень приятно, и назовите себя.", ["Memnun oldum, ben Aisena.", "Çok memnun oldum. Ben Aisena.", "Tanıştığımıza memnun oldum, ben Aisena."], ["memnun", "aisena"], "Очень приятно — memnun oldum.", ""),
      ST("Siz ne kadar zamandır buradasınız?", "Вы здесь давно работаете?", "Скажите: два года.", ["İki yıldır.", "İki senedir.", "İki yıldır buradayım."], ["iki"], "", "«Yıl» и «sene» — оба значат «год»."),
      ST("Anladım, teşekkürler.", "Понятно, спасибо.", "Скажите: если что-то понадобится — спрашивайте.", ["Bir şey lazım olursa sorun.", "Bir şeye ihtiyacınız olursa sorun.", "Bir şey olursa bana sorun."], ["sorun"], "«Lazım olursa» — если понадобится.", "")
    ]),
    SC("ts12", "daily", "В гостях", "Турецкие знакомые пригласили вас в гости.", [
      ST("Hoş geldiniz!", "Добро пожаловать!", "Ответьте так, как принято.", ["Hoş bulduk!"], ["bulduk"], "Ответ похож на приветствие.", "На «Hoş geldiniz» всегда отвечают «Hoş bulduk» — «рады быть у вас»."),
      ST("Çay içer misiniz?", "Будете чай?", "Скажите: да, с удовольствием.", ["Evet, memnuniyetle.", "Evet, çok sevinirim.", "Tabii, içerim.", "Evet, lütfen."], ["evet"], "", "От чая в гостях отказываться не принято."),
      ST("Afiyet olsun!", "Приятного аппетита!", "Похвалите еду.", ["Çok lezzetli!", "Ellerinize sağlık, çok lezzetli!", "Çok güzel olmuş!"], ["lezzetli"], "Вкусно — lezzetli.", "Хозяйке говорят «Ellerinize sağlık» — «здоровья вашим рукам», лучший комплимент за еду.")
    ]),
    SC("ts13", "daily", "Аренда квартиры", "Вы смотрите квартиру, которую сдают.", [
      ST("Daire üç oda bir salon.", "Квартира — три комнаты и гостиная.", "Спросите, сколько стоит аренда.", ["Kirası ne kadar?", "Aylık kira ne kadar?", "Kira ne kadar?"], ["kadar"], "Аренда — kira.", "Квартиры в Турции считают так: «3+1» — три комнаты плюс гостиная."),
      ST("Aylık yirmi bin lira.", "Двадцать тысяч лир в месяц.", "Спросите, включены ли счета.", ["Faturalar dahil mi?", "Aidat dahil mi?", "Faturalar kiraya dahil mi?"], ["dahil"], "Включено — dahil.", "«Aidat» — ежемесячный взнос за обслуживание дома; счета (faturalar) обычно платит жилец."),
      ST("Hayır, dahil değil.", "Нет, не включены.", "Скажите, что подумаете и перезвоните.", ["Biraz düşüneyim, sizi ararım.", "Düşünüp sizi ararım.", "Düşüneyim, sonra ararım."], ["ararım"], "Я позвоню — ararım.", "")
    ]),
    SC("ts14", "daily", "В банке", "Вы пришли в банк.", [
      ST("Hoş geldiniz, nasıl yardımcı olabilirim?", "Добро пожаловать, чем могу помочь?", "Скажите, что хотите открыть счёт.", ["Hesap açmak istiyorum.", "Banka hesabı açmak istiyorum.", "Bir hesap açtırmak istiyorum."], ["hesap"], "Открыть счёт — hesap açmak.", "Hesap — и «счёт в ресторане», и «банковский счёт»."),
      ST("Kimliğiniz yanınızda mı?", "Документ у вас с собой?", "Скажите: да, вот мой паспорт.", ["Evet, işte pasaportum.", "Evet, pasaportum burada.", "Evet, buyurun, pasaportum."], ["pasaport"], "Мой паспорт — pasaportum.", "")
    ]),
    SC("ts15", "daily", "Опоздание на встречу", "Вы опаздываете на встречу и звоните.", [
      ST("Alo, neredesiniz?", "Алло, где вы?", "Извинитесь и скажите, что опоздаете на десять минут.", ["Özür dilerim, on dakika geç kalacağım.", "Kusura bakmayın, on dakika gecikeceğim.", "Özür dilerim, on dakika gecikiyorum."], ["dakika"], "Опоздать — geç kalmak.", "«Kusura bakmayın» — «не обижайтесь, извините», очень вежливо."),
      ST("Sorun değil, bekliyorum.", "Ничего страшного, я жду.", "Поблагодарите и скажите, что скоро будете.", ["Teşekkürler, hemen geliyorum.", "Teşekkür ederim, birazdan oradayım.", "Sağ olun, geliyorum."], ["geliyorum"], "Иду / еду — geliyorum.", "«Birazdan oradayım» — скоро буду.")
    ]),
    SC("ts16", "daily", "Билет на автобус", "Вы покупаете билет на междугородний автобус.", [
      ST("Buyurun?", "Слушаю вас.", "Попросите один билет в Анкару на завтра.", ["Yarın için Ankara'ya bir bilet, lütfen.", "Yarın Ankara'ya bir bilet istiyorum.", "Ankara'ya yarına bir bilet, lütfen."], ["bilet"], "Билет — bilet.", "В Анкару — Ankara'ya (окончание направления -ya после гласной)."),
      ST("Saat kaçta olsun?", "На какое время?", "Скажите: утром, если можно.", ["Mümkünse sabah.", "Sabah, mümkünse.", "Sabah olursa iyi olur."], ["sabah"], "Утром — sabah.", "«Mümkünse» — если возможно."),
      ST("Sabah dokuzda var. Cam kenarı mı, koridor mu?", "Есть в девять утра. У окна или у прохода?", "Выберите место у окна.", ["Cam kenarı, lütfen.", "Cam kenarı olsun.", "Cam kenarı."], ["cam"], "У окна — cam kenarı.", "")
    ]),
    SC("ts17", "daily", "Вызов сантехника", "У вас на кухне течёт кран, вы звоните мастеру.", [
      ST("Alo, buyurun.", "Алло, слушаю.", "Скажите, что на кухне течёт кран.", ["Mutfakta musluk damlatıyor.", "Mutfaktaki musluk su kaçırıyor.", "Mutfakta musluk akıtıyor."], ["musluk"], "Кран — musluk.", "«Damlatıyor / su kaçırıyor» — капает, протекает."),
      ST("Yarın sabah gelebilirim.", "Могу прийти завтра утром.", "Спросите, во сколько точно.", ["Saat kaçta gelirsiniz?", "Tam olarak saat kaçta?", "Saat kaçta?"], ["kaçta"], "", ""),
      ST("Saat onda.", "В десять.", "Согласитесь и скажите, что пришлёте адрес сообщением.", ["Tamam, adresi mesaj atarım.", "Tamam, adresi mesajla gönderirim.", "Olur, size adresi mesaj atarım."], ["adresi"], "Сообщением — mesajla.", "")
    ]),
    SC("ts18", "daily", "День рождения коллеги", "У коллеги сегодня день рождения.", [
      ST("", "", "Поздравьте коллегу с днём рождения.", ["Doğum günün kutlu olsun!", "İyi ki doğdun!", "Doğum gününüz kutlu olsun!"], ["kutlu"], "Шаблон: «… kutlu olsun!»", "«İyi ki doğdun!» — дословно «хорошо, что ты родился» — самое тёплое поздравление."),
      ST("Çok teşekkür ederim!", "Большое спасибо!", "Пожелайте долгих лет.", ["Nice yıllara!", "Nice mutlu yıllara!"], ["nice"], "", "«Nice yıllara!» — «многих лет!»: так желают долгой жизни.")
    ]),
    SC("ts19", "daily", "Праздник у соседей", "Наступил байрам, вы встретили соседку.", [
      ST("", "", "Поздравьте соседку с праздником.", ["Bayramınız kutlu olsun!", "İyi bayramlar!", "Bayramınız mübarek olsun!"], [], "Праздник — bayram.", "«İyi bayramlar» подходит к любому празднику."),
      ST("Sizin de bayramınız kutlu olsun! Buyurun, tatlı alın.", "И вас с праздником! Угощайтесь сладким.", "Поблагодарите: «спасибо, вы очень любезны».", ["Teşekkürler, çok naziksiniz.", "Çok teşekkür ederim, çok naziksiniz.", "Sağ olun, çok naziksiniz."], ["naziksiniz"], "Любезный — nazik.", "На праздник принято угощать гостей и соседей сладостями.")
    ]),
    SC("ts20", "daily", "Говорят слишком быстро", "В госучреждении служащий объясняет слишком быстро.", [
      ST("Şu formu doldurup ikinci kata çıkmanız lazım, oradan da…", "Вам нужно заполнить эту форму и подняться на второй этаж, а там…", "Попросите говорить медленнее.", ["Daha yavaş konuşabilir misiniz?", "Biraz daha yavaş, lütfen.", "Yavaş konuşur musunuz, lütfen?"], ["yavaş"], "Медленно — yavaş.", ""),
      ST("Tabii. Formu doldurun, sonra ikinci kata çıkın.", "Конечно. Заполните форму, потом поднимитесь на второй этаж.", "Скажите, что поняли, и спросите, где лифт.", ["Anladım. Asansör nerede?", "Anladım, teşekkürler. Asansör nerede?", "Tamam, anladım. Asansör nerede acaba?"], ["asansör"], "Лифт — asansör.", "«Acaba» смягчает вопрос: «интересно, где…?»"),
      ST("Koridorun sonunda.", "В конце коридора.", "Поблагодарите.", ["Teşekkür ederim.", "Çok teşekkürler.", "Sağ olun."], [], "", "")
    ]),

    // ================= СТРОЙКА =================
    SC("tk01", "work", "Первый день на стройке", "Прораб-турок встречает вас на площадке.", [
      ST("Hoş geldiniz! Yeni mühendis siz misiniz?", "Добро пожаловать! Новый инженер — это вы?", "Скажите: да, меня зовут Айсена.", ["Evet, benim adım Aisena.", "Evet, benim. Adım Aisena.", "Evet, ben yeni mühendisim. Adım Aisena."], ["aisena"], "", ""),
      ST("Önce iş güvenliği. Baretiniz var mı?", "Сначала техника безопасности. У вас есть каска?", "Скажите, что каски нет, и спросите, где её взять.", ["Hayır, yok. Nereden alabilirim?", "Baretim yok. Nereden alabilirim?", "Yok, nereden alabilirim?"], ["nereden"], "Откуда / где взять — nereden.", "«Baret» — каска, «yelek» — жилет. Без них на площадку не пускают."),
      ST("Depodan alın.", "Возьмите на складе.", "Спросите, где склад.", ["Depo nerede?", "Depo ne tarafta?", "Affedersiniz, depo nerede?"], ["depo"], "Склад — depo.", "")
    ]),
    SC("tk02", "work", "Заказ цемента", "Вы звоните поставщику стройматериалов.", [
      ST("Alo, buyurun.", "Алло, слушаю.", "Скажите, что вам нужно двести мешков цемента.", ["İki yüz torba çimento lazım.", "İki yüz torba çimento istiyoruz.", "Bize iki yüz torba çimento lazım."], ["torba", "çimento"], "Мешок — torba.", "Нужно — lazım: «Çimento lazım» — нужен цемент."),
      ST("Ne zaman lazım?", "Когда нужно?", "Скажите: завтра до полудня.", ["Yarın öğlene kadar.", "Yarın öğleden önce.", "Yarın öğleden önce lazım."], ["yarın"], "До — kadar.", ""),
      ST("Tamam, adres neresi?", "Хорошо, какой адрес?", "Скажите, что пришлёте геолокацию сообщением.", ["Konumu mesajla atarım.", "Size konum atarım.", "Konumu mesaj olarak gönderiyorum."], ["konum"], "Геолокация — konum.", "")
    ]),
    SC("tk03", "work", "Проверка кладки", "Вы проверяете кладку из газоблока.", [
      ST("", "", "Скажите рабочему, что стена получилась кривой.", ["Bu duvar eğri olmuş.", "Duvar eğri olmuş.", "Bu duvar düz değil."], ["duvar"], "Кривой — eğri.", "«Eğri olmuş» — получилось криво. «Şakülünde değil» — не по отвесу."),
      ST("Hangi duvar?", "Какая стена?", "Скажите: вот эта, справа.", ["Şu sağdaki.", "Sağdaki duvar.", "Şu sağdaki duvar."], ["sağdaki"], "Справа — sağda, тот, что справа — sağdaki.", ""),
      ST("Tamam, düzeltiriz.", "Хорошо, исправим.", "Попросите переделать до завтра.", ["Yarına kadar yeniden yapın, lütfen.", "Yarına kadar düzeltin, lütfen.", "Lütfen yarına kadar düzeltin."], ["yarına"], "До завтра — yarına kadar.", "«Yeniden yapın» — переделайте.")
    ]),
    SC("tk04", "work", "Заливка бетона", "Сегодня заливают плиту перекрытия.", [
      ST("Beton ne zaman geliyor?", "Когда приедет бетон?", "Скажите, что первый миксер будет в девять утра.", ["İlk mikser sabah dokuzda geliyor.", "Sabah dokuzda ilk mikser gelecek.", "Saat dokuzda geliyor."], ["dokuzda"], "В девять — dokuzda.", "«Mikser» — автобетоносмеситель."),
      ST("Pompa hazır mı?", "Насос готов?", "Скажите: да, насос готов, арматура проверена.", ["Evet, pompa hazır. Demirler kontrol edildi.", "Pompa hazır, donatı kontrol edildi.", "Evet, hazır. Demir kontrolü yapıldı."], ["hazır"], "Арматура — demir / donatı.", "Перед заливкой всегда проверяют армирование."),
      ST("Döküm bitti.", "Заливка закончена.", "Напомните, что бетон нужно поливать водой.", ["Betonu sulamayı unutmayın.", "Betonu sulayın, lütfen.", "Beton sulanmalı."], ["beton"], "Поливать — sulamak.", "Уход за бетоном: первые дни его поливают, чтобы не потрескался.")
    ]),
    SC("tk05", "work", "Работа на высоте", "Вы видите рабочего на лесах без страховки.", [
      ST("", "", "Крикните: «Стой! Пристегни страховочный пояс!»", ["Dur! Emniyet kemerini bağla!", "Dur! Kemerini bağla!", "Dur! Emniyet kemerini bağlayın."], ["dur"], "Стой — dur.", "«Emniyet kemeri» — страховочный пояс; «iskele» — леса."),
      ST("Abla, iki dakikalık iş…", "Сестрёнка, тут работы на две минуты…", "Скажите, что без пояса работать запрещено.", ["Kemersiz çalışmak yasak.", "Emniyet kemeri olmadan çalışmak yasak.", "Kemer olmadan çalışamazsın."], ["yasak"], "Запрещено — yasak.", "«Abla» — «старшая сестра»: так уважительно обращаются к женщине."),
      ST("Tamam, bağlıyorum.", "Ладно, пристёгиваюсь.", "Скажите: спасибо, безопасность прежде всего.", ["Teşekkürler, önce güvenlik.", "Sağ ol, önce iş güvenliği.", "Önce güvenlik!"], ["güvenlik"], "Безопасность — güvenlik.", "")
    ]),
    SC("tk06", "work", "Обмеры", "Вы с мастером замеряете комнату.", [
      ST("Odanın eni ne kadar?", "Какая ширина комнаты?", "Скажите: три метра сорок сантиметров.", ["Üç metre kırk santim.", "Üç metre kırk santimetre.", "3 metre 40 santim."], ["metre"], "Сантиметр в речи — santim.", "Ширина — en, длина — boy, высота — yükseklik."),
      ST("Ya boyu?", "А длина?", "Скажите: ровно пять метров.", ["Tam beş metre.", "Beş metre.", "Boyu beş metre."], ["beş"], "Ровно — tam.", ""),
      ST("Tavan yüksekliği ne kadar?", "Какая высота потолка?", "Скажите: два семьдесят.", ["İki yetmiş.", "İki metre yetmiş santim.", "2 metre 70 santim."], ["yetmiş"], "Семьдесят — yetmiş.", "Как и по-русски, часто говорят коротко: «iki yetmiş».")
    ]),
    SC("tk07", "work", "Сроки на планёрке", "На планёрке спрашивают о сроках штукатурки.", [
      ST("Sıva ne zaman biter?", "Когда закончится штукатурка?", "Скажите: к пятнице.", ["Cumaya kadar biter.", "Cumaya kadar bitireceğiz.", "Cuma günü biter."], ["cuma"], "Пятница — cuma.", "«Cumaya kadar» — к пятнице (до пятницы)."),
      ST("Gecikme var mı?", "Есть отставание?", "Скажите: да, мы отстаём от графика, не хватает рабочих.", ["Evet, programın gerisindeyiz. İşçi eksik.", "Programın gerisindeyiz, işçi yetmiyor.", "Evet, gecikme var. İşçi eksik."], ["işçi"], "Отставать от графика — programın gerisinde olmak.", ""),
      ST("Ne yapalım?", "Что будем делать?", "Предложите взять ещё двух рабочих.", ["İki işçi daha alalım.", "İki usta daha lazım.", "İki kişi daha alalım."], ["daha"], "Ещё — daha.", "«Usta» — мастер, «işçi» — рабочий.")
    ]),
    SC("tk08", "work", "Приёмка плитки", "Вы принимаете работу плиточника в санузле.", [
      ST("", "", "Скажите, что швы неровные.", ["Derzler düzgün değil.", "Derzler eğri.", "Derzler düz değil."], ["derzler"], "Шов — derz.", "Ровный — düzgün; «Derzler düzgün olsun» — швы должны быть ровными."),
      ST("Hangileri?", "Какие?", "Скажите: вот здесь, у двери.", ["Şurada, kapının yanında.", "Burada, kapının yanında.", "Kapının yanındakiler."], ["kapının"], "Дверь — kapı, у двери — kapının yanında.", ""),
      ST("Tamam, söküp tekrar döşerim.", "Хорошо, сниму и переложу.", "Скажите: и проверьте уровнем.", ["Su terazisiyle kontrol edin.", "Su terazisiyle de kontrol edin, lütfen.", "Teraziyle kontrol edin."], ["kontrol"], "Уровень — su terazisi.", "")
    ]),
    SC("tk09", "work", "Гипсокартон в ванной", "Мастер по гипсокартону задаёт вопросы.", [
      ST("Banyoya hangi alçıpan?", "Какой гипсокартон в ванную?", "Скажите: только влагостойкий (зелёный).", ["Sadece yeşil alçıpan.", "Suya dayanıklı alçıpan.", "Yeşil, suya dayanıklı olan."], ["yeşil"], "Зелёный — yeşil.", "Влагостойкий гипсокартон часто называют по цвету — «yeşil alçıpan»."),
      ST("Profil aralığı kaç olsun?", "Какой шаг профилей?", "Скажите: сорок сантиметров.", ["Kırk santim.", "Kırk santimetre.", "40 santim."], ["kırk"], "Сорок — kırk.", "")
    ]),
    SC("tk10", "work", "Объёмы и оплата", "Субподрядчик пришёл за оплатой выполненных работ.", [
      ST("Hakedişi ne zaman ödersiniz?", "Когда оплатите выполненные работы?", "Скажите, что сначала нужно проверить объёмы.", ["Önce metrajı kontrol etmemiz lazım.", "Önce metrajı kontrol edelim.", "Önce metraj kontrol edilecek."], ["metraj"], "Объёмы работ — metraj.", "«Hakediş» — акт выполненных работ и оплата по нему."),
      ST("Metraj hazır, size gönderdim.", "Объёмы готовы, я вам отправил.", "Скажите: хорошо, посмотрю сегодня и отвечу завтра.", ["Tamam, bugün bakıp yarın dönüş yaparım.", "Tamam, bugün bakarım, yarın cevap veririm.", "Bugün inceleyip yarın dönerim."], ["yarın"], "Ответить — dönüş yapmak / cevap vermek.", "")
    ]),
    SC("tk11", "work", "Обход перед сдачей", "Вы осматриваете квартиру перед сдачей.", [
      ST("", "", "Скажите, что здесь трещина.", ["Burada çatlak var.", "Duvarda çatlak var.", "Burada bir çatlak var."], ["çatlak"], "Трещина — çatlak.", ""),
      ST("Küçük bir şey, boyayla kapanır.", "Ерунда, закроется краской.", "Возразите: нет, сначала отремонтировать, потом красить.", ["Hayır, önce tamir edin, sonra boyayın.", "Olmaz, önce tamir, sonra boya.", "Hayır, önce macunlayın, sonra boyayın."], ["önce", "sonra"], "Сначала — önce, потом — sonra.", "«Bu kabul edilemez» — «это неприемлемо», если нужно сказать строже."),
      ST("Peki.", "Ладно.", "Попросите сфотографировать и внести в список недоделок.", ["Fotoğraf çekin ve eksik listesine yazın.", "Fotoğraf çekin, eksikler listesine ekleyin.", "Fotoğrafını çekip listeye yazın."], ["fotoğraf"], "Сфотографируйте — fotoğraf çekin.", "«Eksik listesi» — список недоделок.")
    ]),
    SC("tk12", "work", "Утреннее совещание", "Вы ведёте утреннее совещание.", [
      ST("", "", "Начните: «Доброе утро, давайте начнём».", ["Günaydın, başlayalım.", "Herkese günaydın, başlayalım.", "Günaydın, toplantıya başlayalım."], ["başlayalım"], "Давайте начнём — başlayalım.", ""),
      ST("Kaba inşaat ne durumda?", "Как дела с каркасом?", "Скажите, что сорок процентов готово.", ["Yüzde kırkı bitti.", "Yüzde kırk bitti.", "Kaba inşaatın yüzde kırkı bitti."], ["yüzde"], "Процент — yüzde (ставится перед числом).", "«Kaba inşaat» — каркас и коробка здания, «ince işler» — отделка."),
      ST("Tamam, teşekkürler.", "Хорошо, спасибо.", "В конце попросите разослать протокол всем.", ["Tutanağı herkese gönderin, lütfen.", "Toplantı notlarını herkese gönderin.", "Tutanağı herkese mail atın, lütfen."], ["herkese"], "Всем — herkese.", "«Tutanak» — протокол.")
    ]),
    SC("tk13", "work", "Штукатурка", "Мастер-штукатур уточняет детали.", [
      ST("Sıvaya hangi odadan başlayalım?", "С какой комнаты начнём штукатурку?", "Скажите: с кухни.", ["Mutfaktan başlayın.", "Mutfaktan başlayalım.", "Mutfaktan."], ["mutfaktan"], "С кухни — mutfaktan.", ""),
      ST("Boyaya ne zaman geçelim?", "Когда переходить к покраске?", "Скажите: дождитесь, пока высохнет, потом грунт.", ["Kurumasını bekleyin, sonra astar.", "Önce kurumasını bekleyin, sonra astar atın.", "Kurumasını bekleyin, sonra astar sürün."], ["kurumasını"], "Грунтовка — astar.", "«Kurumasını bekleyin» — дождитесь, пока высохнет."),
      ST("Tamam, abla.", "Хорошо, сестрёнка.", "Попросите убрать строительный мусор после работы.", ["İş bitince molozu temizleyin.", "İşten sonra molozu toplayın, lütfen.", "Bitince ortalığı temizleyin."], [], "Строительный мусор — moloz.", "")
    ])
  ];

  AR.courseData = AR.courseData || {};
  AR.courseData.tr = AR.courseData.tr || {};
  AR.courseData.tr.scenarios = LIST;
})(window.AR);
