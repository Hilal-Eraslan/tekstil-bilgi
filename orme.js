/* ÖRME sekmesinin içeriği (Örgü.docx dosyasından).
   Yeni bilgi eklemek için ilgili başlığın altına aynı biçimde satır eklemek yeterli. */
BOLUM('orme', {
  gruplar: [
    ['temel', 'Temel bilgiler'],
    ['makine', 'Makine ve ilmek oluşumu'],
    ['yapi', 'Örgü yapıları'],
    ['kalite', 'Kalite, test ve hatalar']
  ],
  tablo: ['enine', 'kivrilma', 'maliyet'],
  kars: { baslik: 'Örgüleri karşılaştır', alt: 'Esneme, kıvrılma, maliyet yan yana', ilk: ['duz-orgu', 'rib', 'interlok'], tur: 'örgü' },
  konular: [

/* ================= TEMEL ================= */
{ id: 'orme-nedir', grup: 'temel', ad: 'Örme nedir?', doku: 'o-duz', kisaca: 'Atkı örme ve çözgü örme farkı, kullanım yerleri',
  bloklar: [
    { b: 'Örmeciliğin tanımı', tip: 'metin', acik: 1, p: [
      'Genel tanımı ile **örmecilik**, bir ipliğe özel iğneler yardımıyla ilmek şekli verilmesi ve bu ilmeğin kendinden önceki, sonraki ve yanlarındaki ilmeklerle bağlantı yapması sonucu yüzey oluşturulması yöntemidir.',
      'Örgü kumaşların eni **pus** kelimesi ile, ince ve kalınlığı **fein/fayn** kelimesi ile ifade edilir.'] },
    { b: 'Dokuma, atkı örme, çözgü örme', tip: 'gorsel', c: 'dokumaOrme', acik: 1 },
    { b: 'Atkı örmeciliği', tip: 'metin', acik: 1, p: [
      'Atkı örmeciliğinde tek bir ipliğin yan yana oluşturduğu ilmeklerin, alt ve üst ilmek sıraları ile bağlanması sonucu bir yüzey oluşturulur. En önemli özelliği **elastikiyetidir**. Bu yapılarda en son örülen sıradaki iplik çekildiğinde örgü enine yönde sökülür.',
      '**Bu şekilde elde edilen mamuller:**\n• Penye mamulleri (T-shirt, eşofman, sweat-shirt)\n• Dış giysilikler (kazak, ceket, süveter vb.)\n• Çorap\n• İç giysilikler (fanila, külot)\n• Tıbbi ve teknik kumaşlar'] },
    { b: 'Çözgü örmeciliği', tip: 'metin', acik: 1, p: [
      'Çözgü örmeciliğinde ise her iğneye en az bir iplik beslenir ve bu iplikler ile boyuna yönde ilmek çubukları oluşturulur. Bu çubukların yandaki ilmek çubukları ile bağlanması sonucu yeni bir yüzey meydana gelir. Bu örme tekniğinde, dokumada olduğu gibi çözgü çekilerek levent hazırlanır. Elde edilen örgü ya boyuna yönde sökülür veya hiç sökülmez.',
      '**Bu yöntemle elde edilen mamuller:**\n• Çeşitli giysilikler (mayo, elbiselik, dantel, fantazi kumaşlar)\n• Döşemelikler, tül perdeler, havlu ve halılar\n• Tıbbi malzemeler (bandaj, suni damar vb.)\n• Teknik kumaşlar (filtreler, sera örtüleri, çuvallar, balık ağları vb.)'] }
  ] },

{ id: 'ilmek', grup: 'temel', ad: 'İlmek, sıra ve çubuk', doku: 'o-ilmek', kisaca: 'İlmeğin bölümleri, düz ve ters ilmek, may ve çubuk sayısı',
  bloklar: [
    { b: 'İlmeğin bölümleri', tip: 'gorsel', c: 'ilmekParca', acik: 1, p: [
      'Bir örme yüzeyi meydana getiren temel birim ilmektir. Yan yana ve üst üste oluşturulan ilmeklerin birbirine bağlanmasıyla örme kumaşlar meydana gelir.',
      'Bir ilmek; **baş, bacaklar ve ayaklar** olmak üzere üç bölümden oluşur. İlmek ayakları, kendinden önceki sıraya ait ilmeklerin başları ile; ilmek başı ise kendinden sonraki sıraya ait ilmeklerin ayakları ile bağlantı yapar.',
      'Bir ilmeğin başı ile ayakları arasındaki boyuna mesafeye **ilmek yüksekliği (c)**, ilmeğin ayakları arasındaki enine mesafeye ise **ilmek genişliği (w)** denir. Bu durumda ilmek yüksekliğine sıra açıklığı, ilmek genişliğine de çubuk açıklığı demek mümkündür.'] },
    { b: 'May, çubuk ve ilmek yoğunluğu', not: 'c ve w cm olarak verilirse', tip: 'liste', acik: 1, s: [
      ['cpc (course per cm) = 1 ÷ c', 'May sayısı (cm’deki sıra).'], ['wpc (wale per cm) = 1 ÷ w', 'Çubuk sayısı olarak adlandırılır.'], ['İlmek yoğunluğu S = (1 ÷ c) × (1 ÷ w)', 'cm²’deki ilmek sayısıdır.']] },
    { b: 'Düz ilmek ve ters ilmek', tip: 'gorsel', c: 'duzTers', acik: 1, s: [
      ['Düz ilmek', 'Örgü yapısı içinde yer alan bir ilmeğin, bacaklarının belirgin olarak göründüğü yüzüne düz ilmek denir. Düz ilmeklerden oluşan örgü yüzeyinde minik “V” şeklindeki ilmek bacakları belirgindir. Örgü kumaşın düz ilmeklerden oluşan yüzü genellikle ön yüz olarak kullanılır.'],
      ['Ters ilmek', 'Bir örgü yapısında bulunan ilmeğin, baş ve ayaklarının belirgin olarak göründüğü yüzüne ters ilmek denir. Örgü kumaşın ters ilmeklerden oluşan yüzü genellikle arka yüz olarak kullanılır.']] },
    { b: 'Sıra ve çubuk', tip: 'gorsel', c: 'siraCubuk', acik: 1, s: [
      ['Sıra (may)', 'Örgüde enine yönde yan yana dizilen ilmeklere ilmek sırası denir. Bu, iğne yatağındaki iğnelerin bir sırada oluşturduğu ilmeklerdir. Basit yapılarda bir sıra bir iplikten meydana gelir. Karmaşık yapılarda bir sıra farklı ipliklerden oluşabilir.'],
      ['Çubuk', 'Örgüde boyuna yönde üst üste dizilen ilmeklere ilmek çubuğu denir. Bu, aynı iğnenin ördüğü iç içe geçmiş ilmek dizisidir. Karmaşık bazı yapılarda bir çubuk, farklı ipliklerden yapılabilir veya farklı iğneler arasında değiştirilebilir.']] },
    { b: 'İlmek uzunluğu, iğne ve platin ilmeği', tip: 'gorsel', c: 'ignePlatin', p: [
      'Bir ilmeği meydana getiren ipliğin uzunluğuna **ilmek iplik uzunluğu (ℓ)** denir.',
      'Bir ilmek iki bölümde incelenebilir. İlmeğin, iğne tarafından oluşturulan üst yarısına **iğne ilmeği**, platin tarafından oluşturulan alt yarısına **platin ilmeği** denir.'] }
  ] },

{ id: 'notasyon', grup: 'temel', ad: 'Örgü nasıl gösterilir?', doku: 'o-harosa', kisaca: 'Notasyon: sözel, şematik, kutucuk, iğne diyagramı',
  bloklar: [
    { b: 'Dört gösterim yöntemi', tip: 'metin', acik: 1, p: ['Bir örgü yapısını bir başkasına tanıtma veya anlatmanın çeşitli yöntemleri vardır. Ancak tek bir standardın olmaması, farklı ülkelerden kişilerin iletişiminde problemlere yol açabilmektedir. Aynı ülke içinde bile bazen farklı notasyon sistemleri kullanılmaktadır. En çok kullanılan dört yöntem: **sözel, şematik, sembolik (kutucuk)** ve **iğne diyagramı** yöntemidir.'] },
    { b: 'Semboller', not: 'Bu uygulamadaki bütün örgü raporları bu işaretlerle çizildi', tip: 'gorsel', c: 'sembol', acik: 1 },
    { b: 'Sözel yöntem', tip: 'metin', p: [
      'Yapıyı tanımlamak için sadece isminin söylendiği bu yöntem en basit metottur. Ancak teknik terminolojinin kesinlikle belirlenmiş ve herkes tarafından kullanılıyor olması gerekmektedir. Örneğin “rib yapısı” denildiğinde yan yana duran ilmek çubuklarında ön ve arka yatak ilmeklerinin bulunduğu yapı anlaşılır.',
      'Çok bilinen yapılar dışında bir örgüyü tanımlamak için iğne düzeni ve ilmek durumunu tek tek belirtmek gerekir. Örneğin “interlok iğne düzeni veya silindir ve kapakta bir uzun bir kısa iğneler, kapakta her üç sistemde bir askı, silindirde ilmek, atlama vs.” gibi. Karmaşık yapılar için anlaşılması çok zor olan bu yöntem, temel örgü yapıları dışında pek kullanılmaz.'] },
    { b: 'Şematik yöntem', tip: 'gorsel', c: 'duzTers', p: ['Bu metot basit yapılar için çok kullanışlı ve anlaşılması kolay bir yöntemdir. İplikler çizilirken tek veya (ipliğin daha iyi anlaşılabilmesi için) çift hat kullanılabilir. Ancak karmaşık yapılar için çizimi zor ve zaman kaybı çok olan bir yöntemdir.'] },
    { b: 'Sembolik (kutucuk) yöntem', tip: 'metin', p: ['Bu yöntemde, kumaş üzerinde bir ilmeği temsil eden her bir kutucuk, iğnenin yapacağı harekete göre sembollerle doldurulur. Bu sistemde **x** düz ilmeği, **o** ters ilmeği temsil etmektedir.'] },
    { b: 'İğne diyagramı yöntemi', not: 'Örgü raporu', tip: 'gorsel', c: 'igneDuzen', p: [
      'Bu yöntemde, örgü yapısı içindeki ilmeklerin sembolle gösterilmesi yerine, ipliğin örme prosesi sırasında ön ve arka yatak iğneleri arasındaki hareketi gösterilmektedir. Üst üste duran iki çizgi (veya nokta) makinedeki iğneleri temsil etmektedir. **Alttaki çizgiler ön yatağa, üstteki çizgiler arka yatağa** ait iğnelerdir. İpliğin örme işlemi sırasında ön ve arka yatak arasındaki hareketi bu çizgiler üzerine çizilir.',
      'Bu yöntemde ön ve arka yatak için eşit sayıda iğne bulunmasına ve en azından bir raporun tam olarak gösterilmesine dikkat edilmelidir. Rib düzeni için iki yataktaki iğneler birbirini ortalayarak, interlok düzeni için karşılıklı olarak çizilmelidir.'] }
  ] },

/* ================= MAKİNE ================= */
{ id: 'igneler', grup: 'makine', ad: 'İğneler', doku: 'o-igne', kisaca: 'Esnek uçlu, dilli ve sürgülü iğne',
  bloklar: [
    { b: 'Esnek uçlu iğne', tip: 'gorsel', c: 'igneEsnek', acik: 1, p: [
      'Örme makinelerinde üç tip iğne kullanılmaktadır: esnek uçlu iğne, dilli iğne, sürgülü iğne.',
      'Lee’nin makinesinde kullanmış olduğu esnek uçlu iğne, üretimi en basit ve ucuz olan iğne tipidir. Tek bir parçadan oluştuğu için diğer iğne tiplerine göre daha ince olup, ince yapıların üretiminde kullanılırlar.',
      'Bir ray üzerine monte edilen iğnelerin topluca hareket ettirilmesi gerekir. İlmek oluşumu sırasında esnek ucu kapatmak için ilave bir elemana gereksinim vardır. Ancak iğnelerin çok ince olması nedeniyle sık sık iğne kırılması problemi söz konusudur ve bütün iğneler hep beraber hareket ettiğinden desen seçeneği sınırlıdır.',
      '**Kullanıldığı yer:** Çözgülü örme, fully-fashion (cotton) ve çok nadir olarak yuvarlak örme makinelerinde kullanılırlar.',
      '**Fully-fashion (cotton):** Giysinin parçaları (ön, arka, kol vb.) daha örülürken istenen forma göre ilmek artırılıp/eksiltilerek şekillendirilir.',
      'Herhangi bir iğne kırıldığında tüm rayı atmak gerekir. Bunu önlemek için iğneler ince bir plaka üzerine yerleştirilir. Plaka 1 inch genişliğindedir. Vidalar ile ray üzerine yerleştirilir.'] },
    { b: 'Dilli (kancalı) iğne', tip: 'gorsel', c: 'igneDilli', acik: 1, p: [
      'Dilli iğnenin kancası, bir pim etrafında dönebilen dil tarafından kapatılmaktadır. Dilin açılıp kapanması önceki sıraya ait ilmek tarafından sağlandığı için ilave elemana gereksinim yoktur. Bir kam tarafından ayakları vasıtasıyla kontrol edilen dilli iğnelerin hareketleri birbirinden bağımsız olduğundan, desen yapabilme kapasiteleri daha yüksektir.',
      '**Kullanıldığı yer:** 10.000’den fazla değişik tipi olan dilli iğneler; V-yataklı düz örme makinelerinde, tek veya çift yataklı yuvarlak örme makinelerinde ve Raschel çözgülü örme makinelerinde kullanılmaktadır.'] },
    { b: 'İki ucu dilli iğne', tip: 'gorsel', c: 'igneIki', p: ['Dilli iğnenin özel bir tipi olan iki ucu dilli iğne, haroşa makinelerinde kullanılır.'] },
    { b: 'Sürgülü iğne', tip: 'gorsel', c: 'igneSurgu', acik: 1, p: [
      'Esnek uçlu ve dilli iğnelerdeki dezavantajları gidermek ve üretim hızını artırmak için sürgülü iğneler geliştirilmiştir. Bu iğnede kancanın uzantısındaki iğne gövdesinin iç kısmı tüp şeklinde delik olup, burada kancayı açıp kapatan sürgü yer almaktadır. İlave eleman gerektirmediği ve kancanın açılıp kapatılması sırasında sürgü ile kanca ayrı ayrı hareket ettiği için çok yüksek hızlara çıkmak mümkündür. Ayrıca fazla sürtünme olmadığından iplikte hasar olmaz.',
      '**Dezavantajları:**\n• Üretim zorluğu ve maliyetinin yüksek oluşu\n• İğne ve sürgü parçalarının ayrı ayrı hareket ettirilmesi için ikiz kam gerektirmesi\n• Zamanlamaların çok hassas olarak ayarlanma zorunluluğu',
      '**Kullanıldığı yer:** Karmaşık bir kam yapısı gerektirmesi nedeniyle atkı örmeciliğinde pek kullanılamayan sürgülü iğneler, genellikle çözgülü örme makinelerinde tercih edilmektedir.'] },
    { b: 'Esnek uçlu ve dilli iğnenin farkı', not: 'En çok kullanılan iki iğne', tip: 'liste', s: [
      ['Desen', 'Birbirinden bağımsız olarak hareket ettirildiğinden, dilli iğneleri tek tek kontrol etmek mümkündür. Dolayısıyla desenlendirme olanağı daha fazladır.'],
      ['Hız', 'İlmek oluşturma aşamasında iğnelerin aşağı-yukarı hareket mesafesi (stroku) daha fazla olduğu için dilli iğnelerde ilmek oluşumu daha uzun sürede tamamlanır. Yani üretim hızı, esnek uçlu iğneli makinelerden daha düşüktür.'],
      ['İlave mekanizma', 'Dilli iğnede dilin açılıp kapanması iplik sayesinde olduğundan, esnek uçlu iğnelerde olduğu gibi esnek ucu kapatacak ilave bir mekanizmaya gereksinim yoktur.'],
      ['Kalınlık', 'Dili gövdeye bağlayan pim nedeniyle dilli iğneler daha kalındır. Daha kalın mamul üreten makinelerde kullanılır. Esnek uçlu iğnelerin ise incelik nedeniyle sık sık kırılma problemi vardır.'],
      ['İplik hasarı', 'Dilli iğnelerde dilin açılıp kapanması iplik sürtünmesi sayesinde olduğundan, iplikte hasar ve tüylenme söz konusudur.']] }
  ] },

{ id: 'makine-elemanlari', grup: 'makine', ad: 'Makinenin temel elemanları', doku: 'o-makine', kisaca: 'İğne yatağı, incelik, sistem, iplik kılavuzu, kumaş çekimi',
  bloklar: [
    { b: 'İğne rayı ve iğne yatağı', tip: 'gorsel', c: 'rayYatak', acik: 1, p: ['Örme makinelerinde iğneleri üzerinde taşıyan metal plakalara iğne rayı veya iğne yatağı denir.'], s: [
      ['İğne rayı', 'İğnelerin topluca hareket ettiği esnek uçlu iğneli makinelerde tüm iğneler, iğne rayı olarak adlandırılan bir plakaya sabit olarak monte edilir. İlmek oluşumu sırasında bu plakanın yatay ve düşey yönlerde hareketi ile iğneler kontrol edilir.'],
      ['İğne yatağı', 'İğnelerin tek tek kontrol edildiği dilli iğneli makinelerde ise iğneler, ayakları dışarıya gelecek şekilde üzerinde yarıklar bulunan ve iğne yatağı olarak adlandırılan metal bir plakaya yerleştirilirler. Böylece yatak sabit dururken iğnelerin birbirinden bağımsız olarak hareket ettirilmesi mümkün olur.']] },
    { b: 'Düz makine: ön ve arka yatak', not: '100° ters V', tip: 'gorsel', c: 'vYatak', acik: 1, p: ['İğne yatağı sayısı bir veya iki olabilir. Tek yataklı makinelerde tek katlı örgüler; çift yataklı makinelerde yataklardan biri kullanılarak tek katlı veya her iki yatak kullanılarak çift katlı örgüler üretilebilir. Çift yataklı düz örme makinelerinde iki iğne yatağı ters V şeklinde yerleştirilir. Bu iki iğne yatağı arasında yaklaşık 100° açı bulunur. Bunlardan kullanıcıya yakın olan yatak **ön yatak**, diğeri **arka yatak** olarak adlandırılır.'] },
    { b: 'Yuvarlak makine: silindir ve kapak', not: '90°', tip: 'gorsel', c: 'silindirKapak', acik: 1, p: ['Çift yataklı yuvarlak örme makinelerinde ise iki iğne yatağı arasında 90° açı bulunur. Bunlardan yere paralel olan yatak **kapak**, buna dik olan yatak **silindir** olarak adlandırılır.',
      'Düz veya yuvarlak örme makinelerinde üretilecek mamulün genişliği, iğne rayı veya iğne yatağının genişliğine bağlıdır. Düz makinelerde iğne yatağının eni inç veya santimetre olarak verilir. Yuvarlak örme makinelerinde ise iğne yatağının dış çapı inç olarak belirtilir.'] },
    { b: 'Makine inceliği (E)', tip: 'gorsel', c: 'taksimat', acik: 1, p: [
      'İğne yatağı üzerinde 1″ (= 25,4 mm) mesafede bulunan iğne sayısına **incelik** denir ve “E” ile gösterilir. Elde edilecek örgünün kalınlığı makine inceliğine bağlıdır.',
      'İnceliğin belirtilmesinde çok seyrek olarak kullanılan diğer bir terim olan **taksimat (t)** ise bir iğnenin çalışması için gerekli mesafenin milimetre olarak ifadesidir. İncelik ile taksimat arasındaki ilişki: **t = 25,4 ÷ E**',
      'İncelik; üretimde kullanılacak ipliğin numarası, makinenin çalışma hızı, örgü cinsi, elde edilecek dokunun eni ve en büzülmesini direkt olarak etkiler. İnceliği yüksek olan makinelerde daha ince, daha düzgün ve stabil yapılar elde edilir.'] },
    { b: 'Sistem', tip: 'metin', acik: 1, p: [
      'Atkı örme makinelerinde bir iğne grubu, bir kam mekanizması ile bir iplik kılavuzundan oluşan ve bir örgü sırası meydana getiren birime **sistem** denir. Örme makinelerinde sistem sayısı arttıkça bir devirde üretilen sıra sayısı da artacaktır.',
      '**Düz makine:** Kullanılabilecek maksimum sistem sayısı 6 ile sınırlıdır. Bugün ise en fazla 3–4 sistemli makineler üretilmektedir. Bunun iki nedeni vardır:\n• Örme işlemi, sistemlerin gidip gelme hareketleri ile sağlandığından kesikli bir çalışma vardır. Çok sayıda sistemden oluşan bir kafanın ağırlığı da fazla olacağından, her seferinde kafanın hızını sıfırdan başlayarak artırmak çok enerji gerektirecektir.\n• Her sıra sonunda sistemlerin örme bölgesi dışına çıkma zorunluluğu vardır. Sistem sayısı arttıkça kafanın genişliği de artacağından, iğne yatağının yanlarında fazladan geniş yer bırakmak gerekecektir.',
      '**Yuvarlak makine:** Örme işlemi iğne yatağının hep aynı yöne hareketi ile sağlandığından ve iğne yatağı çevresine çok sayıda sistem yerleştirilebildiğinden, bu makinelerin üretimi çok yüksektir. Günümüzde yuvarlak örme makinelerinde iğne yatağının çevresine 136 sistem yerleştirmek mümkün olmuştur.'] },
    { b: 'İplik kılavuzu (mekik)', tip: 'gorsel', c: 'kilavuz', p: [
      'Bobinlerden alınan ve uygun gerginlik aparatlarından geçen ipliğin iğnelere beslenmesini sağlayan elemanlara iplik kılavuzu denir. Piyasada **mekik** de denilen iplik kılavuzlarının, iğne kancalarına dokunmayacak şekilde monte edilmesi gerekir. Her sistem için bir iplik kılavuzu bulunur.',
      'Düz örme makinelerinde iplik kılavuzları bir ray üzerinde kayarak kam mekanizması ile birlikte hareket ederler. Yuvarlak örme makinelerinde ise iğneler hareket ederken iplik kılavuzları sabit olarak durur.'] },
    { b: 'Kumaş çekim sistemi', tip: 'gorsel', c: 'cekim', p: [
      'Örme işlemi sırasında, iğnelerin üzerinde bulunan bir önceki sıraya ait ilmeklerin aşağıya doğru çekilmesi gerekir. Bunun nedeni:\n• Dilli iğneli makinelerde iğne dilinin açılıp kapanmasını sağlamak\n• Önceden oluşturulan ilmeklerin, yükselen iğnelerle birlikte yukarıya doğru hareket etmesini önlemek\n• Aşırtma hareketinden sonra kumaşa dâhil edilen son sıranın, yükselen iğnelere takılmasını engellemek',
      'Kumaşı aşağıya çekmek için uygulanan gerilime **doku çekim gerilimi**, bu gerilimi sağlayan mekanizmaya da **doku çekim sistemi** denir.',
      'Doku çekimi, genellikle kumaşın dönen silindirler arasından geçirilmesi ile sağlanır. Ancak bu çekim, kumaşın boyuna yönde uzamasına neden olur. Kullanım esnasında problemlerle karşılaşmamak için, dikim işlemlerinden önce kumaşın açık hâlde bir süre bekletilip **relakse** olması sağlanmalıdır. Ancak bu çok büyük zaman kaybına neden olacağından, örgü yapılarının mümkün olan en az gerilimle üretilmesi sağlanmalıdır.',
      'Tarak ve ağırlıklar dengeli konmalı, aksi takdirde kumaşın her yanı farklı çekilir ve iplik düzgünsüzlüğü olur. Bu yüzden silindir sistemi geliştirilmiştir.'], s: [
      ['Yuvarlak örme makinası', 'İğne yatağı hareketli olduğundan kumaş dönerek çıkar. Bu yüzden mekanizma da dönmelidir. Silindir iğne yatağının yönüne döner.'],
      ['Düz örme makinası', 'Kumaş döner ama sarılmaz.']] }
  ] },

{ id: 'makineler', grup: 'makine', ad: 'Atkı örme makineleri', doku: 'o-interlok', kisaca: 'Düz ve yuvarlak makineler, tek ve çift plaka, incelikleri',
  bloklar: [
    { b: 'Sınıflandırma', not: 'İğne ve yatak şekline göre', tip: 'aile', acik: 1, s: [
      { ad: 'Esnek uçlu iğneli', alt: 'İğneler topluca hareket eder', s: [['Düz iğne yatağı', 'A: tek yatak (Cotton), B: çift yatak'], ['Yuvarlak iğne yatağı', 'C: tek yatak, D: çift yatak']] },
      { ad: 'Dilli iğneli', alt: 'İğneler tek tek hareket eder', s: [['Düz iğne yatağı', 'E: tek yatak (ev tipi), F: çift yatak (V yatak), G: haroşa'], ['Yuvarlak iğne yatağı', 'H: tek yatak (tek plaka), I: çift yatak (çift plaka), J: çift silindir']] }],
      son: ['Günümüzde bu makinelerden B, C, D ve G ile gösterilen tipleri üretimden kalkmıştır.'] },
    { b: 'Düz örme makineleri', tip: 'kart', acik: 1, s: [
      { ad: 'Fully Fashion (Cotton)', et: 'A', ik: 'cotton', s: [['İğne', 'Esnek uçlu, tek iğne yatağı'], ['Özellikleri', 'Yaka ve/veya kol oyuntularının yapıldığı şekilli giysi parçaları üretmek mümkündür. Ancak tek iğne yatağı bulunduğundan sadece tek katlı örgü yapıları oluşturulabilir.'], ['İncelik', '6–20 iğne/inç'], ['Genişlik', 'Her biri 30–36 inç genişlikte 16 örme başına sahip tipleri dış giysilik üretiminde kullanılır.'], ['Desen', 'Bilgisayarla desenlendirme olanağına sahip son modellerinde desenlendirme kapasitesi ve üretim hızı oldukça artırılmıştır.']] },
      { ad: 'Ev tipi örme makinesi', et: 'E', ik: 'ev', s: [['Özellikleri', 'Endüstriyel amaçlı pek fazla kullanılmaz. El ile çalıştırılan modellerin yanında motorlu olanlar da mevcuttur.'], ['İncelik', '4–6 iğne/inç'], ['Genişlik', '36 inç']] },
      { ad: 'V yataklı düz örme makinesi', et: 'F', ik: 'vduz', s: [['Çalışması', 'İğneler ters V şeklindeki yataklara yerleştirilmişlerdir ve bir motor tarafından sağa sola gidip gelme hareketi yapan kam ile hareket ettirilirler.'], ['İncelik', '5–20 iğne/inç'], ['Genişlik', 'Birkaç inçten 100 inç genişliğe kadar'], ['Sistem', '1–6 arasında olabildiğinden üretim hızları yuvarlak makinelere göre daha düşüktür.'], ['Özellikleri', 'Günümüzde en çok kullanılanları elektronik desenlendirme imkânı olan tiplerdir. Elektronik olan makinelerde otomatik daraltma ve genişletme yapan şekillendirme üniteleri de mevcuttur. Son dönemlerde hiçbir konfeksiyon işlemi gerektirmeden bir kazağı bütün olarak örüp çıkarabilen tipleri de geliştirilmiştir.']] },
      { ad: 'Haroşa makinesi', et: 'G', ik: 'haros', s: [['Çalışması', 'İki ucu dilli iğnelerin birbirine paralel iki yatak arasında transferi ile yüzey oluşturulur (LL örgü). Bu makinelerde iğneler her iki yatakta bulunan platinlerden, platinler de kilit mekanizmasından hareket alırlar.'], ['Özellikleri', 'Yüksek desenlendirme kapasiteleri nedeniyle uzun yıllar yaygın olarak kullanılmışlardır. Ancak günümüz elektronik makinelerinde ilmek transferinin kolay ve hızlı bir şekilde yapılabilmesi nedeniyle bu makineler artık üretimden kalkmıştır.']] }] },
    { b: 'Yuvarlak örme makineleri', tip: 'kart', acik: 1, s: [
      { ad: 'Tek yataklı yuvarlak (Tek plaka)', et: 'H', ik: 'tekp', s: [['Diğer adı', 'Süprem veya single jersey makinesi'], ['Kullanımı', 'Yüksek üretim kapasitesine sahip bu makineler, çaplarına göre çarşaf, dış giysilik, vücuda uygun çapta iç giysilik ve çorap üretimine uygundurlar.'], ['Çap', 'Çorap için 3,5″, iç çamaşırlık için 12″, giysilik için 30″, çarşaflık için 60″ çapta makineler tercih edilmektedir.'], ['İncelik', 'İstenen mamule göre E 18 ile 36 arasında değişebilir.'], ['Desen', 'Tek katlı yapıların üretilebildiği bu makinelerde desenlendirme genellikle kamlar veya desen çarkları ile yapılmaktadır. Bazı özel parçaların ilave edildiği tiplerinde havlı yüzeyler ve astarlı yapılar (futter) üretmek mümkündür.']] },
      { ad: 'Çift yataklı yuvarlak (Çift plaka)', et: 'I', ik: 'ciftp', s: [['Diğer adı', 'Silindir-kapak veya ribana makinesi'], ['Kullanımı', 'Yüksek üretim kapasitesine sahip bu makinelerde iç ve dış giysilikler ile çorap üretilebilmektedir.'], ['Yataklar', 'Yatay olarak yerleştirilmiş iğne yatağına kapak, buna dik olan iğne yatağına silindir denir.'], ['Çap', '7,5″–33″ arasında değişmektedir.'], ['İncelik', '14–22 ve hatta bazen 32 iğne/inç'], ['Sistem', '36–48 sistemli'], ['Hız', '20–25 dev/dakika'], ['Desen', 'Desenlendirme kamlar veya desen tamburları vasıtasıyla yapılır.']] },
      { ad: 'Çift silindir makinesi', et: 'J', ik: 'ciftsil', s: [['Çalışması', 'Desenlendirme kapasitesi oldukça yüksek olan bu makinelerde örme işlemi, iki ucu dilli iğnelerin üst üste yerleştirilmiş iki silindir arasında transferi ile yapılır.'], ['Çap', 'Genelde küçük çaplı (2,5″–6″)'], ['Kullanımı', 'Çorap üretimi için kullanılır.']] }] },
    { b: 'Rib düzeni ve interlok düzeni', tip: 'gorsel', c: 'igneDuzen', acik: 1, p: ['Silindir ve kapaktaki iğneler birbirlerinin arasından geçecek şekilde duruyorsa **rib düzeni**, tam birbirlerinin karşısında duruyorsa **interlok düzeni** adı verilir.'] }
  ] },

{ id: 'ilmek-olusumu', grup: 'makine', ad: 'İlmek nasıl oluşur?', doku: 'o-aski', kisaca: 'Yedi makine tipinde adım adım ilmek oluşumu',
  bloklar: [
    { b: 'Dilli iğne, tek yataklı düz makine', tip: 'sahne', acik: 1, p: ['İğnelerin hareketi bir kam vasıtasıyla sağlanır. İğne ayakları kam mekanizmasındaki kanalı izleyerek hareket ettirilir.'], s: [
      ['an-tek0', 'İğne, kam dışında iken hareketsiz pozisyondadır.'],
      ['an-tek1', 'İğne, kam yolunu takip ederek yükselmeye başlar. Kancadaki ilmek dili açarak kancanın üzerine çıkar. Bu aynı zamanda **askı pozisyonudur**.'],
      ['an-tek2', 'İğne daha da yükseldiğinde kancadaki ilmek iğne gövdesine düşer.'],
      ['an-tek3', 'İğnenin aşağı doğru hareketi başlarken kancaya yeni iplik yatırımı yapılır ve gövdedeki ilmek iğne üzerinde kayarak dili kapatmaya başlar.'],
      ['an-tek4', 'Dili kapatarak üzerine çıkan ilmek, iğne daha da aşağı çekildiğinde iğne üzerinden aşarak (**aşırtma**) dokuya dâhil olur. İğnenin aşağı çekilme miktarı değiştirilerek örgü sıklığı ayarlanır.']] },
    { b: 'Kam mekanizması ve sıklık ayarı', tip: 'gorsel', c: ['kam:ilmek', 'kamAyar'], acik: 1, p: [
      '• İki yönlü çalıştığı için kam mekanizması simetriktir.\n• İki kamlı sistemde ikinci kam yanına konur. Öndeki ilmeğin üzerine ilmek oluşturur.\n• Maksimum 6 kam kullanılabilir. Kam sayısı arttıkça kafa büyür, makinenin boyu ve kamların kütlesi artar; gereken enerji yükselir. Pahalı olur.\n• Kamın yan parçaları hareketlidir.'], s: [
      ['Aşağıda olursa', 'İğne daha fazla yol kateder. Çekeceği ilmek miktarı artar ve büyük ilmekli (seyrek) doku oluşur.'],
      ['Yukarıda olursa', 'İğnenin aşağı çekilme miktarı azalır ve küçük ilmekli (sık) doku oluşur.']] },
    { b: 'Dilli iğne, çift yataklı düz makine', not: 'V yatak', tip: 'sahne', s: [
      ['an-vyatak0', 'Ön ve arka yataktaki iğneler başlangıç pozisyonundadır.'],
      ['an-vyatak1', 'İğneler kam yolunu takip ederek yükselmeye başlarlar. Kancalarda bulunan ilmekler dili açarak iğne gövdesine düşerler. **Fırçaların** görevi, açılmayan (kapalı) iğne dillerinin açılmasını sağlamaktır.'],
      ['an-vyatak2', 'İğnelerin aşağı doğru hareketi başlarken kancalara kılavuz tarafından yeni iplik yatırımı yapılır.'],
      ['an-vyatak3', 'İğnelerin aşağı doğru hareketi devam ederken gövdedeki ilmekler, iğne dillerini kapatarak üzerine çıkarlar. İğne daha da aşağı çekildiğinde ilmekler iğne üzerinden aşarak (aşırtma) dokuya dâhil olurlar.'],
      ['an-vyatak4', 'İğnelerin aşağı çekilme miktarı değiştirilerek örgü sıklığı ayarlanır.']],
      son: ['Kamlar birbirine bağlıdır; iki iğne yatağındaki iğneler beraber hareket eder. Tek iplik yatırımı vardır; aynı iplik, iki yatak tarafından kullanılır.'] },
    { b: 'Dilli iğne, tek yataklı yuvarlak makine', not: 'Süprem makinesi, platinli', tip: 'sahne', c: 'ormeBolgesi', s: [
      ['an-yuvarlak0', 'İğne yükselirken kancadaki ilmek, iğne dilini açarak üzerine çıkar. Her iğne aralığında bir tane olacak şekilde yer alan **platinler**, iğne yükselirken kumaşı tutmak için ileriye doğru hareket eder.'],
      ['an-yuvarlak1', 'İğne en üst pozisyonuna ulaştığında ilmek iğne gövdesine düşer.'],
      ['an-yuvarlak2', 'İğne aşağıya, platin geriye doğru hareket ederken iğne kancasına kılavuz tarafından yeni iplik yatırılır. Platin burnu ve platin boğazı bu aşamada çalışır; eski ilmek platin boğazına takılır.'],
      ['an-yuvarlak3', 'İğnenin aşağı hareketi devam ederken gövdedeki eski ilmek dili kapatarak üzerine çıkar. Yeni iplik iğne kancasında hapsedilmiş olur. İğne biraz daha aşağı çekildiğinde aşırtma gerçekleşir. Aşırtmanın kolay olması için platin en geri pozisyonundadır.'],
      ['an-yuvarlak4', 'Yeni bir örgü sırası için iğneler yukarıya, platinler ileriye hareket ederler.']],
      son: ['• Platin, iğne yükselirken kumaşı aşağı bastırır; aşırtma sırasında serbest bırakır.\n• Çok sistem olduğundan yan yana sistemler, üst üste sıra oluşturur.\n• Bir turda kam sayısı kadar üst üste sıra oluşur.\n• Desen yaptıkça kam sayısı azalır. Çünkü kam boyutu artar.\n• Çok sistemli makineler pek tercih edilmez. Kumaşta çarpıklığa neden olur.'] },
    { b: 'Dilli iğne, çift yataklı yuvarlak makine', not: 'Silindir-kapak', tip: 'sahne', s: [
      ['an-kapak0', 'Silindir iğneleri yukarıya, kapak iğneleri ileriye doğru hareket ederler. İğnelerin kancasında bulunan önceki sıraya ait ilmekler, iğne dillerini açıp gövdeye düşerler.'],
      ['an-kapak1', 'Silindir iğneleri aşağıya, kapak iğneleri geriye doğru hareket ederken kılavuz ile iğnelerin kancalarına iplik yatırılır.'],
      ['an-kapak2', 'İğnelerin geri hareketi devam ederken iğne gövdesinde bulunan ilmekler, iğne dillerini kapatırlar. Silindir ve kapak iğnelerinin geri hareketi ile aşırtma gerçekleşir ve bir örgü sırası meydana gelir.']],
      son: ['• Hem silindirde hem kapakta iğne üzerinden kamlar vardır.\n• Makinenin çevresinde kamlar sıralanmıştır. Kam sayısı kadar kılavuz gerekir. O yüzden aynı sayıda bobin vardır.\n• Sürekli çalışma vardır (iğneler hareketli olduğundan).\n• 120’ye kadar kam mekanizması yerleştirilebilir.'] },
    { b: 'Haroşa (Link) makinesi', tip: 'sahne', p: ['Temel haroşa örgüsü olan 1×1 haroşa örgünün oluşması için gerekli iğne transferleri aşağıdadır (transfer platinleri gösterilmemiştir; platin hareketini kamdan alır). İğne transferi çok zaman aldığından üretim maliyeti yüksektir, fakat yeni tip makinelerde ilmek transferi olur.'], s: [
      ['an-harosa0', 'İğne ön yatakta ve en son örülen ilmek iğnenin arka kancasındadır.'],
      ['an-harosa1', 'İğneler ön transfer platinleri ile arka yatağa doğru itilirler. Arka kancada bulunan ilmek dili açarak iğnenin gövdesine kayar.'],
      ['an-harosa2', 'Arka transfer platini iğneyi kancasından yakaladığında, ön transfer platini ön kancayı bırakır. Arka transfer platini iğneyi arka yatağa doğru çekerken iğnenin ön kancasına iplik yatırılır. İğne daha da geri çekildiğinde aşırtma gerçekleşir ve yeni ilmek sırası oluşturulur.'],
      ['an-harosa3', 'Arka transfer platini iğneyi ön yatağa doğru iterken ön kancadaki ilmek dili açarak gövdeye kayar. İğne ön yatağa transfer edilip burada bir ilmek sırası meydana getirilir.']] },
    { b: 'Esnek uçlu iğne', not: 'Cotton (fully-fashion) makinesi', tip: 'sahne', c: 'cotton', s: [
      ['an-esnek0', 'Başlangıçta ilmek iğne kancası içindedir.'],
      ['an-esnek1', 'İğne yukarıya doğru yükselirken ilmek iğne gövdesine kayar.'],
      ['an-esnek2', 'Eski ilmeğin üst tarafına yeni iplik yatırımı yapılır.'],
      ['an-esnek3', 'Yeni yatırılan iplik platinler tarafından ilmek formuna sokulur.'],
      ['an-esnek4', 'İğne aşağı doğru hareket ederken ilmek formu verilmiş iplik esnek ucun altına girer. Bu arada **baskı platini** esnek uca bastırarak kapatır'],
      ['an-esnek5', 've iğne gövdesindeki eski ilmek esnek ucun üzerine çıkar.'],
      ['an-esnek6', 'İğne daha da çekildiğinde aşırtma gerçekleşir.']],
      son: ['İğnenin aşağı çekilme miktarı ile ilmeğin uzunluğu, yani örgü sıklığı ayarlanır. Platinler bir atlamalı olarak öne çıkar.'] },
    { b: 'Sürgülü iğne', not: 'Genellikle çözgülü örme makinelerinde', tip: 'sahne', s: [
      ['an-surgu0', 'İğne üst, sürgü alt konumdayken kılavuz tarafından iplik yatırılır. Önceki sıraya ait olan ilmek iğne gövdesindedir.'],
      ['an-surgu1', 'İğne aşağı inerken sürgü yükselir.'],
      ['an-surgu2', 'İğnenin aşağı hareketi devam ederken kanca tamamen kapanır ve yeni yatırılan iplik kancada tutulmuş olur.'],
      ['an-surgu3', 'İğne daha da aşağı çekildiğinde aşırtma gerçekleşir ve yeni ilmek sırası oluşur.']],
      son: ['• Atkı örmeciliğinde kullanılmaz.\n• Çözgülü örmede (çok iplikli) kullanılır.\n• Maliyeti yüksektir.\n• İkiz kam mekanizması gerekir.\n• Hızı artırır, strok azalır.\n• İplik sayısı kadar besleyici eleman vardır.'] }
  ] },

/* ================= ÖRGÜ YAPILARI ================= */
{ id: 'duz-orgu', grup: 'yapi', ad: 'Düz örgü (Süprem)', kisaAd: 'Süprem', doku: 'o-duz', kisaca: 'En basit ve en ekonomik örgü; kenarları kıvrılır', karsilastir: 1,
  belirgin: 'En basit örgü; ön yüzü V’li, arka yüzü enine hatlı, kenarları kıvrılır',
  hizli: ['enine', 'kivrilma', 'maliyet', 'kullanim'],
  oz: {
    adlar: ['RL, single jersey', 'RL örgü, süprem veya single jersey de denir. Yuvarlak örme makinelerinde üretilen düz örgüye süprem denilmektedir.'],
    makine: ['Tek yatak', 'Tek yataklı makinelerde veya çift yataklı makinelerin tek yatağı kullanılarak elde edilir.'],
    yuz: ['İki yüz farklı', 'Örgünün ön yüzünde ilmek bacakları belirgin olup daha düzgün bir görünümdedir. Ön yüzde minik “V”lerden oluşan çubuklar görülür. Arka yüzde ise ilmek başları ve ayakları belirgin olup enine hatlar şeklinde görülür.'],
    denge: ['Dengesiz', 'Kumaşın iki yüzünün farklı olması nedeniyle dengesizdir.'],
    enine: ['2 katına ulaşır', 'Düz örgüyü meydana getiren ilmekler kolayca deforme olabilirler. Küçük bir kuvvet altında bile örgüde enine ve boyuna yönde uzama meydana gelir. Enine yönde kuvvet uygulandığında genişliği normal genişliğinin iki katına ulaşır.', '2 kat'],
    boyuna: ['Yarısı kadar uzar', 'Düz örgüye boyuna yönde kuvvet etkidiğinde normal hâldeki boyunun yarısı kadar uzar.'],
    kivrilma: ['Kıvrılır', 'Düz örgü serbest bırakıldığı zaman kenarlarında kıvrılmalar görülür. Çünkü kumaş içinde dengelenemeyen kuvvetler, kumaş kenarlarında kıvrılma momenti yaratır. İlmeğin yapısından dolayı kumaşın ön yüzünden bakıldığında alt ve üst uçlarında ön yüze doğru, sağ ve sol kenarlarında arka yüze doğru kıvrılma görülür. Bu nedenle konfeksiyon aşamasında pek çok sorun çıkar.'],
    sokulme: ['Üstten ve alttan', 'Simetrik yapısı nedeniyle düz örgü hem üst hem de alt kenarlarından sökülebilir.'],
    kacma: ['Her iki yöne', 'Bozulan veya düşen bir ilmek, o çubuktaki diğer ilmeklerin de bozulmasına neden olur ki buna **kaçma** denir. Düz örgü yapısının simetrik olması nedeniyle her iki yöne de kaçma olabilir. Yumuşak iplik kullanıldıkça, örgü seyrekleştikçe ve kumaştaki gerilim arttıkça kaçma eğilimi artar.'],
    donme: ['Döner (çarpılır)', 'Düz örme kumaşlarda iplik bükümü nedeniyle ilmek kollarının sağa ve sola yatması sonucu ilmek çubuklarında çarpılma meydana gelir.'],
    maliyet: ['En düşük', 'Düz örgüler örtücülüğü yüksek olan en basit ve en ekonomik yapılardır. Yüzey tek bir ilmeğin tekrarı ile oluştuğundan üretim oranı çok yüksektir. Üretim miktarını etkileyen diğer faktörler makine hızı, inceliği, sistem sayısı, ilmek iplik uzunluğu ve iplik numarasıdır. Hem üretimin yüksek olması hem de makinenin daha basit ve ucuz olması nedeniyle düz örgüler maliyeti en düşük olan örgülerdir.'],
    kullanim: ['T-shirt, kazak, çorap', 'İnce bayan çoraplarında, kazaklarda, T-shirtlerde vb. kullanılır.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'Ön ve arka yüzü', tip: 'gorsel', c: ['duzTers', 'duzSembol'], acik: 1, p: ['Düz örgü üretilirken, kullanılan yataktaki tüm iğneler örmeye katılır. Oluşan kumaşa makinenin önünden bakıldığında, ön yataktaki iğneler kullanılmışsa sadece düz ilmekler, arka yataktaki iğneler kullanılmışsa ters ilmekler görülür.'] },
    { b: 'Kuvvet altında uzama', tip: 'gorsel', c: 'kuvvet', p: ['Bu ilmek deformasyonları örgü şeklinde değişikliklere yol açar. Düz örgüye boyuna yönde kuvvet etkidiğinde normal hâldeki boyunun yarısı kadar uzarken, aynı miktarda enine yönde kuvvet uygulandığında genişliği normal genişliğinin iki katına ulaşır.', 'Kumaşa uygulanan zorlama kalktığında örgü, yüzey üzerindeki gerilimlerin minimum olduğu ilk şekline dönmeye çalışacaktır.'] },
    { b: 'İlmek kaçması', tip: 'gorsel', c: 'kacma', p: ['Kaçma yönü düşen ilmeğin veya kopan ipliğin yerine bağlıdır. İğne ilmeği düşmüş veya kopmuşsa ilmekler aşağıya, bozulma platin ilmeğinde olmuşsa ilmekler yukarıya doğru kaçar. Bazı kopuk durumlarında her iki yöne de kaçma olabilir.', '**Kısaca:** Aşağı kaçarsa iğne ilmeği kopmuştur, yukarı kaçarsa platin ilmeği kopmuştur.'] },
    { b: 'Kenar kıvrılması', tip: 'gorsel', c: 'kivrilma' },
    { b: 'Sökülme', tip: 'gorsel', c: 'sokulme' },
    { b: 'Dönme (çarpılma)', tip: 'gorsel', c: 'donme', p: ['Z bükümlü iplikte çubuklar sağa, S bükümlü iplikte sola yatar; tüp kumaşta dönme bu yönde olur.'] }
  ] },

{ id: 'rib', grup: 'yapi', ad: 'Rib örgü (Ribana)', kisaAd: 'Rib', doku: 'o-rib', kisaca: 'Enine esnekliği çok yüksek, dengelisi kıvrılmaz', karsilastir: 1,
  belirgin: 'Enine elastikiyeti çok yüksek; yaka, kol ve etek lastiği',
  hizli: ['enine', 'kivrilma', 'kalinlik', 'kullanim'],
  oz: {
    adlar: ['RR, lastik, ribana', 'RR örgü veya lastik olarak da bilinir. Piyasada ribana olarak anılan 1×1 rib örgünün her iki yüzünde düz ilmek çubukları belirgin olduğundan RR örgü de denilmektedir.'],
    makine: ['Çift yatak', 'İki iğne sırası ile üretildiğinden sadece çift yataklı örme makinelerinde örülebilirler. Her iki yataktaki iğneler de kullanılır.'],
    yuz: ['Dengelide aynı', 'Rib örgülerin her iki yüzünde de düz ve ters ilmeklerden oluşan çubuklar vardır. Bu çubukların genişliği örgünün raporuna bağlıdır.'],
    denge: ['m=n dengeli', 'm=n olduğunda dengeli (balance), m≠n olduğunda dengesiz (unbalance) rib örgüler elde edilir. Dengeli rib örgülerin ön ve arka yüz görünümleri aynıdır.'],
    enine: ['Çok yüksek', 'Tüm rib örgülerin enine elastikiyeti çok yüksektir. Bunun nedeni, enine yönde gerilen kumaştaki ilmeklerin, kuvvet ortadan kalktığında gerilimsiz hâldeki ilk konumlarına gelmeye çalışmasıdır. Rib hatlarındaki ilmek sayıları, yani m ve n değerleri arttıkça ön ve arka yataktaki geçişler azalacağından kumaşın elastisitesi azalır.'],
    boyuna: ['Sınırlı', 'Rib örgülerin boyuna uzaması sınırlı ve düz örgünün boyuna uzamasına yakındır.'],
    kivrilma: ['Dengelide yok', 'Dengeli rib örgülerde ön ve arka yüz aynı görünümde olup kumaş içindeki kuvvetler birbirleriyle dengelendiklerinden kumaş kenarlarında kıvrılma olmaz. Dengesiz olanlarda ise iki yüzün görünümleri farklı olup ilmek sayısı az olan yüze doğru kıvrılma meydana gelir.'],
    sokulme: ['Son sıradan', 'Rib örgüler sadece son örülen sıradan sökülebilirler.'],
    kacma: ['Aşağıya', 'Düşen bir ilmek veya kopan bir iplik, aynı çubuktaki ilmeklerin aşağıya doğru kaçmasına neden olur.'],
    kalinlik: ['Süpremin 2 katı', 'Teorik olarak aynı numara iplikten, aynı iğne sayısı ve aynı sıklık değerinde örülen 1×1 rib örgünün genişliği düz örgünün yarısı, kalınlığı ve gramajı ise iki katıdır.'],
    isi: ['Süpremden yüksek', 'Kalınlığı düz örgüden fazla olduğu için ısı tutuculuğu daha yüksektir.'],
    maliyet: ['Süpremden yüksek', 'Gramajının yüksek olması nedeniyle rib örgünün maliyeti düz örgüden daha yüksektir. Ayrıca rib örgüler için daha ince iplik kullanılması gerekir ki bu da ek maliyet demektir.'],
    kullanim: ['Yaka, kol, etek lastiği', 'Kazakların etek, yaka ve kol kenarlarında, iç çamaşırlarında ve vücudu saran stretch giysilerin üretiminde kullanılır.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: '1×1 rib (Ribana)', tip: 'gorsel', c: 'rib11', acik: 1, p: [
      'En basit rib örgü olan ve piyasada ribana da denilen 1×1 rib, ön ve arka yataktaki tüm iğnelerin çalışması ile üretilir.',
      'Rib örgü ören makinelerde her iki yataktaki iğneler ileri çıktığında birbiri arasından geçecek durumdadırlar. Buna **rib düzeni** denir.'] },
    { b: 'Gerilince ve serbestken', tip: 'gorsel', c: 'ribKesit', acik: 1, p: [
      'İlmek çubukları bir ön, bir arka yatakta oluşturulduğundan gerilmiş hâldeki 1×1 rib örgüde ön yüz ilmeklerinin arasında çukurlar ve bu çukurlarda arka yatakta oluşturulan ters ilmekler görülür.',
      'Kumaş serbest hâlde bırakıldığında ve üzerinde enine yönde uygulanmış herhangi bir kuvvet kalmadığında ön yatak ilmekleri yan yana gelerek arka yatak ilmeklerini kapatırlar. Ön ve arka yüzde sadece ön yatakta oluşturulan düz ilmekler görülür. Her iki yüzü aynı görünümdedir. Kumaş serbest iken her iki yüzünde de sadece düz ilmekler görünür. Ters ilmekler kapanmış durumdadır. Kumaş gerildiğinde görülür.'] },
    { b: '2×2 rib (Kaşkorse)', tip: 'gorsel', c: 'rib22', acik: 1, p: [
      'Ön ve arka yatakta çalıştırılan iğne sayıları değiştirilerek daha değişik rib örgüler elde edilebilir. Bunlardan en çok kullanılanlarından birisi 2×2 ribdir. Kazaklarda ve **kaşkorse** adıyla iç çamaşırlarında kullanılır.',
      'Ön yatakta 2, arka yatakta 2 iğne çalışır. Çalışan iki iğnenin karşısındaki bir iğne ise iptal edilmiştir. Bu örgüde boyuna yönde rib hatları daha belirgin ve çıkıntılıdır. Ön ve arka yatakta çalışan iğne sayısı eşit olduğundan dengeli bir örgüdür.'] },
    { b: 'Rib çeşitleri (m×n)', tip: 'gorsel', c: 'ribCesit', p: [
      'Rib örgüler genel olarak (m×n) sembolü ile gösterilirler. Burada **m** birim örgü raporunda ön yatakta çalışan iğne sayısını, **n** arka yatakta çalışan iğne sayısını gösterir.',
      '1×1 rib örgü dışındaki rib örgülerin oluşturulabilmesi için kam mekanizmasının iğne seçimi yapabilmesi gerekmektedir.'] }
  ] },

{ id: 'harosa', grup: 'yapi', ad: 'Haroşa örgü', kisaAd: 'Haroşa', doku: 'o-harosa', kisaca: 'Boyuna esnek, hacimli ve yumuşak; bebek giysisi, kalın kazak', karsilastir: 1,
  belirgin: 'Boyuna yönde elastik, hacimli ve yumuşak tutumlu',
  hizli: ['boyuna', 'kivrilma', 'kalinlik', 'kullanim'],
  oz: {
    adlar: ['LL, links-links', 'LL veya links-links örgü olarak da bilinir. Relakse olmuş haroşa örgünün ön ve arka yüzünde sadece ilmek başları görülür. Bu nedenle bu örgülere LL örgüler de denir.'],
    makine: ['Transferli çift yatak', 'İki ucu dilli iğnelerin uç uca yerleştirilmiş iki yatak arasında transfer edilmesi ile oluşturulan LL örgülerin bazı sıraları düz, bazı sıraları ters ilmeklerden meydana gelir. Haroşa makinelerinde iğnelerin ön ve arka yataklar arasında transferi nedeniyle üretim hızı çok yavaş olduğundan artık bu yöntem kullanılmamaktadır. Bunun yerine günümüz elektronik örme makinelerinde, ön ve arka yataklar arasında ilmekler transfer edilmektedir.'],
    yuz: ['1×1’de aynı', 'Haroşa örgülerde her çubuk, hem düz hem de ters ilmeklerden oluşur. Sıralar ise sadece düz, sadece ters veya her ikisinin kombinasyonu ilmeklerden meydana gelir. Tüm örgü boyunca, bir sırada sadece düz veya sadece ters ilmekler bulunuyorsa bunlara **basit haroşa** yapıları denir.'],
    boyuna: ['Yüksek', 'Basit haroşa yapıların boyuna yönde elastikiyeti yüksektir. Haroşa örgüler makineden alındıktan sonra boyuna yönde önemli miktarda kısalma meydana gelir. Arka yatakta oluşturulan ilmeklere ait ilmek başları, ön yatakta oluşturulan ilmeklere ait ilmek ayaklarını kapatırlar.'],
    kivrilma: ['Genellikle yok', 'Düz ve ters ilmeklerin düzenlenmesine bağlı olmakla birlikte, haroşa örgülerde genellikle kenar kıvrılması olmaz. Ancak ön ve arka yüz görünümleri aynı olmayan haroşa yapılarında kıvrılma meydana gelebilir.'],
    sokulme: ['Son sıradan', 'Tüm haroşa yapıları son örülen sıradan sökülebilir. Ancak, sadece basit haroşa yapılarını ilk örülen sıradan sökmek mümkündür.'],
    kacma: ['Kaçar', 'Düşen ilmek veya kopan iplik örgüde kaçmaya neden olur.'],
    kalinlik: ['Süpremin 2 katı', 'Boyuna yönde kısalmanın sonucu: haroşa örgünün boyutları, aynı sıra sayısındaki düz örgünün boyutları ile karşılaştırıldığında; boyunun düz örgü boyunun yarısı, kalınlığının ise iki katı olduğu görülür.'],
    maliyet: ['Yüksek', 'Boyuna yönde kısalma çok yüksek olduğundan belli uzunlukta bir parçanın üretimi çok uzun zaman almaktadır ve dolayısıyla maliyeti yüksektir.'],
    kullanim: ['Bebek, çocuk, kalın kazak', 'Hacimli ve yumuşak tutumlu yapısı nedeniyle bebek ve çocuk giysileri ile kalın kazakların imalatında kullanılır. Küçük çaplı yuvarlak haroşa makineleri ise çorap üretimi içindir.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: '1×1 haroşa', tip: 'gorsel', c: 'harosa11', acik: 1, p: ['Haroşa örgülerin diğer atkı örme kumaşlardan farkı, bir ilmek çubuğunda ters ve düz ilmeklerin bulunmasıdır. En basit haroşa örgü olan 1×1 haroşa örgünün bir sırası düz, bir sırası ters ilmeklerden oluşmuştur. Ön ve arka yüz görünümleri aynıdır.'] },
    { b: '2×2 haroşa', tip: 'gorsel', c: 'harosa22', acik: 1, p: ['İlmekler her sıra yerine, iki sırada bir transfer edilirse 2×2 haroşa yapısı elde edilir.'] },
    { b: 'Pirinç örgü', tip: 'gorsel', c: 'pirinc', acik: 1, p: ['Transfer ile birlikte iğne seçim imkanı da olan makinelerde çok farklı desenler oluşturmak mümkündür. Örneğin düz ilmeğin üzerine ters, ters ilmeğin üzerine düz ilmek oluşturularak elde edilen yapıya halk arasında **pirinç örgü** de denir.'] }
  ] },

{ id: 'interlok', grup: 'yapi', ad: 'İnterlok örgü', kisaAd: 'İnterlok', doku: 'o-interlok', kisaca: 'İki yüzü de süprem ön yüzü gibi, düzgün, baskıya uygun', karsilastir: 1,
  belirgin: 'İki yüzü de düz örgünün ön yüzü gibi; düzgün, yumuşak, baskıya uygun',
  hizli: ['enine', 'kivrilma', 'maliyet', 'kullanim'],
  oz: {
    makine: ['Çift yataklı yuvarlak', 'Çift yataklı yuvarlak örme makinelerinde üretilen interlok örgüler, iki ayrı 1×1 rib yapısının birbiri içine geçmesi ile elde edilmektedir. Kumaşlardan birisine ait düz ilmek çubuğu, diğer kumaşa ait ters ilmek çubuğu ile tam karşılıklı yer alır.'],
    yuz: ['İki yüz aynı, V’li', 'İnterlok örgünün her iki yüzü düz örgünün ön yüzü ile aynı görünümdedir.'],
    denge: ['Dengeli', 'Dengeli bir yapıdır.'],
    enine: ['Daralması ribin yarısı', 'Ön yatakta örülen ilmek çubukları arasına arka yatakta örülen ilmek çubukları yerleştiğinden, enine yönde daralma eğilimi 1×1 rib örgünün yarısı kadardır.', 'Ribden az'],
    kivrilma: ['Kıvrılmaz', 'Dengeli bir yapı olduğundan kenar kıvrılmaları görülmez.'],
    sokulme: ['Son sıradan', 'Örgü sadece son örülen sıradan sökülebilir.'],
    tuse: ['Düzgün ve yumuşak', 'Daha düzgün yüzeyli ve yumuşak bir yapıdır. Yüzey düzgün olduğundan üzerine baskı yapılmasına uygundur.'],
    kalinlik: ['Gramajı ribden yüksek', 'Aynı numara iplikten aynı incelikteki bir makinede örülen 1×1 rib örgüye nazaran gramajı daha yüksektir.'],
    maliyet: ['Ribden yüksek', 'Aynı numara iplikten aynı incelikteki bir makinede örülen 1×1 rib örgüye nazaran maliyeti daha yüksektir. Çünkü:\n1) Daha ince, düzgün ve kaliteli iplik kullanılmalıdır.\n2) Üretim hızı daha düşüktür.\n3) Gramajı daha yüksektir.'],
    kullanim: ['İç çamaşırı, eşofman', 'İç çamaşırı ve eşofman imalatında kullanılır.']
  },
  bloklar: [
    { b: 'Özellikleri', tip: 'ozellik', acik: 1 },
    { b: 'İki sistem, bir sıra', tip: 'gorsel', c: 'interlok', acik: 1, p: [
      'İğnelerin karşılıklı olarak yerleştirildiği interlok düzeninde yükselen iğnelerin çarpışıp kırılmaması için iğneler sırayla çalıştırılır. Silindir ve kapakta bir uzun bir kısa iğne yerleştirilmiştir. İlmek oluşumu sırasında:\n• **1. sistemde** her iki yatakta sadece uzun iğneler,\n• **2. sistemde** her iki yatakta sadece kısa iğneler ilmek yapar.',
      'Daha sonra bu iki sıra iç içe geçerek bir sıra meydana getireceğinden **2 sistem 1 sıra** oluşturur. Tek numaralı sistemler uzun, çift numaralı sistemler kısa iğnelerle ilmek oluşturur.',
      'Bir interlok sırasını oluşturmak için iki sistem ve dolayısıyla iki iplik gerekir. Dolayısıyla eğer, tek numaralı sistemlere bir renk, çift numaralı sistemlere farklı bir renk iplik beslersek çıkan örgüde yan yana çubuklardan biri 1. renk, diğeri 2. renk olacaktır.'] },
    { b: 'Makinede ne gerekir?', not: 'Uzun ve kısa iğne düzeni', tip: 'gorsel', c: ['interlokIgne', 'interlokKam'], p: ['İnterlok örgülerin üretilebilmesi için örme makinesinin aşağıdaki özelliklere sahip olması gerekir:\n• Silindir ve kapak yatağındaki iğneler tam karşılıklı olmalıdır.\n• Hem silindir, hem de kapakta yer alan uzun ve kısa iğnelerin kontrolü için her iki yatakta iki ayrı kam sistemi bulunmalıdır. Kısa ve uzun iğne yolları arasında gecikme vardır.\n• İğneler her iki yatağa uzun ve kısa düzeninde yerleştirilirken, kapaktaki uzun iğnelerin karşısına silindirde kısa iğnelerin gelmesine dikkat edilmelidir.'] },
    { b: 'Eightlock (2×2 interlok)', tip: 'gorsel', c: 'eightlock', acik: 1, p: ['Eightlock da denilen 2×2 interlok örgüde ise 2 uzun, 2 kısa iğne düzeni kullanılmaktadır. Bu örgü interlok örgüye nazaran daha dengeli, daha yumuşak, daha iyi tutumlu ve daha elastiktir. Ön ve arka yatakta oluşturulan ilmekler arasında hava boşluğu oluştuğundan ısı tutuculuğu daha iyidir.'] }
  ] },

{ id: 'atlama', grup: 'yapi', ad: 'Atlama ve jakar', doku: 'o-atlama', kisaca: 'İğne hiç yükselmez; kumaşı daraltır, stabil yapar',
  bloklar: [
    { b: 'Atlama nedir?', tip: 'gorsel', c: 'atlama', acik: 1, p: [
      'İlmek oluşumu sırasında, iğnelerin yükselme miktarını değiştirerek, farklı yapılar elde etmek mümkündür. Bunların başlıcaları **atlama, askı ve transferdir**.',
      'Atlama yapacak iğneler hiç yükselmediği için, ne iğnenin kancasındaki ilmek gövdeye düşer, ne de yeni iplik yatırımı yapılır. Bu iğneler örmeye katılmadıkları için taşıdıkları ilmekler de değişik formda olur ve diğerlerine göre daha uzun hale gelir. Atlamanın karakteristik görünümü, uzamış bir ilmeğin ortasında enine iplik yatırımıdır.'] },
    { b: 'Kumaşa etkisi', tip: 'liste', acik: 1, s: [
      ['Stabilite artar', 'Atlama kumaşın enine yöndeki stabilitesini arttırır. Çünkü atlama nedeniyle oluşan düz iplik parçaları yapının elastikiyetini azaltır. Kumaş stabilitesi, atlama sayısına bağlı olarak artar.'],
      ['En daralır', 'Atlamalardaki enine iplik yatırımları ilmek çubuklarını birbirine yaklaştırdığından atlamanın örgü enini azaltıcı etkisi vardır. Bir sıradaki atlama sayısı arttıkça, kumaşın genişliği o ölçüde azalır.']] },
    { b: 'Atlamanın oluşumu', tip: 'gorsel', c: ['atlamaIgne', 'kam:atlama'], p: [
      'Atlama, tek bir iğne veya yan yana birkaç iğne üzerinden yapılabileceği gibi çift yataklı makinelerde yataklardan birisindeki tüm iğnelere de uygulanabilir. Atlama yapacak iğne hiç yükselmemektedir. İlmek yapacak diğer iğneler ise yükselirler ve kancadaki ilmekler, dilleri açarak gövdeye düşerler. Bu arada yükselen iğnelerin kancalarına yeni iplik yatırılır. İğnelerin aşağı hareketi ile aşırtma gerçekleşir ve yeni bir ilmek sırası meydana gelir. Bu arada atlama yapan iğnenin kancasında bekleyen eski sıraya ait ilmek, uzayarak bir sonraki sıraya kadar bekler.',
      'Atlama yapılabilmesi için ileri geri hareketli olan ve iğnelerin ayaklarının içinde hareket ettiği kanalları oluşturan kam parçaları tümüyle geri çekilir. Ancak bu durumda iğne yatağındaki tüm iğneler atlama yaparlar. Eğer ara ara bazı iğnelerin atlama yapması isteniyorsa, makinelerin özel iğne seçim mekanizmasına sahip olması gerekir.'] },
    { b: 'Atlamanın gösterimi', not: 'Kutucuk ve iğne diyagramı', tip: 'gorsel', c: 'atlamaGost' },
    { b: 'Tek katlı örgülerde atlama', tip: 'gorsel', c: ['atlamaYatak', 'atlama4'], p: [
      'Düz örgünün ön yatakta örülebilmesi için arka yataktaki, arka yatakta örülebilmesi için ön yataktaki tüm iğnelerin örme dışı kalması, yani atlama yapması gerekir.',
      'Düz örgüde atlamanın belli bir düzen içinde tekrarlanması ile farklı desenler oluşturulabilir. Ayrıca yine desenlendirme için aynı iğnede birkaç kez atlama tekrarlanabilir. Uzamış ilmeklerdeki ipliklerin kopmaması için, normal bir çekim gerilimi ve iplik elastisitesi için aynı iğnede art arda **en fazla 4 atlama** yapılması önerilmektedir.'] },
    { b: 'Çift katlı örgülerde atlama', tip: 'metin', p: ['Değişik rib örgü yapılarının oluşturulabilmesi için her iki yatakta bazı iğnelerin atlama yapması gerekmektedir.'] },
    { b: 'Jakar', tip: 'gorsel', c: 'jakar', acik: 1, p: [
      'Bir sırada iki veya daha fazla ipliğin kullanıldığı ve ön yüzde renklerden birisi görülürken, diğer renklerin arka yüzde yer aldığı desenlendirme yöntemine **jakar** denir. Jakarlı desenler tek tek iğne seçiminin mümkün olduğu makinelerde yapılabilir.',
      'Yan yana 4 iğne üzerinden atlama yapılan jakarlı bir örgüde, kumaşın atlama yapılan kısmında açık renk iplik ile örülen ilmekler, arka yüzünde ise atlama yapan koyu renk iplik görülecektir.',
      'Kumaşta elastisite problemleri olması ve giyim sırasında atlayan ipliklerin takılma sorununun yaşanması nedeniyle yan yana **6 iğneden fazla atlama önerilmemektedir**.'] }
  ] },

{ id: 'aski', grup: 'yapi', ad: 'Askı', doku: 'o-aski', kisaca: 'İğne yarıya kadar yükselir; kumaşı genişletir, kalınlaştırır',
  bloklar: [
    { b: 'Askı nedir?', tip: 'gorsel', c: 'aski', acik: 1, p: ['Askı oluşturmak için iğneler, kancadaki ilmek iğne dilini açıp üzerine çıkacak, ancak iğne gövdesine düşemeyecek kadar yükselir. Eski ilmek iğnenin kancasında iken yeni iplik yatırımı yapılır. Askının karakteristik görünümü uzamış ilmek üzerine verev yönde yatırılmış ipliklerdir.'] },
    { b: 'Kumaşa etkisi', tip: 'liste', acik: 1, s: [
      ['Gramaj ve kalınlık artar', 'Normal ilmeklerin üzerine, askı iplikleri yerleştirildiğinden askı kumaşın gramajını ve kalınlığını arttırır.'],
      ['En genişler', 'İlmeğin üzerine yerleştirilen askı, ilmek çubuğunun genişlemesine ve dolayısıyla kumaş eninin artmasına yol açar.'],
      ['Kalın iplik kullanılabilir', 'Askı oluşturulurken ipliğe ilmek formu verilmediği için çok kalın veya düzgün olmayan ipliklerin kumaş içine yerleştirilmesi ve gramajı yüksek kumaşların üretilmesi mümkün olur.']] },
    { b: 'Askının oluşumu', tip: 'gorsel', c: ['askiIgne', 'kam:aski'], p: [
      'Askı da atlama gibi, tek bir iğne veya yan yana birkaç iğne üzerinde yapılabileceği gibi çift yataklı makinelerde yataklardan birindeki tüm iğnelere de uygulanabilir. Askı yapacak iğne yeni ipliği alacak, ancak kancasındaki eski ilmek gövdesine düşmeyecek kadar yükselir. İğne geri çekildiğinde kancasında hem eski ilmek hem de yeni yatırılan iplik vardır. Bir sonraki aşamada askı yapan iğnenin gövdesinde iki iplik bulunmaktadır ve eski sıraya ait olan ilmek uzamış durumdadır.',
      'Askı yapılabilmesi için **üst kam parçası** geri çekilir. Alt kam parçası geri çekilmediği için, iğneler kanala girerek askı pozisyonuna kadar yükselir. Ancak bu durumda iğne yatağındaki tüm iğneler askı yapacaktır. Eğer ara ara bazı iğnelerin askı yapması isteniyorsa, makinelerin özel iğne seçim mekanizmasına sahip olması gerekir.'] },
    { b: 'Askının gösterimi', not: 'Kutucuk ve iğne diyagramı', tip: 'gorsel', c: 'askiGost' },
    { b: 'Tek katlı örgülerde askı', tip: 'gorsel', c: 'aski2', p: [
      'Özellikle yuvarlak örme makinelerinde değişik kumaş yapıları elde etmek için askıdan yaygın olarak yararlanılır. Askının kumaş yapısı içerisine belli bir düzen içinde dağıtılabilmesi için, makinelerin iğne seçim mekanizmasına sahip olması gerekir.',
      'Askı işlemi aynı iğne üzerinde birkaç kez tekrarlanabilir ki bunlara **rölyef desenler** denir. Üst üste yapılabilecek askı sayısı ipliğin kopma mukavemeti ve kullanılan iğnelerin büyüklüğüne bağlıdır. Uzamış ilmeklerdeki ipliklerin kopmaması için, uygun ipliklerin kullanılması şartıyla, bu sayı **eski tip makinelerde 4, modern donanımlı makinelerde ise 8** ile sınırlıdır.'] },
    { b: 'Çift katlı örgülerde askı', tip: 'metin', p: ['Çift katlı örgülerde askı, genellikle düz örme makinelerinde üretilen mamullerde uygulanır. (Yapılar için “Selanik, Punto Roma, Milano” konusuna bak.)'] },
    { b: 'Jakarlı örgülerde askı', tip: 'gorsel', c: 'jakarAski', p: ['Arkada iplik atlamaları ile oluşturulan jakarlı örgülerde, desene bağlı olarak bu atlamalar çok uzun olabilir. Giysinin giyilip çıkarılması sırasında bu atlamalar herhangi bir yere takılarak çekilir ve ilmekler deforme olur. Bu uzun atlamalar arada askı yapılarak kısaltılabilir ve dolayısıyla problem azaltılır. Bu askılar kumaşın ön yüzünden görülmeyeceği için desenin bozulması da söz konusu değildir.'] }
  ] },

{ id: 'transfer', grup: 'yapi', ad: 'Transfer (Aktarma)', doku: 'o-transfer', kisaca: 'Saç örgü, yürütme, ajur ve şekillendirme',
  bloklar: [
    { b: 'Transfer nedir?', tip: 'gorsel', c: 'transferS', acik: 1, p: ['Bir iğnenin kancasında bulunan ilmeğin sağındaki, solundaki veya karşı yataktaki diğer bir iğneye aktarılmasıdır. Transfer sırasında üzerindeki ilmeği veren iğne artık çalışmadığı için o ilmek çubuğu ortadan kalkar ve örgüde daralma meydana gelir.'] },
    { b: 'Saç ve yürütme desenleri', tip: 'gorsel', c: ['sacSema', 'sac', 'yurutme'], acik: 1, s: [
      ['Saç örgü', 'Aynı yataktaki iğnelerin taşıdığı ilmeklerin birbiri arasında yer değiştirmesi ile yapılan ve yaygın olarak kullanılan desenlendirme yöntemidir.'],
      ['Yürütme', 'İlmek çubuklarının sağa veya sola kaydırılarak transfer edilmesi esasına dayanan bir desenlendirme yöntemidir.']] },
    { b: 'Delikli (ajurlu) örgü', tip: 'gorsel', c: ['delik', 'ajur'], acik: 1, p: ['Bir ilmeğin sağındaki veya solundaki iğneye transfer edilmesinden sonra, boş kalan iğne tekrar örmeye katılırsa transfer yapılan yerde minik bir delik oluşacaktır.'] },
    { b: 'Yapısal desenli örgü', tip: 'gorsel', c: 'yapisal', p: ['Aynı sıra veya aynı çubukta düz ve ters ilmeklerin kombinasyonundan oluşan desenlerde ilmek transferi yapılır.'] },
    { b: 'Şekillendirme ve daraltma', tip: 'gorsel', c: ['parcalar', 'daraltma'], p: [
      'Düz örme makinelerinde klasik yöntemle giysi üretimi, giysi parçalarının dikdörtgen şeklinde üretilip, daha sonra konfeksiyon işlemi sırasında kalıba uygun formda kesilmesi esasına dayanmaktadır. Ancak bu yöntem özellikle pahalı iplikler kullanılıyorsa maliyeti çok artıran bir unsurdur. Çünkü modele göre değişmekle birlikte **telef olarak kesilip atılan bu parçaların oranı %25-30’a** ulaşmaktadır.',
      'Günümüz elektronik düz örme makinelerinde özellikle pahalı iplikler kullanılırken, şekillendirme yöntemiyle kalıba uygun boyut ve şekilde giysi parçaları üretilmektedir. Dikime hazır olarak üretim yapılabilmesi sayesinde, hem malzeme giderlerinden, hem de konfeksiyon aşamasında kesme zamanı ve işçilik kayıplarından kâr edilmiş olur.',
      'Şekillendirme sırasında daraltma yapabilmek için transfer işleminden yararlanılır. İstenilen şekle uygun olarak kenarlarda bulunan iğnelerdeki ilmekler yanındaki iğneye transfer edilerek, parçanın daralması sağlanır.'] },
    { b: 'Çift yataktan tek yatağa geçiş', tip: 'metin', p: ['Düz örme makinelerinde genellikle bir giysiye lastik (rib) örgü ile başlanır. Daha sonra desene uygun olarak tek veya çift yatakta beden kısmı örülür. Eğer tek yatakta örülecekse, bir yataktaki ilmeklerin diğer yatağa tümüyle transfer edilmesi gerekir.'] },
    { b: 'Transfer iğnesi', tip: 'gorsel', c: 'igneTransfer', p: [
      'Transfer işlemi özel transfer iğneleri ve kam mekanizması olan makinelerde yapılabilir. Transfer için kullanılacak dilli iğnenin yan tarafında özel bir yay vardır. Bu yay alt tarafından iğneye sabit olarak bağlanmış olup, üst kısmı açılıp kapanabilir.',
      'Transfer sırasında üzerinden ilmek alınan iğneye **verici iğne**, ilmeği alan iğneye **alıcı iğne** denir. Transfer işleminin yapılabilmesi için verici iğnenin ilmek pozisyonundan daha fazla, alıcı iğnenin askı pozisyonundan daha az yükseltilmesi gerekir. Dolayısıyla özel kam mekanizmaları kullanılır (örneğin Shima-Seki makinelerindeki transfer kamı).',
      'Transfer işlemi sırasında iğnelere iplik beslenmez ve dolayısıyla kumaş üretimi olmaz. Bu nedenle transfer makinelerinin üretimini azaltan bir işlemdir.'] },
    { b: 'Karşı yatağa transfer, adım adım', tip: 'sahne', p: ['Transfer işleminin yapılabilmesi için, öncelikle ilmeği alan ve veren iğneleri tam karşılıklı getirmek için, iğne yataklarından biri yarım iğne aralığı kaydırılır. Bu şekilde:'], s: [
      ['an-transfer0', 'Verici iğne transfer pozisyonuna yükselirken, kancadaki ilmek dili açarak gövdeye düşer ve transfer yayının üzerine çıkar. İğne çıkıntısı olan yere takılarak, gerilmiş halde bekler.'],
      ['an-transfer1', 'Diğer yataktaki alıcı iğne, gerilmiş haldeki iğnenin altından transfer yayının içine girer.'],
      ['an-transfer2', 'Verici iğne aşağı hareket ederken transfer yayının üst ucu açılır ve alıcı iğne ilmeği kancasına alarak yaydan kurtulur. İğne aşağı hareket ettikçe alıcı iğnenin kancasındaki ilmek, verici iğnenin dilini kapatarak üzerinden aşacaktır.'],
      ['an-transfer3', 'Her iki iğne geri çekilirken, başlangıçta verici iğnenin kancasında bulunan ilmek alıcı iğneye aktarılmış olur.']] },
    { b: 'Yan iğneye transfer, adım adım', tip: 'sahne', c: 'transferDiy', p: ['Yan yana duran iki iğne arasında ilmek transferi yapabilmek için işlem aşamaları aşağıdadır. Transfer işlemi için özel bir notasyon yoktur. Transfer ve yatak kaydırmanın gösterimi için iğne diyagramı üzerine çizilen oklardan yararlanılır.'], s: [
      ['an-yan0', 'Tüm ilmekler ön yataktadır.'], ['an-yan1', 'Bir ilmek arkadaki iğneye transfer edilir.'], ['an-yan2', 'Arka yatak bir iğne aralığı kaydırılır.'], ['an-yan3', 'Arka yataktaki ilmek ön yataktaki karşılık gelen iğneye transfer edilir.']] }
  ] },

{ id: 'tek-katli', grup: 'yapi', ad: 'Futter, pike, lakost, hortum', doku: 'o-futter', kisaca: 'Tek katlı türevler: 2 iplik, 3 iplik, piqué, krep, dimi',
  bloklar: [
    { b: 'Tek katlı örgü nedir?', tip: 'metin', acik: 1, p: [
      'İster düz, ister yuvarlak makinalarda ince veya kalın olarak üretilmiş olsun, tüm örgü yapıları 2 gruba ayrılır: 1) Tek katlı örgüler, 2) Çift katlı örgüler.',
      '**Tek katlı örgüler:** Her bir sırasının üretiminde tek iğne yatağı kullanılan örgülerdir. Yapı sadece ilmeklerden oluşuyorsa düz örgüdür. Desenlendirme için (ilmek + askı), (ilmek + atlama), (ilmek + askı + atlama) kombinasyonları kullanılabilir.'] },
    { b: 'Futter (astarlı) örgü', tip: 'gorsel', c: 'futterSema', acik: 1, p: [
      'Eşofman ve sweat-shirt üretiminde yaygın olarak kullanılan futter (astarlı) örgüler **ilmek + askı + atlama** kombinasyonundan meydana gelmiştir. Tek yataklı yuvarlak örme makinalarının özel bir konstrüksiyonu olan futter makinalarında üretilen futter kumaşların ön yüzü düz örgü görünümünde olup, arka yüzünde enine yönde iplik atlamaları vardır. Arka yüzdeki astar ipliğinin ön yüze bağlantısı askılar ile olur. Astar ipliği iğne kancasına hiç girmediğinden zemin ipliğine göre daha kalın, hacimli ve şardonlamaya uygun ipliklerden seçilir.',
      'İsteğe göre arka yüz şardonlanarak veya şardonlanmadan kullanılabilir. Her iki futter için arka yüzdeki atlamaların sayısı ve askıların dağılımına göre değişik görünüm ve özellikte yapılar elde edilebilir.'] },
    { b: '2 iplik ve 3 iplik futter', tip: 'kart', acik: 1, p: ['Futter yapıları kullanılan iplik sayısına göre iki gruba ayrılır.'], s: [
      { ad: '2 iplik futter', c: 'futter2', s: [['İplikler', 'Zemin ve astar ipliğinden oluşur.'], ['Sıralar', '1 ve 3: zemin ipliği (mavi), 2 ve 4: astar ipliği (kırmızı)']] },
      { ad: '3 iplik futter', c: 'futter3', s: [['İplikler', 'Zemin, bağlama ve astar ipliğinden oluşur.'], ['Sıralar', '1 ve 4: astar ipliği (kırmızı), 2 ve 5: bağlama ipliği (yeşil), 3 ve 6: zemin ipliği (mavi)']] }] },
    { b: 'Futter adlandırması (1:1, 2:2, 3:1)', tip: 'kart', p: ['Futter örgüler astar ipliğinin yapmış olduğu atlama ve askı sayısına göre adlandırılır. Piyasada en çok karşılaşılan **3:1 futterdir**. Bu, astar ipliğinin bir iğnede askı, üç iğnede atlama yaptığını göstermektedir.'], s: [
      { ad: '1:1 futter', c: 'futter11', s: [['Sıralar', '1 ve 3: zemin ipliği, 2 ve 4: astar ipliği']] },
      { ad: '2:2 futter', c: 'futter22', s: [['Sıralar', '1 ve 3: zemin ipliği, 2 ve 4: astar ipliği']] },
      { ad: '3:1 atlamalı futter', c: 'futter2', s: [['Tanımı', 'Atlamalar ortalanarak yapılıyorsa atlamalı futter olarak adlandırılır.']] },
      { ad: '3:1 diyagonal futter', c: 'futterD', s: [['Tanımı', 'Askılar her sırada birer kayarak değişik iğnelerde yapılıyorsa diyagonal futter olarak adlandırılır.'], ['Sıralar', '1, 3, 5, 7: zemin ipliği; 2, 4, 6, 8: astar ipliği']] }] },
    { b: 'Pike (piqué) ve lakost', not: 'İlmek + askı', tip: 'kart', acik: 1, p: ['Tek yataklı yuvarlak örme makinalarında (ilmek + askı), (ilmek + atlama) ve (ilmek + askı + atlama) kombinasyonları ile elde edilen pike yapıları genellikle T-shirt üretiminde kullanılır. Pek çok çeşidi bulunur.'], s: [
      { ad: 'Tek askılı pike (düz pike)', c: 'pike:duz', s: [['Yapısı', 'İlmek + askı']] },
      { ad: 'Çift askılı pike (çift toplama, lakost)', c: 'pike:cift', s: [['Yapısı', 'İlmek + askı'], ['Kullanımı', 'Lakost örgü spor T-shirtler için çok uygun bir yapıdır.'], ['Özellikleri', 'Kumaş içerisindeki askılar, yapının boyutsal stabilitesini arttırırken, çok iyi bir giysi konforu ve dökümlülük sağlar. Yine askılar nedeniyle, süprem kumaşlardan daha kalın ve geniştirler.']] },
      { ad: 'Krep örgü', c: 'pike:krep', s: [['Yapısı', 'İlmek + askı']] }] },
    { b: 'Atlamalı örgü ve kilit örgü', not: 'İlmek + atlama', tip: 'kart', s: [
      { ad: 'Atlamalı örgü', c: 'pike:atlamali', s: [['Yapısı', 'İlmek + atlama']] }, { ad: 'Kilit örgü', c: 'pike:kilit', s: [['Yapısı', 'İlmek + atlama']] }] },
    { b: 'Dimi efekti', not: 'İlmek + askı + atlama', tip: 'kart', s: [
      { ad: 'Dimi efekti (1)', c: 'pike:dimi1', s: [['Yapısı', 'İlmek + askı + atlama']] }, { ad: 'Dimi efekti (2)', c: 'pike:dimi2', s: [['Yapısı', 'İlmek + askı + atlama']] }] },
    { b: 'Hortum örgü', tip: 'gorsel', c: 'hortum', p: ['Genellikle düz örme makinalarında tunik şeklinde üretilen giysilerin etek ve kol kenarlarında kullanılır. Örgü raporu, bir sıra ön, bir sıra arka yataktaki iğnelerin çalışmasından oluşmaktadır. Böylece hortum veya tüp formunda düz örgü elde edilir. Üretimde iki yatağın kullanılmasına rağmen, her bir sıra tek bir yatakta oluşturulduğundan tek katlı örgü olarak değerlendirilmektedir.'] }
  ] },

{ id: 'cift-katli', grup: 'yapi', ad: 'Selanik, Punto Roma, Milano', doku: 'o-selanik', kisaca: 'Çift katlı türevler: yarım selanik, interlok ve rib pikeler',
  bloklar: [
    { b: 'Çift katlı örgü nedir?', tip: 'metin', acik: 1, p: ['En az bir sırasında iki iğne yatağı kullanılan örgülerdir. Rib veya interlok örgülere askı ve atlamalarla değişik tutum ve elastiklik özelliği kazandırılarak elde edilir. Özellikle dış giysiliklerde çok yaygın olarak kullanılmaktadır. Bunun en önemli nedeni, söz konusu kumaşların giysi konforunun çok iyi olmasıdır.'] },
    { b: 'Yarım selanik', not: 'Half Cardigan, Royal Rib', tip: 'gorsel', c: 'selanikYarim', acik: 1, p: [
      'Kazak benzeri dış giysiliklerde kullanılır. İngilizcesi “Half Cardigan” veya “Royal Rib”dir.',
      'İki yüzü farklı görünümde olduğundan **dengesiz** bir örgüdür. Kumaşın sadece ilmeklerden oluşan yüzündeki ilmekler, diğer yüzdeki askılardan iplik çektikleri için oldukça büyük ve daireseldir. Diğer yüzdeki ilmekler ise, iplik çekilmesi nedeniyle oldukça küçüktür.'] },
    { b: 'Selanik', not: 'Full Cardigan, Polka Rib', tip: 'gorsel', c: 'selanik', acik: 1, p: [
      'Hacimli yapısı nedeniyle, dış giysiliklerde yaygın olarak kullanılır. İngilizcesi “Full Cardigan” veya “Polka Rib”dir.',
      'İki yüzü aynı görünümde olan **dengeli** bir örgü yapısıdır. Yapısındaki askı sayısı arttığından, yarım selanik örgüye göre daha kalın, daha geniş ve yumuşaktır.'] },
    { b: 'Relakse olunca en değişimi', not: 'Örülme anına göre', tip: 'pay', acik: 1, s: [['1×1 rib', 100, '%30'], ['Yarım selanik', 17, '%5'], ['Selanik', 0, 'çekme yok']], p: ['Örülme anındaki genişlik ile relakse haldeki genişlik arasında 1×1 rib örgüde %30, yarım selanik örgüde %5 değişim görülürken, selanik örgüde enine çekme olmaz.'] },
    { b: 'İnterlok düzeninde pikeler', not: 'Punto di Roma, Süper Roma, Jersey cord', tip: 'kart', acik: 1, p: ['Yuvarlak örme makinalarında üretilen pike yapıları interlok veya rib düzeninde üretilebilir. Kırmızı sıralar askılıdır.'], s: [
      { ad: 'Punto di Roma (4 sıralı)', c: 'pikeInt:punto4', s: [['Raporu', '4 sıra: 2 interlok sırası, 1 arka yatak, 1 ön yatak']] },
      { ad: 'Punto di Roma (6 sıralı)', c: 'pikeInt:punto6', s: [['Raporu', '6 sıra']] },
      { ad: 'Tekli pike', c: 'pikeInt:tekli', s: [['Özellikleri', 'Yapısındaki askılardan dolayı interlok örgüden yaklaşık olarak %15 daha geniştir ve gramajı daha fazladır. İki yüzünün görünümü birbirinden farklıdır.']] },
      { ad: 'Teksi (Texi) pike', c: 'pikeInt:texi', s: [['Özellikleri', 'Daha hacimli ve geniş olup, her iki yüzü aynı görünümdedir.']] },
      { ad: 'Jersey cord', c: 'pikeInt:cord', s: [['Özellikleri', 'Yüzeyinde enine kabarık bantlar belirgindir. Atlamalarla yapılan kabarık bantlı örgüdür.'], ['Renk efekti', 'Zemin sıralarını (1, 2, 3 ve 4) bir renk, bant sıralarını (5, 6, 7 ve 8) başka bir renk yaparak değişik efektler elde edilebilir. Bant sıralarını arttırmak mümkündür.']] },
      { ad: 'Süper Roma', c: 'pikeInt:roma', s: [['Özellikleri', 'Yüzeyinde enine kabarık bantlar belirgindir. Askılarla yapılan kabarık bantlı örgüdür.'], ['Renk efekti', 'Zemin sıralarını (1, 2, 3 ve 4) bir renk, bant sıralarını (5, 6, 7 ve 8) başka bir renk yaparak değişik efektler elde edilebilir. Bant sıralarını arttırmak mümkündür.']] }] },
    { b: 'Rib düzeninde pikeler', not: 'Milano rib, İsviçre ve Fransız pikesi', tip: 'kart', acik: 1, s: [
      { ad: 'Milano rib', c: 'pikeRib:milano', s: [['Kullanımı', 'Genellikle yaka üretiminde kullanılır.'], ['Özellikleri', '4’lü Punto di Roma örgüye benzerdir. Ancak elastisitesi ve genişliği daha fazla olup, interlok sırasının bulunmaması nedeniyle üretimi %50 daha fazladır.']] },
      { ad: 'İsviçre çift pikesi', c: 'pikeRib:isvicre', s: [['Özellikleri', 'Fransız ve İsviçre pikesinin görünüşleri birbirine benzer. Biraz daha popüler olan İsviçre pikesinde kıvrılma problemi görülmez.']] },
      { ad: 'Fransız çift pikesi', c: 'pikeRib:fransiz', s: [['Özellikleri', 'Fransız pikesi daha seyrek, geniş ve pike görünümü daha belirgindir.']] }] },
    { b: 'Besleme oranı (run in ratio, RIR)', tip: 'metin', p: [
      'Bu tip örgülerde 2. ve 4. sıralarda beslenen ipliğin uzunluğunun, 1. ve 3. sıralarda beslenen ipliğin uzunluğuna oranı **besleme oranı (run in ratio)** olarak adlandırılır. İsviçre ve Fransız pikesi için ticari kullanımda bu oran **2/1**’dir. Bunun anlamı 2. ve 4. sıralara beslenen iplik miktarı, 1. ve 3. sıralara beslenenin yaklaşık 2 katıdır.',
      'Bu oranın kumaş düzgünlüğüne etkisi: RIR oranı normal değerin altında veya üzerinde ise kumaşta görülen hata oranı artar. Ayrıca bu oran üreticiye, ilmek iplik uzunluğu, genişlik ve elastisite açısından değişik yapılar elde etme imkanı verir.'] },
    { b: 'Farklı ipliklerle çeşitlendirme', tip: 'metin', p: [
      'Atkı örme yapıları, değişik iplik tiplerinin kullanımı ile daha da çeşitlendirilebilir. Örneğin örme işlemine katılmaksızın ilmeklerin arasına yatırılan **elastomer iplikler**, kumaşın enine uzamasını arttırır ve herhangi bir kuvvet uygulandığında kumaşın kalıcı deformasyona uğramadan eski halini almasını sağlar.',
      'Aynı iplik yatırma tekniği, örülmesi zor olan kalın ve ucuz bir başka ipliğin örgü içine katılarak, düşük bir ilave maliyet ile kumaş gramajının arttırılmasını sağlar. Bu tip kullanımda kumaş elastisitesi azalsa da bazı arzu edilen sonuçlar nedeniyle kullanılabilir.',
      'Örgü yapısı; kullanılan ipliklerin değişik özellikleri yardımıyla kumaşın kalınlık, çekme, tutum gibi özelliklerini etkiler ve bitim işlemlerinden sonra değişik özellikler kazanmasını sağlar. Ayrıca değişik tutum ve görünümler sağlamak, bazen (çoraplarda olduğu gibi) kaçmayan yapılar elde etmek için kullanılırlar.'] }
  ] },

/* ================= KALİTE ================= */
{ id: 'orme-kalite', grup: 'kalite', ad: 'Örme kumaşta kalite', doku: 'o-kalite', kisaca: 'Kaliteyi etkileyen faktörler ve hatasız üretim önlemleri',
  bloklar: [
    { b: 'Kalite nedir?', tip: 'metin', acik: 1, p: [
      '**Kalite** bir mamulde önemli sayılan özelliklerin istenen değerlere yakınlık derecesidir. Bu durumda bilinçli bir kalite kontrol için, mamulde yeterli ölçümler yapıldıktan sonra bulunan ortalama değerleri istenen değerlerle karşılaştırmak, standart sapmayı hesaplayarak yeterince küçük olup olmadığını incelemek gerekmektedir. Gerçek anlamda kalite kontrol, kaliteyi en yüksek seviyeye çıkarmaktan çok kalitenin bozulmasını önlemektir.',
      'Tekstil sektörü gibi rekabetin yoğun olduğu alanlarda, firmaların varlıklarını sürdürebilmeleri için her şeyden önce kalite standartlarının korunması ve daha sonra yükseltilmesi gerekmektedir. Çünkü, kumaşın görünümü ve fiyat alıcıyı ilk etkileyen faktörler olmasına karşın, **hatasızlık ve dayanıklılık** o kumaşı sattıran en önemli özelliklerdir.'] },
    { b: 'Hataya yol açan faktörler', tip: 'metin', acik: 1, p: ['Örme kumaşlarda karşılaşılan hatalar ve bunların nedenleri oldukça farklıdır. Örme kumaşlarda kaliteyi etkileyen ve hatalara yol açan faktörler:\n• İplik veya bobin hataları\n• İplik besleyici hataları\n• Makine ayar ve desenlendirme hataları\n• Makine bakım hataları\n• Hatalı klima şartları', 'Bu sebeplerden dolayı kumaşta karşılaşılan hatalar da çok çeşitli şekil ve görünümde olmaktadır.'] },
    { b: 'Hatasız üretim için önlemler', tip: 'metin', acik: 1, p: ['Bu amaçla şu noktalara dikkat edilmelidir:\n• Makineler titreşim ve sarsıntı olmayacak şekilde düz bir zemine yerleştirilmelidir.\n• İplik, bobinden örme bölgesine kadar herhangi bir bolluk veya gerilim artışı olmayacak şekilde kılavuzlanmalıdır.\n• İplik besleme üniteleri, sabit ve düşük gerilim yaratacak şekilde dizayn edilmiş olmalıdır.\n• İplik rehberleri sürtünmeyi azaltmak için porselen veya seramik kaplı olmalıdır.\n• İğneler hatasız olmalıdır.\n• İplik numarası makine inceliğine uygun olmalıdır.\n• İğnelerin hareket ettiği kanallar pürüzsüz ve temiz olmalıdır.\n• Çekim gerilimi ipliğe ve kumaşa uygun olmalıdır.'] }
  ] },

{ id: 'iplik-sartlari', grup: 'kalite', ad: 'Örmeye uygun iplik', doku: 'o-iplik', kisaca: 'İplik numarası, büküm, düzgünsüzlük, sürtünme, parafin, nem',
  bloklar: [
    { b: 'Örme ipliğinden ne istenir?', tip: 'metin', acik: 1, p: ['Hatasız bir örme işlemi için iplikten istenen özellikler genellikle dokuma ipliklerinden istenen özelliklerle aynıdır. Yalnız daha yumuşak, hacimli ve elastik bir tutum sağlamak için örme ipliğinin **daha düşük bükümlü** olması istenir ve sadece örme ipliğine **parafin** işlemi uygulanır.'] },
    { b: 'İplik numarası seçimi', tip: 'liste', acik: 1, p: ['Kullanılacak iplik numarası seçilirken şu noktalara dikkat edilmelidir. Ne olan numaralar stapel, dtex olan numaralar flament ipliklere aittir.'], s: [
      ['a) Makine tipi', 'Makine inceliği, yataklar arası mesafe, aşırtma derinliği, iğne tipi. Kullanılacak ipliğin numarası makine inceliğine bağlıdır. Ancak bir incelik değeri için kullanılabilecek iplik numarası değerleri çok çeşitli olabilir. Bunlar arasından kumaşın yapısı, tutumu ve görünüşüne uygun olanı seçilir.'],
      ['b) Örgü yapısı', 'Birim örgü yapısını oluşturmak için kullanılan sistem sayısı arttıkça daha ince iplik kullanılmalıdır. Buna göre yapılar:\n• 1 sistemli yapılar: düz, rib\n• 2 sistemli yapılar: interlok, 2 renk jakar\n• 3 sistemli yapılar: 3 renk jakar\n• 4 sistemli yapılar: 4 renk jakar, rölyef örgü'],
      ['c) İplik tipi', 'Saf yün, high bulk akrilik veya harman şeklinde iplikler kullanıldığında, aynı kumaş yapısını elde etmek için daha ince numaralar tercih edilmelidir.']] },
    { b: 'Büküm', tip: 'liste', acik: 1, p: ['Örme ipliklerinde büküm katsayısının olabildiğince düşük olması istenir. Tercih edilen büküm katsayısı:'], s: [['Yün iplikleri', 'αe = 2,1 – 2,32'], ['Pamuk iplikleri', 'αe = 2,6 – 2,8']] },
    { b: 'İplik düzgünsüzlüğü', tip: 'liste', p: [
      'Bu terim, ipliğin uzunluğu boyunca kesit değişimini belirtir. Eğer iplik düzgünse çap değişimi minimumdur. İplik düzgünsüzlüğünün ölçüsü ortalama değer (%u) ve varyasyon katsayısı (%cv) olarak verilir. Düzgünsüz iplik tek renkli süprem kumaşta hemen belli olur. Flament ipliklerin düzgünsüzlüğü kesikli ipliklerden daha azdır.',
      'İplik düzgünsüzlüğünden kaynaklanan hatalar bazen tüm kumaş yüzeyinde periyodik olarak tekrarlanır, bazen de gelişigüzel bir dağılım gösterir. Fakat tüm iplik düzgünsüzlükleri kumaşta **enine yönde** hatalar meydana getirir. İplik düzgünsüzlüklerini kaynağına ve görünüşüne göre iki gruba ayırmak mümkündür.'], s: [
      ['a) Numara varyasyonlarından kaynaklanan düzgünsüzlük', 'Bunlar iplik üretimi sırasında, herhangi bir aşamada oluşan bir hatanın tüm üretim boyunca düzenli tekrarı sonucu ortaya çıkarlar ve kumaş yüzeyinde düzenli bir dağılım gösterirler. Böyle bir iplikteki kalın yerler kumaş yüzeyinde koyu, ince yerler ise açık renkte bölgeler oluşturacaktır. Boyama sonrası kalın yerler daha fazla boya alacaklarından bu hatalar daha da belirginleşecektir.'],
      ['b) Kalın yer ve nepslerden kaynaklanan düzgünsüzlükler', 'Bobinleme veya iplik üretimi sırasında, iplik üzerine yapışan lif uçuntuları nedeniyle oluşan bu düzgünsüzlükler, kumaş yüzeyinde hata oluşturmanın yanında örme işlemi sırasında iğne başı veya dilinin kırılmasına da yol açabilirler. Bobinden iğneye iplik sevki sırasında bu nepsler, iplik kılavuzlarının deliklerini ve iğnelerin kancalarını tıkarsa iplik akamaz hale gelebilir. Bu durumda iplik kopar ve kumaşta delikler oluşur. İplik kılavuzlarında biriken bu lif parçacıklarının sık sık temizlenmesi gerekir. Ancak bu da zaman kaybına yol açacaktır.']] },
    { b: 'Kopma mukavemeti ve uzama', tip: 'metin', p: [
      'Örmecilikte kullanılacak bir ipliğin kopma anındaki mukavemet ve uzama değerleri, bobinden iplik çekilmesi ve özellikle aşırtma işlemi sırasında çok önemlidir. Kopma mukavemeti kesikli lifler için cN/tex, flament iplikler için cN/dtex, kopma anındaki uzama ise % olarak verilir.',
      'Stapel ipliklerde eğirme sırasında verilen büküm arttıkça, kopma mukavemeti de artar. Ancak iplik ve dolayısıyla kumaş sertleşir ki bu örme için istenmeyen bir özelliktir. Flament ipliklerin mukavemeti stapel ipliklerden daha yüksektir. Flament ipliklerin textüre işlemi mukavemetlerinde azalmaya yol açar.',
      'Örme sırasında meydana gelen gerilimlerin kopmaya neden olmaması için uzama istenen bir özelliktir. Stapel ipliklerin % uzaması flament ipliklerden düşüktür ve büküm değerleri ile ters orantılıdır.'] },
    { b: 'Elastisite', tip: 'metin', p: [
      'Pratik kullanımda bir iplik veya kumaşın elastisitesi, bir kuvvet altında deforme olan parçanın kuvvet ortadan kalktıktan sonra ilk haline dönebilme özelliğini belirtir.',
      'Tümüyle elastik olan malzemeler dışındaki malzemelerde bir miktar kalıcı deformasyon meydana gelmektedir. Kalıcı iplik deformasyonu olmaması için örme işlemi sırasında uygulanan yük altında uzama elastik bölge sınırları içinde olmalıdır.',
      'İç veya dış giysilik olarak kullanılan ve vücudu sarması istenen örme kumaşlarda elastisitesi yüksek iplikler kullanılmalıdır.'] },
    { b: 'Sürtünme', tip: 'liste', p: [
      'Bobinden alınan ipliğin, örme bölgesine kadar geçtiği her parça ile arasında sürtünme meydana gelir ve bu da iplik geriliminin artmasına yol açar. Eğer iplik bir yüzeye lineer olarak sürtünüp geçiyorsa, ipliğin kütlesi sürtünme yüzeyine dik bir normal kuvvet meydana getirir. Sürtünme kuvveti bu normal kuvvetle orantılıdır.',
      '**Fs = μ × Fn**\nFs: Sürtünme kuvveti\nFn: Normal kuvvet\nμ: Sürtünme katsayısı',
      'μ, 0 ile 1 arasında boyutsuz bir değerdir ve mümkün olan minimum seviyede tutulmalıdır. Sürtünme katsayısını minimuma indirmek için 3 yöntem vardır.'], s: [
      ['a) Parafinleme', 'Kesikli lif ipliklerinin kayma performansını arttırmak için, iplik kuru haldeyken yüzeyinin mumla kaplanması işlemidir. Genellikle bobinleme sırasında yapılır. Normal şartlarda parafin iplik yüzeyinde kalmalı, iç kısmına nüfuz etmemelidir. Aksi halde ipliğin elastisite ve kopma uzaması değerleri değişir. İplik bir sürtünme yüzeyine denk geldiğinde, parafin yağ etkisi yaparak sürtünmeyi azaltır. Ancak optimum değerden fazla uygulanan parafin ise ters etki ile sürtünme katsayısını arttırır.'],
      ['b) İpliğe bitim işlemi uygulama', 'Özellikle textüre edilmiş flament ipliklerin kayıcılığını arttırmak için, ipliğe sabun benzeri maddeler aplike edilebilir. Burada dikkat edilmesi gereken nokta çözeltinin lifleri tek tek kaplaması ve bunların iplik içindeki hareketliliğini etkilememesidir. Bu sıvı ve parafinler yıkama ile uzaklaştırılabilmelidir. Boyalı iplik kullanılacaksa örmeden önce bobin olarak boyanır, daha sonra parafinlenir. İplik buharlanarak bükümü fikse edilirse, düz örgülerde dönme eğilimi azaltılmış olur.'],
      ['c) İplik ve sürtünme yüzeyinin şekli', 'İplik ve sürtünme yüzeyi arasında **cam efekti** denilen sürtünme durumundan kaçınılmalıdır. Bu durum örneğin, düz bir iplik (textüre edilmemiş flament) ile düz bir yüzey (parlatılmış metal) arasında ortaya çıkabilir. İplik sürtünme yüzeyinden tüm ağırlığı ile her noktada temas ederek geçeceğinden çok yüksek sürtünme ortaya çıkar. İplik gerilimindeki artış ve dalgalanma iplik kopuşuna yol açar.\nİplik veya yüzeyden birisinin üzerindeki hafif girinti ve çıkıntılar arasında kalan hava yüzeylerin kolay kaymasını sağlayacağından, iplik ve yüzey şu şekilde düzenlenmelidir:\n• kaba iplik / düz yüzey\n• düz iplik / kaba yüzey\nTüm kesikli lif iplikleri kaba yüzey olarak değerlendirilebilir. Düz flament ve elastomer iplikler ise düzdürler.']],
      son: ['Çok sistemli makinelerde, her sistemdeki sürtünme şartları aynı olmalıdır. Sürtünme ve dolayısıyla iplik gerilimindeki farklar kumaşta **enine bantlar** oluşmasına yol açar. Çünkü iplik gerilimi arttıkça daha küçük, gerilim azaldıkça daha büyük ilmekler oluşacaktır.'] },
    { b: 'Nem', not: 'Önerilen %14', tip: 'metin', p: ['İçerdiği nem miktarı, ipliğin sürtünme özelliğini ve dolayısıyla örme sırasındaki davranışını büyük ölçüde etkiler. Çok kuru ipliğin uzama özelliği zayıftır ve uçuntuya yol açar. Öbür yandan nem arttıkça ipliğin sürtünme katsayısı artar. Sorunsuz bir örme işlemi için **%14 nem** önerilmektedir.'] }
  ] },

{ id: 'bobin-ayar-klima', grup: 'kalite', ad: 'Bobin, makine ayarı ve klima', doku: 'o-klima', kisaca: 'Bobin şekli, gerilim değerleri, temizlik, %65 nem ve 20°C',
  bloklar: [
    { b: 'Anahtar değerler', tip: 'liste', acik: 1, s: [
      ['Bobin boyu ve çapı', 'Optimum bobin boyu 200 - 300 mm, çapı 150 - 350 mm arasında olmalıdır.'], ['Bobinleme hızı', '500 - 1000 m/dak'], ['Bobinlemede iplik gerilimi', '1 cN/tex önerilir.'], ['Örmede iplik çekiş gerilimi', 'Kumaş ve iplik tipine bağlı olarak 5 - 10 cN olması istenir.'], ['Makine ayarında iplik gerilimi', 'Malzemeye bağlı olarak 3 - 6 cN arasında olmalıdır.'], ['Klima', '%65 relatif nem ve 20°C sıcaklık']] },
    { b: 'Bobin şekilleri', tip: 'gorsel', c: 'bobinler', acik: 1, p: ['Bobin büyüklüğü, bobin çapı ve uzunluğu olarak verilir. Bu da bobindeki iplik miktarını göstermektedir. Bobinler 3 şekilde olabilirler.'], s: [
      ['Silindirik', 'Paket silindir şeklindedir. Köşelerdeki sürtünme nedeniyle çalışma hızı düşüktür ve genellikle örmede kullanılmamaktadır.'],
      ['Yarı konik', 'Bobinin çevresi hafif açı almıştır. Alt ve üst kenarları üçgen şeklinde değil, daireseldir. Boya bobinlerinde tercih edilmektedir. İplik gerilimi, silindirik bobine göre daha azdır.'],
      ['Konik', 'Örmecilikte en çok kullanılan bobin tipidir. Bobinin konikliği açı ile verilir. Örme bobinlerinde bu açı 5° 57′ dir.']] },
    { b: 'Bobinleme hızı ve bobin sıklığı', tip: 'metin', p: [
      'Bobinler 500 - 1000 m/dak hızla üretilebilirler. Sarım hızı arttıkça, iplik gerilimi artar. Bobinleme sırasında iplik geriliminin 1 cN/tex olması önerilir.',
      'Ölçülebilen bir değer olan sıklık şu faktörlere bağlıdır:\n• İplik gerilimi\n• Sarım hızı\n• İpliğin elastikiyeti\n• Paketin konikliği',
      'Sarım hızı arttıkça iplik gerilimi ve dolayısıyla paketin sıklığı artar. İpliğin yön değiştirmesi nedeniyle, bobinin alt ve üst kenarlarındaki sıklık orta kısımlarından daha fazladır. Eğer sıklık çok fazla ise dıştaki iplik katmanı, iç katmanlara doğru geçer ve bobin karışır. Bu durumda iplik çekmek zorlaşır ve hatta iplik kopabilir. Tersine olarak sıklık çok düşükse, bu durumda da katmanlar birbiri üzerinden kayar ve sarım bozulur.'] },
    { b: 'İplik çekiş gerilimi', tip: 'metin', p: [
      'Eğer bobin çok iyi bir şekilde hazırlanmışsa, iplik çekiş gerilimi üniformdur ve büyük çap ile küçük çap arasında gerilim değeri sabittir. İplik çekiş gerilimi şu faktörlere bağlıdır:\n• Sarım hızı\n• Bobin boyu\n• İplik tipi\n• Lif malzemesi\n• Çekiş hızı\n• Koniklik',
      'Yüksek sarım ve çekim hızı çekiş gerilimini arttırır. Koniklik, iplik ve bobin arasındaki sürtünme nedeniyle gerilimi dolaylı olarak etkileyen bir faktördür. Örme makinelerinde kumaş ve iplik tipine bağlı olarak bu gerilimin 5 - 10 cN olması istenir.'] },
    { b: 'İplik ve bobin arasındaki sürtünme', tip: 'metin', p: [
      'Sürtünme arttıkça iplik gerilimi artar. Bu sürtünme değeri, bobin boyu, iplik çekiş hızı ve koniklik değerlerine bağlıdır. Bobinin alt ve üst kenarlarında sürtünme daha fazladır.',
      'Yüksek çekiş hızı santrifüj kuvvet nedeniyle, bobin etrafında balon oluşturur. Bu nedenle iplik - bobin sürtünmesi azalır. Koniklik yüksek ise iplik, bobin yüzeyinden daha çabuk uzaklaşır ve sürtünme azalır. Bu nedenle konik bobinler daha çok tercih edilir.'] },
    { b: 'Makine ayarları', tip: 'metin', p: [
      'Uygun ayar değerlerini pek çok faktör etkilediğinden, optimum ayar değerini saptamak oldukça zor ve tecrübe gerektiren bir işlemdir. Optimum ayarı bulurken şu hususlara dikkat edilmelidir:\n• Besleme öncesi ve sonrası iplik gerilimi\n• Kapak ve/veya silindirde ipliğin çekilme miktarı\n• Kapak yüksekliği\n• Kumaş çekim gerilimi',
      'Ayarlama sırasında şu anahtar değerler göz önünde bulundurulmalıdır:\n• Malzemeye bağlı olarak iplik gerilimi 3 - 6 cN arasında olmalıdır.\n• Kumaş çekimi olabildiğince düşük olmalıdır.\n• En sık kumaşı örebilmek için silindir-kapak mesafesinin minimum olması daha uygundur.'] },
    { b: 'Çekim ve besleme ayarı', not: 'Kaliteli kumaş için', tip: 'metin', p: [
      'Yuvarlak örme makinelerinde çekim ve iplik besleme sistemi arasındaki ayarlar, elde edilecek kumaş dokusunun kalitesini (gramaj, kalınlık vb.) ve tuşesini belirleyen en büyük etmendir. Bu mekanizmanın makinede bulunmaması durumunda düzgün bir örgü oluşamazdı. Örgü, iğneler üzerinde toplanır, bir süre sonra ilmek oluşamaz ve iğneler kırılabilir. Çünkü iğnelerin rahat çalışabilmeleri için kumaşın belirli bir gerginlikte aşağı alınması gerekmektedir. Bu gerginliğin de kumaşın her tarafında eşit olması gerekir.',
      'Kumaşı ilk oluşturmaya başladığımızda makinenin diğer ayarları, may ayarı, bant ayarı ve tansiyon ayarı yapıldıktan sonra kumaşta istenen gramajı tutturabilmek için **çekim ayarı** mutlaka yapılmalıdır.'] },
    { b: 'Makinenin temizliği', tip: 'metin', p: [
      'Bu amaçla şu kurallara dikkat edilmelidir:\n• Her vardiya sonunda makinedeki toz ve uçuntuların uzaklaştırılması\n• Kamların içinde biriken uçuntuların temizlenmesi\n• İpliğin geçtiği kılavuz ve gerilim disklerinin temizlenmesi',
      '**Neden önemli?** Örme işlemleri esnasında, özellikle doğal elyaftan iplikler, lif uçuntusu, toz ve kir, iğnelerin çeşitli yerlerinde ve silindir yatağında birikerek yağla ve aşınmış metal parçacıklarıyla karışmaktadır. Zaman içerisinde bu karışım kompakt bir hâle gelmekte ve bulundukları yere sıkıca yapışmaktadır.',
      'Bu tarzda bir kirliliğin artması, iğne yatağı kanalının genişliğinin daralmasına sebep olmakta ve sürtünmeyi artırmaktadır. İğneler yavaşlamakta, iğne yatağından dışarıya doğru yükselmekte ve çeliklerin çeşitli bölgelerine temas etmektedirler.',
      'Kirlilik nedeniyle aşırı sürtünme olur; iğne ve makine aşınır, iğneler hasar görür, yüksek makine sıcaklığı oluşur ve aşırı enerji tüketimi söz konusu olur.'] },
    { b: 'Klima şartları', not: '%65 nem, 20°C', tip: 'metin', p: [
      '**Bobin ve iplik depolama:** Kuru iplik yeterli elastikliğe sahip olmayacağından bobinlerin uygun atmosfer şartlarında bekletilmesi gerekir ve bu da %65 relatif nem ve 20°C sıcaklık ile sağlanır. Bu şartlar her kg havada 9 - 10 gr buhar bulunmasını sağlayacaktır. Çok sıcak havada depolamadan ve aşırı sıcaklık değişimlerinden kaçınılmalıdır. Yüksek sıcaklıklar kalıcı parafin migrasyonuna yol açacağından tehlikelidir.',
      '**Örme işletmesinde klima:** İyi bir verim sağlayabilmek için örme işletmesinin klima şartları da iplik deposu şartları ile aynı olmalıdır. Bu şartların bozulması örme işlemi sırasında sık sık kopuşlara ve verimin düşmesine yol açar.'] }
  ] },

{ id: 'gramaj-cekme', grup: 'kalite', ad: 'Gramaj ve çekme testi', doku: 'o-test', kisaca: '50 × 50 şablon, çekme hesabı, dönme ölçümü',
  bloklar: [
    { b: 'Çekme hesabı', tip: 'gorsel', c: 'cekmeTest', acik: 1, s: [
      ['En çekmesi', 'Parça kuruyunca ölçtüğümüz eni 50’den çıkartıp 2 ile çarparız (tüp olduğu için). Örnek: eni 42 cm: 50 − 42 = 8, 8 × 2 = **−%16** en çekmesi olur.'],
      ['Boy çekmesi', 'Kumaşa çizdiğimiz karenin boyutunu ölçüyoruz. 50’den çıkartıyor, 2 ile çarpıyoruz. Örnek: boyu 43 cm olsun: 50 − 43 = 7, 7 × 2 = **−%14** boydan çekme oranı olur.'],
      ['50 cm’yi geçerse', 'Yıkama sonrası karenin (şablon) en ve boy değerleri 50 cm’yi geçerse değerler “+” olur.']] },
    { b: 'Ham kumaşta çekme testi, adım adım', tip: 'akis', acik: 1, p: ['T cetveli ve 50 × 50 cm’lik şablon test için gerekli alettir.'], s: [
      ['1', 'Ham parçayı kes ve ölç', '', 'makas', ['Yaklaşık 80 cm’lik ham parça kesilir. Ham en ölçülür. Sağ-sol gramaj alınıp ikiye bölünüp tek gramaj yazılır.']],
      ['2', 'Şablonu çiz', '50 × 50 cm', 'kagit', ['50 × 50 cm’lik şablon kullanılır. Ham parçanın üzerine bu şablon yerleştirilir. Şablon ve keçeli kalemle kumaşa çizilip çamaşır makinesine atılır.']],
      ['3', 'Yıka', '90°C, 2 saat 19 dakika', 'yika', ['90°C’de 2 saat 19 dakika hijyen programında yıkanır.']],
      ['4', 'Kurut', '2–2,5 saat', 'saat', ['Yaklaşık 2–2,5 saat kurutma yapılır.']],
      ['5', 'Yıkama sonrası ölç', 'en, gramaj, dönme', 'uzunLif', ['**Yıkama sonrası en:** Komple kumaşın enini ölçüyoruz. Tüp ise 95 × 2, açık en ise 210 gibi.', '**Yıkama sonrası gramaj:** Kumaşın iki kenarından gramaj alıp ikiye bölünüp tek gramaj yazılır.', '**Dönme:** Çizdiğimiz 50 × 50 şablon kurutmadan çıktıktan sonra T cetvelini her zaman karenin içeride kalan kısmına dayıyoruz. Kalan kısmını ölçüyoruz.', 'Yıkama sonrası enini **1,07** ile çarpıyoruz. Yıkama sonrası çıkan gramajı katsayılar çizelgesindeki katsayı ile çarpıyoruz.']]] },
    { b: 'Gramaj kontrolü', tip: 'gorsel', c: 'gramajYer', acik: 1, p: ['Kumaşın düzgün olan yerlerinden, topun baş tarafından yaklaşık 50 cm ve kenarların 20–25 cm içerisinden gramaj alınır.'] }
  ] },

{ id: 'elastan', grup: 'kalite', ad: 'Elastan (likra) kullanımı', doku: 'o-elastan', kisaca: 'Dikkat edilecekler ve likra kopmasının nedenleri',
  bloklar: [
    { b: 'İyi bir elastanlı kumaş için', tip: 'metin', acik: 1, p: ['Elastan karışımlı iyi bir kumaş üretimi için yapılması gereken işlemler:\n• Örme makinelerinde gerilim düşük tutulmalıdır.\n• Kumaş düşük gerilimle sarılmalıdır.\n• Kumaş kırışıksız, rulo şeklinde sarılmalıdır.\n• Kumaş ruloları birbiri üzerine yoğun olarak yığılıp saklanmamalıdır.\n• Depolamada kırık izi oluşacak şekilde bekletilmemelidir.\n• Aynı formda **iki aydan fazla bekletilmemelidir**.\n• Kullanılacak örme makinası yağının seçimine özen gösterilmelidir.\n• Sararma tehlikesine karşı yüksek sıcaklıkta termofikseden kaçınılmalıdır.'] },
    { b: 'Elastan alırken ve kullanırken', tip: 'liste', acik: 1, s: [
      ['Teslim alırken', 'Elastan satıcısından kullanacağınız iplik tipine göre elastan isteyiniz. Aldığınız her parti elastan ipliğini kullanmadan önce yüzeysel olarak kontrol ediniz. Eksik bobin, eksik kilogram veya gelen tüm kolilerin denyesinin doğru olup olmadığını inceleyiniz. Aksi bir durum söz konusuysa kullanmadan önce elastan ipliği aldığınız yere geri dönünüz.'],
      ['Lot numarası', 'Aldığınız her parti elastan ipliğinin lot numarasını kontrol ediniz. Elinizde olan elastan iplikle kullanmaya kalktığınızda lot farkı varsa boyamada problem çıkarabilir; abraj, esneklik farkı vb. hatalara neden olabilir.'],
      ['Makinede', 'Elastan üretim teknolojisi çok hassas olduğundan elastan ipliğin kendisi de hassastır. Örme makinelerinde kullanılırken elastan ipliklerinin geçtiği her bir aparatın eksiksiz çalışması gerekir. Özellikle gerginliğe sebep olacak hiçbir engel olmamalıdır. Elastan kontaklarında bulunan makaralar mutlaka döner vaziyette olmalıdır. Mekik ağızlarında uçuntu olmamalıdır.']] },
    { b: 'Elastomer neden kopar?', tip: 'liste', acik: 1, p: ['Üç nedeni vardır: Elastomer malzemeden, terbiye işlemlerinden (özellikle ısıl işlemler) ve örme makinesindeki örücü elemanların vermiş olduğu hasarlardan kaynaklanabilir.'], s: [
      ['1. Malzeme (“bayat likra”)', 'Birinci neden olan elastomer malzeme kaynaklı kopma, sektörün “bayat likra” olarak tabir ettiği uygun olmayan saklama koşullarına maruz bırakılan veya ikinci, üçüncü kalite elastomer malzemelerden kaynaklanır. Bu tip bir elastomer malzeme ile üretim yapıldığında örme işlemi esnasında malzemeye verilen ön gerilimler neticesinde, malzeme özelliğini yitirmiş olduğundan kopacaktır.\nAncak bu kopma bölgelerinin görünümü keskin bir yüzeye sahip olmayacaktır. Ayrıca bu kopma, örme makinesindeki iplik kontrol tertibatları tarafından fark edilerek makineyi durduracak ve kopuk malzemenin örülmesi engellenecektir. Dolayısıyla kumaş yapısı içerisindeki elastomer malzemenin tamamen kopması örme işlemi sırasında değil, iplikler ilmek formunu aldıktan sonra gerçekleşmiş olmalıdır.'],
      ['2. Isıl işlemler', 'Bu tip hatanın termal işlemler (kurutma gibi) sonucunda oluşması da mümkün değildir. Çünkü elastomer malzemede oluşacak termal hasarın görünümü lif ucunun büzülmesi şeklinde olacaktır. Böyle bir görünümün olmaması nedeniyle bu hata ısı kaynaklı değildir.'],
      ['3. Aşınmış iğne ve platin', 'Diğer bir elastomer kopma nedeni; örme makinesindeki örücü elemanların (iğne, platin) aşınmış yüzeylerinin kesici bir alet vazifesi görerek elastomer malzemeye zarar vermesidir. Bu zarar neticesinde malzemenin tamamen veya büyük bir kısmının kopması ve sonraki aşamalarda örme kumaşa uygulanan gerilimler (kumaş açma ve sarma kısmı, boyahanedeki kurutma işlemi vb.) sonucunda kalan kısmın da koparak ortaya çıkabileceği kuvvetle muhtemeldir.']] }
  ] },

{ id: 'hatalar', grup: 'kalite', ad: 'Kumaş ve iplik hataları', doku: 'o-hata', kisaca: 'May kaçağı, delik, enine bant, abraj, yağ lekesi ve kodları',
  bloklar: [
    { b: 'Kaç hata kabul edilir?', not: '20 kg bir topta', tip: 'liste', acik: 1, p: ['Standart hatalar delik, patlak ve iğne yolundan oluşmaktadır. 20 kg bir topta maksimum:'], s: [['Penye iplik ile örülen kumaş', '3–4 adet hata'], ['Karde iplik ile örülen kumaş', '5–6 adet hata']] },
    { b: 'Kumaş hataları', not: 'Yuvarlak örme pamuklu kumaş kalite kontrol standartları', tip: 'liste', acik: 1, s: [
      ['Düşey may kaçağı', 'Düşey ilmek çubuğunun oluşmamasıdır.'], ['Yatay may kaçağı', 'Yatay ilmek sırasının oluşmamasıdır.'], ['Delik', 'İlmeğin oluşamaması sonucunda oluşan örgü bozukluğudur.'], ['İğne boşluğu', 'Deforme ilmeklerdir.'],
      ['Kumaş düşmesi', 'Yuvarlak örgüdeki iğnelerin bir kısmının çalışmaması sonucunda oluşan deformasyonlardır.'], ['Hav', 'İpliğin sert ve kalın parçalara sürtünmesiyle oluşan hatalardır.'], ['Patlak', 'Çapı 10 cm olan büyük örgü boşluğudur.'], ['Kesik', 'Top içindeki top başlarıdır.'],
      ['Lycra atması', 'Lycranın örgü içerisinde meydana getirdiği hatadır.'], ['Düşey iğne ve platin izi', 'Kumaşta deformasyon yaratan örgü hatasıdır.'], ['Sürekli devam eden yağ izleri', 'Top boyunca yan yana ve düşey yönde devam eden bir veya birden fazla yağ izidir.'],
      ['Kumaş kırığı', 'Kumaşlarda sarımdan, depolanma şeklinden veya nakliye hatalarından kaynaklanan fiziksel kırıklardır.'], ['Rapor hatası', 'Kumaş raporunun yanlış uygulanmasından kaynaklanan hatadır.'], ['Kat izi', 'Top şeklindeki kumaşların kat kenarlarındaki belirgin izler veya kirlenmelerdir. Kumaş açıldığında kat yerinde belirgin boyuna iz görülür.']] },
    { b: 'İplik hataları', tip: 'liste', acik: 1, s: [
      ['Palamut', 'Uzunluğu ortalama 10 mm olan, balık görünümünde elyaf topluluğudur. Pamuk renginde, kirli veya yağlı olabilir.'],
      ['İnce iplik', 'İpliğin nominal countunun %50 inceliğinde olduğu bölgelerdir. Kumaşta örgü incelmesi veya iplik kopması şeklindedir. Kalite kontrol sırasında eleman tarafından tespiti ve sayımı yapılır.'],
      ['Kalın iplik', 'İpliğin nominal countunun %50 kalınlığında olduğu bölgelerdir. Kumaşta yatay kalın ilmek şeklindedir. Makinede çalışma esnasında görülmesi mümkün değildir. Kalite kontrol makinesinde eleman tarafından tespiti ve sayımı yapılır.'],
      ['Enine bant', 'İplikte numara, uster farklılığı, parafin veya örme makinesindeki merkezleme problemlerinden oluşabilir. Kumaşta yatay yönde 1 cm veya daha fazla genişlikte açık ve koyu bölgeler oluşturur. Makinede çalışma esnasında tespiti mümkündür.'],
      ['Yabancı elyaf', 'İpliğe, iplik oluşumu esnasında veya örme dairesindeki iplik uçuşmaları sırasında karışabilir. Bu uçuntu çeşitli renklerde olabilir. Makinede çalışma esnasında tespiti mümkün değildir. Kalite kontrol makinesinde eleman tarafından tespiti ve sayımı yapılır.'],
      ['Çekirdek (siyah noktacıklar)', 'İplikten kaynaklanmaktadır. Sayılması mümkün değildir. Kalite kontrol makinesinde eleman tarafından sayımı ve tespiti yapılabilir.'],
      ['İplik abrajı', 'İplikten kaynaklanan yatay yöndeki dairesel izlerdir. İpliklerden biri veya birkaçındaki fiziksel farklılık bu tür hatayı oluşturabilir.'],
      ['İplik geçmesi', 'Çok iplikli kumaşlarda herhangi bir ipliğin yüzey değiştirmesi hatasıdır.']] },
    { b: 'Makineden doğan hatalar', tip: 'liste', acik: 1, s: [
      ['Yağ lekesi', 'Kumaşta damlama veya düşey çizgi şeklinde olabilir. Makinelerde kullanılan suda çözünebilen iğne yağının lekeleridir. Çalışma esnasında tespiti mümkün değildir. Kalite kontrolde eleman tarafından tespiti ve sayımı yapılır.'],
      ['Kuş gözü', 'İyi çalışmayan iğneden kaynaklanan istenmedik kıvrımdan ortaya çıkar. Genellikle deforme olmuş iki küçük ilmik yan yanadır.'],
      ['İlmik kaçması', 'İyi çalışmayan iğneden veya sarma makinesinden kaynaklanır. Delikler veya kaçan ilmikler olarak ortaya çıkar.'],
      ['Duruş izi', 'Kumaşlarda görülen, örme makinesinin durmasından kaynaklanan enine harekettir.'],
      ['Makine kaynaklı bant izi', 'Yuvarlak örme makinesinde ayar hatası veya makine kaynaklı problem nedeniyle oluşan, periyodik olarak devam eden dairesel izlerdir.']] },
    { b: 'Bilgisayardaki hata kodları', not: 'PTL, YRT, IGN, KLN', tip: 'liste', p: ['Kumaştaki hataların bilgisayara yüklenmesi işleminde kullanılan anlam ve gösterimler:'], s: [
      ['Top no', 'Tartımın yapıldığı topun numarası'], ['Tarih', 'Tartımın yapıldığı tarih'], ['PTL', 'Kumaşlardaki küçük deliklerin adedi'], ['YRT', 'Yırtık; 3 cm’den büyük delikler'], ['DGR', 'Diğer; üç veya dört adet damla şeklindeki yağ izleri'], ['IGN 1', 'İğne 1; bozuk iğneden kaynaklanan hatalar'], ['KLN (Kalın 1)', 'Kalın 1; bir metre veya daha fazla hatalar'], ['KLN (Kalın 2)', 'Kalın 2; kalın ipin devam etmesi hâlinde oluşan hatalar'], ['IN 1', 'İnce 1; likra kopması']] }
  ] }
  ]
});
