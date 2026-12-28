// Dardanos yazıları. Ortak bakış: ÇOMÜ Dardanos Yerleşkesi, sahil, öğrenciler ve ilk aracını kullananlar, sınırlı bütçe.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const DARDANOS: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Dört lastik birlikte bittiyse dördü, yalnızca bir akstaki iki lastik bittiyse o ikisi değiştirilir. Tek lastik değiştirmek ancak aynı aksın diğer lastiği neredeyse yeniyken anlamlıdır. İki lastik alıyorsanız yenileri arka aksa takmak genel olarak daha güvenlidir.',
      'Dardanos’ta ilk aracını kullanan, bütçesini dikkatli harcayan sürücülerin sorusunu diş derinliği üzerinden adım adım yanıtladık.',
    ],
    keyPoints: [
      'Aynı aksta aynı marka, desen ve yakın diş derinliği bulunmalıdır.',
      'İki yeni lastik, önden çekişli araçta bile genellikle arkaya takılır.',
      'Dört çeker araçta lastikler arası fark çok küçük tutulur.',
      'Düzenli yer değişimi dört lastiğin birlikte bitmesini sağlar.',
      'Balans ayarı değişim hizmetimize dahildir.',
    ],
    sections: [
      section(
        'olcun',
        'Önce ölçün, sonra karar verin',
        p('Dört lastiğin dişini ayrı ayrı ölçüp yazın. Karar çoğu zaman tablodan kendiliğinden çıkar:'),
        table(
          'Diş derinliğine göre kaç lastik değişmeli?',
          ['Ön aks', 'Arka aks', 'Öneri'],
          ['2 mm', '2,5 mm', 'Dört lastik'],
          ['2 mm', '6 mm', 'İki lastik'],
          ['4 mm', '4 mm', 'Şimdilik gerek yok, altı ayda bir ölçün'],
          ['Biri hasarlı, diğeri 7 mm', '6 mm', 'Tek lastik, aynı desen'],
          ['Biri hasarlı, diğeri 3 mm', '6 mm', 'Ön aksta iki lastik'],
        ),
        p('Yasal sınır 1,6 mm’dir, ancak ıslak yolda suyu boşaltma gücü 3 mm’nin altında belirgin biçimde azalır. Yağmurlu mevsime girerken bu değeri eşik alın.'),
      ),
      section(
        'neden-arka',
        'Yeni lastikler neden arkaya takılır?',
        p('Önden çekişli araçta ön lastikler çabuk biter, bu yüzden yenileri öne takmak mantıklı görünür. Fakat ıslak virajda arka lastikler tutunmayı kaybederse araç savrulur ve bunu toparlamak deneyim ister. Ön lastikler kayarsa araç yalnızca düz gitmek ister; gazı kesmek çoğu zaman yeter.'),
        p('Bu nedenle dişi iyi olan ikili arkaya alınır, arkadakiler öne geçer. Yeni sürücüler için bu fark daha da önemlidir.'),
        note('Ön ve arka lastik ölçüsü farklı olan araçlarda bu yer değişimi yapılamaz.'),
      ),
      section(
        'dort-ceker',
        'Dört çeker araçta kural daha katıdır',
        p('Sürekli dört çeker sistemlerde lastik çapları birbirine çok yakın olmalıdır. Dişi az olan lastik daha hızlı döner, sistem bunu patinaj sanar ve aktarma parçaları gereksiz yere çalışır. Üreticiler izin verilen farkı kılavuzda belirtir. Bu fark aşılıyorsa tek ya da iki lastik almak, sonradan daha büyük bir masrafa dönüşebilir.'),
      ),
      section(
        'yer-degisimi',
        'Dört lastiği aynı anda bitirmenin yolu',
        steps(
          ['Aralığı belirleyin', 'Yaklaşık 10.000 km’de bir ya da her mevsim değişiminde.'],
          ['Şemaya uyun', 'Önden çekişlide öndekiler düz arkaya, arkadakiler çapraz öne geçer.'],
          ['Yönlü lastiği çapraz almayın', 'Üzerinde ok varsa yalnızca aynı tarafta öne ve arkaya geçer.'],
          ['Havayı yeniden ayarlayın', 'Ön ve arka basınç değerleri farklı olabilir.'],
        ),
        p('Yer değişimi lastiğin toplam ömrünü yaratmaz, ama aşınmayı eşitler. Böylece iki parça alışveriş yerine tek seferde planlı bir değişim yaparsınız.'),
      ),
      section(
        'butce',
        'Bütçe kısıtlıysa öncelik sırası',
        list(
          'Yanağı hasarlı lastiği hemen değiştirin; bu ertelenmez.',
          'Sonra dişi 3 mm’nin altına inen aksı planlayın.',
          'Pahalı tek lastik yerine orta segmentte aynı ikiliyi alın.',
          'Rot sorunu varsa önce onu çözün, yoksa yeni lastik de aynı yerden biter.',
        ),
        p('Lastik ölçünüzü gönderin, iki ve dört lastik için seçenekleri ayrı ayrı konuşalım. Barbaros Sanayi Sitesi’nde pazartesi–cumartesi 08.30–19.00 arasındayız, [iletişim bilgileri burada](/iletisim). Bütçeyi daha da düşürmek istiyorsanız [ikinci el ile sıfır karşılaştırmamızı](/blog/dardanos-ikinci-el-lastik) okuyun.'),
      ),
    ],
    faq: [
      { q: 'Tek lastik değiştirmek yasak mı?', a: 'Yasak değildir, ama aynı akstaki iki lastiğin farklı desende ya da çok farklı dişte olması dengeyi bozar. Diğer lastik neredeyse yeniyse uygundur.' },
      { q: 'İki farklı marka lastik kullanabilir miyim?', a: 'Ön aksta bir marka, arka aksta başka bir marka olabilir. Aynı aksta karıştırmayın; tip olarak da dördü yazlık, kışlık ya da dört mevsim olmalıdır.' },
      { q: 'Yeni lastiği öne takmak isterim, olur mu?', a: 'Karar sizindir, ama ıslak zeminde savrulma riskini azaltmak için arkaya takılmasını öneririz.' },
      { q: 'Değişimden sonra rot ayarı şart mı?', a: 'Her değişimde şart değildir. Direksiyon bir yana çekiyorsa ya da eski lastik tek kenardan aşındıysa yaptırın.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Fitil deliği dışarıdan tıkar, yama lastiğin içine yapıştırılır, mantar ise ikisini birleştirir: gövdesi deliği doldurur, şapkası içten kapatır. Kalıcı çözüm için lastiğin sökülüp içinin görüldüğü yöntemler daha güvenilirdir.',
      'Dardanos’ta ilk kez lastik tamiri yaptıran biri için bu terimler karışık gelebilir. Neye “evet” dediğinizi bilin diye tek tek açıkladık.',
    ],
    keyPoints: [
      'Fitil hızlıdır, ama lastiğin içi görülmeden yapılır.',
      'Mantar hem deliği doldurur hem havayı içeriden keser.',
      'Yöntemi deliğin yeri, çapı ve açısı belirler.',
      'Köpük sprey kalıcı tamir değildir; ustaya mutlaka söyleyin.',
      'Hiçbir yöntem yanak hasarını güvenli hale getirmez.',
    ],
    sections: [
      section(
        'karsilastirma',
        'Yöntemlerin karşılaştırması',
        table(
          'Fitil, yama ve mantar tamiri',
          ['Özellik', 'Fitil', 'İçten yama', 'Mantar'],
          ['Lastik sökülür mü?', 'Çoğunlukla hayır', 'Evet', 'Evet'],
          ['İçi görülür mü?', 'Hayır', 'Evet', 'Evet'],
          ['Delik kanalı dolar mı?', 'Evet', 'Hayır', 'Evet'],
          ['Hava içeriden kesilir mi?', 'Hayır', 'Evet', 'Evet'],
          ['Uygun olduğu yer', 'Yolda çözüm, küçük delik', 'Kanalı ayrıca doldurulan delik', 'Sırttaki dik delik'],
        ),
        p('Kanalın doldurulması neden önemli? Çünkü sırttan giren su çelik kuşağa ulaşır ve onu paslandırır. Yalnızca içten yapıştırılan yama havayı tutar, ama suyu durdurmaz.'),
      ),
      section(
        'mantar-adimlari',
        'Mantar tamiri nasıl yapılır?',
        steps(
          ['Lastik sökülür', 'İç yüzey ezilme, kopma ve toz açısından incelenir.'],
          ['Delik temizlenir', 'Batan cismin açtığı kanal düzgün hale getirilir.'],
          ['Yüzey hazırlanır', 'İç kauçuk hafifçe pürüzlendirilir, tozu alınır ve yapıştırıcı sürülür.'],
          ['Mantar çekilir', 'Gövde içeriden dışarı geçirilir, şapka iç yüzeye oturur ve bastırılır.'],
          ['Test ve balans', 'Lastik şişirilir, kaçak kontrol edilir, tekerlek dengelenir.'],
        ),
      ),
      section(
        'sprey',
        'Köpük sprey ya da tamir kiti kullandıysanız',
        p('Stepnesi olmayan araçlarda bulunan sızdırmazlık sıvısı, sizi en yakın lastikçiye kadar götürmek içindir. Üzerindeki hız ve mesafe sınırına uyun. İçeride kalan sıvı balansı bozar, basınç sensörünü kirletebilir ve tamir yüzeyinin temizlenmesini gerektirir.'),
        p('Lastiği bırakırken sprey sıktığınızı söyleyin. Söylenmediğinde hem temizlik sürprizi çıkar hem de sensör gözden kaçabilir. Kullanılan şişenin yenisini almayı da unutmayın, son kullanma tarihi vardır.'),
      ),
      section(
        'sor',
        'Tamirciye sorabileceğiniz dört soru',
        list(
          '“Lastiğin içine baktınız mı?”',
          '“Delik sırtta mı, omuza yakın mı?”',
          '“Hangi yöntemi uygulayacaksınız, neden?”',
          '“Bu lastikle uzun yola çıkabilir miyim?”',
        ),
        p('İşini iyi yapan bir usta bu sorulardan rahatsız olmaz. Bizde de sorun; tamir uygun değilse nedenini lastiğin üzerinde gösteririz.'),
      ),
      section(
        'tamir-olmaz',
        'Tamir yerine değişim gereken durumlar',
        list(
          'Yanak ya da omuzda delik, kesik, balon',
          'Havasız sürüşten kalma iç ezilme',
          'Dişi zaten sınıra inmiş lastik; tamir parası boşa gider',
          'Birbirine çok yakın birden fazla delik',
          'Kopmuş ya da görünen çelik tel',
        ),
        p('Sahil yolunda ya da yerleşkede lastiğiniz tamamen indiyse aracı sürmeyin, [yol yardım](/yol-yardim) isteyin. Sorun ani bir patlak değil de yavaş inme ise [inen lastiğin 5 nedeni](/blog/guzelyali-lastik-tamiri) yazımıza, çivi battıysa [karar tablomuza](/blog/kepez-lastik-tamiri) bakın.'),
      ),
    ],
    faq: [
      { q: 'Fitil atılan lastik ne kadar dayanır?', a: 'Aylarca sorunsuz gidebilir, ancak içi görülmediği için garantisi yoktur. Uzun yol yapıyorsanız lastiğin sökülüp kontrol edilmesini isteyin.' },
      { q: 'Tamirli lastikle otoyola çıkılır mı?', a: 'Sırt bölgesinde, içi kontrol edilerek düzgün yapılmış tamirle çıkılabilir. Sprey ya da geçici çözümle çıkılmaz.' },
      { q: 'Kendi tamir setimle fitil atabilir miyim?', a: 'Yolda kalmamak için geçici olarak mümkündür. Batan cismin açısını ve iç hasarı göremeyeceğiniz için sonrasında lastikçiye uğrayın.' },
      { q: 'Tamirden sonra balans gerekir mi?', a: 'Lastik janttan söküldüyse evet, çünkü lastiğin jant üzerindeki konumu değişmiş olabilir.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Gece Dardanos’ta lastiğiniz patlarsa ilk hedef lastiği değiştirmek değil, görünür ve güvende olmaktır. Aracı yoldan çıkarın, dörtlüleri yakın, kendiniz de trafikten uzaklaşın; ardından yol yardım çağırın.',
      'Yerleşkeden dönen öğrenciler ve ehliyetini yeni almış sürücüler için, başına ilk kez gelen birinin izleyebileceği sade bir plan yazdık.',
    ],
    keyPoints: [
      'Karanlıkta yol kenarında lastik değiştirmek, lastiğin kendisinden daha tehlikelidir.',
      'Aracın ışıklarını kapatmayın; dörtlüler sizi görünür kılar.',
      'Telefonun şarjını koruyun: önce konum, sonra arama.',
      'Bir yakınınıza nerede olduğunuzu mutlaka yazın.',
      'Yeleğiniz, fener ve şarj kablosu hep araçta dursun.',
    ],
    sections: [
      section(
        'plan',
        'Sırasıyla ne yapmalısınız?',
        steps(
          ['Yavaşlayın', 'Ani fren yapmadan, sinyal vererek sağa çekilin. Işıklı bir nokta yakınsa ve lastik tamamen inmediyse çok yavaş oraya ulaşın.'],
          ['Görünür olun', 'Dörtlüler açık, park lambaları yanık. Yeleği araçtan inmeden giyin.'],
          ['Yoldan uzaklaşın', 'Aracın arkasında ya da trafik tarafında durmayın; varsa bariyerin arkasına geçin.'],
          ['Konum gönderin', 'Şarjınız azsa önce bunu yapın.'],
          ['Arayın', 'Durumu anlatın, tahmini süreyi sorun, telefonu açık tutun.'],
          ['Bir yakınınıza yazın', 'Aynı konumu ona da gönderin.'],
        ),
        note('Yaralanma, yakıt kokusu ya da trafiği tehlikeye sokan bir durum varsa önce 112’yi arayın.'),
      ),
      section(
        'aramada',
        'Telefonda hazır olması gereken bilgiler',
        p('Lastik ölçüsünü karanlıkta bulmak için fenerle yanağa ışık tutup fotoğraf çekin. Bijon anahtarının ve stepnenin olup olmadığını söyleyin. Hangi yönde olduğunuzu da ekleyin: Çanakkale’ye doğru mu, Güzelyalı tarafına mı gidiyordunuz?'),
        p('Yerleşke içindeyseniz hangi kapıdan girileceğini ve yakındaki binayı belirtin. Gece girişte görevliye haber vermeniz ekibin beklemesini önler.'),
      ),
      section(
        'hatalar',
        'Yeni sürücülerin sık yaptığı 5 hata',
        list(
          '**Eve kadar idare eder diye sürmek:** Lastikle birlikte jant da gider.',
          '**Krikoyu toprağa kurmak:** Araç batar ya da devrilir.',
          '**Bijonları araç havadayken gevşetmek:** Aracı krikodan düşürebilir.',
          '**Durup yardım teklif eden herkese güvenmek:** Kapıları kilitli tutun, yardımın yolda olduğunu söyleyin.',
          '**Telefon fenerini uzun süre açık bırakmak:** Şarj en gerekli olduğu anda biter.',
        ),
      ),
      section(
        'canta',
        'Bagajda bulunması gerekenler',
        table(
          'Öğrenci bütçesine uygun yol çantası',
          ['Malzeme', 'Ne işe yarar?', 'Kontrol'],
          ['Reflektör ve yelek', 'Görünürlük', 'Yelek kabinde dursun'],
          ['El ya da kafa feneri', 'Lastik ölçüsünü okuma, çevreyi görme', 'Pil'],
          ['Araç şarj kablosu', 'Konum ve arama', 'Çalıştığını deneyin'],
          ['Basınç ölçer', 'Sorunu önceden fark etme', 'Ayda bir kullanın'],
          ['Eldiven, eski bir kilim', 'Temiz ve kuru çalışma', '—'],
          ['Kilitli bijon adaptörü', 'Tekerleği sökebilme', 'Yerini ezberleyin'],
        ),
        p('İlk iki kalem zaten araçta bulunması gereken malzemeler arasındadır. Diğerlerini tek seferde almak zorunda değilsiniz; fener ve kabloyla başlayın.'),
      ),
      section(
        'gunduz-hazirlik',
        'Gündüz yapılacak on dakikalık prova',
        p('Boş ve düz bir otoparkta bagajı açın, stepneyi bulun, krikoyu nasıl çıkaracağınızı görün. Bijonlardan birini gevşetip yeniden sıkmayı deneyin. Bir kez elinizle yaptığınız iş gece çok daha az korkutucu olur.'),
        p('Lastikleriniz sık iniyorsa sorunu geceye bırakmayın; [tamir yöntemlerini](/blog/dardanos-lastik-tamiri) okuyup gündüz uğrayın. Çağrı adımları [yol yardım sayfamızda](/yol-yardim). Stepneyle ne kadar gidebileceğinizi [Kepez yol yardım](/blog/kepez-yol-yardim) yazımızda bulursunuz.'),
      ),
    ],
    faq: [
      { q: 'Gece lastiği kendim değiştirmeli miyim?', a: 'Işıklı, düz ve trafikten uzak bir yerdeyseniz ve nasıl yapılacağını biliyorsanız olabilir. Aksi halde güvenli yerde bekleyip yol yardım çağırın.' },
      { q: 'Araçta mı beklemeliyim, dışarıda mı?', a: 'Araç trafikten tamamen uzaktaysa içeride kapılar kilitli bekleyebilirsiniz. Yol kenarındaysa dışarıda, bariyerin arkasında durmak daha güvenlidir.' },
      { q: 'Şarjım bitmek üzere, önce ne yapmalıyım?', a: 'Konumunuzu bize ve bir yakınınıza gönderin, sonra arayın. Ekran parlaklığını düşürün, düşük güç modunu açın.' },
      { q: 'Yol yardım hattı gece açık mı?', a: 'Yol yardım hattımıza her zaman ulaşabilirsiniz. Ulaşma süresi konumunuza ve o anki duruma göre telefonda bildirilir.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Bakım geçmişi belgeli olmayan ikinci el araçta ilk iş yağı ve yağ filtresini değiştirip o günü başlangıç kabul etmektir. Satıcının “yeni yapıldı” sözü yerine kendi kaydınızı oluşturursunuz.',
      'Dardanos’ta ilk aracını alan öğrenciler ve genç sürücüler için ilk bakımda neye para harcanacağını, neyin bekleyebileceğini sıraladık.',
    ],
    keyPoints: [
      'Fatura ya da servis kaydı yoksa bakım yapılmamış sayın.',
      'Yağ ve yağ filtresi birlikte değişir.',
      '5W-30 gibi kodda ilk sayı soğuk, ikinci sayı sıcak davranışı anlatır.',
      'Viskozite tek başına yetmez; kılavuzdaki norm da tutmalıdır.',
      'Triger kayışı yağdan daha pahalı bir risktir, tarihini araştırın.',
    ],
    sections: [
      section(
        'ilk-hafta',
        'Aracı aldıktan sonraki ilk hafta',
        steps(
          ['Belgeleri tarayın', 'Servis faturaları, muayene kaydı ve kaput içindeki etiketlerden tarih ve kilometreyi not edin.'],
          ['Sıvılara bakın', 'Motor yağı, antifriz, fren hidroliği seviyesini ve rengini kontrol edin.'],
          ['Yerdeki lekeyi izleyin', 'Altına bir gece karton serin; sabah görülen damla kaçağın yerini gösterir.'],
          ['Yağ bakımını yaptırın', 'Eski yağın durumu da motor hakkında fikir verir.'],
          ['Lastikleri inceleyin', 'Diş derinliği, üretim tarihi ve stepne.'],
        ),
      ),
      section(
        'yag-kodu',
        '5W-30 ne demek, hangisini almalı?',
        p('W “winter”, yani kıştır. Önündeki sayı küçüldükçe yağ soğukta daha kolay akar ve ilk çalıştırmada motoru daha çabuk yağlar. Arkadaki sayı, motor sıcakken yağın ne kadar kalın kaldığını gösterir. 5W-30 ile 5W-40 soğukta benzer davranır, sıcakta ikincisi daha kalındır.'),
        table(
          'Yağ etiketinde ne okunur?',
          ['Yazı', 'Anlamı', 'Nereden doğrulanır?'],
          ['5W-30, 5W-40', 'Viskozite', 'Araç kılavuzu'],
          ['ACEA A3/B4, C3…', 'Avrupa performans sınıfı', 'Araç kılavuzu'],
          ['API SP, SN…', 'Benzinli motor için performans sınıfı', 'Araç kılavuzu'],
          ['Üretici onay kodu', 'Araç markasının kendi şartı', 'Kılavuz ya da servis'],
        ),
        p('“Araç yaşlı, kalın yağ koyalım” önerisini duyabilirsiniz. Kılavuzun izin verdiği aralığın dışına çıkmayın; çok kalın yağ dar kanallara geç ulaşır.'),
      ),
      section(
        'oncelik',
        'Bütçe sınırlıysa bakım sırası',
        list(
          '**Hemen:** Motor yağı, yağ filtresi, güvenlik için fren ve lastik kontrolü.',
          '**Tarihi belirsizse kısa sürede:** Triger kayışı. Koptuğunda birçok motorda ağır hasar olur.',
          '**Yakında:** Hava filtresi, antifriz, fren hidroliği.',
          '**Rahatlayınca:** Polen filtresi ve konforla ilgili işler.',
        ),
        p('Yağ değişimi, silecek suyu ve antifriz gibi işler için bize uğrayabilirsiniz. Triger ve fren tamiri için aracınızın markasını bilen bir servise danışmanızı öneririz.'),
      ),
      section(
        'ilk-yagdan-sonra',
        'İlk değişimden sonra neyi izlemeli?',
        p('İlk 1.000 kilometrede seviyeyi iki üç kez ölçün. Belirgin azalma varsa motor yağ yakıyor ya da kaçırıyor olabilir. Bunu erken öğrenmek, satıcıyla görüşmeniz ya da ekspertiz raporunu yeniden değerlendirmeniz gerekirse işinize yarar.'),
        p('Eski yağ çok koyu ve çamurluysa ustanız ilk değişimi bir kereliğine daha erken tekrarlamayı önerebilir. Motor yıkama katkılarını ise danışmadan kullanmayın; yerinden kopan kalıntı yağ süzgecini tıkayabilir.'),
      ),
      section(
        'kayit',
        'Beş dakikalık bakım kaydı',
        list(
          'Telefonda bir not açın: tarih, kilometre, yapılan iş, kullanılan yağın adı ve normu.',
          'Faturanın fotoğrafını aynı nota ekleyin.',
          'Sonraki bakım için hem tarih hem kilometre yazın.',
        ),
        p('Aracı satarken bu kayıt pazarlık gücünüz olur. Dükkânımız Barbaros Sanayi Sitesi’nde; gelmeden önce aracın marka, model ve motorunu söyleyip [uygun saati sorun](/iletisim). Günlük kısa mesafe yapıyorsanız [kısa mesafe ve yağ ömrü](/blog/kepez-yag-degisimi) yazısını da okuyun. İlk aracınızın lastiklerini yenileyecekseniz [2 mi, 4 lastik mi](/blog/dardanos-lastik-degisimi) sorusuyla başlayın.'),
      ),
    ],
    faq: [
      { q: 'Satıcı yağı yeni değiştirdim diyor, yine de değiştirmeli miyim?', a: 'Tarih, kilometre ve yağ normunu gösteren fatura varsa bekleyebilirsiniz. Belge yoksa değiştirmek en ucuz güvencedir.' },
      { q: 'Yağı kendim alıp getirebilir miyim?', a: 'Gelmeden önce telefonla sorun. Yağın ambalajı açılmamış ve kılavuzdaki norma uygun olmalıdır.' },
      { q: 'Tam sentetik yağ şart mı?', a: 'Yeni motorların çoğu bunu ister. Eski motorda kılavuzun izin verdiği yağ yeterlidir; önemli olan norm uyumudur.' },
      { q: 'Yağ değişiminde başka ne kontrol edilmeli?', a: 'Antifriz ve cam suyu seviyesi, lastik havası, altta kaçak olup olmadığı. Aynı ziyarette sorabilirsiniz.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Lastik etiketi üç şeyi anlatır: yakıt verimliliği, ıslak zeminde fren ve dış gürültü. İlk ikisi A’dan E’ye harfle, gürültü desibelle yazılır. Bütçeniz sınırlıysa önce ıslak zemin harfine bakın; fren mesafesini doğrudan etkileyen odur.',
      'Dardanos’ta sıfır lastik almayı planlayan sürücüler için etiketi, fiyat farkının kaynağını ve teslim alırken yapılacak kontrolleri anlattık.',
    ],
    keyPoints: [
      'Etiketteki A en iyi, E en düşük sınıftır.',
      'Islak zemin notu, yakıt notundan önce gelir.',
      'Etiket aşınma ömrünü ve kuru yol performansını göstermez.',
      'Üretim tarihini montajdan önce kendiniz okuyun.',
      'Toplam maliyet lastik fiyatı değil, montaj ve ömürle birlikte hesaplanır.',
    ],
    sections: [
      section(
        'etiket',
        'Lastik etiketinde ne yazar?',
        table(
          'Etiketteki bilgiler ve anlamı',
          ['Bilgi', 'Nasıl gösterilir?', 'Size etkisi'],
          ['Yakıt verimliliği', 'A–E', 'Uzun yol yapanda yakıt masrafı'],
          ['Islak zeminde fren', 'A–E', 'Yağmurda durma mesafesi'],
          ['Dış gürültü', 'dB ve A–C', 'Araç dışındaki ses; kabin sesi farklı olabilir'],
          ['Kar simgesi', 'Dağ ve kar tanesi', 'Karda tutunma testi geçilmiş'],
          ['Buz simgesi', 'Buz kristali', 'Buzda tutunma testi geçilmiş'],
        ),
        p('Etiketi okurken yalnızca aynı ebattaki lastikleri karşılaştırın. Ebat değiştiğinde aynı modelin notu da değişebilir.'),
      ),
      section(
        'etikette-yok',
        'Etikette yazmayan ama önemli olanlar',
        list(
          '**Aşınma ömrü:** Ucuz lastik daha erken biterse kilometre başına pahalıya gelir.',
          '**Yanak sertliği:** Yumuşak yanak konforlu, sert yanak daha net sürüşlüdür.',
          '**Kuru zeminde fren:** Bağımsız testlerde ölçülür.',
          '**Suda kızaklama:** Desen ve diş derinliği belirler; dişi biten A sınıfı lastik de kızaklar.',
        ),
        p('Bu nedenle bir modeli seçmeden önce bağımsız lastik testlerine bakmak, yalnızca kullanıcı yorumlarına güvenmekten daha sağlıklıdır.'),
      ),
      section(
        'fiyat-farki',
        'Aynı ebatta fiyat neden bu kadar değişir?',
        p('Hamurdaki malzeme, geliştirme ve test masrafı, üretim yeri, marka konumu ve o günkü stok fiyatı etkiler. Büyük üreticilerin farklı bütçelere seslenen markaları da vardır. Günlük, düşük hızlı kullanımda orta segment bir lastik işinizi görebilir. Her hafta sonu şehirlerarası yol yapıyorsanız ıslak fren ve ömür için biraz daha fazla ayırmak yerinde olur.'),
        p('Kendinize şu soruyu sorun: Bu araçla en zorlu yolculuğum hangisi? Lastiği ortalama güne göre değil, o yolculuğa göre seçin.'),
      ),
      section(
        'teslim',
        'Montajdan önce dört kontrol',
        steps(
          ['Ebat ve endeks', 'Fişte, etikette ve yanakta aynı olmalı.'],
          ['Üretim tarihi', 'DOT kodunun son dört hanesi. Dört lastiğin tarihleri birbirine yakın olsun.'],
          ['Model adı', 'Aynı markanın benzer isimli iki modeli farklı mevsim için olabilir.'],
          ['Yön', 'Ok ya da “outside” yazısına göre takıldığını montajdan sonra kontrol edin.'],
        ),
        note('Birkaç aylık üretim tarihi olan lastik “eski” değildir. Uygun koşulda saklanan lastik depoda, araçta olduğu kadar yıpranmaz.'),
      ),
      section(
        'hesap',
        'Toplam maliyeti nasıl düşünmelisiniz?',
        p('Lastiğin fiyatına montajı, sibobu ve ileride ödeyeceğiniz mevsim değişimlerini ekleyin. Bizde balans ayarı lastik değişimine dahildir. Ardından tahmini ömre bölün: 30.000 km giden lastikle 45.000 km giden lastiğin gerçek fiyatı aynı değildir.'),
        p('Lassa, Continental, Laufenn, Matador ve GoodYear modellerini [lastikler sayfamızda](/lastikler) inceleyin, ölçünüzü [telefonla iletin](/iletisim). Ölçüyü okumakta zorlanırsanız [205/55 R16 ne demek](/blog/kepez-sifir-lastik) yazımız yol gösterir.'),
      ),
    ],
    faq: [
      { q: 'Lastik etiketinde en önemli harf hangisi?', a: 'Güvenlik açısından ıslak zeminde fren sınıfıdır. Çok kilometre yapıyorsanız yakıt sınıfı da bütçenizi etkiler.' },
      { q: 'Yeni lastik en fazla kaç aylık olmalı?', a: 'Zorunlu bir sınır yoktur. Doğru saklanmış, bir iki yıllık kullanılmamış lastik sorunsuz sayılır; yine de tarihi görüp öyle karar verin.' },
      { q: 'Öğrenciyim, en ucuz lastiği alsam olur mu?', a: 'Ebadı, yük ve hız kodu doğruysa kullanılabilir. Ama ıslak zemin notu düşük lastikte tasarruf etmek yerine orta segmentte iki lastikle başlamak daha iyi olabilir.' },
      { q: 'Taksit yapıyor musunuz?', a: 'Ödeme seçenekleri değişebildiği için güncel bilgiyi telefonla sormanızı öneririz.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'İkinci el lastiğin hesaplı olup olmadığını anlamak için fiyatını kalan kullanılabilir dişe bölün. Fiyatı yarı yarıya düşük bir lastiğin dişi de üçte birine inmişse, aslında sıfırdan daha pahalıya geliyor demektir.',
      'Dardanos’ta bütçesiyle lastik arayan öğrenciler ve genç sürücüler için hesabı örnekle gösterdik.',
    ],
    keyPoints: [
      'Son 1,6 mm kullanılamaz; hesaba katılmaz.',
      'Montaj ve balans iki seçenekte de ödenir, ikinci elde daha sık ödenir.',
      'Kısa süre kullanılacak araçta ikinci el avantajlı olabilir.',
      'Yaşlı lastikte hesap yapılmaz, alınmaz.',
      'Karşılaştırmayı aynı ebat ve benzer sınıftaki lastikler arasında yapın.',
    ],
    sections: [
      section(
        'formul',
        'Milimetre başına maliyet',
        p('Hesap basittir: **fiyat ÷ (diş derinliği − 1,6)**. Aşağıdaki rakamlar gerçek fiyat değildir, yöntemi göstermek için sıfır lastiğin fiyatı 100 birim kabul edilmiştir.'),
        table(
          'Örnek hesap (sıfır lastik = 100 birim)',
          ['Lastik', 'Fiyat', 'Diş', 'Kullanılabilir diş', 'mm başına maliyet'],
          ['Sıfır', '100', '8 mm', '6,4 mm', '15,6'],
          ['İkinci el A', '50', '6 mm', '4,4 mm', '11,4'],
          ['İkinci el B', '50', '4 mm', '2,4 mm', '20,8'],
          ['İkinci el C', '30', '3 mm', '1,4 mm', '21,4'],
        ),
        p('A lastiği sıfırdan hesaplıdır. B ve C ise ilk anda ucuz görünür ama aynı dişi daha pahalıya satın alırsınız.'),
      ),
      section(
        'gizli-kalem',
        'Hesaba katılmayan kalemler',
        list(
          '**Montaj sıklığı:** Lastik erken biterse montaj ücretini de yeniden ödersiniz.',
          '**Güvenlik payı:** Diş azaldıkça ıslak yolda fren mesafesi uzar; 3 mm’nin altını “kullanılabilir” saymamak daha doğrudur.',
          '**Zaman:** Aynı ebatta iki eş lastik bulmak için beklemeniz gerekebilir.',
          '**Kalan yaş:** Dişi dolgun ama yaşlı lastiğin kalan ömrü dişiyle ölçülmez.',
        ),
        p('Formülde 1,6 yerine 3 yazarak bir kez daha hesaplayın. Güvenli dişe göre bakıldığında ikinci elin avantajı daha da daralır; A lastiği hâlâ hesaplıysa karar kolaylaşır.'),
      ),
      section(
        'hangisi',
        'Hangi durumda hangisi?',
        table(
          'Duruma göre kısa öneri',
          ['Durumunuz', 'Öneri'],
          ['Mezun olunca aracı satacağım', 'İyi durumda ikinci el olabilir'],
          ['Aracı yıllarca kullanacağım', 'Sıfır'],
          ['Yalnızca yerleşke ve çevresinde sürüyorum', 'İyi durumda ikinci el olabilir'],
          ['Her hafta sonu memlekete gidiyorum', 'Sıfır'],
          ['Bir lastiğim yandan yarıldı, eşi yarı ömründe', 'Benzer dişte tek ikinci el'],
          ['Dört lastik de bitti, bütçem iki lastiğe yetiyor', 'Önce bir aksa iki sıfır'],
        ),
      ),
      section(
        'pazarlik',
        'Alışverişten önce hazırlık',
        steps(
          ['Ölçünüzü yazın', 'Ebat, yük endeksi ve hız sembolü birlikte.'],
          ['Sıfır fiyatını öğrenin', 'Karşılaştıracak rakamınız olsun.'],
          ['İkinci elin dişini ve yılını sorun', 'Bu iki bilgi olmadan fiyat bir şey ifade etmez.'],
          ['Hesabı yapın', 'Formüle hem 1,6 hem 3 mm ile bakın.'],
          ['Lastiği görün', 'İç yüzeyi ve yanağı incelemeden karar vermeyin.'],
        ),
      ),
      section(
        'dardanos-iletisim',
        'Dardanos’tan bize ulaşın',
        p('Aynı ebat için hem ikinci el hem sıfır seçeneği sorabilirsiniz; farkı görüp kararı siz verirsiniz. İkinci el lastikler sınırlı sayıda ve ebada göre değiştiğinden önce [telefonla sorun](/iletisim), sonra gelin.'),
        p('Lastiği incelerken kullanabileceğiniz liste [ikinci el lastikte 8 kontrol noktası](/blog/kepez-ikinci-el-lastik) yazımızda. Sıfır seçenekler için [lastik kataloğuna](/lastikler) göz atın.'),
      ),
    ],
    faq: [
      { q: 'Çıkma lastik ile ikinci el lastik aynı mı?', a: 'Günlük dilde aynı anlamda kullanılır: daha önce bir araçta takılmış lastiktir. Yeni araçtan sökülmüş, çok az kullanılmış olanlar da bu adla satılabilir.' },
      { q: 'İki sıfır mı, dört ikinci el mi almalıyım?', a: 'Diğer iki lastiğiniz iyi durumdaysa iki sıfır genellikle daha uzun ömürlüdür. Dördü de bittiyse iyi durumda dört eş ikinci el değerlendirilebilir.' },
      { q: 'İkinci el lastik muayeneden geçer mi?', a: 'Muayenede lastiğin yeni olup olmadığına değil; diş derinliğine, hasara ve ebat uygunluğuna bakılır.' },
      { q: 'Elinizde benim ebadım var mı?', a: 'İkinci el stok sık değişir, bu yüzden burada liste yayımlamıyoruz. Ölçünüzü telefonla ya da WhatsApp’tan iletin, bakıp söyleyelim.' },
    ],
  },
};
