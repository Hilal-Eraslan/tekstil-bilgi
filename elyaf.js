/* ELYAF sekmesinin içeriği (ELYAF.docx dosyasından).
   Yeni bilgi eklemek için ilgili başlığın altına aynı biçimde satır eklemek yeterli. */
BOLUM('elyaf', {
  gruplar: [
    ['temel', 'Temel bilgiler'],
    ['bitkisel', 'Bitkisel lifler'],
    ['hayvansal', 'Hayvansal lifler'],
    ['kimyasal', 'Kimyasal (yapay) lifler']
  ],
  tablo: ['nem', 'burusma', 'isi'],
  kars: { baslik: 'Lifleri karşılaştır', alt: 'Nem, buruşma, dayanım yan yana', ilk: ['pamuk', 'keten', 'viskoz'], tur: 'lif' },
  konular: [

/* ================= TEMEL ================= */
{ id: 'temel-kavramlar', grup: 'temel', ad: 'Tekstil ve lif nedir?', doku: 'temel', kisaca: 'Lif, elyaf, iplik ve doğal liflerin payı',
  bloklar: [
    { b: 'Lif, elyaf, iplik', tip: 'gorsel', c: 'lifIplik', acik: 1, s: [
      ['Lif', 'İpliğin en küçük yapı taşıdır.'], ['Elyaf', 'Liflerin topluluğuna denir.'], ['İplik', 'Elyafların işlenmiş haline denir.']] },
    { b: 'Tekstil nedir?', tip: 'metin', acik: 1, p: [
      '**Tekstil** sözcüğü; elyafın elde edilmesinden, dokunmuş veya örülmüş kumaş haline getirilinceye kadar geçirdiği aşamaları kapsayan bir terimdir.',
      '**Tekstil terbiyesi**, genel olarak dokunmuş veya örülmüş kumaşın mamül haline gelmesine kadar gördüğü işlemlerin genel adıdır. Ön terbiye, boyama, apre ve diğer bitim işlemlerini içerir.'] },
    { b: 'Doğal lifler ve payları', tip: 'pay', acik: 1, s: [['Bitkisel', 61, '%61'], ['Kimyasal', 34, '%34'], ['Hayvansal', 5, '%5']], p: [
      'Dünyada çeşitli amaçlar için kullanılan liflerin yaklaşık %61’i bitkisel, %5’i hayvansal, %34’ü kimyasal kökenlidir. Bitkisel lifler içinde pamuk, toplam lif üretiminin %54’ünü vererek en önemli yeri almaktadır.',
      'Doğal liflerin yapay liflere oranla özellikle insan sağlığı yönünden çok olumlu özelliklere sahip olması, doğal liflere olan isteği artırmaktadır.'] }
  ] },

/* ================= PAMUK ================= */
{ id: 'pamuk', grup: 'bitkisel', ad: 'Pamuk', doku: 'pamuk', kisaca: 'Dayanıklı, emici, çok buruşur', karsilastir: 1,
  belirgin: 'Dayanıklı, emici, yaş kopma dayanıklılığı yüksek, buruşur, yavaş kurur, yıkandığında çeker',
  hizli: ['uzunluk', 'incelik', 'nem', 'birlesim'],
  oz: {
    incelik: ['1,2–4,5 dtex', 'Pamuğun lif inceliği lifin uzunluğu ile bağlantılıdır. Buna göre en uzun lifler en inceleridir. Her bir lifin çapı 0,012 ile 0,045 mm arasındadır. Bu 1,2 ile 4,5 dtex karşılığıdır.\nİnce – çok ince. Uzun olanlar: daha ince. Kısa olanlar: daha kaba.'],
    uzunluk: ['10–55 mm', '10 - 55 mm. Uzunluk sınıfları için aşağıdaki “Lif uzunluğuna göre standartlar” bölümüne bak.'],
    yapi: ['Kıvrımlı, ezilmiş hortum', 'Düzenli olmayan S ve Z kıvrımlı ezilmiş bir hortum görünümünde.'],
    birlesim: ['Selüloz %91', 'Selüloz %91, diğer %9.'],
    renk: ['Bölgeye göre değişir', 'Pamuğun rengi yetiştiği bölgeye göre değişir.\n• Kar beyaz (örneğin ABD’de Sea Island)\n• Beyaz (örneğin ABD’de Louisiana, Upland, Güney Amerika’da Lima / Peru)\n• Krem rengi, sarımtırak (örneğin Mısır’da Aşmoni/Mako)\n• Gri, sarı, kahverengi (örneğin Doğu Hindistan’da Bengal)'],
    parlaklik: ['Mat (Mako: parlak)', 'Pamuk doğal bir matlığa sahiptir. Mısır’da yetişen pamuk türünün dışındakiler (Mako: parlak) mattır.'],
    nem: ['%8,5 (çok nemlide %32)', 'Pamuk normal iklimde kendi ağırlığının %8,5’i; aşırı nemli ortamlarda ise %32’si kadar nem çektiği halde bu nem hissedilmez.', '%8,5–32'],
    burusma: ['Çok buruşur', 'Pamuk, selülozik bir lif olduğundan çok buruşur.'],
    kopma: ['Yaş, kurudan yüksek', 'Uzun lifli pamuklar çok sağlamdır. Yaş kopma dayanıklılığı, kuru kopma dayanıklılığından daha fazladır.'],
    surtunme: ['Yüksek', 'Sürtünme ve aşınma sağlamlığı: Lifin sürtünme sağlamlığı fazladır, bundan dolayı uzun süre kullanılabilir.'],
    isi: ['Çok az', 'Sıcak tutma özelliği çok azdır, çünkü söz konusu lif ısıyı çevreye çok iyi aktarır.'],
    yanma: ['Çabuk, parlak', 'Çabuk, parlak, alevden çekildiğinde de yanar.'], koku: ['Yanık kağıt', 'Yanık kağıt kokusu.'], artik: ['Açık gri kül', 'Açık gri, kül.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Yakma deneyi', tip: 'yakma', acik: 1 },
    { b: 'Mikroskop altında', tip: 'gorsel', c: 'pamukMikro', acik: 1, p: ['Pamuk, kıvrımlı değildir. Mikroskop altında bakıldığında lifin kendi çevresinde dönmüş olduğu görülür.'], s: [
      ['Boyuna görünümü', 'Hortum gibi kıvrımlı bir şerit. Yukarıya doğru kıvrılmış kenarlar.'], ['Enine kesiti', 'Boşluklar (içte hücre kanalı). Böbrek şeklinde enine kesit.']] },
    { b: 'Lif uzunluğuna göre standartlar', not: 'Üniversal pamuk standartları', tip: 'aralik', birim: 'mm', max: 55, s: [
      ['Kısa lifler', 0, 26, '26 mm’den kısa', 'Pamuk liflerinin %90’ı, 26 mm’den daha kısa (örn. Doğu Hindistan’da Bengal cinsi).'],
      ['Orta uzun lifler', 26, 29, '26–29 mm', 'Pamuk liflerinin %1-3’ü 26 ile 29 mm (örn. ABD’de Upland cinsi). Ege pamuğunun %80-90’ı orta uzunlukta olup, parlak ve boya alma özelliği fazladır.'],
      ['Uzun lifler', 30, 38, '30–38 mm', 'Pamuk liflerinin %7 ile 8’i 30 ile 38 mm (örn. Mısır’da Mako cinsi). (Pima pamuğu ABD, Giza pamuğu Mısır)'],
      ['Çok uzun lifler', 39, 55, '39 mm ve üstü', 'Pamuk liflerinin %2 ile 3’ü 39 mm ve daha fazla, kalite açısından en iyi pamuktur (örneğin Güney Amerika’da Peru cinsi, ABD’de Sea Island cinsi).']] },
    { b: 'Çiçekten tohuma', tip: 'gorsel', c: 'pamukAsama' },
    { b: 'Pamuğun eldesi', not: 'Tarladan ipliğe akış', tip: 'akis', s: [
      ['1', 'Pamuk bitkisi', '', 'pamukBitki', ['Açık sarı veya pembe çiçeklerden, olgunlaşma zamanında patlayan ceviz büyüklüğünde kozalar meydana gelir.', 'Üç ile beş bölmeye sahip kozanın her bir bölmesinde kahve tanesi büyüklüğünde ona yakın tohum taneciği vardır.', 'Her bir tohum taneciğinin yüzeyi çok ince tohum lifleri (tohum kılı) ile sarılıdır.']],
      ['2', 'Pamuğun kozadan toplanması (Hasat)', '', 'koza', ['Hasat zamanında tohum lifleri patlamış kozalardan tohumlarla beraber el veya makinelerle toplanır ve daha sonra tohumdan arındırma yerlerinde çırçır makineleri ve çırçırlama işlemi ile tohumlardan temizlenir.']],
      ['3', 'Tohumdan arındırma', '', 'tohumlar', ['Toplanan pamuk, tohumdan arındırma yerlerinde çırçır makineleri ile çırçırlama işlemine alınır.']],
      ['4', '1. Çırçırlama', 'Tohum ile uzun lifler birbirinden ayrılır.', 'circir', ['Tarladan toplanan pamuk, iki farklı işlemle çekirdeğinden ayrılarak lif haline getirilerek balyalanır.', 'Rollergin ile çırçırlama', 'Sawgin ile çırçırlama']],
      { kol: 'Uzun lifler buradan iplik olur', s: [
        ['5a', 'Tohum lifleri', 'uzun lifler', 'uzunLif', []],
        ['6', 'Lif eldesi', 'uzun pamuk lifleri', 'iplik', []],
        ['7', 'Pamuk balyalama ve sınıflandırma', '', 'balya', ['Jüt ve metal şeritlerle sarılmış ve sıkıştırılmış balyalar halindeki pamuk daha sonra eğirme tesislerine götürülür.', 'Pamuk balyalama işlemi sırasında eksperler tarafından sınıflandırılır. Sınıflamaya baz olarak yetiştiği bölgesi, derecesi, yabancı madde miktarı, rengi göz önüne alınır.', 'Örnek sınıflandırma işaretleri: St 1 Ege HB, St 1 Ekstra Beyaz, Benekli, Yağmur yemiş / yememiş.']],
        ['8', 'Pamuk eğirme tesisleri', '', 'fabrika', ['Uzun lifler iplik üretiminde kullanılır.']]] },
      { kol: 'Tohum tarafı yağ, kâğıt ve kimyasal life gider', s: [
        ['5b', 'Tohum', 'üzerinde kısa lifler bulunur', 'kisaTohum', []],
        ['6b', '2. Çırçırlama', 'Tohumun üzerindeki kısa lifler alınır.', 'circir', []],
        ['7b', 'Tohum', 'temizlenmiş', 'tohumlar', ['Pamuk tohumlarından ayrıca yemeklik yağ da elde edilir.', 'Yağ fabrikalarında tohumlar önce linter denilen çok kısa ve eğirilemez liflerden ayrılırlar.']],
        ['7c', 'Linter', 'kısa pamuk lifleri', 'linter', ['Söz konusu linterler, pamuk gibi neredeyse saf selülozdan meydana gelmişlerdir ve kimyasal selülozik liflerin hammaddesini oluştururlar.']],
        ['8c', 'Selülozik kimyasal lifler ve kâğıt sanayii için hammadde eldesi', '', 'kagit', ['Linter, iplikte kullanılmaz. Kâğıt, selüloz ve kimyasal lif üretiminde kullanılır.']]] }] },
    { b: 'Yetiştiği iklim ve ülkeler', tip: 'metin', p: [
      '**İklim:** Pamuk bitkisi sıcak iklime sahip nemli toprakları sever, ancak olgunlaşma ve hasat zamanında yağmur yağmamalıdır, bu açıdan yalnızca 46° kuzey ve 36° güney enlemleri arasında yetişir.',
      '**Üretim yapılan ülkeler:** ABD, Brezilya, Çin, eski Sovyetler Birliği, Hindistan, Meksika, Mısır, Pakistan ve Türkiye’dir. Türkiye pamukları, bölgesel olarak Ege, Çukurova, Antalya diye sınıflandırılır.'] },
    { b: 'Dünya pamuk üretimi ve cinsleri', tip: 'liste', p: ['Bildiğiniz gibi, elyafı uzun olan pamuk cinsleri tercih edilir. Uzun elyaflı pamuklar penye iplik üretiminde kullanılır.'], s: [
      ['Çin', 'Orta ve kısa elyaftır.'],
      ['Amerika', 'Her çeşit elyaf vardır. Uzun elyaf üretimi oranının en fazlasını oluşturur. Menfis pamuğu, Ege pamuğu ayarındadır.'],
      ['Hindistan', 'Orta elyaf grubundadır.'],
      ['Pakistan', 'Kısa lifli elyaftır.'],
      ['Özbekistan ve Türk Cumhuriyetleri', 'Pamuğu yöresel toplamadıkları için pamuk kalitesi düşüktür.'],
      ['Brezilya', 'Amerikan pamuğu ayarındadır.'],
      ['Türkiye', 'Üretimde düşüş sürüyor.'],
      ['Afrika Ülkeleri', 'Mısır, Zimbabwe, Çad ve Sudan’da üretim görülmektedir.'],
      ['Yunanistan', 'Kaliteli ve ucuz üretim yapılıyor.'],
      ['Avustralya', 'Orta elyaf grubundadır.']] }
  ] },

/* ================= KETEN ================= */
{ id: 'keten', grup: 'bitkisel', ad: 'Keten', doku: 'keten', kisaca: 'Serin tuşe, çok dayanıklı, çok buruşur', karsilastir: 1,
  belirgin: 'Düz, serin tuşe, emici, yüksek yaş kopma dayanıklılığı, buruşur, yavaş kurur, yıkandığında çeker',
  hizli: ['uzunluk', 'incelik', 'nem', 'birlesim'],
  oz: {
    incelik: ['Kabadan inceye', 'Kabadan inceye.'],
    uzunluk: ['600–1.000 mm', '600 - 1.000 mm.\nLif demetlerinin uzunluğu 30-90 cm, tek liflerin uzunluğu ise iki ile dört cm arasındadır. Taranmış keten, çaylama yöntemine bağlı olarak lif demetlerinden de oluşabilir. Ağartma derecesine bağlı olarak, keten bezindeki bitkisel zamk bir miktar giderilir. Ayrıca yapılan sayısız yıkama işleminden sonra da lif demetleri ayrışır ve keten bezinde sadece tek lifler kalır. Liflerin uzunluğu ve işleniş biçimi ketenin kalitesini belirlemektedir.'],
    yapi: ['Bambu gibi boğumlu', 'Bambu çubuğu şeklinde kalınlaşmalar.'],
    birlesim: ['Selüloz %80', 'Selüloz %80, diğer %20.'],
    kivrim: ['Düz, kıvrımsız', 'Pamuk liflerinin aksine keten lifleri düz ve kıvrımsızdır.'],
    renk: ['Mat sarı – gümüşi gri', 'İyi çaylanmış ve olgunlaşmış keten liflerinin rengi mat sarı ile gümüşi gri arasındadır. Ağartma maddeleri (örneğin tam yıkama maddesi) ile lif bembeyaz olur.'],
    parlaklik: ['Hafif parlak', 'Keten lifi sahip olduğu düz yüzeyden dolayı hafif parlaktır.'],
    nem: ['%23 (çok nemli havada)', 'Çok nemli havada kendi ağırlığının %23’ü kadardır, yani yüksektir.'],
    burusma: ['Çok fazla buruşur', 'Buruşma özelliği çok fazladır.'],
    kopma: ['Çok yüksek, yaşta %10 fazla', 'Çok yüksektir. İyi kalite ketende pamuktan daha yüksektir. Yaş kopma dayanıklılığı, kuru liflerden %10 daha fazladır. Yani kullanılan malzeme çamaşır makinesinde rahatlıkla yıkanabilir.'],
    surtunme: ['Pamuktan az', 'Pamuğa göre daha azdır.'],
    asinma: ['Az aşınır', 'Keten az aşınır. Bu nedenle keten bezleri yıpranmaz ve çok dayanıklıdır.'],
    isi: ['Serin tutar', 'Bir selüloz lifi olan keten, iyi bir ısı iletkenidir. Yani sıcak değil, serin tutar.'],
    yanma: ['Çabuk, parlak', 'Çabuk, parlak, alevden çekildiğinde de yanar.'], koku: ['Yanık kağıt', 'Yanık kağıt kokusu.'], artik: ['Açık gri kül', 'Açık gri, kül.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Yakma deneyi', tip: 'yakma', acik: 1 },
    { b: 'Mikroskop altında', tip: 'gorsel', c: 'ketenMikro', acik: 1 },
    { b: 'Keten bitkisi', tip: 'gorsel', c: 'ketenBitki' },
    { b: 'Keten lifinin eldesi', not: 'Tarladan ipliğe akış', tip: 'akis', s: [
      ['1', 'Lif üretimine uygun keten yetiştirilir', '', 'keten', ['Lif eldesi için yetiştirilen keten türleri uzun saplı, dalları az ve lifleri çok olan türlerdir.', 'Keten bitkisindeki lifler, gövdenin kabuk bölümünde birbirine yapışık halde bulunan demet liflerden (teknik lifler) oluşurlar.']],
      ['2', 'Hasat (Köküyle sökme)', '', 'sokum', ['Belirli bir olgunlaşma derecesinden sonra keten bitkileri günümüzde makineler aracılığı ile köküyle topraktan çıkarılıp tohumlardan arındırılır.']],
      ['3', 'Tohumdan arındırma', '', 'tohumlar', ['Bitki içinden ayrılan tohumlar preslenerek yağı çıkarılır. Keten yağı elde edilir.']],
      ['4', 'Çaylama', 'Çiğle çaylama, suyla çaylama', 'caylama', ['Mekanik işlemlerden önce lifleri zamklı maddelerden arındırmak için (çiğle çaylama, suyla çaylama) lif demetçikleri sapın odunsu kısmından ve kabuk artıklarından biyolojik yöntemler kullanılarak ayrıştırılır.', 'Söz konusu ayrıştırma, mekanik yollarla da yapılabilir (yeşil keten). Ancak böyle bir yöntem kullanıldığında ileriki işlem safhalarında ve genellikle ön iplik hazırlamada zamklı maddeyi uzaklaştırmak için ayrıca bir kimyasal işlem uygulamak gerekir.', 'Biyolojik ön işleme tabi tutulmuş liflerden oluşan ipliklerde de kaliteyi yükseltmek için kimyasal bir son işlemle beraber lifleri ağartma işlemi uygulanmaktadır.']],
      ['5', 'Kırma', '', 'kirma', ['Çaylamadan çıkan saplar kırma makinalarında ezilerek odunsu kısımlar parçalanır.', 'Lif demetleri serbest hale gelmeye başlar.']],
      ['6', 'Çırpma', 'Çırpma işlemiyle odunsu parçalar liflerden ayrılır.', 'cirpma', ['Lifler işlenirken kurutulmuş gövde lifleri bitki gövdesindeki odunsu çekirdek kısmının ayrılması için kırma makineleri denilen dişli silindirler arasından geçirilerek hafifçe kırılarak ezilir. Kırılmış odun parçaları mengenez adı verilen çapraz mengenelerden geçirilerek çırpılır. Bu işlem sırasında uzun liflerle birlikte demet içinde bulunan kısa lifler (**çırpma keten**) ayrılır.', 'Çırpma keteni, eğirme işleminden önce iğne uçlu özel taraklarla taranır. Böylece mekanik olarak inceltilir. Bu şekilde oluşan taranmış ketenler keten iplikleri üretiminin temel materyalini oluşturur.', 'Çırpma keteninin taranması sırasında kısa lifler toplanır. Toplanan kısa liflerden çırpma keten lifleri ile birlikte iplik üretilir.']],
      ['7', 'Tarama', '', 'tarak', ['Lifler taranarak paralel hale getirilir ve kullanıma hazır lif elde edilir.', 'Tarama sırasında kısa lifler de ayrıca toplanabilir.']],
      ['8', 'Eğirme', '', 'ketenIplik', ['Taranmış uzun lifler eğirme işlemine tabi tutularak keten ipliği üretilir.', 'Keten iplik kavramı hem keten iplikleri hem de kısa liflerden üretilen iplikler için de geçerlidir.', 'Uzun liflerden iplik üretilir. Keten ipliği elde edilmiş olur.']],
      ['9', 'Kotonizasyon', 'İsteğe bağlı', 'koton', ['Keten lifleri alkalik banyolarda (soda, sud kostik, sabun) kaynatılmak suretiyle ya da sadece mekanik işlemlerle pamuksu bir görünüm kazanırlar. Bu işlem ile lif demetleri arasındaki bitki zamkı ayrışır. Malzeme daha ince ve yumuşak olur ve pamuk benzeri bir görünüm kazanır. Kotonize keten, genelde pamukla karıştırıldıktan sonra el işleri malzemesi olarak kullanılır. Kotonize keten, ketenin tipik özelliklerini taşımaz.', 'Kotonizasyon işleminde uzun lifler değil lifçikler, lif artıkları ya da tohumlu saplar kullanılır. Kotonizasyon işlemi ile en düşük kalite keten elde edilir.']]] },
    { b: 'Keten üreten başlıca ülkeler', tip: 'metin', p: ['Eski Sovyetler Birliği, Polonya, Fransa, Romanya, eski Çekoslovakya, Mısır, Çin, Belçika ve Hollanda’dır.'] }
  ] },

/* ================= DİĞER BİTKİSEL ================= */
{ id: 'diger-bitkisel', grup: 'bitkisel', ad: 'Diğer bitkisel lifler', doku: 'bitkisel', kisaca: 'Kenevir, rami, jüt, kapok, hindistan cevizi, manila, sisal',
  bloklar: [
    { b: 'Gövde lifleri', tip: 'kart', acik: 1, s: [
      { ad: 'Kenevir', ik: 'kenevir', et: 'Gövde lifi', s: [['Yetiştiği yer', 'Eski SSCB, Cezayir, İspanya, İtalya, Eski Yugoslavya'], ['Eldesi', '1,8 ile 2,4 m uzunluğunda, ketene benzer, lif demetleri taranarak elde edilir.'], ['Görünümü', 'Gri sarı, düz, mat, lif demetleri ketenden daha uzun ve kabadır. Demet uzunluğu: 2 metreye kadar, lif uzunluğu: 1,5 ile 4,5 cm.'], ['Özellikleri', 'Bitkisel lifler arasında en çok sağlamlığa sahiptir, çürümez, elâstikiyeti azdır, yakma deneyi ve mikroskop görüntüsü ketendeki gibidir.'], ['Kullanımı', 'Halıda alt temel dokumadır, branda, kemer, itfaiye hortumları, halatlar, sağlam bükümlü iplikler.']] },
      { ad: 'Rami', ik: 'rami', et: 'Gövde lifi', s: [['Yetiştiği yer', 'Doğu Asya, özellikle Çin (Çin otu veya doğu sarmaşığı)'], ['Eldesi', 'Lifler, dış yüzeyden geniş şeritler halinde soyularak elde edilir ve kimyasal mekanik işleme tâbi tutulur.'], ['Görünümü', 'Demet uzunluğu: 2 ile 26 cm. Tek lifler: kar beyazdır.'], ['Özellikleri', 'Çok ince, yumuşak, çok dayanıklı, çok pahalı.'], ['Kullanımı', 'Pek fazla önemi yoktur, özel ipliklerdir, tenis ayakkabıları, itfaiye atlama bezleri, el ve bulaşık bezleri.']] },
      { ad: 'Jüt', ik: 'jut', et: 'Gövde lifi', s: [['Yetiştiği yer', 'Hindistan, Pakistan, Bangladeş'], ['Eldesi', '3-5 m yüksekliğinde bir bitki, çaylama işleminden sonra lif çekilebilir.'], ['Görünümü', 'Lifler çok fazla odunsu madde içerir.'], ['Özellikleri', 'Dayanıklı, kırılgan, neme karşı hassas.'], ['Kullanımı', 'Genelde ambalaj ve kaplama bezi olarak kullanılır, halılarda alt dokumadır.']] }] },
    { b: 'Meyve lifleri', tip: 'kart', acik: 1, s: [
      { ad: 'Kapok', ik: 'kapok', et: 'Meyve lifi', s: [['Yetiştiği yer', 'Java, Sumatra, Sri Lanka, Hindistan, Afrika, Meksika, Brezilya'], ['Eldesi', 'Tropik bir ağacın meyve kapsülünün iç duvarındadır.'], ['Görünümü', 'Beyaz ile sarımsı kahverengi, çok parlak, uzunluğu 10 ile 30 cm kadardır.'], ['Özellikleri', 'Çok yumuşak, hemen kopar, eğirilemez; topaç haline gelir, temizlenmez.'], ['Kullanımı', 'Dolgu materyali olarak (yastık, yatak, uyku tulumunda).']] },
      { ad: 'Hindistan cevizi', ik: 'hindistan', et: 'Meyve lifi', s: [['Yetiştiği yer', 'Hindistan, Sri Lanka, Endonezya, Çin, Meksika, Güney Denizi Adaları, Filipinler'], ['Eldesi', 'Hindistan cevizi kabuğundan elde edilir. Balçıklı kurutmadan sonra lifler teker teker ayrışır.'], ['Görünümü', 'Kızıl-kahverengindedir, 15-30 cm uzunluktadır.'], ['Özellikleri', 'Elâstiktir, aşınmaya çok dayanıklıdır, nemden etkilenmez, çürümez.'], ['Kullanımı', 'Halatlar, yolluklar, halılar.']] }] },
    { b: 'Yaprak lifleri', tip: 'kart', acik: 1, p: ['Her iki kenevir türü de liflerin etli kısmından arındırılması ve açığa çıkartılıp güneşte kurutulmasıyla elde edilir.'], s: [
      { ad: 'Manila keneviri', ik: 'manila', et: 'Yaprak lifi', s: [['Yetiştiği yer', 'Filipinler'], ['Eldesi', 'Bir muz türüdür.'], ['Özellikleri', 'Elâstiktir, deniz suyuna dayanıklıdır.'], ['Kullanımı', 'Denizcilikle ilgili halatlarda.']] },
      { ad: 'Sisal keneviri', ik: 'sisal', et: 'Yaprak lifi', s: [['Yetiştiği yer', 'Orta Amerika ve Doğu Afrika'], ['Eldesi', 'Bir agav türüdür.'], ['Görünümü', 'Parlaktır. Demet uzunluğu: 100 cm’ye kadar.'], ['Özellikleri', 'Aşınmaya karşı çok dayanıklıdır, iyi boyanabilir, su ve ışığa karşı dayanıklıdır.'], ['Kullanımı', 'Halatlar, Sisal halıları.']] }] }
  ] },

/* ================= YÜN ================= */
{ id: 'yun', grup: 'hayvansal', ad: 'Koyun yünü', doku: 'yun', kisaca: 'Çok sıcak tutar, en az buruşan doğal lif', karsilastir: 1,
  belirgin: 'Çeşitlerine göre: yumuşak, kıvrımlı veya düz, iyi ısı yalıtıcı, kolay buruşur ve çabuk düzelir, nem çekme özelliği yüksek, yavaş kurur, keçeleşir, yıkandığında çeker',
  hizli: ['uzunluk', 'incelik', 'nem', 'birlesim'],
  oz: {
    incelik: ['5–10 dtex (halı yünü)', 'Pamuktan farklı olarak yünde en kısa lifler aynı zamanda en ince liflerdir (Merinos yünü). En uzunları (halı yünü) ise en kalınlarıdır (5 - 10 dtex kalınlık).'],
    uzunluk: ['40–300 mm', '40 - 300 mm’ye kadar, hayvanın cinsine, vücut bölümlerine ve kırkıma bağlı.'],
    yapi: ['Yüzeyi pulcuklu', 'Üst yüzey pulcuklarla kaplı.'],
    birlesim: ['Protein', 'Protein.'],
    renk: ['Sarı beyaz – siyah', 'Hayvanın cinsine göre değişen sarı beyaz (yün beyazı), bej, gri, kahverengi, siyah gibi renkler görülür.'],
    parlaklik: ['İnce mat, kalın parlak', 'İnce ve narin yünler mattır, kalın ve uzun yünler ise parlaktır, çünkü bunlarda pulcuklar daha büyüktür.'],
    nem: ['%40 (buhar olarak)', 'Su damlaları kayarak akar. Su buharı şeklindeki nem, lifin kendi ağırlığının %40’ı kadar ve lifin tutumu nemli olmayacak şekilde yavaşça emilir.'],
    burusma: ['Doğal liflerde en az', 'Buruşma özelliği ve elastikiyet: Doğal lifler içinde en az buruşma özelliğine sahiptir. Yün, çok elâstik olduğundan germe ve basınç aracılığı ile özellikle nemli havada asılmak suretiyle ilk şekline geri döner.'],
    kopma: ['Çok az, yaşta daha az', 'Yünün kopma dayanıklılığı **çok azdır.** Özellikle ince yünler hemen koparlar (15 cN/tex). Nemli durumda kopma dayanıklılığı daha da azdır, bundan ötürü esneme bozuklukları oluşabilir.'],
    surtunme: ['Çok az', 'Yünün lif yüzeyi pulcuklarla kaplı olduğundan **çok azdır.**'],
    isi: ['Çok sıcak tutar', 'Yün **çok sıcak tutar.** Kıvrımlar nedeniyle hava arada kalarak yalıtıcı görevi görür. Protein maddeleri de iyi yalıtır.'],
    hasere: ['Güveye korumasız', 'Yün, güvelere karşı korumasızdır.'],
    kece: ['Keçeleşir', 'Nemin, ısının ve basıncın etkisiyle lifin üst yüzeyindeki pulcuklar birbirine geçerler ve ayrılmazlar.'],
    yanma: ['Yavaş, kaynayarak', 'Yavaşça, kaynayarak.'], koku: ['Yanmış tırnak', 'Yanmış tırnak kokusu.'], artik: ['Ufalanabilir', 'Ufalanabilir artık.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Yakma deneyi', tip: 'yakma', acik: 1 },
    { b: 'Yün nedir?', tip: 'metin', p: [
      'Dar anlamda yün, koyunların üstünü kaplayan yapağı gömleğinin kırkılmış, yıkanmış ve temizlenmiş hâline denir.',
      'Fakat pratikte daha geniş anlamda kullanılarak diğer bazı hayvanların sırtlarından elde edilen pek çok kıl topluluklarına da yün adı verilmektedir. Ancak bu kılların tekstilde kullanılabilmesi için eğirilip bükülmeye, birbiri üzerine katlanmaya elverecek kadar uzunluğa ve inceliğe sahip olmaları gerekmektedir.'] },
    { b: 'Yün lifinin yapısı', tip: 'gorsel', c: 'yunModel', p: [
      'Yün lifleri, protein molekül zincirlerinden (keratinden) meydana gelmektedir ve insan saçına çok benzer. Protein molekül zincirleri, fibrilleri; fibriller ise, fibril demetleri halinde sarmal hücrenin içini oluştururlar. Böyle bir yapıdan ötürü yün lifi, çok elâstiktir.',
      'Lif içinde iki farklı bölüm birbirini sarmaktadır. Bunlar farklı bir kimyasal bileşime sahiptirler (**ikili yapı**). Nem ve ısı gibi etkilerden dolayı bu iki lif bölümü farklı biçimde şişmekte ve böylece şekil değişimine yol açmaktadır. Bu nedenle yün iyi bir ütü ve form tutma özelliğine sahiptir.',
      'Yün, su buharını çekmektedir (**higroskopi**). Yaklaşık olarak kütlesinin 1/3’ü kadar buhar emebilmekte ve yine de ıslak bir tutuma sahip olmamaktadır. Bu nem, yavaş yavaş çevreye atılmaktadır.',
      'Lif içi, nemi çok tutmasına rağmen lifin yüzeyi su itici bir özelliğe sahiptir (**hidrofoptur**). Lif yüzeyi incecik pulcuklardan (epikütikula’dan) meydana geldiği için su damlacıkları üst yüzeyden kaymakta, fakat su buharı lif içine kadar girebilmektedir.',
      'Yün lifinin pulcukları ısı, nem ve mekanik etkilerle sürekli biçimde birbirine geçebilirler; buna **keçeleşme** denir.'] },
    { b: 'Koyundan ipliğe', not: 'Akış', tip: 'akis', s: [
      { kol: 'Sağlıklı koyun', s: [['', 'Kırkım', '', 'makas', []], ['', 'Kırkılmış yün', '', 'yun', []]] },
      { kol: 'Hasta / ölü koyun', s: [['', 'Tulupun (gömleğin) eldesi', '', 'gomlek', []], ['', 'Tabaklama yünü, deri yünü', '', 'tabak', []]] },
      { kol: 'Ortak işlemler', s: [['1', 'Yapağının kaliteye göre ayrılması', '', 'ayir', []], ['2', 'Yıkama ve karbonizasyon', '', 'yika', []], ['3', 'Eğirme', '', 'cikrik', []]] },
      { kol: 'Eğirme işletmeleri', s: [['', 'Strayhgarn', 'kaba yün ipliği eğirme işletmeleri', 'strayhgarn', []], ['', 'Kamgarn', 'taranmış yün ipliği eğirme işletmeleri', 'kamgarn', []]] }] },
    { b: 'Koyun ırklarına göre yün', not: 'Sınıflandırma 1 / 4', tip: 'aralik', birim: 'cm', max: 50, p: ['Koyun yünü 4’e ayrılarak sınıflandırılır: koyun ırklarına göre, koyun yaşına göre, elde ediliş yöntemine göre, temizlik derecesine göre.'], s: [
      ['Merinos', 2, 12, '2–12 cm', '**Kısa yünler. Kıvrımlı ve çok kıvrımlı.** Merinos yünü kısa, çok kıvrımlı ve incedir. Çok ince dokumalar için ezmek suretiyle düzleştirilebilir. Eskiden beri en çok tercih edilen ince yünlü koyunlar İspanya Merinosları’dır.', 'merinos'],
      ['Crossbred (melez)', 12, 15, '12–15 cm', '**Kısa veya uzun yünler. Normal kıvrımlı, az kıvrımlı.** Crossbred yünü merinos yününden daha uzun, daha az kıvrımlı ve daha kalındır. Merinoslar, 18. yy’da Almanya, Avusturya, İngiltere ve Rusya’ya getirilmiş, buralarda yerel koyun cinsleriyle melezlendirilmişlerdir. Bunlara Crossbred ya da melez denir.', 'melez'],
      ['Şevyot', 15, 50, '15–50 cm', '**Uzun yünler. Hafif kıvrımlı.** Şevyot ya da halı yünü, en uzun ve kaba yün olup az kıvrımlı ve kalındır. Şevyot yünleri ise Güney İskoçya koyunlarının melezlendirilmesiyle elde edilmiştir.', 'sevyot']],
      son: ['Pek çok koyun cinsi vardır. İspanya Merinosları et için beslenen hayvanlar değil, yünü bol koyunlardır.'] },
    { b: 'Koyun yaşına göre yün', not: 'Sınıflandırma 2 / 4', tip: 'liste', s: [
      ['Kuzu yünü', 'En değerli yün, bir yaşındaki kuzu yünüdür. İlk defa kırkılan kuzu yününün elâstikiyeti sonraki kırkımda elde edilenlere göre daha azdır. Kuzu yünü yumuşak ve incedir.'],
      ['Yaşlı hayvanların yünü (örneğin ana koyunlar)', 'Sekiz yaşın üzerindeki koyunların yünü gevşektir ve elâstikiyeti çok azdır. Yaşlı ve hasta olan hayvanların yünü ise en değersiz olanıdır, bu yüzden bu yünlere ölü yünler de denir.']] },
    { b: 'Elde ediliş yöntemine göre yün', not: 'Sınıflandırma 3 / 4', tip: 'liste', s: [
      ['Canlı hayvan yünü (Kırkılmış yün)', 'Canlı hayvan yünü, kırkım yünü ya da woolmark olarak da adlandırılır. Kırkım yünü canlı hayvanlardan elde edilen değerli yündür.'],
      ['Kesilmiş hayvan yünü (Deri yünü)', 'Kesilmiş sağlıklı hayvanlardan elde edilen yünler deri yünü (terli ya da kirli yün) olarak adlandırılır. Kırkım yünü kadar değerli değildir.'],
      ['Kesilmiş hayvan yünü (Tabaklama yünü)', 'Bu yün, tabaklama tesislerinde (tabakhanelerde) kireçlik işleminden sonra kimyasal maddeler kullanılarak elde edilir. Değeri düşüktür.'],
      ['Parça yünü', 'Deri yünü (eskiden ölü hayvan yünü denirdi). Ayrıntısı “Parça yünler” bölümünde.']] },
    { b: 'Temizlik derecesine göre yün', not: 'Sınıflandırma 4 / 4', tip: 'liste', s: [
      ['Ham, terli veya kirli yün', 'Kırkım sırasında elde edilen yıkanmamış ve işlenmemiş yündür.'],
      ['Ön yıkanmış yün', 'Sevkiyat için yün, bir ön yıkamaya tâbi tutulur.'],
      ['Yıkanmış ya da fabrikalarda yıkanmış yün', 'Bu yün, yün yıkama fabrikalarının teslim ettiği temiz ve yıkanmış yün türüdür, ancak yine de bitkisel artıklar vardır (pıtraklar). Bunlar daha sonra karbonizasyon işlemiyle yok edilir.']] },
    { b: 'Kırkım', tip: 'metin', p: [
      'Yün elde etmek için yünlerin hayvanın vücudundan kesilerek ayrılması gerekir. Bu işleme **kırkım** denir. İki türlü kırkım vardır: genelde bahar döneminde yapılan **tam kırkım** ve bazen de bahar ve güz döneminde yapılan **yarım kırkım**. Tam kırkım sırasında yarım kırkımdan daha uzun ve kuvvetli yünler elde edilir.',
      'Kırkım sırasında elde edilen yünler; kir, ter, dışkı, bitki ve yem artıkları nedeniyle temiz değildir. Kirlenmeler genelde ham ağırlığın %40 - 50’sini oluştururlar. Daha kötü kalitelerde bu oran daha da fazladır.'] },
    { b: 'Yapağının yün kalitesi', tip: 'gorsel', c: 'yapagi', p: [
      'Hayvanlardan parçalanmadan yüzülen post şeklindeki yapağılara **gömlek** denir. Kırkım işleminden sonra dağılmamış yüne **tulup (gömlek)** denir.',
      'Koyunlardan çıkarılan gömleğin her tarafındaki yapağı aynı kalitede değildir. Gömleğin omuz, yan ve boyun yünleri; sırt yünlerinden daha değerlidir. Baş, karın ve bacak yünleri ise en değersizidir. Daha sonraki işlemler sırasında eşit yün grupları elde edebilmek için yünler kalitelerine göre ayrılıp düzenlenmelidir.'] },
    { b: 'Parça yünler', tip: 'liste', p: [
      '**Parça yünü** yeniden değerlendirilmiş bir yündür. Eğirme, dokuma ve örme tesislerinde elde edilen yünlü atıklar veya paçavralar (kullanılmış dokumalar ve örgüler) tarak makineleri tarafından parçalanıp lif haline getirilir.',
      'Yeniden değerlendirme işlemi sırasında yün lifleri zedelenir ve olumlu özelliklerinden bazılarını kaybeder. Kir ve su damlacıkları lif içine kolayca girebilir. Lif daha az elâstiktir ve kısa lifler kolayca aşınır. Zedelenme derecesi ise kullanılan malzemeye ve taranmış yünün yeniden değerlendirilmesine bağlıdır.',
      'Parça yünler şu şekilde sınıflandırılır:'], s: [
      ['Alpaka (taranmış yün)', 'Yarım yünlü dokumalardan elde edilen düşük kaliteli taranmış yündür.'],
      ['Golfers', 'Kazaklardan, örgü yeleklerden ve elbiselerden hazırlanmış iyi bir türdür.'],
      ['Mungo', 'Sıkıştırılmış yün dokumalardan elde edilmiştir. Bu tür kumaşların yırtılması sonucunda lifler çok zedelenir. Bundan dolayı bu düşük kaliteli parça yünü kısa lifli olmakta ve pulcuk yüzeyi zedelenmektedir.'],
      ['Prato yünü', 'İyice ayrıştırılmış paçavralardan üretilmiş ve taranmış bir İtalyan yünüdür.'],
      ['Şodi', 'Eğirme fabrikalarından, dikimhanelerden ve örgü fabrikalarından elde edilen saf yünlü atıklardan üretilir.'],
      ['Tibet', 'Thybet de denir. Sıkıştırılmamış dokuma atıklarından üretilir.'],
      ['Zefir', 'Taranmış parça yünlerin en kalitelisidir. Saf yünden, kullanılmış çok yumuşak örgülerden ve dikilerek oluşturulmuş yüzeylerin atıklarından elde edilir.']] },
    { b: 'Yün üreten ülkeler', tip: 'metin', p: [
      '**Yün üreten en önemli ülkeler:** Türkiye, Avustralya, eski SSCB, Çin, Yeni Zelanda, Hindistan, Bangladeş, Arjantin, Güney Afrika ve ABD’dir.',
      '**Türkiye’de yün üretimi:** Türkiye’de et ve sütlerinin yanında yünlerinden de yararlanılan koyunlar karaman, dağlıç, kıvırcık ve sakız koyunlarıdır.'] }
  ] },

/* ================= DİĞER HAYVANSAL ================= */
{ id: 'kil-lifleri', grup: 'hayvansal', ad: 'Tiftik, kaşmir, angora ve diğerleri', doku: 'kil', kisaca: 'Keçi, deve, tavşan ve diğer hayvan lifleri',
  bloklar: [
    { b: 'Keçi türü hayvanlar', tip: 'kart', acik: 1, s: [
      { ad: 'Moher (Mohair, Tiftik)', et: 'İnce kıl', renk: ['#f7f4ec', '#e8cf86', '#6b6b6b'], s: [['Kaynağı', 'Ankara keçisinin uzun, parlak ve yumuşak tüylerinden elde edilir.'], ['Uzunluğu', '120-300 mm'], ['Rengi', 'Beyaz, sarı, parlak ve koyu gri'], ['Görünümü', 'Hafif kıvrımlı, tüye benzeyen kıllardır. Lif üzerinde bulunan pullar geniş ve ince olduğundan ipeksi parlaklığa ve yumuşaklığa sahiptir.'], ['Kullanımı', 'Döşemelik kumaşlar, kadın-erkek giyim kumaşları, örme kumaşlar ve battaniye yapımında kullanılır.'], ['Üretimi', 'Türkiye, ABD ve Güney Afrika Cumhuriyeti’nde üretilmektedir.'], ['Adı', 'Ankara keçisinden elde edilen liflere bizde sadece tiftik denilmektedir. Sanayide ise bu lifler mohair olarak da isimlendirilmektedir.']] },
      { ad: 'Kaşmir', et: 'İnce kıl', renk: ['#a8a8a8', '#b58a62', '#5a3a24', '#f7f4ec'], s: [['Kaynağı', 'Asya kökenli kaşmir keçisinden elde edilir.'], ['Uzunluğu', '40-90 mm'], ['Rengi', 'Genelde gri, açık veya koyu kahverengi, nadiren de beyaz renklidir.'], ['Görünümü', 'İpeksi parlaklığa sahip, ince, hafif kıvrımlı, tüye benzeyen kıllardır.'], ['Kullanımı', 'Üst taraftaki kaba kıllardan ip, çuval ve kilim yapılır. Alt taraftaki ince liflerden ise yumuşak, sıcaklık hissi veren kumaşlar yapılır. Şal, atkı ve kuşak yapımında kullanılır.']] },
      { ad: 'Keçi kılı (evcil keçi)', et: 'Kalın kıl', s: [['Görünümü', 'Kaba, sert ve kıvrımsızdır. Uzun, düz ve serttirler.'], ['Kullanımı', 'Kilim, çadır bezi, kalın bezler, halı yapımında kullanılır. Koyun yünüyle karıştırılarak kalın iplikler haline getirilip, kalın bezler, çuhalar ve halılarda (kıl iplikli yüzeyler olarak) kullanılırlar.']] }] },
    { b: 'Deve türü hayvanlar', tip: 'kart', acik: 1, s: [
      { ad: 'Deve tüyü (Deve kılı)', et: 'İnce kıl', renk: ['#b98f5f'], s: [['Kaynağı', 'İki hörgüçlü büyük deveden, nadiren de tek hörgüçlü büyük deve ya da hecin devesinden elde edilir. Derinin en üst tarafında kaba ve bunun altında ince tüyler bulunur.'], ['Rengi', 'Orijinal rengiyle (açık kahverengi) değerlendirilir. Genellikle boyanmadan işlenir.'], ['Görünümü', 'İnce, yumuşak, kıvrımlı kıl ve tüylerdir.'], ['Özelliği', 'Çok sıcak tutar, su itici özelliği yüksektir.'], ['Kullanımı', 'İnce tüyler elbiselik ve palto yapımında kullanılır. Maliyeti düşürmek açısından koyun yünü ile karıştırılır ve battaniyelerde ve yüksek kaliteli mantoluk kumaşlarda kullanılır.'], ['Hayvan', 'Yaban devesi zayıf, hafif, uzun bacaklı ve küçük hörgüçlüdür. Gobi çölünde yaşar. Sadece evcil türü kalmış olan hecin devesi Arabistan’da ve Kuzey Afrika’da yaşar.']] },
      { ad: 'Lama', et: 'İnce kıl', renk: ['#f7f4ec', '#9a4f2c', '#3a241a'], s: [['Kaynağı', 'Deve türü olan lamadan elde edilir. Güney Amerika’da yaşayan bu küçük deve türü yabani Guanako’dan yetiştirilmiştir.'], ['Rengi', 'Beyaz, kızıl-kahve, siyah-kahve; siyah ve kahverengidir.'], ['Görünümü', 'Lifler kalın ve uzundur.'], ['Kullanımı', 'Bunlardan kalın kumaşlar dokunur.']] },
      { ad: 'Alpaka', et: 'İnce kıl', renk: ['#f7f4ec', '#d8c29a', '#6b4428', '#8f8f8f', '#1f1b19'], s: [['Kaynağı', 'Alpaka isimli deve türünden kırkım yoluyla elde edilir. Güney Amerika’da yaşayan küçük develerden elde edilir (koyun devesi).'], ['Rengi', 'Beyaz, kum rengi, kahverengi, gri. Beyazdan kahverengi-siyaha kadar olan renkleri mevcuttur.'], ['Görünümü', 'Tiftik yününe benzer. Yün eğirme sistemleriyle iplik haline gelir.'], ['Kullanımı', 'Kazak, elbiselik kumaşlar ve iç çamaşırı yapımında kullanılır.']] },
      { ad: 'Vikunya (Vicuna)', et: 'İnce kıl', renk: ['#f7f4ec', '#b0662f', '#a4452c'], s: [['Kaynağı', 'Yabani bir deve türünden avlanmayla elde edilir. Bunun için ticari değeri de yüksektir. Güney Amerika’da yaşayan küçük ve en zayıf deveden elde edilir. Vikunya, yüksek Peru bozkırlarında yabani olarak yaşar.'], ['Rengi', 'Beyaz, kızıl ya da tarçın rengindedir.'], ['Görünümü', 'Çok ince, yumuşak ve parlak liflere sahiptir.']] },
      { ad: 'Guanako', et: 'İnce kıl', renk: ['#f7f4ec', '#9a4f2c', '#8f8f8f', '#1f1b19'], s: [['Kaynağı', 'Yabani olarak yaşayan Güney Amerika küçük devesinden elde edilir. Guanako uzun ve sık bir posta sahiptir. Guanako’lar Güney Amerika’nın batısında Kuzey Peru’dan Patagonya’ya kadar uzanan bölgede yaşarlar.'], ['Rengi', 'Beyaz, kızıl-kahve, gri, siyah'], ['Görünümü', 'Çok ince ve uzun kıllar']] }] },
    { b: 'Tavşan', tip: 'kart', acik: 1, s: [
      { ad: 'Angora', et: 'İnce kıl', renk: ['#ffffff'], s: [['Kaynağı', 'Uzun tüylü beyaz angora tavşanından elde edilir. En kalitelisi Ankara civarında yetiştirildiğinden Angora ismini almıştır.'], ['Rengi', 'Saf beyaz'], ['Görünümü', 'Çok ince, yumuşak ve hafiftir. Tavşan derisinin üst kısmı sert, kıvrımsız ve uzun kıllar altında ince, yumuşak, kıvrımlı ve kısa lifler vardır. Tavşandan bu ince tüyler taranarak alınır.'], ['Özelliği', 'Çok sıcak tutar. Kıl içi, hava ihtiva eden hücre boşluklarından meydana gelmiştir. Bu nedenle kılın ağırlığı az, ısı tutma özelliği ise çoktur.'], ['Eğrilmesi', 'Kullanımı sırasında elektrostatik yüklenme meydana gelir ve kıllar dikleşir. Bu nedenle angora yünü çok zor eğrilir (iplik haline getirilir). Dayanıksız olmasından ve çok zor eğrildiğinden dolayı çoğunlukla saf olarak değil; koyun, keçi, küçük deve yünü ya da sentetik liflerle karıştırılarak kullanılır.'], ['Kullanımı', 'Romatizma, siyatik ve diğer hastalıklarda tavsiye edilen örgülerde, iç giyimde, fötr şapka gibi ince keçe kumaşların yapımında kullanılır.']] }] },
    { b: 'Diğer hayvanlar', tip: 'kart', acik: 1, s: [
      { ad: 'Yak yünü', et: 'İnce kıl', renk: ['#8f8f8f', '#a4532c', '#6b4428'], s: [['Kaynağı', 'Orta Asya bozkırlarında yaşayan uzun kıllı, evcil sığırlardan elde edilir.'], ['Rengi', 'Gri, kızıl, kahve ve kırçıllı renklerden meydana gelmiştir.'], ['Görünümü', 'Elde edilen kıllar uzundur.']] },
      { ad: 'Kunduz yünü', et: 'İnce kıl', renk: ['#8f8f8f', '#5f7488', '#6b4428'], s: [['Kaynağı', 'Kuzey Amerika kunduzlarından ve sayıca pek az olan Avrupa (eski SSCB, Doğu Almanya) kunduzlarından elde edilir.'], ['Rengi', 'Gri, mavi ve kahve renktedir.'], ['Görünümü', 'İpeksi incelikte tüylere sahiptir.']] },
      { ad: 'Su samuru yünü', et: 'İnce kıl', renk: ['#a8713f', '#4a2d1b'], s: [['Kaynağı', 'Dünyanın her yerinde bulunan, sadece Avustralya ve kutup bölgelerinde bulunmayan su samurundan elde edilir.'], ['Rengi', 'Koyu kahverengi ve taba rengindedir.'], ['Görünümü', 'İnce bir tüy yapısına sahiptir.']] },
      { ad: 'Sığır kılı', et: 'Kalın kıl', renk: ['#9a4f2c', '#3a241a', '#1f1b19', '#f7f4ec'], s: [['Görünümü', 'Kısa, dik liflerdir ve çok renklidir.'], ['Rengi', 'Kızıl-kahve, siyah-kahve, siyah-beyaz, kahve-beyaz renkleri vardır.']] },
      { ad: 'At kılı', et: 'Kalın kıl', s: [['Görünümü', 'Sert, çok esnek ve dayanıklıdır. Yele kılları serttir, ancak çok esnek ve dayanıklıdır.'], ['Kullanımı', 'Esnek telaların üretiminde ayrıca manto ve elbiselere form vermek üzere atkı yönünde kullanılır.']] }] }
  ] },

/* ================= İPEK ================= */
{ id: 'ipek', grup: 'hayvansal', ad: 'İpek', doku: 'ipek', kisaca: 'Doğadaki en ince lif, parlak ve yumuşak', karsilastir: 1,
  belirgin: 'Parlak, düz ve yumuşak',
  hizli: ['uzunluk', 'incelik', 'nem', 'birlesim'],
  oz: {
    incelik: ['1–4 dtex', 'İpek doğada bulunan en ince liftir. İnceliği 1-4 dtex’tir.'],
    uzunluk: ['800–1.000 m (çıkrık)', 'İpek böceği kozasının toplam lif uzunluğu:\n• Dut ipeği: 3.000 m\n• Çıkrık ipeği: 800 - 1.000 m\n• Şap ipeği: 5 - 25 cm\n• Buret ipeği: 5 cm’den kısa\nÇıkrık ipeği 1.000 m uzunluğa sahip bir filamenttir. Şap ya da floret ipeği (eğrilmiş iplik), çıkrık ipeğinin atıklarından elde edilir ve 5-25 cm’lik lif uzunluğuna sahiptir. Buret ipeği, şap ipeği atıklarından elde edilir. Parça ipeğin uzunluğu 2-5 cm kadardır.'],
    yapi: ['Ham inceli kalınlı, pişmiş düz', 'Ham ipek: inceli, kalınlı.\nPişmiş ipek: düz.'],
    birlesim: ['Protein', 'Protein.'],
    kivrim: ['Kıvrımsız, düz', 'İpek lifi kıvrımsız ve düzdür.'],
    renk: ['Ham sarı, pişmiş beyaz', '• Pişirilmemiş ham ipek genelde sarı renktedir.\n• Pişirilmiş ipek ise duru beyazdır.\n• Yabani ipekler bej, kızıl, yeşil, kahve renkli olabilir.'],
    parlaklik: ['Pişmiş çok parlak', '• Ham ve yabani ipek üzerinde bulunan ipek tutkalı nedeniyle mat ve solgundurlar.\n• Pişirilmiş çıkrık ipeği ise çok güzel bir parlaklığa sahiptir.\n• Buret ipeğinde kısa lifler kullanıldığından bunlar da mattır.'],
    nem: ['%25', 'Pişirilmiş ipek, kendi ağırlığının %25’i kadar nem çeker ve bu ıslaklık yine de hissedilmez.'],
    burusma: ['Pişmiş buruşmaz', '• Pişirilmiş ipek çok esnektir ve buruşmaz. Kendine has bir döküme sahiptir.\n• Fazla ağırlaştırılmış ipek çok buruşur ve pili yerleri kırılabilir.'],
    kopma: ['Çok yüksek, yaşta %10 az', 'Lifleri çok ince olmasına karşın, çıkrık ipeği çok dayanıklıdır. Yaş kopma dayanıklılığı kuru kopma dayanıklılığından %10 kadar daha azdır.'],
    surtunme: ['Çok dayanıklı', 'Sürtünme ve aşınma sağlamlığı: İpek çok kaygan olduğundan lifler sürtünme ve aşınmaya karşı çok dayanıklıdır.'],
    isi: ['Kışın sıcak, yazın serin', 'Düz bir protein lifi olan ipek iyi bir yalıtıcıdır. Kışın sıcak, yazın serin tutar.'],
    hasere: ['Kirlenmedikçe etkilenmez', 'Haşerelere karşı korunma ve küflenme: Çok kirlenmedikçe bu lif türü olumsuz yönde etkilenmez.'],
    ter: ['Tere çok hassas', 'Bu lif, tere karşı çok hassastır. Bu nedenle elbiseler ya çok bol kesilmelidir (kimono ve benzeri) ya da ter emici yüzeyler eklenmelidir.'],
    isik: ['Işığa çok hassas', 'İpek ışığa karşı çok hassastır, kırılır ve rengi atabilir.'],
    yanma: ['Yavaş, kaynayarak', 'Yavaşça, kaynayarak.'], koku: ['Yanmış tırnak', 'Yanmış tırnak kokusu.'], artik: ['Ufalanabilir', 'Ufalanabilir artık.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Yakma deneyi', tip: 'yakma', acik: 1 },
    { b: 'Mikroskop altında', tip: 'gorsel', c: 'ipekMikro', acik: 1, s: [
      ['Ham ipek (çift lif)', 'Mikroskopla bakıldığında ipek lifleri belli bir özelliği olmayan cam benzeri çubukçuklar olarak görünür.'], ['Pişirilmiş ipek (tek lif)', 'Pişirilmiş ipekte her iki ipek lifinin tutkalı yoktur. Ham ipeğin koza iplikleri ise her zaman birlikte bulunurlar.']] },
    { b: 'Dut ipeği böceği: yumurtadan ipliğe', not: 'Akış', tip: 'akis', c: 'ipekAsama', p: ['Günümüzde en önemli ipek böceği, doğada serbest halde bulunmayan dut ipek böceğidir. Bu böcek yüzyıllardır Çin ve Japonya’da özel olarak yetiştirilmektedir.'], s: [
      ['1', 'Yumurta ve tırtıl', '33 ile 36 gün', 'yumurta', ['İğne başı büyüklüğündeki yumurtalardan 3 mm büyüklüğünde tırtıllar çıkar ve bunlar taze dut yapraklarıyla beslenir. Tırtıllar dört kez deri değiştirdikten sonra 33 ile 36 günde işaret parmağı büyüklüğüne gelirler.']],
      ['2', 'Koza örmeye başlama', '', 'tirtil', ['Bu durumda tırtıl, yetiştirici tarafından hazırlanmış yerlerde (teller, çubuklar, dallar gibi) kozasını örmeye başlar. Bedenindeki iki salgı bezinden havayla temas ettiğinde iplik haline dönüşen sıvı salgılar. Aynı zamanda bu iplikleri bir arada tutacak yapışkan bir madde de salgılanır.']],
      ['3', 'Koza', 'yaklaşık iki gün', 'kozaIpek', ['Örme sırasında tırtıl, sekiz sayısına benzer hareketler yaparak 3,5 km uzunluğundaki iplikleri yaklaşık iki gün içinde bir koruyucu (koza) haline dönüştürür.']],
      ['4', 'Krizalit', '3-4 gün', 'krizalit', ['Kozanın içinde bulunan tırtıl, 3-4 gün içinde önce krizalit sonra da kelebek haline dönüşür. Kozaya girdikten 20 gün sonra kelebek dışarı çıkar.']],
      { kol: 'Yetiştirmek için ayrılan kozalar', s: [['5a', 'Kelebek', '', 'kelebek', ['Krizalit zarını patlatan kelebek, kozanın iç yüzüne baskı yaparak berrak bir sıvı salgılar ve ipek yapıştırıcısının erimesini sağlar. Bu şekilde iplik halkaları gevşer ve kelebek bir iki saat içinde dışarıya çıkar.', 'Serbest kalan kelebekler çiftleşir ve dişiler 200 ile 400 arasında yumurta bırakır.']]] },
      { kol: 'İplik için ayrılan kozalar', s: [['5b', 'İpek çekimi', '', 'kazan', ['Yetiştirmek için kullanılmayan kozalar koza oluşumundan hemen sonra ipek çekim fabrikalarına götürülür. Kaynar su bulunan kaplarda krizalitler öldürülür. Bu sırada kozadaki iplikleri birbirine yapıştıran madde yumuşar, hareket halinde bulunan fırçalar iplik ucunu yakalar ve kozadan ipliği çözerler.']]] }] },
    { b: 'Yabani ipek: Tussah ipeği böceği', not: 'Böcek türüne göre', tip: 'metin', p: [
      'Yabani ipek böceklerinden de ipek elde edilebilir. Bunlar arasında en tanınmışı Çin ve Japonya’da yaşayan **Tussah** ya da meşe yaprağı ipek böceğidir.',
      'Tussah böceği, dut böceği gibi yapıştırıcı ile birleşen iki iplik değil, yapıştırıcı ile karışmış olan ve hava ile temas ettiğinde sertleşen iki iplik salgılar. Bu nedenle bu karışımdan yapıştırıcı tamamen yok edilememektedir. Bu tür ipliklerden üretilen ürünler genelde biraz serttir ve düzgün bir şekilde boyanamazlar, bu nedenle de değerleri daha düşüktür.',
      '**Honan** ve **Şantung** ipekleri Tussah böceğinin ipekleridir. Honan ipeği Şantung ipeğinden daha düzgündür.'] },
    { b: 'Lif uzunluğuna göre ipek', tip: 'liste', s: [
      ['Çıkrık ipeği', 'İpeğin kozadan çekilmesi sırasında dış yüzeyde bulunan çok sayıda ve karmaşık tutunma ipliklerinden sonra orta kısımdaki yaklaşık 1.000 m uzunluğundaki değerli ipeğe ulaşır. Buna çıkrık veya çile ipeği denir. Genelde bir çok koza aynı anda çözülür. Henüz yumuşak halde bulunan ipek zamkı ise bu lifleri birleştirir.'],
      ['Şap ipeği', 'Kozanın dış yüzeyindeki iplikleri ile birbirine yapışmış olan koza iç yüzey ipliği atık iplik çekme fabrikalarında işlenir ve elde edilen ipliklere şap ipeği denir (örneğin dikiş ipeği gibi).'],
      ['Buret ipeği', 'Şap ipeğinin elde edilmesi sırasında ortaya çıkan atık maddeler ise şap ipeğinden daha az değerli olan buret ipeği eldesinde kullanılır.'],
      ['Parça ipek', 'Kozanın dışındaki tutunma iplikçikleri işlenerek parça ipeği elde edilir.']] },
    { b: 'Terbiye işlemine göre ipek', tip: 'liste', s: [
      ['Ham ipek', 'Çıkrıktan çıkarılan ham ipek liflerin yapısında bulunan yapıştırıcı maddelerin etkisiyle sert ve mattır. Öte yandan ipek ipliklerinin ve kumaşlarının en önemli özelliği parlaklık ve yumuşaklıktır. Ham ipeğe bu özellikleri verebilmek için bunların pişirilmesi gerekir.'],
      ['Pişirilmiş ipek', 'İpeğin yapısında bulunan yapıştırıcı madde, ipeği sabunlu suda kaynatarak liflerden arındırılır. Bu işlem genellikle dokunmuş ipeklere uygulanır. Pişirilmiş ipek, beyaz ve yumuşaktır, boya tutma özelliği ise iyidir. Ham ipek pişirildikten sonra ağırlığın dörtte birini kaybeder.'],
      ['Ağırlaştırılmış ipek', 'Ağırlığının dörtte birini kaybeden ipeğe, kullanım amacına göre, bu ağırlık metal tuzları emdirilerek yeniden kazandırılır. Bu işleme ipeğin ağırlaştırılması denir. Ancak metal tuzları ile çok fazla ağırlaştırma yapılırsa ipek kırılgan bir hâle gelir. Bu nedenle günümüzde ağırlaştırma işleminde yapay reçineler kullanılır.']] }
  ] },

/* ================= KİMYASAL ================= */
{ id: 'kimyasal-lifler', grup: 'kimyasal', ad: 'Kimyasal liflere genel bakış', doku: 'kimyasal', kisaca: 'Hangi lif nereden gelir, selüloz nasıl üretilir',
  bloklar: [
    { b: 'Kimyasal lif ailesi', tip: 'aile', acik: 1, s: [
      { ad: 'Doğal maddelerden elde edilenler', alt: 'Organik esaslı kimyasal lifler', s: [['Selülozik kimyasal lifler', 'Viskoz / Modal, Asetat'], ['Protein esaslı kimyasal lifler', 'Yeniden oluşturulmuş protein lifleri (rejenere protein lifleri)']] },
      { ad: 'Sentetik maddelerden elde edilenler', alt: 'İnorganik esaslı (petrol ve kömür) kimyasal lifler', s: [['Poliamit (PA)', 'Perlon, Naylon'], ['Poliakril (PAC)', 'Dralon, Orlon'], ['Polyester (PES)', 'Trevira, Diolen, Dolan, Dunova'], ['Poliüretan (PUR)', 'Lykra, Dorlastan, Elastan']] }] },
    { b: 'Doğal maddelerden oluşan kimyasal lifler', not: 'Selüloz üretimi', tip: 'akis', acik: 1, s: [
      ['1', 'Odun seçimi', '', 'odun', ['Selüloz üretimi için genellikle selülozca zengin odunlar tercih edilir. Daha çok ladin ve kayın ağacı kullanılır.']],
      ['2', 'Kaynatma', '', 'beher', ['Küçük parçalar hâline getirilmiş odunlar asidik veya alkali eriyikleriyle kaynatılır. Selüloz içermeyen maddeler kaybolup giderken selüloz arı hâle gelir.']],
      ['3', 'Pamuk linteri', 'odunun yanı sıra', 'linter', ['Odundan elde edilen selülozun yanı sıra, eğirilmez pamuk lifleri (linters) de kullanılır. Bunlar temizlenip ağartıldıktan sonra saf selüloz elde edilir.']]],
      son: ['Kimyasal liflerin üretiminde selüloz dışında protein de kullanılır. Bu amaç için hem hayvansal proteinler, örneğin süt proteini (= kazein) ve balık proteini hem de mısır, yer fıstığı, soya fasulyesi gibi bitkisel proteinler kullanılır.', '**Not:** Protein ürünleri sınırlı miktarlarda kullanılır, çünkü proteinler tekstil sanayiinden çok insan beslenmesinde önemli bir yer tutar.'] }
  ] },

{ id: 'viskoz', grup: 'kimyasal', ad: 'Viskoz (Viskon)', doku: 'viskoz', kisaca: 'Çok nem çeker, serin tutar, çok buruşur', karsilastir: 1,
  belirgin: 'Yeniden oluşturulmuş (rejenere) bir selüloz lifidir',
  hizli: ['nem', 'kopma', 'burusma', 'isi'],
  oz: {
    nem: ['%35, ıslanınca şişer', 'Viskoz kendi ağırlığının %35’i kadar nem çekebilir. Ancak bu durumda çok fazla şişer ve lif kısalır. Tekstil yüzeyinin hava alışverişi böylece olumsuz yönde etkilenir.'],
    burusma: ['Çok buruşur', 'Bir selüloz lifi olan viskoz, çok buruşur.'],
    kopma: ['Pamuk kadar, yaşta %40 az', '**Kuru:** Viskoz, pamuk kadar kopma dayanıklılığına sahiptir.\n**Yaş:** Viskozun yaş kopma dayanıklılığı kuru hâline oranla %40 daha azdır.'],
    surtunme: ['Çok dayanıklı', 'Sürtünme ve aşınma sağlamlığı: Lifler düz ve pürüzsüz olduklarından kullanım sırasında çok az aşınma olur ve bu nedenle de çok dayanıklıdırlar.'],
    isi: ['Kötü yalıtır, serin tutar', 'Birer selüloz lifi olan viskoz ve modal, ısıyı iyi şekilde ilettiklerinden kötü yalıtım özelliğine sahiptirler. Viskoz lifi, nem çekerken şiştiği için, cilt ve lif arasında kalan nem hızla buharlaşır. Bu olay sırasında ortaya çıkan soğuma etkisi, materyale serin tutma özelliği kazandırır.'],
    agirlik: ['Nispeten ağır', 'Viskoz liflerinin yapısında boşluk olmadığından özgül ağırlıkları nispeten çoktur.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Mikroskop altında', tip: 'gorsel', c: 'yapayMikro', acik: 1, s: [['Viskoz / Modal', 'Çok sayıda borucuk (matlaştırıcı noktacıklar)'], ['Asetat / Triasetat', 'Az sayıda borucuk']] },
    { b: 'Viskoz nasıl üretilir?', not: 'Selülozdan life akış', tip: 'akis', acik: 1, p: ['**Viskoz**, yeniden oluşturulmuş (rejenere) bir selüloz lifidir.'], s: [
      ['1', 'Sud kostikle karıştırma', '', 'beher', ['Selüloz, sud kostikle karıştırılır, böylece selülozun yapısı gevşer ve sud kostik, bazı selüloz molekül gruplarıyla birleşir.']],
      ['2', 'Bekletme', '', 'saat', ['Bu şekilde oluşan karbonat veya alkali selülozu bir süre havadaki oksijenin etkisine bırakılır ve sabit bir ısıda bekletilir. Böylece selüloz zincir molekülleri eşit uzunluğa ulaşır.']],
      ['3', 'Karbondisülfit ekleme', '', 'beher', ['Bekletilen alkali selülozuna karbondisülfit eklenir. Daha önce beyaz küçük parçalar hâlinde olan madde, kızıl sarı renge dönüşür. Böylece selüloz-ksantojenat (= ksanthat) elde edilir.']],
      ['4', 'Çözme ve olgunlaştırma', '', 'saat', ['Ksanthat, inceltilmiş sud kostikte çözünür. Selüloz ile karbondisülfit arasındaki bağlantıların gevşemesini sağlamak için eğirme eriyiği (yani viskoz) bir süre daha bekletilir.']],
      ['5', 'Lif çekimi', '', 'duze', ['Olgunlaşmış viskoz eğirme eriyiği yaş şekilde aşağıdan yukarıya doğru çekilir.']]] }
  ] },

{ id: 'modal', grup: 'kimyasal', ad: 'Modal, Polinoz ve HWM', doku: 'modal', kisaca: 'Viskozun yaşta daha sağlam, daha az buruşan hâli', karsilastir: 1, kisaAd: 'Modal',
  belirgin: 'Yaş durumda daha sağlam, iyi form tutar, pamuğa çok benzer',
  hizli: ['nem', 'kopma', 'burusma', 'isi'],
  oz: {
    nem: ['Viskoz kadar, az şişer', 'Modal lifler aynı oranda nem çektikleri hâlde daha az şişerler.'],
    burusma: ['Viskozdan az', 'Modal lifler ise değiştirilmiş molekül yapılarından ötürü daha az buruşurlar.'],
    kopma: ['Yaşta viskozdan yüksek', 'Modal liflerin yaş kopma dayanıklılığı viskoz liflere oranla daha fazladır.'],
    surtunme: ['Çok dayanıklı', 'Sürtünme ve aşınma sağlamlığı: Lifler düz ve pürüzsüz olduklarından kullanım sırasında çok az aşınma olur ve bu nedenle de çok dayanıklıdırlar.'],
    isi: ['Kötü yalıtır', 'Birer selüloz lifi olan viskoz ve modal, ısıyı iyi şekilde ilettiklerinden kötü yalıtım özelliğine sahiptirler.']
  },
  bloklar: [
    { b: 'Modalin özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Polinoz lifleri nedir?', tip: 'metin', acik: 1, p: ['**Polinoz lifleri**, yeniden düzenlenmiş (modifike edilmiş) viskoz lifleridir. İsmi, Polymères nonsynthétiques’den gelmektedir ve uzun zincir moleküllere sahip sentetik olmayan tekstil lifleri anlamındadır.', 'İki türü vardır: 1. Modal, 2. HWM lifleri.'] },
    { b: 'Modal', tip: 'pay', acik: 1, not: 'Zincirdeki selüloz molekülü sayısı', s: [['Viskoz', 14, '420’ye kadar'], ['Modal', 23, '420–700'], ['Pamuk', 100, '3.000’e yakın']], p: [
      '**Modal lifler**, yeniden düzenlenmiş (modifike edilmiş) viskoz liflerine verilen isimdir. Yaş durumda daha fazla sağlamlığa sahiptir. Bu liflerden üretilmiş giysiler iyi bir form tutma özelliğine sahiptirler. Modal lifleri, viskoz liflerine göre (420 moleküle kadar) daha uzun selüloz moleküllerinden oluşur (420 ile 700 molekül). Öte yandan pamuk lifleri 3.000’e yakın molekülden meydana gelmektedir.',
      'Modal lifin enine kesiti yuvarlak ile oval arasındadır. Yavaş yavaş ve basamak basamak yapılan bir gerdirme ile lifin dış yüzeyi yoğun ve sağlam, çekirdeği ise homojen bir duruma gelmektedir. Bu nedenle viskozdan daha düz olmakta ve hemen şişmemektedir. Modal lifler özellikleri itibarıyla pamuğa çok benzemekte ve pamuk gibi merserize edilebilmekte, bu nedenle pamuk lifinin karışımında sıkça kullanılmaktadır.',
      '**Özelliklerinden dolayı:**\n• Viskoz lifinden yüksek yaş kopma dayanıklılığı\n• Sud kostikten etkilenmez\n• Merserize edilebilir\n• Pamuk lifleri karışımı için çok uygundur.'] },
    { b: 'HWM lifleri', tip: 'metin', acik: 1, p: [
      '**HWM lifleri** (High-Wet-Modulus = Yüksek elastikiyet modülüne sahip lifler) yaş durumda yüksek elastikiyete sahip modifiye edilmiş viskoz lifleridir. Modal liflerden şu özellikleri itibarıyla ayrılırlar: Alkalilere olan dayanıklılığı düşüktür; şişme özelliği ve kopma dayanıklılığı ise daha yüksektir. Bu özelliklerinden ötürü HWM lifleri polyester lif karışımlarında kullanılmaktadır.',
      '**Özelliklerinden dolayı:**\n• Yaş ve kuru kopma dayanıklılığı yüksek\n• Viskoz ve modal liflerden daha yüksek gerdirme sağlamlığı\n• Merserize edilemez\n• Polyester lifleri karışımı için çok uygundur.'] },
    { b: 'Mikroskop altında', tip: 'gorsel', c: 'yapayMikro', s: [['Viskoz / Modal', 'Çok sayıda borucuk (matlaştırıcı noktacıklar)'], ['Asetat / Triasetat', 'Az sayıda borucuk']] }
  ] },

{ id: 'asetat', grup: 'kimyasal', ad: 'Asetat ve Triasetat', doku: 'asetat', kisaca: 'Az nem çeker, çabuk kurur, ütü istemez', karsilastir: 1, kisaAd: 'Asetat',
  belirgin: 'Çok esnek, ısıyla biçimlendirilebilir, kolayca temizlenebilir',
  hizli: ['nem', 'kopma', 'burusma', 'isi'],
  oz: {
    nem: ['%6 (triasetat %3,5)', 'Asetat, kendi ağırlığının %6’sı kadar nem çekebilir. Triasetat %3,5 kadar nem çekebilir. Her iki lif de hemen hemen hiç şişmez, kısa sürede kuruyup ütü gerektirmezler.'],
    burusma: ['Neredeyse buruşmaz', 'Asetat ve triasetat çok esnek olduğundan neredeyse hiç buruşmaz. Ancak her iki lif de ısıya hassas olduğundan yanlış yıkama işlemleri sonucu yıkama buruşuklukları meydana gelebilir.'],
    kopma: ['Az, yaşta %30 daha az', '**Kuru:** Asetatın kuru kopma dayanıklılığı azdır.\n**Yaş:** Asetatın yaş kopma dayanıklılığı kuru hâldekine oranla %30 daha azdır.'],
    surtunme: ['Çok dayanıklı', 'Sürtünme ve aşınma sağlamlığı: Lifler düz ve pürüzsüz olduklarından kullanım sırasında çok az aşınma olur ve bu nedenle de çok dayanıklıdırlar.'],
    isi: ['İpeğe yakın', 'Asetat ve triasetat viskoza oranla daha iyi bir ısı tutma özelliğine sahiptir. İpeğin ısı tutma derecesine yakın olan bu özellik, yünün ısı tutma özelliğinden daha azdır.'],
    agirlik: ['Hafif görünüm', 'Asetat ve triasetat çok ince şekilde çekilebildiklerinden hafif bir görünüm verirler.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Asetat ile triasetatın farkı', tip: 'liste', acik: 1, s: [
      ['Asetat', 'Asetat yönteminde, selüloz sadece kısa bir süre için çekmeye uygun hâle getirilmez. Burada selüloz, kimyasal bir şekilde asetik asit bağlantısı meydana getirilerek farklılaştırılır. Bu şekilde **selüloz asetatı** oluşur. Bu madde doğada yoktur ve ileri tekstil özellikleri taşır (çok esnektir, ısıyla biçimlendirilebilir, kolayca temizlenebilir).'],
      ['Triasetat', 'Triasetat, asetat gibi yeniden oluşturulmuş saf bir selüloz değil, bir selüloz bileşimidir. Kimyasal olarak asetattan farklı, bağlanmış asetik asit oranıdır. Triasetata bağlanmış durumdaki asetik asit, asetattakinden daha fazladır. Eriyik kütlesinde bu kadar çok bağlanmış asetik asit içeren triasetat, bu özelliği ile sentetiklere asetat liflerinden daha çok benzemektedir.']] },
    { b: 'Mikroskop altında', tip: 'gorsel', c: 'yapayMikro', acik: 1, s: [['Viskoz / Modal', 'Çok sayıda borucuk (matlaştırıcı noktacıklar)'], ['Asetat / Triasetat', 'Az sayıda borucuk']] }
  ] },

{ id: 'sentetik-lifler', grup: 'kimyasal', ad: 'Sentetik lifler', doku: 'sentetik', kisaca: 'Poliamit, poliakril, polyester, poliüretan ve markaları',
  bloklar: [
    { b: 'Sentetik lifler ve markaları', not: 'İnorganik esaslı (petrol ve kömür) kimyasal lifler', tip: 'liste', acik: 1, s: [
      ['Poliamit (PA)', 'Markaları: Perlon, Naylon'], ['Poliakril (PAC)', 'Markaları: Dralon, Orlon'], ['Polyester (PES)', 'Markaları: Trevira, Diolen, Dolan, Dunova'], ['Poliüretan (PUR)', 'Markaları: Lykra, Dorlastan, Elastan']] }
  ] }
  ]
});
