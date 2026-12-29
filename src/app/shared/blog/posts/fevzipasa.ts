// Fevzipaşa yazıları. Ortak bakış: Çimenlik Kalesi’nin bulunduğu eski mahalle; sokak arası park, yaşlı ve küçük araçlar.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const FEVZIPASA: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Eski model araca lastik alırken ilk iş, ruhsatta ya da kılavuzda yazan ebadın bugün hâlâ üretilip üretilmediğini öğrenmektir. 155, 165 ve 175 genişliğinde, 13 ve 14 inç jantlı lastiklerin çeşidi azaldı; stok sormadan sökmek aracı ayakta bırakabilir.',
      'Çimenlik Kalesi’nin bulunduğu Fevzipaşa’da yılların emektar otomobilini kullananlar için ebat, jant ve montajda dikkat edilecekleri yazdık.',
    ],
    keyPoints: [
      'Lastiği sökmeden önce yenisinin bulunduğundan emin olun.',
      '“165 R13” gibi profil yazmayan ebatta oran genellikle 80 kabul edilir.',
      'Eski sac jantta pas, hava kaçağının baş nedenidir.',
      'Az kullanılan klasikte lastik yaştan gider.',
      'Eski saplama ve bijonlar zorlanmadan sökülmelidir.',
    ],
    sections: [
      section(
        'eski-ebat',
        'Eski ebatları okumak',
        table(
          'Eski yazılar ne anlama gelir?',
          ['Yazı', 'Bugünkü okunuşu', 'Not'],
          ['155 R13', '155/80 R13', 'Profil yazılmamış'],
          ['175 SR 14', '175/80 R14, S hız sınıfı', 'Hız harfi ortada'],
          ['5.60-15', 'İnçle verilen genişlik', 'Radyal değil, çapraz gövde'],
          ['165/70-13', 'Çapraz gövdeli 165/70', 'Arada R harfi yok'],
        ),
        p('Çapraz gövdeli ve radyal lastik aynı araçta karıştırılmaz. Aracınız fabrikadan çapraz lastikle çıktıysa radyale geçmeden önce modeli bilen bir ustaya danışın; süspansiyon ayarı farklı davranabilir.'),
      ),
      section(
        'jant-bijon',
        'Yaşlı jant ve bijonla çalışmak',
        steps(
          ['Bijonları önceden gevşetin', 'Yıllardır açılmamışsa pas sökücü sıkıp bekletmek saplamayı kurtarır.'],
          ['Jantı temizleyin', 'Topuk oturma yüzeyindeki pas tel fırçayla alınır.'],
          ['Çatlak arayın', 'Bijon delikleri çevresindeki ince çizgi jantın ömrünün bittiğini gösterir.'],
          ['Sibobu yenileyin', 'Eski jantın delik çapı farklı olabilir; ölçüsüne uygun sibop seçilir.'],
          ['Elle başlatın', 'Bijonların ilk turları elle verilir, diş kapmadığından emin olunur.'],
        ),
      ),
      section(
        'az-kullanilan',
        'Az kullanılan emektarda ne zaman değişir?',
        p('Haftada bir çarşıya inen bir otomobilde diş yıllarca bitmez. Buna karşılık yanakta çatlak, sırtta sertlik ve titreme başlar. Altı yaşını geçen lastiği her yıl inceletin; on yaşına gelen lastiği dişi yeni gibi dursa da değiştirin.'),
        list(
          'Aracı haftada en az bir kez birkaç kilometre yürütün.',
          'Uzun beklemelerde basıncı üst sınıra yakın tutun.',
          'Orijinal görünüm için saklanan eski lastiği yola çıkarken kullanmayın.',
        ),
        note('Klasik aracın orijinal lastiği değerliyse atmayın, sergi için ayırın. Yolda güvenli olan ile koleksiyon değeri olan aynı şey değildir.'),
      ),
      section(
        'ebat-yoksa',
        'Ebadınız bulunamıyorsa',
        p('Aynı jantta yakın çevreli bir alternatif ya da bir inç büyük jantla eşdeğer ebat düşünülebilir. Hesabın nasıl yapıldığını [eşdeğer lastik ebadı](/blog/fevzipasa-sifir-lastik) yazımızda tabloyla gösterdik. Ruhsata uygunluğu ayrıca kontrol etmek gerekir.'),
        p('Lastiğinizin içinde şambrel varsa bunu gelmeden önce belirtin; ayrıntılar [şambrelli lastik tamiri](/blog/fevzipasa-lastik-tamiri) yazısında. Fevzipaşa’dan aracın modelini, yılını ve yanak yazısının fotoğrafını [gönderin](/iletisim), uygun lastik bulunup bulunamayacağını söküme başlamadan konuşalım.'),
      ),
    ],
    faq: [
      { q: '13 inç lastik hâlâ üretiliyor mu?', a: 'Bazı ebatlar üretiliyor, çeşit ise azaldı. Aradığınız ölçüyü tam yazarak sorun.' },
      { q: 'Eski arabaya daha geniş lastik takılır mı?', a: 'Biraz geniş ebat mümkün olabilir. Çamurluk, süspansiyon ve direksiyon sertliği kontrol edilmeden takılmamalıdır.' },
      { q: 'Eski jantlara balans yapılır mı?', a: 'Evet. Jant eğriyse ya da pas nedeniyle düzgün oturmuyorsa ağırlık eklemek titremeyi tümüyle gidermez.' },
      { q: 'Klasik araçta dört lastiği birden mi değiştirmeliyim?', a: 'Hepsi aynı yaştaysa evet. Yaşlanan lastiklerin sorunu diş değil hamurdur ve dördünü birlikte etkiler.' },
      { q: 'Lastikleri sökmeden önce neyi fotoğraflamalıyım?', a: 'Yanaktaki ebadı, jantın iç yüzündeki yazıları, sibobu ve bijonları çekin. Araçta sonradan jant değişmişse ruhsattaki ölçü takılı olanla tutmayabilir; fotoğraf bu farkı baştan gösterir.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Şambrelli lastikte hava, lastiğin içinde ayrı bir kauçuk iç lastikte tutulur. Delinince şambrel yamanabilir ya da değiştirilir. Bugünkü binek araçların neredeyse tamamı şambrelsizdir; şambrelsiz lastiğin deliğini şambrel koyarak geçiştirmek ise önerilmez.',
      'Fevzipaşa’da eski otomobil, el arabası ya da küçük römork kullananların sıkça sorduğu bu farkı baştan anlattık.',
    ],
    keyPoints: [
      'Yanakta “Tubeless” yazıyorsa lastik şambrelsizdir.',
      '“Tube Type” yazan lastik şambrelle kullanılır.',
      'Şambrel delinince hava çok daha hızlı boşalır.',
      'Lastiğin içinde kalan çivi yeni şambreli de deler.',
      'Şambrel ölçüsü lastik ebadıyla aynı olmalıdır.',
    ],
    sections: [
      section(
        'fark',
        'Şambrelli ve şambrelsiz lastik',
        table(
          'İki yapının karşılaştırması',
          ['Özellik', 'Şambrelli', 'Şambrelsiz'],
          ['Havayı tutan', 'İç lastik', 'Lastiğin iç kaplaması ve jant'],
          ['Çivi battığında', 'Çoğunlukla hızla iner', 'Yavaş yavaş iner'],
          ['Jant', 'Telli ya da eski tip olabilir', 'Hava sızdırmaz jant'],
          ['Tamir', 'Şambrel yamanır ya da değişir', 'Sırt içten yama ya da mantar'],
          ['Görüldüğü yer', 'Klasik araç, tarım, römork', 'Bugünkü otomobiller'],
        ),
      ),
      section(
        'tamir-adimlari',
        'Şambrel tamiri nasıl yapılır?',
        steps(
          ['Lastik açılır', 'Topuğun bir yanı janttan ayrılır, şambrel dışarı alınır.'],
          ['Delik bulunur', 'Şambrel hafif şişirilip suya batırılır.'],
          ['Yüzey hazırlanır', 'Çevresi zımparalanır, solüsyon sürülüp kuruması beklenir.'],
          ['Yama basılır', 'Ortasından kenara doğru hava kalmadan bastırılır.'],
          ['Lastiğin içi yoklanır', 'Çivi, tel ve kum tümüyle temizlenir.'],
          ['Toplanır', 'Şambrel azıcık şişirilerek yerleştirilir, katlanmadığı kontrol edilir.'],
        ),
        p('Beşinci adım atlanırsa araç aynı gün geri gelir. Delik yerinin hizasını lastikte bulmak için şambreli çıkarmadan önce sibobun konumunu işaretlemek işi kolaylaştırır.'),
      ),
      section(
        'sambrel-koyma',
        'Şambrelsiz lastiğe şambrel konur mu?',
        p('Bir dönem yaygın bir yöntemdi. Oysa şambrel ile lastik arasında hava sıkışır, iki yüzey birbirine sürtünür ve ısınır. Delinince hava siboptan birden boşalır. Yüksek hızda kullanılan radyal lastikte bu risk alınmamalıdır.'),
        p('Lastik jant pasından hava kaçırıyorsa çözüm şambrel değil, jantın temizlenmesidir. Yanak hasarını şambrelle örtmek ise en tehlikelisidir; zayıf nokta olduğu gibi kalır.'),
        note('Yavaş giden el arabası ve bahçe römorkunda durum farklıdır. Orada şambrel pratik bir çözüm olabilir.'),
      ),
      section(
        'ne-getirmeli',
        'Gelirken neleri söylemeli?',
        list(
          'Aracın türü ve yaklaşık yılı.',
          'Yanaktaki tüm yazıların fotoğrafı.',
          'Jantın telli mi, sac mı olduğu.',
          'Sibobun düz mü, eğri mi olduğu.',
        ),
        p('Her şambrel ölçüsü hazır bulunmaz. Fevzipaşa’dan gelmeden önce fotoğrafı [WhatsApp’tan gönderin](/iletisim); elimizde uygun malzeme olup olmadığını söyleyelim.'),
        p('Şambrelsiz otomobil lastiğinizde kaçak varsa [yavaş inen lastiğin nedenleri](/blog/guzelyali-lastik-tamiri), lastiğiniz yaşlandıysa [eski araçta lastik değişimi](/blog/fevzipasa-lastik-degisimi) yazısını okuyun.'),
      ),
    ],
    faq: [
      { q: 'Lastiğimin şambrelli olup olmadığını nasıl anlarım?', a: 'Yanakta “Tubeless” ya da “Tube Type” yazısını arayın. Sibop jantta gevşekçe oynuyorsa içeride şambrel olabilir.' },
      { q: 'Yamalı şambrel güvenli mi?', a: 'Küçük delikte düzgün yama uzun süre dayanır. Sibop dibinden yırtılan ya da birkaç yaması olan şambrel değiştirilmelidir.' },
      { q: 'Şambrel yeniyken neden yine patladı?', a: 'Lastiğin içinde kalan küçük bir tel, katlanan şambrel ya da düşük hava en yaygın nedenlerdir.' },
      { q: 'Klasik aracımı şambrelsize çevirebilir miyim?', a: 'Jantın profili ve sızdırmazlığı uygunsa olabilir. Telli jantlarda çoğunlukla mümkün değildir; jantı görmek gerekir.' },
      { q: 'Motosiklet ve bisiklet lastiğinde şambrel var mı?', a: 'Bisikletlerin çoğunda ve telli jantlı birçok motosiklette vardır; döküm jantlı motosikletler ise genellikle şambrelsizdir. Yanaktaki yazıya bakmadan karar vermeyin. Motosiklet lastiği getirmeyi düşünüyorsanız bu işlemi yapıp yapmadığımızı önceden telefonla sorun.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Dar bir sokakta lastiğiniz indiyse aramada üç şeyi söyleyin: sokağın hangi ucundan girildiği, en dar noktadan bir aracın geçip geçmediği ve sizin geçişi kapatıp kapatmadığınız. Böylece yardım aracı doğru taraftan ve uygun ekipmanla gelir.',
      'Fevzipaşa, Çimenlik Kalesi’nin yer aldığı eski bir mahalle. Sokak arasına park edenlerin yolda kaldığında zaman kazanması için hazırladık.',
    ],
    keyPoints: [
      'Yaya konumu ile araç girişi aynı olmayabilir.',
      'Fotoğraf, sokağın genişliğini kelimelerden iyi anlatır.',
      'Parke taşında ve eğimde kriko kolay kayar.',
      'Geçişi kapatıyorsanız önce komşulara haber verin.',
      'Yardım aracının sokağın başında durması çoğu iş için yeterlidir.',
    ],
    sections: [
      section(
        'tarif',
        'Dar sokağı doğru tarif etmek',
        steps(
          ['Konumu gönderin', 'Haritadaki iğneyi sokağın içine değil, aracınızın üstüne koyun.'],
          ['Girişi yazın', '“Yalı Caddesi tarafından girilir” gibi tek cümle yeterlidir.'],
          ['Fotoğraf çekin', 'Sokağı aracınızın arkasından ve önünden birer kare gösterin.'],
          ['Engeli belirtin', 'Duba, merdiven, pazar tezgâhı ya da çalışma varsa ekleyin.'],
          ['Karşılayın', 'Mümkünse köşeye çıkıp yolu gösterin.'],
        ),
      ),
      section(
        'yer-uygun-mu',
        'Araç burada kaldırılır mı?',
        table(
          'Zemine göre karar',
          ['Zemin ve yer', 'Uygunluk', 'Ne yapılabilir?'],
          ['Düz asfalt, yanında 1 metre boşluk', 'Uygun', 'Yerinde işlem'],
          ['Parke taşı, düz', 'Dikkatle', 'Kriko altına sert plaka'],
          ['Eğimli sokak', 'Uygun değil', 'Önce düz yere taşıma'],
          ['Duvara bitişik lastik', 'Zor', 'Aracı birkaç santim açma'],
          ['Kapı ya da garaj önü', 'Kısa süreli', 'Ev sahibine haber'],
        ),
        note('Aracı duvardan açmak için inik lastikle ileri geri manevra yapmayın. Önce hava basmayı deneyin.'),
      ),
      section(
        'gecisi-kapatirsaniz',
        'Geçişi kapattıysanız',
        list(
          'Dörtlüleri yakın ve üçgeni sokağın girişinden görülecek yere koyun.',
          'Karşı uçtan gelecekler için bir komşudan yardım isteyin.',
          'Ambulans ya da itfaiye geçişi gerekiyorsa lastiği feda edip aracı kenara alın.',
          'Aracın başından ayrılmayın, telefon numaranızı cama bırakın.',
        ),
        p('İnsan güvenliği söz konusuysa jant ve lastik hesabı yapılmaz. Bunun dışındaki her durumda ise aracı oynatmamak masrafı küçültür.'),
      ),
      section(
        'park-onlemi',
        'Dar sokakta parkı kolaylaştıran önlemler',
        p('Aynaları kapatmak, tekerlekleri düz bırakmak ve duvarla lastik arasında bir ayak boyu mesafe tutmak hem sürtünmeyi hem de yolda kalınca yaşanacak sıkıntıyı azaltır. Stepne tarafındaki bagajın açılabildiğine de bakın; arkası duvara dayalı araçta stepneye ulaşılamaz.'),
        p('Bijon anahtarı ve krikonun yerini önceden öğrenin. Gece yalnızsanız [gece lastik patlarsa](/blog/dardanos-yol-yardim) yazısındaki sırayı izleyin. Lastiği sabah inik bulduysanız [apartman önü rehberi](/blog/cevatpasa-yol-yardim) daha uygun olabilir.'),
        p('Fevzipaşa’dan sokak adını, kapı numarasını ve iki fotoğrafı hazırlayıp [yol yardım hattımızı](/yol-yardim) arayın.'),
      ),
    ],
    faq: [
      { q: 'Sokağa araç giremiyorsa yine de yardım alabilir miyim?', a: 'Çoğu zaman evet; lastik değişimi için el ekipmanı yeterli olabilir. Genişliği ve mesafeyi telefonda söyleyin.' },
      { q: 'Konumum kalenin içini gösteriyor, ne yapayım?', a: 'Haritada iğneyi elle taşıyın ve sokak adını yazın. Yakındaki bir işletmenin adı da işe yarar.' },
      { q: 'Aracı komşuyla itsek olur mu?', a: 'Düz zeminde birkaç metre, direksiyonda biri varken olabilir. Eğimde denemeyin; motor kapalıyken fren sertleşir.' },
      { q: 'Lastik duvara yapışık, bijonlara ulaşamıyorum?', a: 'Lastiği şişirip aracı biraz açmak denenir. Hava tutmuyorsa zorlamadan arayın.' },
      { q: 'Gece dar sokakta kaldım, komşuları rahatsız eder miyim?', a: 'Lastik değişimi kısa süreli ses çıkarabilir. Araç geçişi kapatmıyor ve güvenli bir yerde duruyorsa sabahı beklemek de seçenektir. Kapatıyorsa beklemeyin, arayıp durumu anlatın. Ön cama numaranızı bırakmanız, sabah erken çıkacak bir komşunun size ulaşmasını sağlar.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Yüksek kilometreli eski araçta yağ seçerken önce kılavuzdaki viskozite aralığına bakın, sonra motorun yağ eksiltip eksiltmediğini değerlendirin. Mineral, yarı sentetik ya da tam sentetik olması tek başına ölçüt değildir; araç hangisine izin veriyorsa ve hangisiyle sorunsuz çalışıyorsa ona devam edin.',
      'Fevzipaşa’da yıllardır aynı otomobili kullananların “sentetiğe geçersem kaçırır mı?” sorusunu sakince ele aldık.',
    ],
    keyPoints: [
      'Eski motor da kılavuzun dışına çıkılarak “iyileştirilmez”.',
      'Sentetik yağ sağlam contayı bozmaz, zaten zayıf contayı belli edebilir.',
      'Yağ türü değişince seviye ilk haftalarda sık ölçülür.',
      'Eski motorda yağ basınç lambası ciddiye alınır.',
      'Kısa aralıkla değişim, pahalı katkıdan yararlıdır.',
    ],
    sections: [
      section(
        'yag-turleri',
        'Yağ türleri arasındaki fark',
        table(
          'Mineral, yarı sentetik, tam sentetik',
          ['Tür', 'Güçlü yanı', 'Sınırı'],
          ['Mineral', 'Eski motorlara uygun, ucuz', 'Daha çabuk eskir'],
          ['Yarı sentetik', 'Fiyat ve koruma dengesi', 'Yeni normları karşılamayabilir'],
          ['Tam sentetik', 'Soğukta akış, yüksek ısıya dayanım', 'Daha pahalı'],
          ['Yüksek kilometre yağı', 'Conta yumuşatıcı katkılar', 'Mekanik aşınmayı gidermez'],
        ),
      ),
      section(
        'gecis',
        'Yağ türü değiştirirken',
        p('“Sentetik yağ eski motoru delik deşik eder” sözü abartılıdır. Olan şudur: Yıllarca biriken tortu bazı contaların açığını kapatır. Temizleyici katkısı güçlü yeni yağ bu tortuyu çözünce var olan zayıflık görünür hâle gelir.'),
        steps(
          ['Mevcut durumu yazın', 'Terleme, damla ve aylık eksilmeyi not edin.'],
          ['Kılavuzu doğrulayın', 'İzin verilen viskoziteleri listeleyin.'],
          ['Filtreyi de değiştirin', 'Çözülen kir ilk olarak filtrede birikir.'],
          ['İlk değişimi öne alın', 'Yeni yağı ilk seferde normal aralıktan önce boşaltmak iyi olur.'],
          ['Karşılaştırın', 'Eksilme arttıysa önceki türe dönmek ayıp değildir.'],
        ),
      ),
      section(
        'kalin-yag',
        'Kalın yağ koymak çözüm mü?',
        p('Kılavuz 10W-40 ile birlikte 15W-40 ya da 20W-50’ye de izin veriyorsa yazın bir üst seçenek düşünülebilir. İzin vermiyorsa kalın yağ, soğuk sabahta motorun üst kısmına geç ulaşır. Lambanın sönmesini geciktiren ve tıkırtıyı uzatan bir yağ, motoru korumuyor demektir.'),
        note('Yağ basınç lambası sıcakta, rölantide yanıp sönüyorsa yağı kalınlaştırıp devam etmeyin. Basınç ölçtürün; pompa ya da yatak sorunu olabilir.'),
      ),
      section(
        'emektar-bakim',
        'Emektar araç için sade bakım düzeni',
        list(
          'Az kilometre yapsanız da yılda bir yağ ve filtre.',
          'Ayda bir çubuk ölçümü, aynı düz yerde.',
          'Yağ kapağının altında krem renkli birikinti kontrolü.',
          'Kışa girmeden antifriz derecesinin ölçülmesi.',
          'Hortum ve kayışlarda çatlak aranması.',
        ),
        p('Eksilme miktarını ölçmek için [1.000 kilometrelik testi](/blog/cevatpasa-yag-degisimi), yerdeki izi tanımak için [yağ kaçağı rehberini](/blog/esenler-yag-degisimi) kullanın.'),
        p('Fevzipaşa’dan gelmeden önce aracın yılını, motorunu ve şu an kullandığınız yağı [bize söyleyin](/iletisim). Motor içi onarım gerekiyorsa bunu açıkça belirtir, motor ustasına yönlendiririz.'),
      ),
    ],
    faq: [
      { q: 'Mineral yağdan sentetiğe geçilir mi?', a: 'Kılavuz izin veriyorsa geçilebilir. İlk haftalarda seviyeyi ve kaçağı daha sık kontrol edin.' },
      { q: 'Eski yağın tamamı boşalmazsa karışması zararlı mı?', a: 'İçeride kalan az miktar sorun olmaz. Motor yağları birbirine karışacak şekilde üretilir.' },
      { q: 'Motor yıkama yaptırmalı mıyım?', a: 'Geçmişi bilinmeyen ve tortulu motorda çözülen parçalar süzgeci tıkayabilir. Sık aralıklı yağ değişimi daha güvenli bir temizliktir.' },
      { q: 'Yağ değişmezse eski motor alışmış olur mu?', a: 'Hayır. Eskiyen yağ koruyucu özelliğini kaybeder; “alıştı” sanılan motor yalnızca belirtiyi henüz göstermiyordur.' },
      { q: 'Eski araçta yağı kaç kilometrede değiştirmeliyim?', a: 'Kılavuzdaki aralığı üst sınır kabul edin. Mineral yağ kullanıyor ya da çoğunlukla kısa mesafe yapıyorsanız daha erken davranın; yılda bir değişim alt sınırınız olsun.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Aracınızın ebadı bulunmuyorsa dış çapı orijinale çok yakın bir eşdeğer ebat seçilebilir; yaygın kabul, farkın yüzde 2–3’ü aşmamasıdır. Dış çap, jant çapına iki yanak yüksekliğinin eklenmesiyle bulunur. Yük, hız ve ruhsata uygunluk ayrıca kontrol edilir.',
      'Fevzipaşa’da ebadı azalmış eski aracına sıfır lastik arayanlar bu hesabı telefon hesap makinesiyle yapabilir.',
    ],
    keyPoints: [
      'Çevre değişirse kilometre saati de farklı gösterir.',
      'Küçük fark bile dört lastikte aynı olmalıdır.',
      'Genişlik artınca çamurluk ve süspansiyon boşluğu azalır.',
      'Eşdeğer ebat, yük endeksini düşürme izni vermez.',
      'Onaylı ebat listesi, hesaptan önce gelir.',
    ],
    sections: [
      section(
        'hesap',
        'Dış çap nasıl hesaplanır?',
        steps(
          ['Yanak yüksekliğini bulun', 'Genişlik × profil: 195/65 için 195 × 0,65 = 126,75 mm.'],
          ['İkiyle çarpın', 'Üstte ve altta iki yanak vardır: 253,5 mm.'],
          ['Jantı milimetreye çevirin', '15 inç × 25,4 = 381 mm.'],
          ['Toplayın', '381 + 253,5 = 634,5 mm dış çap.'],
          ['Karşılaştırın', 'Yeni ebadın çapını eskiye bölüp yüzde farkı bulun.'],
        ),
      ),
      section(
        'ornek',
        '195/65 R15 için örnek karşılaştırma',
        table(
          'Aday ebatların dış çap farkı',
          ['Ebat', 'Dış çap', 'Fark'],
          ['195/65 R15', '634,5 mm', 'Orijinal'],
          ['205/60 R15', '627,0 mm', '−%1,2'],
          ['205/55 R16', '631,9 mm', '−%0,4'],
          ['215/55 R16', '642,9 mm', '+%1,3'],
          ['185/65 R15', '621,5 mm', '−%2,0'],
        ),
        p('Tablodaki farklar küçük olsa da hepsi her araca takılabilir demek değildir. 16 inç seçenekler yeni jant ister, 215 genişlik iç çamurluğa değebilir, 185’in yük endeksi düşük kalabilir. Tablo yalnızca nereden başlayacağınızı gösterir.'),
      ),
      section(
        'hiz-gostergesi',
        'Gösterge neden değişir?',
        p('Kilometre saati tekerleğin kaç tur attığını sayar. Lastik büyürse her turda daha uzun yol alınır ve gösterge gerçek hızdan düşük kalabilir. Bu, radar cezasından önce güvenlik meselesidir. Lastik küçülürse gösterge yüksek gösterir ve kilometre sayacı hızlı ilerler.'),
        note('Çapı büyütmek aracı biraz yükseltir ama çekişi düşürür ve ABS ile stabilite sisteminin ölçülerini etkileyebilir.'),
      ),
      section(
        'son-kontrol',
        'Almadan önce son kontrol',
        list(
          'Kılavuz ve kapı etiketindeki alternatif ebatlar.',
          'Yük endeksi ile hız sembolünün orijinale eşit ya da yüksek olması.',
          'Jant genişliğinin yeni lastiğe uygunluğu.',
          'Direksiyon sonuna kadar kırıkken ve araç yüklüyken sürtme olmaması.',
          'Muayene ve ruhsat açısından uygunluk.',
        ),
        p('Kodların anlamı için [205/55 R16 91V ne demek](/blog/kepez-sifir-lastik) yazısına, eski yazım biçimleri için [emektar araçta lastik değişimi](/blog/fevzipasa-lastik-degisimi) yazısına bakın.'),
        p('Hesabı bize bırakmak isterseniz Fevzipaşa’dan aracın modelini ve mevcut ebadı [yazın](/iletisim). Önce orijinal ebadı ararız; bulunmazsa eşdeğerini konuşuruz. Markalarımız [lastikler sayfasında](/lastikler).'),
      ),
    ],
    faq: [
      { q: 'Yüzde 3 farkı geçmezsem kesin takabilir miyim?', a: 'Hayır. Çap yalnızca ilk şarttır; genişlik, yük, jant ve aracın onaylı ebatları da uygun olmalıdır.' },
      { q: 'Ön ve arkaya farklı ebat takılır mı?', a: 'Yalnızca araç fabrikadan böyle tasarlandıysa. Aynı aksta farklı ebat hiçbir zaman olmaz.' },
      { q: 'Daha dar lastik yakıtı azaltır mı?', a: 'Bir miktar azaltabilir ama fren ve viraj tutunması da değişir. Onaylı en dar ebadın altına inmeyin.' },
      { q: 'Kilometre farkını nasıl anlarım?', a: 'Sabit hızda giderken navigasyonun gösterdiği hızla karşılaştırın. Göstergenin gerçeğin biraz üstünü göstermesi normaldir.' },
      { q: 'Dört lastiği eşdeğer ebada çevirince stepne ne olacak?', a: 'Stepnenin çevresi de yeni ebada yakın olmalıdır. Fark büyükse stepneyi yalnızca kısa mesafede ve düşük hızda kullanın, mümkünse çekiş aksına takmayın. Aynı jantta kalıyorsanız sökülen lastiklerden iyi durumda olan biri bir süre stepne görevini görebilir.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'Hiç takılmamış ama birkaç yıl beklemiş lastik, serin, karanlık ve kuru yerde saklandıysa kullanılabilir. Beş yaşını geçmişse dikkatle incelenmeli, on yaşına yaklaşmışsa hiç alınmamalıdır. “Sıfır ayarında” sözü yerine DOT tarihine bakın.',
      'Fevzipaşa’da evin deposundan, bodrumdan ya da eski dükkândan çıkan lastikleri değerlendirmek isteyenler için bir yol haritası hazırladık.',
    ],
    keyPoints: [
      'Lastik kullanılmasa da yaşlanır, yalnızca daha yavaş.',
      'Saklama yeri en az üretim tarihi kadar önemlidir.',
      'Nem, güneş, yağ ve elektrik motoru lastiğe zarar verir.',
      'Üst üste ezilmiş lastik janta zor oturur.',
      'Eski üretim, fiyata açıkça yansımalıdır.',
    ],
    sections: [
      section(
        'uc-kavram',
        'Üç kavramı ayıralım',
        table(
          'Satıcının sözü ve gerçek anlamı',
          ['İfade', 'Ne demek?', 'Sorulacak soru'],
          ['Eski üretim sıfır', 'Hiç takılmamış, yaşlı', 'DOT tarihi ve saklama yeri?'],
          ['İkinci el', 'Kullanılmış', 'Diş, yaş, tamir?'],
          ['Sökme ya da çıkma', 'Araçtan alınmış', 'Hangi araçtan, neden?'],
          ['Teşhir ürünü', 'Vitrinde durmuş', 'Güneş aldı mı?'],
        ),
      ),
      section(
        'depo-izi',
        'Lastik depoda nasıl yıpranır?',
        p('Güneş gören yanak solar ve çatlar. Nemli bodrumda topuktaki teller paslanabilir. Elektrik motoru ve kaynak makinesi yakınında oluşan ozon, kauçuğu hızla sertleştirir. Yıllarca yüksek bir istifin altında kalan lastik ise ovalleşir, topukları birbirine yaklaşır.'),
        list(
          'Yanağın iki yüzü arasında renk farkı var mı?',
          'Topuklar normal açıklıkta mı, birbirine yapışmış mı?',
          'Yüzeyde yağ, boya ya da çözücü lekesi var mı?',
          'İçinde su birikmiş ya da küf oluşmuş mu?',
        ),
      ),
      section(
        'karar',
        'Adım adım değerlendirme',
        steps(
          ['Tarihi okuyun', 'Dört haneli kodun son ikisi yılı verir.'],
          ['Bükün', 'Yanağı elinizle esnetin; çatlak açılıyorsa bırakın.'],
          ['Tırnağınızla bastırın', 'Sırt hamuru hafifçe esnemeli, cam gibi olmamalı.'],
          ['Düz zemine koyun', 'Kendi başına düzgün durmayan lastik şekil kaybetmiştir.'],
          ['Balansta görün', 'Fazla ağırlık istiyorsa kalıcı şekil bozukluğu vardır.'],
        ),
        note('Hobi aracı ya da klasik için saklanmış orijinal lastik koleksiyon değeri taşıyabilir. Yola çıkacak araca bu gözle bakılmaz.'),
      ),
      section(
        'evde-saklama',
        'Kendi lastiğinizi saklarken',
        p('Jantlı lastikleri asın ya da üst üste koyun, jantsız olanları dik dizip ayda bir çevirin. Temizleyip kurutun, koyu renkli bir örtüyle ışığı kesin. Kazan dairesi ve elektrik panosunun yanını kullanmayın.'),
        p('Mevsimlik takımlar için işaretleme yöntemini [sökülen takımın saklanması](/blog/kepez-lastik-degisimi) bölümünde bulabilirsiniz. Kullanılmış lastikte ise [yaş ve diş tablosu](/blog/cevatpasa-ikinci-el-lastik) daha uygun bir başlangıçtır.'),
        p('Depodan çıkan lastiğinizi taktırmak istiyorsanız Fevzipaşa’dan gelmeden önce DOT kodunun ve yanağın fotoğrafını [gönderin](/iletisim). Güvenli bulmadığımız lastiği takmanızı önermeyiz. İkinci el stoğumuz da ebada göre değişir; ölçünüzü ve adedi ekleyin.'),
      ),
    ],
    faq: [
      { q: 'Üç yıl depoda kalmış sıfır lastik alınır mı?', a: 'İyi koşullarda saklandıysa genellikle kullanılabilir. Yeni üretimle aynı fiyattan almanız gerekmez.' },
      { q: 'Lastiğin ömrü üretimden mi, takıldığı günden mi başlar?', a: 'Aşınma takıldığı gün başlar, yaşlanma üretim gününden. İki tarihi de not edin.' },
      { q: 'Vitrinde duran lastik zarar görür mü?', a: 'Doğrudan güneş alıyorsa zamanla evet. Yanakta solma ve ince çatlak olup olmadığına bakın.' },
      { q: 'Uzun beklemiş lastik takılınca neden titrer?', a: 'Şekli bozulmuş olabilir. Isındıktan sonra da geçmiyorsa balansta salgısı kontrol edilir.' },
      { q: 'Aynı depodan çıkan dört lastiği birlikte almalı mıyım?', a: 'Önce dördünün de tarihini okuyun; aynı rafta duran lastikler farklı yıllardan olabilir. Aynı aksa takılacak ikilinin tarihi, deseni ve sertliği birbirine yakın olmalıdır. İçlerinden biri çatlaksa diğerlerini daha da dikkatli inceleyin, çünkü aynı koşullarda beklemişlerdir.' },
    ],
  },
};
