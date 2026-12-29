// Barbaros yazıları. Ortak bakış: dükkânın bulunduğu mahalle (Barbaros Sanayi Sitesi), yakınlık, işlemi yerinde izleme.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const BARBAROS: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'İyi bir lastik montajı, jantın temizlenmesi, sibobun kontrolü, doğru yönde takma, balans ve bijonların tork anahtarıyla sıkılması demektir. Bu adımlardan biri atlanırsa yeni lastik bile titrer, hava kaçırır ya da düzensiz aşınır.',
      'Dükkânımız Barbaros Sanayi Sitesi’nde. Mahalleden gelip işlemi yanımızda izleyenler için hangi adımda neye bakılacağını yazdık.',
    ],
    keyPoints: [
      'Eski lastik söküldüğünde jantın iç kenarı temizlenmelidir.',
      'Yanaktaki “outside” yazısı dışarı, dönüş oku ileri bakar.',
      'Balans ayarı lastik değişimi hizmetimize dahildir.',
      'Bijonlar yıldız sırasıyla ve aracın değerine göre sıkılır.',
      'İlk 50–100 kilometreden sonra bijon sıkılığı yeniden kontrol edilir.',
    ],
    sections: [
      section(
        'yedi-adim',
        'Montajın 7 adımı ve sizin bakacağınız yer',
        steps(
          ['Ölçü kontrolü', 'Yeni lastiğin ebadı, yük ve hız kodu aracın etiketiyle karşılaştırılır. Lastik janta takılmadan önce siz de okuyun.'],
          ['Söküm', 'Makinenin ayağı janta sürtmemeli. Alaşım jantınızda eski çizik varsa işlem başlamadan gösterin.'],
          ['Jant temizliği', 'Lastiğin oturduğu kenardaki pas ve kauçuk kalıntısı alınır. Kirli kenar yavaş hava kaçağı yapar.'],
          ['Sibop', 'Kauçuk sibop ucuz bir parçadır; lastik sökülmüşken yenilemek mantıklıdır.'],
          ['Yön ve taraf', 'Oklu lastikte ok ileri dönüşü, asimetrik lastikte “outside” dış yüzü gösterir.'],
          ['Balans', 'Makine sıfırı gösterene kadar ağırlık eklenir, ardından tekerlek yeniden döndürülür.'],
          ['Sıkma', 'Araç yere indikten sonra son sıkma tork anahtarıyla yapılır.'],
        ),
      ),
      section(
        'tork',
        'Bijon sıkmak neden göz kararı olmaz?',
        p('Az sıkılan bijon yolda gevşer. Fazla sıkılan bijon ise saplamayı uzatır, jant yuvasını ezer ve yolda kaldığınızda elle sökülmez. Her aracın değeri farklıdır; pek çok binek otomobilde 100–130 Nm aralığındadır, kesin sayı kullanım kılavuzunda yazar.'),
        p('Havalı tabanca bijonu hızlıca yerine getirmek için kullanılabilir, son sıkma değerini belirlemek için uygun değildir. Tork anahtarının “tık” sesini duymak istemeniz son derece doğaldır.'),
      ),
      section(
        'yanlis-montaj',
        'Hatalı montajı ele veren belirtiler',
        table(
          'Belirtiye göre olası neden',
          ['Belirti', 'Olası neden', 'Ne yapılır?'],
          ['80–110 km/s arası direksiyon titremesi', 'Balans', 'Ön tekerlekler yeniden dengelenir'],
          ['Bir gecede hava kaybı', 'Kirli jant kenarı ya da sibop', 'Köpüklü suyla kaçak aranır'],
          ['Düşük hızda yalpalama', 'Topuk tam oturmamış', 'Lastik söndürülüp yeniden oturtulur'],
          ['Yağmurda beklenmedik kayma', 'Yön oku ters', 'Lastik doğru yönde takılır'],
        ),
        p('Bu belirtilerin çoğu ilk gün ortaya çıkar. Aynı gün geri dönmek, aşınma başladıktan sonra dönmekten çok daha kolaydır.'),
      ),
      section(
        'barbarostan-gelenler',
        'Yakın olmanın avantajını kullanın',
        p('Barbaros’ta oturan ya da çalışan biri için ikinci kontrol birkaç dakikalık iştir. Lastik değişiminden sonra birkaç gün aracı normal kullanın, ardından bijon sıkılığına ve soğuk lastik basıncına baktırmak için uğrayın.'),
        p('Yeni lastikle ilk günlerde nasıl sürüleceğini [sıfır lastikte ilk 500 kilometre](/blog/barbaros-sifir-lastik) yazımızda anlattık. Titreme sürüyorsa [rot ile balans farkına](/blog/namik-kemal-lastik-degisimi) bakın. Ebadınız elimizde mi öğrenmek için [arayın](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Lastik değişirken başında bekleyebilir miyim?', a: 'Güvenlik için makine ve lift alanının dışında durarak izleyebilirsiniz. Merak ettiğiniz adımı ustaya sorun.' },
      { q: 'Sibop her lastik değişiminde yenilenir mi?', a: 'Kauçuk siboplarda yenilemek iyi bir alışkanlıktır. Basınç sensörlü siboplarda genellikle conta ve iğne değişir, sensör sağlamsa kalır.' },
      { q: 'Balans kurşunu düşerse ne olur?', a: 'Belirli bir hızda titreme başlar. Lastiğe zarar vermeden önce balansın yeniden yapılması gerekir.' },
      { q: 'Dükkânınız tam olarak nerede?', a: 'Barbaros Sanayi Sitesi, Reşat Tabak Caddesi, Yosun Sokak No:17. Pazartesi–cumartesi 08:30–19:00 arası açığız.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Run-flat lastik, havası indikten sonra kullanılmadıysa ve delik sırtta küçükse bazı üreticilerin izniyle tamir edilebilir. Havasız kilometre yaptıysa tamir önerilmez, çünkü destekli yanağın içindeki hasar dışarıdan görünmez.',
      'Barbaros’tan dükkânımıza bu lastiklerle gelen sürücülerin ilk sorusu “tamir olur mu?” oluyor. Yanıt, lastik patladıktan sonra ne yaptığınıza bağlıdır.',
    ],
    keyPoints: [
      'Run-flat lastiği yanağındaki işaretten tanırsınız: RFT, ROF, SSR, ZP gibi.',
      'Havasız gidiş sınırı çoğu üründe 80 km mesafe ve 80 km/s hızdır.',
      'Basınç uyarısını gördüğünüz kilometreyi not edin; tamir kararının anahtarı odur.',
      'Üretici tamire izin vermiyorsa küçük delikte bile değişim gerekir.',
      'Bu lastikler yalnızca basınç uyarı sistemi olan araçta kullanılmalıdır.',
    ],
    sections: [
      section(
        'nasil-calisir',
        'Run-flat lastik nasıl çalışır?',
        p('Normal lastikte aracı hava taşır. Run-flat lastiğin yanağı ise kalın ve serttir; hava boşaldığında aracı kısa süre bu yanak taşır. Böylece tehlikeli bir noktada durmadan güvenli bir yere ulaşırsınız.'),
        p('Bunun bir bedeli vardır. Yanak yük altında ezilip açıldıkça ısınır ve iç yapısı yıpranır. Dışarıdan tertemiz duran bir lastiğin içi toz hâline gelmiş olabilir.'),
      ),
      section(
        'karar-tablosu',
        'Tamir mi, değişim mi?',
        table(
          'Run-flat lastikte karar',
          ['Durum', 'Olası karar'],
          ['Çivi battı, hava hiç inmedi', 'İçine bakılır, üretici izin veriyorsa tamir'],
          ['Uyarı yandı, hemen durdunuz', 'İç yüzey temizse değerlendirilir'],
          ['Uyarıyla kilometrelerce gidildi', 'Değişim'],
          ['Yanakta delik, kesik ya da şişlik', 'Değişim'],
          ['Ne kadar gidildiği bilinmiyor', 'Değişim daha güvenlidir'],
        ),
        note('Lastiğin içi görülmeden verilen “tamir olur” sözü tahmindir. Karar ancak lastik janttan ayrıldıktan sonra netleşir.'),
      ),
      section(
        'uyari-yandi',
        'Basınç uyarısı yandığında',
        steps(
          ['Hızı düşürün', 'Sert manevra yapmadan 80 km/s’nin altına inin.'],
          ['Kilometreyi okuyun', 'Uyarının yandığı değeri aklınızda tutun ya da güvenle durunca yazın.'],
          ['Uygun yerde bakın', 'Dört lastiği gözle ve mümkünse basınç ölçerle kontrol edin.'],
          ['En kısa yolu seçin', 'Eve uğrayıp yarın bakmak yerine doğrudan servise gelin.'],
        ),
        p('Run-flat dikkat çekici biçimde sönmez. Bu nedenle “dolu görünüyor” diyerek uyarıyı silmek, tamir edilebilecek lastiği kaybetmenin en kısa yoludur.'),
      ),
      section(
        'normal-lastige-gecis',
        'Run-flat yerine normal lastik takılır mı?',
        p('Aynı ebat, yük ve hız değerinde normal lastik birçok araca takılabilir, ancak önce kullanım kılavuzuna bakın. Bu araçlarda çoğu zaman stepne yeri yoktur; geçiş yaparsanız bagajda tamir kiti ve kompresör bulundurmanız gerekir. İki tipi aynı araçta karıştırmayın, sürüş dengesi bozulur.'),
        p('Barbaros çevresindeyseniz dükkâna ulaşmadan önce [patlak lastikle kısa mesafe gitmek](/blog/barbaros-yol-yardim) yazısına bir göz atın. Normal lastikte hasar değerlendirmesi için [inik lastikle gidildiğinde ne olur](/blog/namik-kemal-lastik-tamiri) yazısı yol gösterir. Değişim gerekiyorsa [lastik markalarımıza](/lastikler) bakabilirsiniz.'),
      ),
    ],
    faq: [
      { q: 'Lastiğimin run-flat olduğunu nasıl anlarım?', a: 'Yanakta RFT, ROF, SSR, ZP, RSC ya da “run flat” yazısı arayın. Emin değilseniz yanağın fotoğrafını WhatsApp’tan gönderin.' },
      { q: 'Run-flat lastikle otoyola devam edilir mi?', a: 'Hava indiyse hayır. Hız ve mesafe sınırı yalnızca en yakın güvenli noktaya ulaşmanız içindir.' },
      { q: 'Tek run-flat lastik değiştirebilir miyim?', a: 'Aynı akstaki diğer lastik yeterince yeniyse ve aynı model bulunuyorsa mümkün olabilir. Diş farkı fazlaysa iki lastik değişir.' },
      { q: 'Run-flat lastik daha mı sert olur?', a: 'Destekli yanak nedeniyle çoğu araçta kasisler biraz daha fazla hissedilir. Yeni modellerde bu fark azalmıştır.' },
      { q: 'Run-flat lastik söküp takmak farklı mı?', a: 'Yanağı sert olduğu için uygun makine ve dikkat ister. Yanlış zorlanan topuk zarar görebilir, bu yüzden gelmeden önce lastiğin tipini söyleyin.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Patlak lastikle dükkâna kadar gitmek, mesafe birkaç yüz metre bile olsa lastiği ve jantı kaybettirebilir. Hava azalmış ama tamamen boşalmamışsa şişirip yavaşça gelebilirsiniz; lastik yere yapışmışsa aracı hareket ettirmeyin.',
      'Barbaros’ta sanayi sitesine yakın olmak “şuraya kadar giderim” dedirtir. Ne zaman gidilir, ne zaman aranır, ayrı ayrı yazdık.',
    ],
    keyPoints: [
      'Yere oturmuş lastikle sürmek jantı da bozar.',
      'Şişince havayı birkaç dakika tutan lastikle kısa ve yavaş yol alınabilir.',
      'Yanak yırtığı, kopuk parça ya da jant sesi varsa tek seçenek yol yardımdır.',
      'Stepne varsa takmak, inik lastikle gelmekten ucuzdur.',
      'Yol yardım hattımıza her zaman ulaşabilirsiniz.',
    ],
    sections: [
      section(
        'bir-bakista',
        'Lastiğin durumuna göre karar',
        table(
          'Gelmeli mi, aramalı mı?',
          ['Gördüğünüz', 'Gidilir mi?', 'Öneri'],
          ['Biraz inik, yanak düz', 'Evet, şişirip', 'Doğrudan servise gelin'],
          ['Belirgin inik, yanak bombeli', 'Şişirmeden hayır', 'Hava basın, 5 dakika bekleyip yeniden ölçün'],
          ['Yere yapışmış', 'Hayır', 'Stepne ya da yol yardım'],
          ['Yanakta yırtık', 'Hayır', 'Yol yardım'],
          ['Jant yere değiyor', 'Hayır', 'Aracı oynatmadan arayın'],
        ),
      ),
      section(
        'ne-kaybedersiniz',
        'Birkaç yüz metrede ne olur?',
        p('Havası boşalan lastikte yanak, jant ile asfalt arasında katlanır. Her turda iç yüzeyi soyulur. Sırttaki küçük bir çivi deliği tamir edilebilecekken bu katlanma yüzünden lastik kullanılamaz hâle gelir.'),
        p('Sonra sıra janta gelir. Kenarı ezilen jant yeni lastikte de hava kaçırır. Kısa yolun faturası böylece bir tamirden bir lastiğe, oradan da bir janta çıkar. Üstelik direksiyon sertleşir ve fren mesafesi uzar; mesele yalnızca para değildir.'),
      ),
      section(
        'sisirip-gelme',
        'Şişirip gelmeye karar verdiyseniz',
        steps(
          ['Lastiğe bakın', 'Yanakta kesik, şişlik ya da kopuk varsa bu seçeneği bırakın.'],
          ['Etiketteki değere şişirin', 'Sürücü kapısının iç tarafındaki basınç etiketi esas alınır.'],
          ['Bekleyip ölçün', 'Beş dakikada belirgin düşüş varsa yola çıkmayın.'],
          ['Sakin güzergâh seçin', 'Hızı 40–50 km/s’nin altında tutun, dörtlüleri gerektiğinde kullanın.'],
          ['Kompresörü yanınızda tutun', 'Araç bir yana çekerse durup yeniden ölçün.'],
        ),
        note('Isınmış ve çok inik kalmış bir lastiği şişirirken yanağın karşısında durmayın, yan tarafa geçin.'),
      ),
      section(
        'aradiginizda',
        'Aradığınızda işi hızlandıran bilgiler',
        list(
          'WhatsApp konumu ve bulunduğunuz sokağın adı.',
          'Aracın marka ve modeli ile lastiğin ebadı.',
          'Hangi tekerleğin indiği, stepnenin olup olmadığı.',
          'Lastiğin tek bir fotoğrafı; yanak görünsün.',
        ),
        p('Barbaros içinden arıyorsanız site, sokak ve kapı numarası çoğu zaman yeterlidir. Ayrıntılar [yol yardım sayfamızda](/yol-yardim). Bijon açılmıyor ya da kriko kayıyorsa zorlamayın. Lastiği sabah inik bulduysanız [apartman önünde inik lastik](/blog/cevatpasa-yol-yardim) yazısı daha uygundur.'),
      ),
    ],
    faq: [
      { q: 'İnik lastikle en fazla kaç metre gidebilirim?', a: 'Tamamen inmiş lastik için güvenli bir mesafe yoktur. Yalnızca tehlikeli noktadan birkaç metre uzaklaşmak için oynatın.' },
      { q: 'Dükkâna çok yakınım, yine de arayayım mı?', a: 'Evet. Telefonda lastiğin durumunu anlatın; gelebilir misiniz yoksa beklemeniz mi gerekir birlikte karar veririz.' },
      { q: 'Lastiği söküp kendim getirebilir miyim?', a: 'Getirebilirsiniz. Aracı sehpaya alın, yalnızca krikoda bırakmayın ve kimse altına girmesin.' },
      { q: 'Dükkân kapalıyken yolda kalırsam?', a: 'Dükkân pazar günü kapalıdır, ancak yol yardım hattımıza her zaman ulaşabilirsiniz.' },
      { q: 'Lastik tamamen inik ama yolun ortasındayım, ne yapayım?', a: 'Önce güvenlik gelir. Dörtlüleri yakıp aracı yürüme hızında, en yakın kenara kadar götürün; gerekiyorsa lastiği feda edin. Trafikten çıktıktan sonra bir daha oynatmayın. Lastiğin üzerinde kaç metre gittiğinizi de bize söyleyin, tamir kararını etkiler.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Yağ değişiminde eski yağ boşaltılır, yağ filtresi ve gerekiyorsa karter tapasının pulu yenilenir, doğru miktarda yeni yağ konur ve seviye çubuktan doğrulanır. Aynı ziyarette hava ve polen filtresine bakmak akıllıcadır.',
      'Barbaros Sanayi Sitesi’ndeki dükkânımıza gelen sürücülere işlemi baştan sona anlattık; böylece ne istediğinizi bilerek gelirsiniz.',
    ],
    keyPoints: [
      'Motor ılıkken boşalan yağ kiri daha iyi taşır.',
      'Yağ filtresi yağla birlikte değişir.',
      'Miktar, kılavuzdaki litre değeri ve çubuk birlikte kullanılarak belirlenir.',
      'Hava filtresi motoru, polen filtresi sizi korur.',
      'Çıkışta kilometreyi yazmak bir sonraki bakımı kolaylaştırır.',
    ],
    sections: [
      section(
        'adimlar',
        'Yağ değişimi adım adım',
        steps(
          ['Yağın belirlenmesi', 'Motor kodu ve kılavuzdaki norma göre yağ seçilir.'],
          ['Isıtma', 'Motor kısa süre çalıştırılır; yağ akıcı olur ama yakıcı sıcaklığa gelmez.'],
          ['Boşaltma', 'Karter tapası açılır, yağın süzülmesi için beklenir.'],
          ['Filtre', 'Yeni filtrenin contası hafifçe yağlanır, eski contanın yerinde kalmadığı görülür.'],
          ['Tapa', 'Pul kontrol edilir ya da yenilenir, tapa doğru değerde sıkılır.'],
          ['Doldurma', 'Yağ biraz eksik konur, motor çalıştırılıp durdurulduktan sonra çubukla tamamlanır.'],
          ['Son bakış', 'Altta damlama olup olmadığına bakılır, bakım göstergesi sıfırlanır.'],
        ),
      ),
      section(
        'filtreler',
        'Dört filtre, dört ayrı iş',
        table(
          'Filtreler ne işe yarar?',
          ['Filtre', 'Görevi', 'Kirlendiğinde'],
          ['Yağ', 'Yağdaki talaş ve kurumu tutar', 'Yağ süzülmeden dolaşabilir'],
          ['Hava', 'Motora giren tozu tutar', 'Çekiş azalır, tüketim artabilir'],
          ['Polen', 'Kabin havasını süzer', 'Cam buğulanır, koku gelir'],
          ['Yakıt', 'Yakıttaki kiri tutar', 'Tekleme, zor çalışma'],
        ),
        p('Hepsini her seferinde değiştirmek gerekmez. Yağ filtresi her bakımda, diğerleri kılavuzdaki aralığa ve filtrenin gözle görülen durumuna göre değişir. Tozlu yolda çalışan araçta hava filtresi daha erken dolar.'),
      ),
      section(
        'fazla-yag',
        'Fazla yağ koymak neden zararlı?',
        p('Eksik yağ kadar fazla yağ da sorundur. Seviye üst çizgiyi belirgin biçimde geçerse dönen krank mili yağı çırpar ve köpürtür. Köpüklü yağ yatakları iyi yağlayamaz, basınç yükselir ve contalardan kaçak başlayabilir.'),
        p('Kılavuzdaki litre değeri filtre dâhil toplam kapasitedir. İçeride her zaman bir miktar eski yağ kaldığından son sözü yağ çubuğu söyler.'),
      ),
      section(
        'gelmeden',
        'Gelmeden önce ne hazırlamalı?',
        list(
          'Ruhsattaki marka, model, yıl ve motor bilgisi.',
          'Son bakımın tarihi ve kilometresi.',
          'Fark ettiğiniz ses, koku ya da yerdeki damla.',
        ),
        p('Bilgileri [telefon ya da WhatsApp’tan](/iletisim) iletin, uygun yağı ve saati konuşalım. Çubukta seviye sürekli düşüyorsa [motor neden yağ eksiltir](/blog/cevatpasa-yag-degisimi) yazısını, park yerinde leke görüyorsanız [yağ kaçağı rehberini](/blog/esenler-yag-degisimi) okuyun.'),
      ),
    ],
    faq: [
      { q: 'Yağ değişimi ne kadar sürer?', a: 'Aracın yapısına ve o anki yoğunluğa göre değişir. Koruma sacı olan araçlarda biraz uzar. Gelmeden arayıp sorun.' },
      { q: 'Karter tapasının pulu her seferinde değişmeli mi?', a: 'Birçok üretici tek kullanımlık pul önerir. Ucuz bir parçadır ve yenilemek damlamayı önler.' },
      { q: 'Üstten vakumla yağ değiştirmek kötü mü?', a: 'Bazı motorlar buna uygundur, bazılarında dipte yağ kalır. Üreticinin önerdiği yöntem tercih edilmelidir.' },
      { q: 'Eski yağ ne yapılıyor?', a: 'Atık yağ tehlikeli atıktır; toprağa ya da gidere dökülmez. Evde değişim yapıyorsanız yetkili toplama noktasına verin.' },
      { q: 'Değişimden sonra ilk gün neye bakmalıyım?', a: 'Park ettiğiniz yere ertesi sabah bir göz atın; damla varsa tapa ya da filtre contası kontrol edilmelidir. Motor soğukken çubuktan seviyeyi bir kez de siz ölçün. Fişi saklayın, yağın adını ve kilometreyi telefonunuza not edin. Yanan bir uyarı lambası varsa sürmeye devam etmeyip arayın.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Sıfır lastik takıldıktan sonraki ilk 300–500 kilometreyi sakin geçirin: ani fren, sert viraj ve yüksek hızdan kaçının. Bu süre lastiğin yüzeyindeki kaygan tabakanın gitmesi ve sırt bloklarının yola alışması içindir.',
      'Yeni lastiğini dükkânımızda taktırıp Barbaros’tan yola çıkan sürücülere anlattıklarımızı burada topladık.',
    ],
    keyPoints: [
      'Yeni lastiğin yüzeyinde üretimden kalan ince bir tabaka bulunabilir.',
      'Eski ve yeni lastik arasındaki his farkı ilk günlerde normaldir.',
      'Basıncı ilk hafta içinde lastik soğukken yeniden ölçün.',
      'Bijonları 50–100 kilometre sonra kontrol ettirin.',
      'Titreme alışma belirtisi değildir, kontrol gerektirir.',
    ],
    sections: [
      section(
        'neden-alisma',
        'Yeni lastik neden ilk gün tam tutunmaz?',
        p('Lastik kalıptan kolay çıksın diye üretimde ayırıcı madde kullanılır. Bunun izi sırtın yüzeyinde kalabilir ve ıslak zeminde ilk kilometrelerde fark edilir. Normal sürüşle yüzey hafifçe aşınır ve hamurun asıl tutunan kısmı açığa çıkar.'),
        p('Bir de yükseklik farkı var. Bitmiş lastikte sırt blokları kısa ve serttir, yenide uzun ve daha esnektir. Direksiyon ilk günlerde biraz daha yumuşak gelebilir. Eskisinden çok farklı bir lastik seçtiyseniz frene ne kadar basacağınızı da yeniden öğrenirsiniz.'),
      ),
      section(
        'ilk-500',
        'İlk 500 kilometre planı',
        table(
          'Yeni lastikle ilk dönem',
          ['Kilometre', 'Nasıl sürmeli?', 'Ne kontrol edilmeli?'],
          ['0–50', 'Takip mesafesini uzatın', 'Titreme, çekme, ses'],
          ['50–100', 'Yumuşak hızlanma', 'Bijon sıkılığı'],
          ['100–300', 'Islak zeminde ekstra dikkat', 'Soğuk basınç'],
          ['300–500', 'Kademeli olarak normale dönün', 'Yanak ve sırtta yabancı cisim'],
        ),
        note('Yeni lastikle ilk gün uzun yola çıkmanız gerekiyorsa hızınızı düşük tutun ve ilk molada basınçla bijonlara bakın.'),
      ),
      section(
        'normal-mi',
        'Hangisi normal, hangisi değil?',
        list(
          '**Normal:** Sırttaki ince kauçuk tüyler. Kendiliğinden dökülür, kesmeniz gerekmez.',
          '**Normal:** Yanaktaki renkli noktalar ve sırttaki renkli çizgiler; üretim ve montaj işaretleridir.',
          '**Normal:** Hafif kauçuk kokusu.',
          '**Kontrol gerekir:** Belirli bir hızda direksiyonda ya da koltukta titreme.',
          '**Kontrol gerekir:** Araç düz yolda bir tarafa gidiyorsa.',
          '**Hemen bakılmalı:** Yanakta kabarcık ya da günlük hava kaybı.',
        ),
      ),
      section(
        'uyari-sistemi',
        'Basınç uyarı sistemini sıfırlamayı unutmayın',
        p('Bazı araçlar lastiğin dönüş hızını karşılaştırarak düşük basıncı anlar. Lastik değişince sistemin yeni çevreyi öğrenmesi gerekir. Menüden ya da düğmeden sıfırlama yapılmazsa uyarı boş yere yanabilir ya da gerçek bir kaybı geç gösterebilir. Yol [basınç uyarı ışığı yazımızda](/blog/cevatpasa-lastik-tamiri) anlatılıyor.'),
        p('Barbaros’taysanız ilk haftanın sonunda uğrayıp basınç ve bijon kontrolünü isteyin. Yeni takımın uzun dayanması için [lastik ömrünü uzatma](/blog/namik-kemal-sifir-lastik) önerilerine, henüz seçim aşamasındaysanız [lastik kataloğumuza](/lastikler) bakın.'),
      ),
    ],
    faq: [
      { q: 'Yeni lastikle hemen uzun yola çıkılır mı?', a: 'Mümkünse birkaç gün şehir içinde kullanın. Zorunluysa hızı düşük, takip mesafesini uzun tutun.' },
      { q: 'Yeni lastik neden daha çok ses yapıyor?', a: 'Farklı desen farklı ses çıkarır ve derin dişler başta duyulabilir. Ses giderek artıyorsa kontrol ettirin.' },
      { q: 'Lastiğin üzerindeki sarı ve kırmızı nokta nedir?', a: 'Lastiğin hafif ya da sert noktasını gösteren montaj işaretleridir. Balans yapıldıysa sürüşünüzü etkilemez.' },
      { q: 'Yeni lastiğe parlatıcı sürebilir miyim?', a: 'Sırta asla sürmeyin, kaydırır. Yanakta da petrol türevi olmayan bir ürün seçin.' },
      { q: 'Yalnızca iki lastik yenilendiyse alışma süresi yine gerekir mi?', a: 'Evet. Üstelik eski ve yeni lastiğin tutunması ilk günlerde farklı olacağı için araç alıştığınızdan biraz değişik davranabilir. Islak virajlara daha yavaş girin. Birkaç yüz kilometre sonra fark azalır; azalmıyorsa basınçları ve lastiklerin hangi aksa takıldığını kontrol ettirin.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'Araçtan sökülen lastik üç yoldan birine gider: dişi ve yaşı uygunsa kullanılmaya devam eder, tek kalmışsa stepne olur, sınırı aşmışsa geri dönüşüme verilir. Hangisi olduğunu diş derinliği, üretim tarihi ve yanağın durumu belirler.',
      'Barbaros’ta sanayi sitesinde lastiğini değiştiren sürücüler çoğu zaman “eskileri ne yapayım?” diye soruyor. Karar vermenin kolay bir yolu var.',
    ],
    keyPoints: [
      'Yalnızca bir çizik yüzünden sağlam lastiği atmayın.',
      '3 mm altındaki lastiğin yeniden takılması çoğu zaman montaja değmez.',
      'Eşi olmayan tek lastik en çok stepne olarak işe yarar.',
      'Ömrünü bitirmiş lastik çöpe ya da araziye bırakılmaz.',
      'Hasarlı lastiği başkasına satmak kazaya ortak olmaktır.',
    ],
    sections: [
      section(
        'siniflandirma',
        'Sökülen lastiği sınıflandırın',
        table(
          'Lastiğin durumu ve gideceği yer',
          ['Diş', 'Yaş ve gövde', 'Uygun yol'],
          ['5 mm üstü', '5 yaş altı, hasarsız', 'Kullanım ya da ikinci el'],
          ['3–5 mm', 'Hasarsız', 'Kısa süreli kullanım ya da stepne'],
          ['3 mm altı', 'Fark etmez', 'Geri dönüşüm'],
          ['Fark etmez', 'Şişlik, tel görünümü, yanak kesiği', 'Geri dönüşüm'],
          ['Fark etmez', '10 yaş ve üstü', 'Geri dönüşüm'],
        ),
      ),
      section(
        'stepne-yapmak',
        'Eski lastikten stepne yapmak',
        p('Stepneniz ince tipte değilse ve ebat aynıysa sökülen lastiklerden en iyi durumda olanı stepneye ayırabilirsiniz. Eski stepnenin üretim tarihine de bakın; hiç yere değmemiş olsa bile on yaşında olabilir.'),
        list(
          'En derin dişli ve yanağı en temiz olanı seçin.',
          'Basıncı normal değerin biraz üstünde tutun, çünkü bagajda aylarca kontrol edilmez.',
          'Üzerine takıldığı tarihi yazın.',
          'Yılda en az iki kez havasını ölçün.',
        ),
      ),
      section(
        'satacaksaniz',
        'Satmayı ya da vermeyi düşünüyorsanız',
        p('Alıcıya üretim tarihini, diş derinliğini ve varsa tamirin yerini açıkça söyleyin. Lastiği parlatıp çatlağı gizlemek yerine olduğu gibi gösterin. Dört lastiğin birlikte satılması, tek tek satılmasından hem kolay hem de alan için güvenlidir.'),
        p('Dükkânda sökülen lastiklerinizin değerlendirilip değerlendirilemeyeceğini önceden sorun. Lastiğin durumunu görmeden söz vermemiz doğru olmaz.'),
      ),
      section(
        'geri-donusum',
        'Ömrü biten lastik nereye gider?',
        p('Doğaya bırakılan lastik yüzyıllar boyunca kaybolmaz, içinde su birikip sinek üretir ve yakıldığında zehirli duman çıkarır. Toplanan lastikler ise granül hâline getirilip spor zemini gibi ürünlerde ya da enerji tesislerinde kullanılır.'),
        note('Eski lastiği bahçede saksı ya da çit yapmak için saklıyorsanız içinde su birikmeyecek şekilde delin.'),
        p('Değişim için Barbaros’a gelirken eski lastikleri ne yapmak istediğinizi [baştan söyleyin](/iletisim). İkinci el almak istiyorsanız önce [üretim tarihi rehberine](/blog/cevatpasa-ikinci-el-lastik), sonra [8 maddelik kontrol listesine](/blog/kepez-ikinci-el-lastik) bakın.'),
      ),
    ],
    faq: [
      { q: 'Eski lastiklerimi dükkânda bırakabilir miyim?', a: 'Değişim için geldiğinizde sorun. Yanınızda götürmek istiyorsanız bagajı önceden boşaltın.' },
      { q: 'İki lastiğim sağlam, ikisi bitik. Hepsini mi atmalıyım?', a: 'Hayır. Sağlam ikili bir aksta kullanılmaya devam edebilir ya da biri stepneye ayrılabilir.' },
      { q: 'Dişi derin ama on yaşında olan lastik işe yarar mı?', a: 'Hayır, stepne olarak bile önerilmez. Hamuru sertleşmiştir, ıslakta tutunmaz.' },
      { q: 'İkinci el lastik satıyor musunuz?', a: 'Stok ebada göre değişir. Ölçünüzü ve adedi yazın, elimizde uygun lastik olup olmadığına bakalım.' },
      { q: 'Eski lastiği evde ne kadar saklayabilirim?', a: 'Yeniden kullanmayı düşünüyorsanız serin, karanlık ve kuru yerde saklayın, takmadan önce yaşına bakın. “Belki lazım olur” diye yıllarca bekletilen lastik hem yer kaplar hem de kullanılacak yaşı geçer. Bir sonraki mevsimde takmayacaksanız geri dönüşüme vermek en doğrusudur.' },
    ],
  },
};
