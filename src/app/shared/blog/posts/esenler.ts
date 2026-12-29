// Esenler yazıları. Ortak bakış: konut bölgesi (Barışkent çevresi), kampüse ve işe günlük gidiş, site otoparkları.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const ESENLER: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Araç muayenesine gitmeden önce dört lastiğin dişini, yanağını, ebadını ve aynı akstaki lastiklerin eşliğini kontrol edin. Diş derinliği 1,6 mm’nin altındaysa ya da yanakta yapısal hasar varsa araç muayeneden geçmeyebilir.',
      'Esenler’den muayene randevusu öncesi arayan sürücüler için evde on dakikada yapılacak bir ön kontrol hazırladık.',
    ],
    keyPoints: [
      'Lastikleri randevudan en az bir hafta önce kontrol edin.',
      'Yasal alt sınır 1,6 mm’dir; sınırda kalan lastik zaten değişmelidir.',
      'Aynı akstaki lastikler ebat ve yapı olarak eş olmalıdır.',
      'Ruhsatta yazmayan ebat sorun çıkarabilir.',
      'Muayeneden geçmek, lastiğin kışı çıkaracağı anlamına gelmez.',
    ],
    sections: [
      section(
        'on-kontrol',
        'On dakikalık ön kontrol',
        steps(
          ['Direksiyonu çevirin', 'Ön tekerlekleri sonuna kadar kırıp iç kenarı görün.'],
          ['Aşınma işaretini bulun', 'Ana olukların içindeki çıkıntı sırtla aynı hizadaysa lastik bitmiştir.'],
          ['Üç yerden ölçün', 'İç kenar, orta ve dış kenar farklı olabilir.'],
          ['Yanağı yoklayın', 'Şişlik, kesik ve açık çatlak arayın.'],
          ['Ebatları okuyun', 'Dört lastiği yazıp ruhsat ve araç etiketiyle karşılaştırın.'],
          ['Basıncı ayarlayın', 'Fren testinde inik lastik sonucu etkiler.'],
        ),
      ),
      section(
        'neye-takilir',
        'Lastikle ilgili sık takılan noktalar',
        table(
          'Bulgu ve çözüm',
          ['Bulgu', 'Neden sorun?', 'Çözüm'],
          ['Diş 1,6 mm altında', 'Yasal sınırın altında', 'Değişim'],
          ['Aynı aksta farklı ebat', 'Fren ve denge bozulur', 'Eş lastik takılır'],
          ['Yanakta şişlik', 'Patlama riski', 'Değişim'],
          ['Lastik çamurluğa sürtüyor', 'Yanlış ebat ya da jant', 'Onaylı ebada dönüş'],
          ['Yalnızca iç kenar bitmiş', 'Rot ayarı bozuk olabilir', 'Değişim ve rot kontrolü'],
        ),
        note('Güncel kusur listesi ve sınıflandırması değişebilir. Randevudan önce muayene istasyonunun yayımladığı bilgilere bakın.'),
      ),
      section(
        'zamanlama',
        'Neden son güne bırakmamalı?',
        p('Eksik son gün fark edilirse elinizde ne varsa onu almak zorunda kalırsınız. Bir hafta önceden bakan sürücü ebadını sorar, birkaç modeli karşılaştırır ve gerekirse getirtilmesini bekler.'),
        p('Lastik yeni takıldıysa muayeneden önce bijonların yeniden kontrol edilmesi de iyi olur. Araç bir tarafa çekiyorsa bunu yalnızca lastikle açıklamayın; fren ve ön düzen de aynı belirtiyi verir.'),
      ),
      section(
        'gectiyse-bile',
        'Muayeneden geçti, yine de değişmeli mi?',
        p('2 mm dişle geçen bir araç yasal sınırın üstündedir, ama yağmurda suyu boşaltma gücü yeni lastiğe göre çok zayıftır. Güz ortasında muayeneye giren araçta kış gelmeden 3 mm eşiğini, kış lastiğinde ise 4 mm eşiğini esas alın.'),
        p('Esenler’den kampüse ya da işe her gün gidip gelen bir araçta bu fark ilk kuvvetli yağmurda hissedilir. Konuyu [yağmurda lastik ve kızaklama](/blog/esenler-yol-yardim) yazımızda ayrıntılı işledik.'),
        p('Kaç lastik değişeceğine karar vermek için [2 mi, 4 lastik mi](/blog/dardanos-lastik-degisimi) tablosunu kullanın. Ölçünüzü ve muayene tarihinizi [bize yazın](/iletisim); balans ayarı değişime dahildir.'),
      ),
    ],
    faq: [
      { q: 'Muayenede stepneye bakılır mı?', a: 'Uygulama araca ve güncel kurallara göre değişebilir. Stepnenizin havasını ve durumunu yine de önceden kontrol edin.' },
      { q: 'Kış lastiğiyle yazın muayeneye girilir mi?', a: 'Ebadı doğru, dişi yeterli ve hasarsızsa mevsim tek başına engel değildir. Yazın kış lastiği kullanmak ise fren mesafesini uzatır.' },
      { q: 'Ruhsattan farklı ebatta lastik takılı, ne yapmalıyım?', a: 'Aracın onaylı alternatif ebatlarına bakın. Listede yoksa uygun ebada dönmek en güvenli yoldur.' },
      { q: 'Ön ve arka lastik markası farklı olabilir mi?', a: 'Aynı aks kendi içinde eş olduğu sürece çoğu araçta kullanılabilir. En dengelisi dört lastiğin de aynı olmasıdır.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Tamir edilen lastik yeniden iniyorsa ya eski delik tam kapanmamıştır, ya ikinci bir kaçak vardır, ya da hava siboptan ve jant kenarından çıkıyordur. Aynı lastiği tekrar tekrar şişirmek yerine tamiri yapan yere aynı hafta içinde geri götürün.',
      'Esenler’den “tamir ettirdim, yine indi” diye arayanlara sorduğumuz soruları ve sırayla baktığımız noktaları yazdık.',
    ],
    keyPoints: [
      'Tamirden sonraki ilk üç gün basıncı her sabah ölçün.',
      'Günde 0,1 bardan fazla kayıp normal değildir.',
      'Dışarıdan atılan fitil zamanla sızdırabilir.',
      'Bir lastikte iki çivi sanıldığından sıktır.',
      'İkinci tamirden önce lastiğin içi mutlaka görülmelidir.',
    ],
    sections: [
      section(
        'uc-gun',
        'Tamirden sonraki üç günlük izleme',
        table(
          'Ölçümler ne anlatır?',
          ['Sonuç', 'Yorum', 'Ne yapmalı?'],
          ['Üç gün aynı değer', 'Tamir tuttu', 'Ayda bir ölçmeye dönün'],
          ['Günde 0,1 bar ve üstü kayıp', 'Kaçak sürüyor', 'Aynı hafta geri dönün'],
          ['Bir gecede boşalma', 'Büyük kaçak', 'Sürmeyin, stepne takın'],
          ['Yalnızca soğuk sabahta düşüş', 'Sıcaklık etkisi olabilir', 'Diğer lastiklerle karşılaştırın'],
        ),
        p('Ölçümü hep lastik soğukken yapın. Akşam sürüşten sonra ölçüp ertesi sabahla karşılaştırırsanız sıcaklık farkı sizi yanıltır.'),
      ),
      section(
        'nedenler',
        'Yeniden inmenin 5 nedeni',
        steps(
          ['Fitilin sızdırması', 'Delik eğik ya da büyükse dıştan atılan fitil kenardan kaçırabilir.'],
          ['İkinci delik', 'Aynı yerden geçen lastik iki vida toplamış olabilir; ilki bulununca arama bırakılmıştır.'],
          ['Sibop', 'İğnesi gevşek ya da gövdesi çatlak sibop kolayca gözden kaçar.'],
          ['Jant kenarı', 'Pas, eski yapıştırıcı ya da ezik kenar topuğun oturmasını engeller.'],
          ['İç hasar', 'Lastik inikken kullanıldıysa yanaktan sızdırma başlar. Bu tamir edilmez.'],
        ),
      ),
      section(
        'geri-goturunce',
        'Geri götürdüğünüzde ne isteyin?',
        list(
          'Lastiğin tamamının su havuzunda ya da köpüklü suyla kontrol edilmesini.',
          'Sibobun da aynı testten geçirilmesini.',
          'Janttan sökülüp içten bakılmasını.',
          'Yanaktan sızıntı varsa bunun size gösterilmesini.',
        ),
        p('Su testinde baloncuk çıkan yeri kendi gözünüzle görmek hem güven verir hem de gereksiz lastik değişimini önler. Kaçak sırttaysa ve delikler birbirinden uzaksa içten yama ya da mantar uygulanabilir.'),
        note('Aynı delikten ikinci kez fitil atmak çözüm değildir. Delik her seferinde biraz daha büyür.'),
      ),
      section(
        'ne-zaman-birakmali',
        'Ne zaman ısrar edilmez?',
        p('Delik omuza yakınsa, altı milimetreden büyükse ya da iki tamir birbirine çok yakınsa üçüncü deneme güvenli olmaz. Dişi 3 mm’nin altına inmiş lastiğe tekrar tekrar tamir parası vermek de hesaplı değildir.'),
        p('Yöntemlerin farkını [fitil, yama ve mantar](/blog/dardanos-lastik-tamiri) yazımızda karşılaştırdık. Lastik havasız kullanıldıysa [inik lastikle gitmenin sonuçlarını](/blog/namik-kemal-lastik-tamiri) okuyun.'),
        p('Esenler’den dükkâna gelirken ilk tamirin tarihini ve basınç notlarınızı yanınızda getirin. Önceden [arayıp durumu anlatırsanız](/iletisim) ne kadar beklemeniz gerekebileceğini de konuşuruz.'),
      ),
    ],
    faq: [
      { q: 'Tamirli lastik neden soğukta iniyor?', a: 'Soğukta basınç zaten düşer, kauçuk da büzülür. Sınırdaki küçük kaçak bu koşulda belirginleşir.' },
      { q: 'Lastiğin içine kaçak önleyici sıvı koymalı mıyım?', a: 'Acil durum dışında önermeyiz. Balansı bozar, sensörü kirletir ve sonraki tamiri zorlaştırır.' },
      { q: 'Başka yerde tamir edilen lastiğe bakar mısınız?', a: 'Lastiği getirip gösterebilirsiniz. İçini gördükten sonra ne yapılabileceğini söyleriz.' },
      { q: 'İkinci tamirden sonra lastik uzun yola uygun mu?', a: 'Tamir içten yapıldı, gövde sağlam ve basınç birkaç gün sabit kaldıysa kullanılabilir. Kuşkunuz varsa çıkmadan kontrol ettirin.' },
      { q: 'Tamirden sonra lastiği hangi tekerleğe taktırmalıyım?', a: 'Kurallara uygun içten tamirde yer zorunluluğu yoktur. İlk günlerde kolay izleyebileceğiniz bir tekerlekte olması yeterlidir; basınç sabitse yerini değiştirmeniz gerekmez.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Yağmurda lastik patlarsa dörtlüleri yakın, frene asılmadan yavaşlayıp su birikmeyen, görünür ve düz bir yere yanaşın. Islak zeminde kriko kayabilir; yol kenarı dar ya da çamurluysa lastiği kendiniz değiştirmek yerine yardım isteyin.',
      'Esenler’den sabah kampüse, akşam eve dönerken yağmura yakalanan sürücüler için hem yolda kalma hem de kızaklama konusunu birlikte ele aldık.',
    ],
    keyPoints: [
      'Yağmurda görüş azalır; arkadan gelen sizi geç fark eder.',
      'Su birikintisinin altındaki çukur görünmez.',
      'Kızaklama hissedince fren değil, gazı yumuşakça bırakmak gerekir.',
      'Kriko ıslak toprak ve çamurda batar ya da kayar.',
      'Diş derinliği azaldıkça kızaklama daha düşük hızda başlar.',
    ],
    sections: [
      section(
        'yagmurda-durus',
        'Yağmurda güvenli duruş',
        steps(
          ['Yavaşlayın', 'Direksiyonu iki elle tutun, gazı bırakın, frene kademeli basın.'],
          ['Yer seçin', 'Virajdan, köprü altındaki su birikintisinden ve dere yatağından uzaklaşın.'],
          ['Görünür olun', 'Dörtlülerin yanında park lambalarını açın.'],
          ['Yeleği giyin', 'Araçtan inmeden giyin, trafiğe uzak taraftan inin.'],
          ['Üçgeni uzağa koyun', 'Islak yolda fren mesafesi uzar; güvenle yürüyebiliyorsanız mesafeyi artırın.'],
          ['Arayın', 'Konumu gönderin ve zeminin durumunu söyleyin.'],
        ),
      ),
      section(
        'kendiniz-mi',
        'Yağmurda lastiği kendiniz değiştirmeli misiniz?',
        table(
          'Koşula göre karar',
          ['Koşul', 'Öneri'],
          ['Otopark ya da benzin istasyonu, düz beton', 'Değiştirebilirsiniz'],
          ['Sokak kenarı, hafif yağmur, gündüz', 'Zemin sertse dikkatle'],
          ['Yol kenarı, toprak banket', 'Yardım isteyin'],
          ['Gece ve sağanak', 'Yardım isteyin'],
          ['Eğimli yer', 'Kriko kullanmayın'],
        ),
        p('Bijon anahtarı ıslakken elden kayar. Eldiven ve kuru bir bez bagajda bulunsun. Bagaj zemininde duran stepnenin üstü su alıyorsa jantı paslanmış olabilir, takmadan önce bakın.'),
      ),
      section(
        'kizaklama',
        'Kızaklama nedir, nasıl atlatılır?',
        p('Lastik önündeki suyu oluklardan dışarı atar. Hız yükselir ya da diş azalırsa su lastiğin altına girer ve lastik asfalta değmez. Direksiyon birden boşalır, motor devri yükselir.'),
        list(
          'Gazı yavaşça bırakın, ani fren yapmayın.',
          'Direksiyonu düz tutun; tekerlekler tutununca araç çevirdiğiniz yöne fırlayabilir.',
          'Hız sabitleyiciyi yağmurda kapalı tutun.',
          'Önünüzdeki aracın bıraktığı lastik izini takip edin.',
        ),
      ),
      section(
        'yagmur-oncesi',
        'Yağmur mevsiminden önce',
        p('Dişi 3 mm’nin altına inen lastiği yağışlar başlamadan değiştirmek en etkili önlemdir. Basıncı etiketteki değerde tutmak da gerekir, çünkü inik lastik suyu ortasında toplar.'),
        p('Muayeneniz yaklaşıyorsa ikisini birlikte planlayın: [muayene öncesi lastik kontrolü](/blog/esenler-lastik-degisimi). Su dolu bir çukura sert girdiyseniz [darbe sonrası kontrol listesine](/blog/ismetpasa-lastik-tamiri) bakın.'),
        p('Esenler’de site içinde kaldıysanız blok adını ve otopark girişini konumla birlikte yazın. Numara ve ayrıntılar [yol yardım sayfasında](/yol-yardim).'),
      ),
    ],
    faq: [
      { q: 'Yağmurda araçta mı beklemeliyim?', a: 'Araç trafikten uzak ve güvenli bir yerdeyse evet, kemeriniz takılı bekleyin. Yola yakınsa bariyerin arkasında, araçtan uzakta durun.' },
      { q: 'Kızaklama hangi hızda başlar?', a: 'Suyun derinliğine, dişe ve basınca bağlıdır. Aşınmış lastikte şehir içi hızlara yakın değerlerde bile görülebilir.' },
      { q: 'Geniş lastik yağmurda daha mı güvenli?', a: 'Her zaman değil. Geniş lastik suyun üstüne daha kolay çıkabilir; belirleyici olan desen, diş ve basınçtır.' },
      { q: 'Yağmurda tamir kiti kullanılır mı?', a: 'Delik sırtta ve küçükse kullanılabilir. Yalnızca en yakın servise ulaşmak içindir.' },
      { q: 'Su birikintisinden geçtikten sonra neye dikkat etmeliyim?', a: 'Önce arkanızı kontrol edip frene birkaç kez hafifçe basın; ıslanan balatalar ilk frende geç tutabilir. Direksiyonda yeni bir titreme ya da çekme varsa suyun altındaki bir çukura çarpmış olabilirsiniz. Motor suyun ardından tekliyorsa zorlamadan güvenli bir yerde durun.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Park yerindeki leke kahverengi ya da siyah ve kaygansa büyük olasılıkla motor yağıdır. Leke küçük ve seviye sabitse kısa sürede kontrol ettirin; damla hızlıysa ya da yağ uyarısı yandıysa aracı çalıştırmayın.',
      'Esenler’de site otoparkında kendi yerine park eden biri lekeyi kolay fark eder. Hangi sıvının ne anlama geldiğini renk ve konumla ayırt edebilirsiniz.',
    ],
    keyPoints: [
      'Aracın altına serilen karton en basit teşhis aracıdır.',
      'Klima çalıştıktan sonra damlayan berrak su normaldir.',
      'Fren hidroliği kaçağında araç kullanılmaz.',
      'Son yağ değişiminden hemen sonraki leke filtre ya da tapayı düşündürür.',
      'Kaçak, seviye düştüğü için motor hasarına yol açar.',
    ],
    sections: [
      section(
        'renk',
        'Lekeyi renginden tanıyın',
        table(
          'Sıvı türü ve aciliyet',
          ['Görünüm', 'Olası sıvı', 'Ne yapmalı?'],
          ['Berrak, kokusuz', 'Klima suyu', 'Normal'],
          ['Kahverengi ya da siyah, kaygan', 'Motor yağı', 'Seviyeyi ölçün, kontrol ettirin'],
          ['Pembe, yeşil ya da mavi, tatlımsı koku', 'Antifriz', 'Motor soğukken seviyeye bakın'],
          ['Kırmızımsı, ince', 'Şanzıman ya da direksiyon yağı', 'Servise danışın'],
          ['Açık sarı, tekerlek yakınında', 'Fren hidroliği', 'Aracı kullanmayın'],
        ),
        note('Antifriz evcil hayvanlar ve çocuklar için zehirlidir. Yerde birikeni hemen temizleyin.'),
      ),
      section(
        'karton-testi',
        'Karton testi nasıl yapılır?',
        steps(
          ['Yer hazırlayın', 'Eski lekeyi kedi kumu ya da talaşla temizleyin.'],
          ['Kartonu serin', 'Motorun altını tümüyle kaplasın; ön tarafı işaretleyin.'],
          ['Bir gece bırakın', 'Aracı ılık motorla park edin.'],
          ['Damlayı işaretleyin', 'Sabah lekenin yerini kalemle çizin ve fotoğraflayın.'],
          ['Ölçün', 'Yağ çubuğunu silip yeniden bakın.'],
        ),
        p('Yağ, rüzgârla geriye doğru taşınır. Damlanın düştüğü yer kaçağın tam yeri olmayabilir, ama ustanın aramaya nereden başlayacağını gösterir.'),
      ),
      section(
        'yaygin-kaynak',
        'En sık görülen kaçak yerleri',
        list(
          '**Karter tapası:** Pulu ezilmiş ya da tapa az sıkılmıştır.',
          '**Yağ filtresi:** Contası yerine oturmamıştır ya da eski conta yapışık kalmıştır.',
          '**Külbütör kapağı:** Motorun üstünden yanlara sızar, yanık kokusu yapar.',
          '**Karter contası:** Genellikle yaşla birlikte terlemeye başlar.',
        ),
        p('İlk ikisi yağ değişimi sırasında çözülebilecek küçük işlerdir. Conta değişimi ve motor içi işler için aracınızın markasını bilen bir motor ustasına gitmenizi öneririz.'),
      ),
      section(
        'terleme-kacak',
        'Terleme ile kaçak arasındaki fark',
        p('Contanın çevresinde tozla karışmış ince bir ıslaklık terlemedir; damla oluşturmaz ve takip edilebilir. Yere düşen damla ise kaçaktır. Seviye iki ölçüm arasında belirgin düşüyorsa leke küçük görünse bile beklemeyin.'),
        p('Yerde iz yok ama yağ azalıyorsa [motor neden yağ eksiltir](/blog/cevatpasa-yag-degisimi) yazısındaki testi uygulayın. Değişim zamanı da geldiyse Esenler’den gelmeden önce lekenin fotoğrafını ve aracınızın bilgisini [gönderin](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Yağ damlatan araçla yola çıkılır mı?', a: 'Seviye normal ve damla seyrekse kısa mesafe gidip kontrol ettirin. Hızlı damlıyorsa ya da uyarı yandıysa çalıştırmayın.' },
      { q: 'Kaçak önleyici katkı işe yarar mı?', a: 'Kurumuş contada geçici fayda sağlayabilir ama nedeni gidermez. Ustaya danışmadan eklemeyin.' },
      { q: 'Otoparktaki yağ lekesi nasıl çıkar?', a: 'Tazeyse kedi kumu ya da talaş serpip bekletin, süpürün, sonra yağ çözücüyle fırçalayın. Atığı gidere akıtmayın.' },
      { q: 'Yağ değişiminden sonra yanık kokusu normal mi?', a: 'Değişimde sıcak parçalara dökülen birkaç damla kısa süre koku yapabilir. Birkaç günde geçmezse baktırın.' },
      { q: 'Leke eski mi yeni mi, nasıl anlarım?', a: 'Parmağınıza eldivenle dokunun: taze yağ bulaşır, eski leke kuru ve mattır. Emin olmanın yolu yeri temizleyip ertesi sabah yeniden bakmaktır. Başka bir aracın bıraktığı izi kendi kaçağınız sanmamış olursunuz.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Elektrikli ve hibrit araçta lastik seçerken yük endeksi, yuvarlanma direnci ve sessizlik öne çıkar. Batarya aracı ağırlaştırır, motor torku anında verir; yük değeri yetersiz ya da uygun olmayan lastik daha hızlı aşınır ve menzili azaltabilir.',
      'Esenler’de günlük kısa yolculuklarını elektrikli ya da hibrit araçla yapan sürücülerin “özel lastik şart mı?” sorusunu yanıtladık.',
    ],
    keyPoints: [
      'Özel “EV” yazısı zorunlu değildir, doğru yük endeksi zorunludur.',
      'Yanaktaki XL ya da HL yazısı yüksek yük kapasitesini gösterir.',
      'Yakıt sınıfı iyi olan lastik menzile katkı sağlar.',
      'Ani kalkış, elektrikli araçta lastiği en çok yıpratan alışkanlıktır.',
      'Yer değişimi aralığını daha kısa tutmak yararlıdır.',
    ],
    sections: [
      section(
        'fark-ne',
        'Elektrikli araç lastiği neden farklı düşünülür?',
        p('Aynı boydaki bir elektrikli otomobil, batarya yüzünden benzinli kardeşinden birkaç yüz kilogram ağır olabilir. Bu ağırlık her frende ve virajda lastiğe biner. Motor sesi olmadığı için de yolun uğultusu daha çok duyulur.'),
        table(
          'Hangi özellik neyi etkiler?',
          ['Özellik', 'Etkisi', 'Nereden bakılır?'],
          ['Yük endeksi', 'Güvenlik ve aşınma', 'Araç etiketi, yanak'],
          ['Yakıt/enerji sınıfı', 'Menzil', 'Lastik etiketi'],
          ['Islak tutunma', 'Fren mesafesi', 'Lastik etiketi'],
          ['Gürültü', 'Kabin sessizliği', 'Lastik etiketi, iç köpük bilgisi'],
        ),
      ),
      section(
        'isaretler',
        'Yanaktaki işaretler',
        list(
          '**XL:** Aynı ebadın güçlendirilmiş, daha yüksek basınçla daha çok yük taşıyan tipi.',
          '**HL:** XL’den de yüksek yük için geliştirilen yeni sınıf; ağır elektrikli modellerde görülür.',
          '**Elect, EV ya da benzeri logolar:** Üreticinin elektrikli araca uygunluk işaretidir, ortak bir standart değildir.',
          '**Araç üreticisi kodu:** Lastiğin o markanın onayıyla geliştirildiğini anlatır.',
        ),
        note('Aracınızın etiketi XL ya da HL istiyorsa aynı ebadın standart tipini takmayın. Rakamlar aynı görünse de taşıma kapasitesi düşüktür.'),
      ),
      section(
        'hibrit',
        'Hibrit araçta durum ne?',
        p('Klasik hibritlerin ağırlık farkı daha azdır ve çoğu zaman iyi bir standart lastik yeterli olur. Fabrika çıkışında düşük yuvarlanma dirençli lastik kullanıldıysa yerine alınan modelin enerji sınıfı düştüğünde tüketimde küçük bir artış görebilirsiniz.'),
        p('Şarjlı hibritler bu ikisinin arasındadır. Ruhsattaki ağırlığa ve kapı etiketindeki yük değerine bakmak, model adından tahmin yürütmekten sağlıklıdır.'),
      ),
      section(
        'omur',
        'Lastiği erken bitirmemek için',
        steps(
          ['Yumuşak kalkın', 'Torkun tamamını her ışıkta kullanmayın.'],
          ['Basıncı ölçün', 'Ağır araçta küçük eksiklik bile kenar aşınmasını hızlandırır.'],
          ['Yerlerini değiştirin', 'Kılavuz izin veriyorsa 8.000–10.000 kilometrede bir ön ve arkayı değiştirin.'],
          ['İç kenara bakın', 'Dış kenar iyi görünürken iç taraf bitmiş olabilir.'],
        ),
        p('Kaldırma noktaları da önemlidir: batarya altta olduğu için araç yalnızca kılavuzdaki noktalardan kaldırılır. Gelmeden önce aracınızın elektrikli olduğunu söyleyin.'),
        p('Esenler’den ebat ve yük endeksini, örneğin “235/45 R18 98W XL” biçiminde [bize yazın](/iletisim). Kodları okumakta zorlanırsanız [ebat okuma rehberi](/blog/kepez-sifir-lastik) yardımcı olur. Markalara [lastikler sayfamızdan](/lastikler) bakabilirsiniz.'),
      ),
    ],
    faq: [
      { q: 'Elektrikli araca normal lastik takılır mı?', a: 'Ebat, yük ve hız değeri aracın istediğini karşılıyorsa takılabilir. Menzil ve ses açısından fark hissedebilirsiniz.' },
      { q: 'Elektrikli araçta lastik daha mı çabuk biter?', a: 'Ağırlık ve ani tork nedeniyle çoğu kullanımda evet. Yumuşak sürüş ve doğru basınç farkı epey azaltır.' },
      { q: 'İçi köpüklü lastik tamir edilir mi?', a: 'Tamir edilecek bölgedeki köpük alınarak bazı üreticilerin izniyle yapılabilir. Karar için lastiğin içi görülmelidir.' },
      { q: 'Kış lastiği menzili düşürür mü?', a: 'Bir miktar düşürebilir, ancak soğuk hava menzili zaten azaltır. Kışın tutunma menzilden önce gelir.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'Jantıyla birlikte ikinci el lastik takımı alırken lastiğe bakmadan önce jantın aracınıza uyup uymadığını doğrulayın: bijon sayısı ve aralığı, göbek çapı, ET değeri ve jant genişliği tutmalıdır. Biri bile yanlışsa takım işinize yaramaz.',
      'Esenler’de kış takımını hazır jantlı almak isteyenler için ölçüleri ve kontrol sırasını anlaşılır biçimde yazdık.',
    ],
    keyPoints: [
      '5×112 ile 5×114,3 birbirine yakın görünür ama aynı değildir.',
      'Göbek çapı büyükse merkezleme halkası gerekir, küçükse jant takılmaz.',
      'ET değeri jantın içe ya da dışa ne kadar oturduğunu belirler.',
      'Eğri jant, sağlam lastiği de titretir.',
      'Bijonların tipi de jantla birlikte değişebilir.',
    ],
    sections: [
      section(
        'jant-olculeri',
        'Jantın üzerindeki sayılar',
        table(
          'Örnek: 7J×16 ET45, 5×112, göbek 57,1',
          ['Yazı', 'Anlamı', 'Uymazsa'],
          ['7J×16', 'Genişlik ve çap (inç)', 'Lastik düzgün oturmaz'],
          ['ET45', 'Montaj yüzeyinin merkeze uzaklığı (mm)', 'İçeri ya da çamurluğa sürter'],
          ['5×112', 'Bijon sayısı ve daire çapı (mm)', 'Takılmaz ya da gevşer'],
          ['57,1', 'Göbek deliği (mm)', 'Titreme ya da hiç oturmama'],
        ),
        p('Aracınızın değerleri kılavuzda ya da mevcut jantın iç yüzünde yazar. “Aynı marka, uyar” demek yeterli değildir; aynı marka farklı modellerde farklı ölçü kullanabilir.'),
      ),
      section(
        'jant-kontrolu',
        'Jantı elinize alınca',
        steps(
          ['Kenarı çevirin', 'Düz bir zeminde yuvarlayın; yalpa ve ezik gözle seçilir.'],
          ['İç yüze bakın', 'Çatlak ve kaynak izi çoğunlukla içeride kalır.'],
          ['Bijon yuvalarını inceleyin', 'Ovalleşmiş yuva jantın gevşek kullanıldığını gösterir.'],
          ['Boyaya dikkat edin', 'Yeni boya güzel görünür ama onarımı da gizleyebilir.'],
          ['Balansta döndürün', 'Makinede jantın kendi salgısı ortaya çıkar.'],
        ),
        note('Kaynaklı ya da çatlak jantı ucuz diye almayın. Lastiği taşıyan parça odur.'),
      ),
      section(
        'lastik-tarafi',
        'Sıra lastikte',
        p('Takılı lastiğin iç yüzeyini göremezsiniz. Havası uzun süre inik kaldıysa içeride hasar olabilir. Satıcıdan lastikleri şişirip en az bir gün beklettikten sonra basınçlarını göstermesini isteyin.'),
        list(
          'Dört lastiğin markası, deseni ve üretim tarihi yakın olsun.',
          'Kış takımıysa kar tanesi ve dağ sembolünü arayın, 4 mm altını almayın.',
          'Yanaklarda raf ya da istif izi varsa düzelip düzelmediğine bakın.',
        ),
      ),
      section(
        'hesap',
        'Hazır takım ne zaman kârlı?',
        p('Her mevsim yalnızca tekerlek değiştireceğiniz için lastik janttan sökülmez, topuk yıpranmaz. Aracı uzun yıllar kullanacaksanız bu pratikliktir. Aracı yakında satmayı düşünüyorsanız jant takımını ayrıca elden çıkarmanız gerekebilir.'),
        p('Basınç sensörlü araçlarda ikinci takımda sensör yoksa uyarı yanar; nedenini [basınç uyarı ışığı](/blog/cevatpasa-lastik-tamiri) yazımızda anlattık. Kış lastiği sembolleri için [kış lastiği satın alma rehberine](/blog/kemalpasa-sifir-lastik) bakın.'),
        p('Esenler’den bize sorarken jantınızın iç yüzündeki yazının fotoğrafını [WhatsApp’tan gönderin](/iletisim). Stok ebada göre değiştiği için gelmeden önce mutlaka teyit edin.'),
      ),
    ],
    faq: [
      { q: '5×112 jant 5×114,3 araca takılır mı?', a: 'Hayır. Bijonlar eğik girer, jant merkezlenmez ve yolda gevşeyebilir.' },
      { q: 'Merkezleme halkası güvenli mi?', a: 'Doğru ölçüde halka, büyük göbekli jantı ortalamak için yaygın kullanılır. Yanlış bijon aralığını düzeltmez.' },
      { q: 'Sac jant mı, alaşım jant mı?', a: 'Kış takımı için sac jant ucuz ve dayanıklıdır. Alaşım jant daha hafif olabilir ama tuz ve darbeden daha çok etkilenir.' },
      { q: 'Eğri jant düzeltilir mi?', a: 'Hafif eğrilik jant ustalarınca düzeltilebilir. Çatlak varsa ya da eğrilik fazlaysa jant değiştirilmelidir.' },
      { q: 'Jant ölçüsünü bilmiyorum, aracı görerek anlar mısınız?', a: 'Tekerlek sökülünce iç yüzdeki yazıdan ve ölçümden anlaşılır. Gelemiyorsanız aracın marka, model, yıl ve motor bilgisini yazın; bu bilgi arama alanını daraltır.' },
    ],
  },
};
