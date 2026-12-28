// Kepez yazıları. Ortak bakış: kendi belediyesi olan yerleşim, her gün işe gidip gelen araçlar, liman, ticari araçlar.
// Mahalleler (Boğazkent, Cumhuriyet, Hamidiye) → PTT posta kodu listesi. Kış lastiği tarihleri: 15 Kasım – 15 Nisan.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const KEPEZ: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Kepez’de kış lastiğine geçmek için uygun zaman, sabah sıcaklığının düzenli olarak 7°C’nin altına indiği dönemdir; bu çoğu yıl kasım başına denk gelir. Yaz lastiğine dönüş için de sabahların yeniden bu değerin üstünde kalmasını bekleyin.',
      'Her gün Kepez ile Çanakkale arasında gidip gelen bir araç için doğru zamanlama hem güvenlik hem de sırada beklememek demektir.',
    ],
    keyPoints: [
      'Belirleyici olan kar değil, sıcaklıktır; sınır yaklaşık 7°C kabul edilir.',
      'Ticari yolcu ve yük taşımacılığında zorunlu dönem 15 Kasım–15 Nisan’dır.',
      'Hususi araçta zorunluluk yoktur, tavsiye vardır.',
      'Sökülen lastiklerin yerini işaretlemek bir sonraki takışta eşit aşınma sağlar.',
      'Balans, her mevsim değişiminde yenilenmelidir.',
    ],
    sections: [
      section(
        'takvim',
        'Mevsim geçiş takvimi',
        table(
          'Kepez’de günlük kullanılan araç için örnek plan',
          ['Dönem', 'Yapılacak', 'Not'],
          ['Ekim ortası', 'Kış takımının diş ve yaş kontrolü', 'Eksik varsa sipariş için vakit kalır'],
          ['Ekim sonu – kasım başı', 'Kış lastiğine geçiş', 'Yoğunluk başlamadan gelin'],
          ['15 Kasım', 'Ticari araçta zorunluluk başlar', 'Son güne bırakmayın'],
          ['Ocak – şubat', 'Hava basıncı ölçümü', 'Soğukta basınç düşer'],
          ['15 Nisan', 'Ticari araçta zorunluluk biter', 'Valilikler yerel koşula göre uzatabilir'],
          ['Nisan', 'Yaz lastiğine dönüş', 'Sabahlar ısındıysa'],
        ),
        p('Öğle vakti hava ılık olsa bile işe çıktığınız saat önemlidir. Sabah yedide Boğazkent’ten yola çıkan sürücünün asfaltı, öğlen ölçülen sıcaklıktan çok daha soğuktur.'),
      ),
      section(
        'ticari',
        'Kamyonet ve panelvan kullananlar dikkat',
        p('Zorunluluk şehirlerarası yolcu ve eşya taşıyan ticari araçları kapsar. Hafif ticari aracınızla böyle bir taşımacılık yapıyorsanız kış döneminde uygun lastikle yola çıkmanız gerekir. Yalnızca hususi kullandığınız otomobil kapsam dışındadır. Aracınızın durumundan emin değilseniz ruhsattaki kullanım amacına bakın.'),
        p('Ticari araçta lastik değişimini iş yoğunluğuna göre planlayın. Aracın yüklü geleceğini önceden söyleyin; boş araçla gelmek hem kaldırma hem de ölçüm açısından daha rahattır.'),
      ),
      section(
        'degisimde-neler',
        'Değişim sırasında neler yapılır?',
        steps(
          ['Ölçü kontrolü', 'Takılacak lastiğin aracın izin verdiği ebat ve endekste olduğu doğrulanır.'],
          ['Sökme ve inceleme', 'Sökülen lastiğin aşınma biçimine bakılır; tek taraflı aşınma ayar sorununa işaret edebilir.'],
          ['Montaj', 'Dönüş yönü olan lastikler ok işaretine göre takılır, sibop gözden geçirilir.'],
          ['Balans', 'Tekerleğin ağırlık dağılımı dengelenir. Bu işlem değişim hizmetimize dahildir.'],
          ['Sıkma', 'Bijonlar çapraz sırayla sıkılır, hava doğru değere getirilir.'],
        ),
      ),
      section(
        'asinma',
        'Sökülen lastik size ne anlatır?',
        list(
          '**İki kenar aşınmış:** Uzun süre düşük havayla kullanılmış.',
          '**Ortası aşınmış:** Hava fazla basılmış.',
          '**Tek kenar aşınmış:** Rot ayarı kontrol edilmeli.',
          '**Yer yer çukurlaşmış:** Balans ya da amortisör sorunu olabilir.',
        ),
        p('Bu izleri görmeden yalnızca yeni lastik takmak, aynı sorunu yeni takıma taşır. Değişimde ustadan eski lastiği size göstermesini isteyin.'),
      ),
      section(
        'saklama',
        'Sökülen takım nasıl saklanır?',
        list(
          'Üzerine tebeşirle yerini yazın: “sol ön”, “sağ arka” gibi.',
          'Yıkayıp kurutun; taşları dişlerin arasından çıkarın.',
          'Serin, kuru ve güneş almayan bir yere koyun. Kazan dairesi ve balkon uygun değildir.',
          'Jantlı takımı üst üste ya da askıda, jantsız lastiği dik saklayın ve arada bir çevirin.',
          'Boya, benzin ve çözücülerden uzak tutun.',
        ),
      ),
      section(
        'kepez-ulasim',
        'Kepez’den ne zaman gelmeli?',
        p('Boğazkent, Cumhuriyet ve Hamidiye mahallelerinden gelen sürücüler için Barbaros Sanayi Sitesi’ndeki dükkânımız pazartesiden cumartesiye 08.30–19.00 arasında açıktır. İlk soğukla birlikte yoğunluk artar; beklemek istemiyorsanız önceden arayın.'),
        p('Yeni bir takım alacaksanız [lastik ebadı nasıl okunur](/blog/kepez-sifir-lastik) yazımızla başlayın, yalnızca iki lastik değiştirmeyi düşünüyorsanız [2 mi, 4 mü](/blog/dardanos-lastik-degisimi) karşılaştırmamıza bakın. Bize ulaşmak için [iletişim sayfası](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Kış lastiği zorunluluğu ne zaman başlıyor?', a: 'Şehirlerarası yolcu ve yük taşıyan ticari araçlar için 15 Kasım–15 Nisan arasında uygulanıyor. Hususi otomobiller kapsamda değil.' },
      { q: 'Her mevsim değişiminde balans gerekir mi?', a: 'Lastik janttan sökülüp takıldıysa evet. Ayrı janta takılı iki takımınız varsa da kontrol ettirmek iyidir.' },
      { q: 'İkinci bir jant takımı almak mantıklı mı?', a: 'Aracı uzun süre kullanacaksanız olabilir. Lastik her yıl sökülüp takılmaz, topuk bölgesi daha az yıpranır.' },
      { q: 'Randevu almadan gelebilir miyim?', a: 'Evet. Sezon geçişlerinde bekleme süresini kısaltmak için önce telefonla aramanızı öneririz.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Çivi lastiğin yere basan sırt bölümüne battıysa ve delik küçükse çoğunlukla tamir edilir. Yanağa ya da omuza battıysa tamir güvenli değildir, lastiğin değişmesi gerekir. İkisinde de çiviyi kendiniz çıkarmayın.',
      'Kepez gibi yapılaşmanın sürdüğü yerlerde lastiğe vida ve çivi batması sık yaşanır. Kararı neyin belirlediğini kısa kısa anlattık.',
    ],
    keyPoints: [
      'Batan cismi yerinde bırakın; çoğu zaman deliği tıkar.',
      'Sırttaki küçük delik tamir edilebilir, yanak ve omuz hasarı edilemez.',
      'Tamir kararı lastiğin içi görülmeden kesinleşmez.',
      'Havasız gidilen her metre tamir şansını azaltır.',
      'Birbirine çok yakın iki delik varsa değişim gerekebilir.',
    ],
    sections: [
      section(
        'ilk-is',
        'Çiviyi gördünüz: çıkarmalı mı, bırakmalı mı?',
        p('Bırakın. Çivi lastiğin içine ulaşmamış bile olabilir; yalnızca diş bloğuna saplanmış kısa bir vida hava kaçırmaz. İçeri ulaştıysa da çoğu zaman deliği kendisi tıkar. Çektiğiniz anda lastik dakikalar içinde inebilir.'),
        steps(
          ['Basıncı ölçün', 'Değer normalse yavaş ve kısa bir yolla kontrole gidebilirsiniz.'],
          ['Yerini işaretleyin', 'Tebeşir ya da bantla; siyah kauçukta küçük bir vidayı yeniden bulmak zordur.'],
          ['Yola çıkmadan şişirin', 'Eksik varsa tamamlayın, ağır yük almayın.'],
          ['Hızlı iniyorsa durun', 'Aracı sürmeyin, stepneye geçin ya da yol yardım isteyin.'],
        ),
      ),
      section(
        'karar-tablosu',
        'Hasarın yerine göre tamir kararı',
        table(
          'Hangi hasar tamir edilir?',
          ['Hasar', 'Tamir', 'Açıklama'],
          ['Sırtın ortasında küçük delik', 'Olur', 'En sık görülen ve en güvenli durum'],
          ['Sırtta büyük yırtık', 'Genelde olmaz', 'Çelik kuşak zarar görmüş olabilir'],
          ['Omuz (sırtın yanağa döndüğü yer)', 'Olmaz', 'Sürekli esnediği için tamir tutmaz'],
          ['Yanak', 'Olmaz', 'Yükü taşıyan iplikler buradadır'],
          ['Yan yana iki delik', 'Duruma bağlı', 'Tamir alanları üst üste gelmemeli'],
          ['Sibop kökünden kaçak', 'Lastik değil, sibop değişir', 'Kısa süren bir işlem'],
        ),
        p('Yaygın uygulamada yaklaşık 6 mm’ye kadar olan sırt delikleri tamire uygun sayılır. Son sözü lastiğin iç yüzeyi söyler.'),
      ),
      section(
        'ic-kontrol',
        'Neden lastiğin içine bakılır?',
        p('Lastik havasızken yol aldıysa yanak, jantla asfalt arasında ezilir. Dışarıdan yalnızca küçük bir delik görürsünüz; içeride ise yanak boyunca kauçuk tozu ve koyu bir halka oluşmuştur. Böyle bir lastiği tamir etmek deliği kapatır ama zayıflamış yanağı güçlendirmez.'),
        p('Bu nedenle “beş dakikada fitil atılsın, gideyim” demek yerine içinin görülmesini isteyin. Tamir uygun değilse bunu açıkça söyler ve hasarı gösteririz.'),
      ),
      section(
        'santiye',
        'Çivi ve vidaya karşı günlük önlemler',
        list(
          'İnşaat ya da tadilat olan sokakta mümkünse kaldırım dibinden değil, yolun ortasına yakın gidin; dökülenler kenarda birikir.',
          'Moloz kamyonunun hemen arkasında gitmeyin.',
          'Haftada bir kez dört lastiğe göz atın, özellikle arka lastiklere.',
          'Yakıt aldığınızda hava değerini ölçme alışkanlığı edinin.',
          'Dişi azalmış lastik daha kolay delinir; bitmesini beklemeyin.',
        ),
      ),
      section(
        'tamir-sonrasi',
        'Tamirden sonra nelere dikkat edilir?',
        p('Bir gün sonra lastik soğukken basıncı ölçün; değer aynıysa tamir tutmuştur. Direksiyonda titreme başladıysa balans yeniden kontrol edilmelidir. Tamirli lastiği ömrünün sonuna kadar kullanabilirsiniz, ancak ilk günlerde havasını birkaç kez kontrol etmek iyi olur.'),
        p('Tamir yöntemleri için [fitil, yama ve mantar farkı](/blog/dardanos-lastik-tamiri) yazımıza göz atın. Lastiğiniz artık kullanılamıyorsa [lastik kataloğumuzdan](/lastikler) ya da [ikinci el seçeneklerden](/blog/kepez-ikinci-el-lastik) ilerleyebiliriz. Kepez’de yolda kaldıysanız [yol yardım hattımızı](/yol-yardim) arayın.'),
      ),
    ],
    faq: [
      { q: 'Lastikte çiviyle kaç kilometre gidilir?', a: 'Kesin bir sayı yoktur. Basınç normalse en yakın lastikçiye kadar yavaşça gidin; hava kaçırıyorsa hiç gitmeyin.' },
      { q: 'Lastik tamiri ne kadar sürer?', a: 'Hasarın türüne ve o anki yoğunluğa göre değişir. Gelmeden önce arayıp güncel bekleme durumunu sorabilirsiniz.' },
      { q: 'Yanaktan delinen lastik neden tamir edilmiyor?', a: 'Yanak her turda esner ve aracın yükünü taşır. Yama bu harekete dayanmaz, yüksek hızda ani patlama riski doğar.' },
      { q: 'Aynı lastik kaç kez tamir edilebilir?', a: 'Delikler sırtta, küçük ve birbirinden uzaksa birden fazla tamir mümkündür. Her seferinde lastiğin içi yeniden değerlendirilir.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Acele bir yolculukta lastik patladığında üç seçeneğiniz vardır: stepneyi takmak, tamir kitini kullanmak ya da yol yardım çağırmak. Stepneniz havalı ve güvenli bir yerdeyseniz ilk seçenek en hızlısı olabilir; yanak yırtıldıysa ya da trafikteyseniz doğrudan arayın.',
      'Kepez’de mesaiye, limandaki sefere ya da havalimanına yetişmeye çalışırken aklınızda kalsın diye hazırladık.',
    ],
    keyPoints: [
      'Yetişmeniz gereken yer varsa önce orayı haberdar edin, sonra lastikle ilgilenin.',
      'Tamir kiti yalnızca sırttaki küçük deliklerde işe yarar.',
      'İnce tip stepneyle en fazla 80 km/s hız yapılır ve uzun yola çıkılmaz.',
      'Kriko yalnızca sert ve düz zeminde kullanılır.',
      'Yol yardım hattımıza her zaman ulaşabilirsiniz.',
    ],
    sections: [
      section(
        'uc-secenek',
        'Üç seçeneği yan yana koyalım',
        table(
          'Lastik patladığında hangisi?',
          ['Seçenek', 'Ne zaman uygun?', 'Ne zaman değil?'],
          ['Stepne', 'Düz zemin, güvenli alan, takım tam', 'Trafik içinde, eğimde, karanlıkta'],
          ['Tamir kiti', 'Sırtta küçük delik', 'Yanak yırtığı, lastik janttan çıkmışsa'],
          ['Yol yardım', 'Her durumda', 'Acil sağlık tehlikesinde önce 112'],
        ),
        p('Son yıllarda birçok araç stepnesiz satılıyor. Bagajınızda stepne mi, yalnızca bir şişe köpük ve kompresör mü olduğuna bugün bakın; bunu yolda öğrenmek istemezsiniz.'),
      ),
      section(
        'stepne-takma',
        'Stepneyi güvenli takmak',
        steps(
          ['Aracı sabitleyin', 'El freni, vites ya da P konumu; mümkünse karşı tekerin arkasına takoz ya da taş.'],
          ['Bijonları araç yerdeyken gevşetin', 'Yarım tur yeterli. Havadayken yüklenmek aracı krikodan düşürebilir.'],
          ['Krikoyu doğru yere koyun', 'Eşik altındaki işaretli noktayı kullanın, yerini kılavuz gösterir.'],
          ['Lastiği değiştirin', 'Sökülen lastiği aracın altına yatırın; kriko kayarsa güvenlik sağlar.'],
          ['Çapraz sıkın', 'Önce elle, araç yere inince anahtarla, yıldız sırasıyla.'],
        ),
        note('Araç krikodayken altına girmeyin ve içinde kimse kalmasın.'),
      ),
      section(
        'stepneyle-surus',
        'Stepneyle yola devam etmek',
        p('Bagajdaki lastik diğerlerinden inceyse “geçici kullanım” içindir. Üzerinde genellikle 80 km/s sınırı yazar. Fren mesafesi uzar, virajda araç farklı davranır. Onunla işinize ya da en yakın lastikçiye gidebilirsiniz, ama şehirlerarası yola çıkmayın.'),
        p('Dört lastikle aynı boydaki stepnede hız sınırı yoktur; yine de yıllardır havası ölçülmemişse önce basıncına bakın. Çekiş yapan aksa ince stepne takmamak için, mümkünse arkadaki sağlam lastiği öne alıp stepneyi arkaya takmak daha dengelidir. Bu konuda aracınızın kılavuzu esastır.'),
      ),
      section(
        'yetisme',
        'Sefere ya da uçağa yetişecekseniz',
        list(
          'Lastikle uğraşmadan önce firmayı arayıp durumu bildirin.',
          'Yolcuları taksiyle gönderip araçta tek kişinin kalması çoğu zaman en az kayıplı çözümdür.',
          'Aracı bırakmanız gerekiyorsa yasak olmayan, güvenli bir yer seçin ve konumunu kaydedin.',
          'Bizi ararken “şu saatte şurada olmam gerekiyor” deyin; mümkün olup olmadığını açıkça söyleriz.',
        ),
        p('Söz veremeyeceğimiz bir süreyi vermeyiz. O anda başka bir araçtaysak bunu bilmek, sizin başka bir plan yapmanızı sağlar.'),
      ),
      section(
        'arama',
        'Kepez’de yerinizi nasıl tarif edersiniz?',
        p('WhatsApp konumu en hızlısıdır. Yazıyla tarif edecekseniz mahalleyi (Boğazkent, Cumhuriyet ya da Hamidiye), cadde adını ve hangi yöne gittiğinizi ekleyin. Bölünmüş yolda yön bilgisi çok önemlidir; yanlış şeritten gelen ekip bir sonraki dönüşe kadar dolaşmak zorunda kalır.'),
        p('Hizmetin nasıl işlediğini [yol yardım sayfamızda](/yol-yardim) görebilirsiniz. Patlayan lastiğin tamir edilip edilmeyeceğini merak ediyorsanız [çivi batan lastik tablomuza](/blog/kepez-lastik-tamiri) bakın.'),
      ),
    ],
    faq: [
      { q: 'Stepnem yok, ne yapmalıyım?', a: 'Tamir kitiniz varsa ve delik sırttaysa kullanabilirsiniz. Yoksa ya da yanak hasarlıysa aracı sürmeden yol yardım çağırın.' },
      { q: 'İnce stepneyle kaç kilometre gidilir?', a: 'Üzerindeki yazıya ve araç kılavuzuna uyun. Amaç yalnızca en yakın lastikçiye ulaşmaktır, günlük kullanım için tasarlanmamıştır.' },
      { q: 'Bijonlar açılmıyor, ne yapayım?', a: 'Zorlayıp başını yuvarlamayın. Kilitli bijon varsa adaptörü gerekir. Açılmıyorsa bizi arayın.' },
      { q: 'Gece de yol yardım veriyor musunuz?', a: 'Yol yardım hattımıza her zaman ulaşabilirsiniz. Konumunuzu ve durumunuzu iletin, size süre bilgisi verelim.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Motor her seferinde tam ısınmadan duruyorsa yağ daha erken eskir. Kepez içinde ya da Kepez–Çanakkale arasında kısa turlar yapan araç, kılavuzların “ağır kullanım” dediği gruba girer ve değişim aralığı genelde kısalır.',
      'Neden böyle olduğunu ve kendi aracınız için doğru aralığı nasıl bulacağınızı anlattık.',
    ],
    keyPoints: [
      'Kısa mesafe, uzun yoldan daha yorucudur.',
      'Kılavuzdaki “ağır kullanım” satırı günlük şehir içi kullanım için yazılmıştır.',
      'Soğuk motorda yakıt ve nem yağa karışır, yağ incelir.',
      'Kırmızı yağ lambası yanınca motor hemen durdurulur.',
      'Doğru yağ, markasıyla değil motorun istediği normla seçilir.',
    ],
    sections: [
      section(
        'kisa-mesafe',
        'Kısa mesafede motorun içinde ne olur?',
        p('Motor suyunun ibresi birkaç dakikada ortaya gelir ama yağın çalışma sıcaklığına ulaşması daha uzun sürer. Okula, markete, işe gidip durduğunuzda yağ hiç tam ısınmamış olur. Soğuk motora daha zengin yakıt verilir, bunun bir kısmı silindir duvarından yağa süzülür. Yanma sırasında oluşan su buharı da karterde yoğuşur.'),
        p('Uzun yolda bunların ikisi de buharlaşıp atılır. Kısa turda ise yağın içinde birikir; yağ incelir, asitlenir ve zamanla çamurlaşır.'),
      ),
      section(
        'agir-kullanim',
        'Siz “ağır kullanım” grubunda mısınız?',
        list(
          'Yolculuklarınızın çoğu 10 kilometreden kısaysa',
          'Araç uzun süre rölantide bekliyorsa (servis, dağıtım, okul önü)',
          'Sık sık dur-kalk yapıyorsanız',
          'Ağır yük taşıyor ya da römork çekiyorsanız',
          'Tozlu yolda, şantiyede çalışıyorsanız',
        ),
        p('Bunlardan biri size uyuyorsa kılavuzdaki normal aralığı değil, ağır kullanım aralığını izleyin. Kitapçığınızda böyle bir satır yoksa ustanıza kullanım şeklinizi anlatın.'),
      ),
      section(
        'aralik',
        'Aralığı nasıl belirlemeli?',
        table(
          'Kullanım şekline göre yaklaşım',
          ['Kullanım', 'Neye göre?', 'Öneri'],
          ['Çoğunlukla uzun yol', 'Kılavuzdaki normal aralık', 'Kilometreyi takip edin'],
          ['Karışık kullanım', 'Normal aralık, süreyi de izleyin', 'Yılda en az bir kontrol'],
          ['Günlük kısa mesafe', 'Ağır kullanım aralığı', 'Seviyeyi ayda bir ölçün'],
          ['Ticari dağıtım', 'Ağır kullanım aralığı, motor saati', 'Kayıt tutun'],
        ),
        p('Araç ekranındaki bakım hatırlatıcısı yararlıdır ama son bakımda sıfırlanmamışsa yanlış gösterir. Değişimden sonra sıfırlandığını kontrol edin.'),
      ),
      section(
        'dizel-partikul',
        'Partikül filtreli dizeller için ayrı bir not',
        p('Partikül filtresi olan dizel araç, biriken kurumu yakmak için belirli aralıklarla yüksek sıcaklığa ihtiyaç duyar. Sürekli kısa mesafe bu işlemi yarıda keser ve yakıtın bir bölümü yağa karışır. Yağ seviyesinin **yükseldiğini** görürseniz sevinmeyin, kontrol ettirin.'),
        p('Bu araçlarda düşük küllü yağ gerekir; ambalajda C2, C3 gibi ACEA sınıfları yazar. Hangisinin doğru olduğu motorun kılavuzunda belirtilir. Arada bir, güvenli bir yolda yarım saat kadar kesintisiz sürüş de filtreye iyi gelir.'),
      ),
      section(
        'uyarilar',
        'Beklemeye gelmeyen belirtiler',
        list(
          '**Kırmızı yağ lambası:** Basınç düşmüştür. Güvenli yerde durun, motoru kapatın, sürmeyin.',
          '**Sarı yağ uyarısı:** Seviye düşük olabilir. İlk fırsatta ölçün.',
          '**Çalıştırınca birkaç saniye süren tıkırtı:** Yağ üst bölgeye geç ulaşıyor olabilir.',
          '**Park yerinde leke:** Kaçağın yerini buldurun.',
          '**Mavi duman ve yağ kokusu:** Motor yağ yakıyor olabilir.',
        ),
        p('Kepez’den Barbaros Sanayi Sitesi’ne gelirken motor zaten ısınmış olur, bu da eski yağın daha iyi süzülmesini sağlar. Uygun saati [telefonla sorun](/iletisim), aynı gelişte [mevsim lastiği geçişini](/blog/kepez-lastik-degisimi) de yaptırabilirsiniz. Aracınız uzun süre yatıyorsa [az kullanılan araçta yağ](/blog/guzelyali-yag-degisimi) yazımız size daha uygun.'),
      ),
    ],
    faq: [
      { q: 'Yağ değişimi kaç kilometrede bir yapılır?', a: 'Motora ve kullanıma göre değişir; doğru değer araç kitapçığındadır. Günlük kısa mesafede kitapçığın ağır kullanım aralığını izleyin.' },
      { q: 'Sabah motoru ısıtmak için beklemeli miyim?', a: 'Uzun süre yerinde çalıştırmak gerekmez. Kısa bir süre sonra yola çıkıp ilk kilometrelerde yüksek devirden kaçınmak daha doğrudur.' },
      { q: 'Farklı marka yağ karıştırılır mı?', a: 'Aynı norm ve viskozitedeyse acil durumda eklenebilir. Bir sonraki değişimde tamamı yenilenmelidir.' },
      { q: 'Yağ lambası yandı, dükkâna kadar gelebilir miyim?', a: 'Kırmızı lamba yandıysa hayır. Motoru durdurun; birkaç kilometre bile motora kalıcı zarar verebilir.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      '205/55 R16 91V yazısında 205 lastiğin milimetre cinsinden genişliği, 55 yanak yüksekliğinin genişliğe oranı, R radyal yapı, 16 inç cinsinden jant çapı, 91 yük endeksi, V ise hız sembolüdür. Sıfır lastik alırken bu bilgilerin tamamı gerekir.',
      'Kepez’den fiyat sormak için arayan sürücülerin çoğu yalnızca jant ölçüsünü söylüyor. Oysa aynı jant ölçüsünde onlarca farklı lastik vardır.',
    ],
    keyPoints: [
      'Ebat, yük endeksi ve hız sembolü birlikte sorulur.',
      'Aracın izin verdiği ölçüler kapı içindeki etikette ve kılavuzda yazar.',
      'Yük endeksi aracın istediğinden düşük olamaz.',
      'Hafif ticaride yanakta “C” işareti aranır.',
      'Üzerindeki lastik, aracın doğru ölçüsü olmayabilir; önceki sahibi değiştirmiş olabilir.',
    ],
    sections: [
      section(
        'ebat-okuma',
        'Lastik yanağındaki her işaretin anlamı',
        table(
          '205/55 R16 91V XL örneği',
          ['İşaret', 'Anlamı', 'Yanlış seçilirse'],
          ['205', 'Taban genişliği (mm)', 'Çamurluğa sürtme, jantla uyumsuzluk'],
          ['55', 'Yanak yüksekliği / genişlik oranı (%)', 'Hız göstergesi yanılır'],
          ['R', 'Radyal gövde yapısı', '—'],
          ['16', 'Jant çapı (inç)', 'Lastik takılamaz'],
          ['91', 'Yük endeksi: lastik başına 615 kg', 'Aşırı yük, ısınma'],
          ['V', 'Hız sembolü: 240 km/s', 'Muayenede ve güvenlikte sorun'],
          ['XL', 'Güçlendirilmiş gövde', 'Aracın istediği yük karşılanmaz'],
        ),
        p('Yanakta ayrıca “M+S” ya da dağ içinde kar tanesi simgesi bulunabilir; ikincisi kış koşulları için test edildiğini gösterir. “Outside” yazısı lastiğin dış yüzünü, ok işareti dönüş yönünü belirtir.'),
      ),
      section(
        'dogru-olcu',
        'Aracınızın doğru ölçüsünü nereden öğrenirsiniz?',
        steps(
          ['Kapı direğine bakın', 'Sürücü kapısını açınca görünen etikette onaylı ebat ve basınçlar yazar.'],
          ['Kılavuzu kontrol edin', 'Birden fazla izinli ölçü varsa hepsi listelenir.'],
          ['Mevcut lastiği okuyun', 'Etiketle aynı mı? Değilse nedenini sorun.'],
          ['Dördünü de karşılaştırın', 'Bazı araçlarda ön ve arka lastik ölçüsü farklıdır.'],
        ),
      ),
      section(
        'ticari-arac',
        'Kamyonet ve panelvanda “C” farkı',
        p('Hafif ticari araçlar için üretilen lastikte ebadın sonunda C harfi ve iki yük endeksi bulunur: 195/75 R16C 107/105 gibi. İlk sayı tek teker, ikinci sayı çift teker kullanım içindir. Gövdesi daha dayanıklıdır, daha yüksek hava ile çalışır.'),
        p('Aynı ebattaki binek lastiği daha ucuz olduğu için cazip gelebilir. Ama yüklü araçta yanak fazla esner, ısınır ve dağılır. Kepez’de limana, depoya ya da şantiyeye yük taşıyorsanız bu noktada tasarruf yapmayın.'),
      ),
      section(
        'buyuk-jant',
        'Jant büyütmek isteyenlere',
        p('Jant çapı büyüdüğünde yanağın incelmesi gerekir ki tekerleğin toplam çapı aynı kalsın. Aksi halde hız göstergesi, ABS ve vites geçişleri etkilenir. İnce yanak görünümü değiştirir, fakat çukurda jantı daha az korur ve sürüşü sertleştirir. Kılavuzda yer almayan bir ölçüye geçmeden önce muayene ve ruhsat yönünü de araştırın.'),
      ),
      section(
        'fiyat-sorma',
        'Fiyat sorarken bunları hazırlayın',
        list(
          'Ebadın tamamı: genişlik, oran, jant, yük ve hız kodu',
          'Aracın marka, model ve yılı',
          'Kaç adet istediğiniz',
          'Yaz, kış ya da dört mevsim tercihiniz',
          'Yıllık kilometreniz ve yük taşıyıp taşımadığınız',
        ),
        p('En kolayı lastik yanağının net bir fotoğrafını WhatsApp’tan göndermektir. Lassa, Continental, Laufenn, Matador ve GoodYear modellerimizi [katalogda](/lastikler) görebilirsiniz. Mevsim tipi konusunda kararsızsanız [yaz mı, dört mevsim mi](/blog/guzelyali-sifir-lastik) yazımız yardımcı olur. Montaj için adresimiz [iletişim sayfasında](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Yük endeksi daha yüksek lastik takabilir miyim?', a: 'Evet, daha yüksek yük endeksi genellikle sorun olmaz. Daha düşük olanı takmayın.' },
      { q: 'Hız sembolü daha düşük lastik olur mu?', a: 'Kural olarak aracın istediği sembolün altına inilmez. Kış lastiklerinde bazı istisnalar vardır; emin olmak için sorun.' },
      { q: '205 yerine 195 lastik takılır mı?', a: 'Yalnızca araç üreticisi o ölçüye izin veriyorsa. Etikette ya da kılavuzda yazmıyorsa takmayın.' },
      { q: 'Lastik fiyatlarını neden sitede göremiyorum?', a: 'Fiyat ebada, modele ve stoğa göre sık değişiyor. Güncel rakamı telefonda hemen paylaşıyoruz.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'İkinci el lastik alırken sırasıyla üretim tarihine, diş derinliğine, yanağa, iç yüzeye, eski tamir izine, topuğa, aşınma biçimine ve ebada bakın. Bu sekiz noktadan biri olumsuzsa lastik ucuz değil, risklidir.',
      'Kepez’de ikinci el lastik arayanların yanında götürebileceği kısa bir kontrol listesi hazırladık.',
    ],
    keyPoints: [
      'Lastiği janta takılmadan önce, içi görünürken inceleyin.',
      'Diş yalnızca ortadan değil, en az üç noktadan ölçülür.',
      'Parlatıcı sürülmüş lastikte çatlaklar gizlenebilir; silip bakın.',
      'Yanak ya da omuz tamiri varsa almayın.',
      'Takıldıktan sonra balans davranışı son sınavdır.',
    ],
    sections: [
      section(
        'sekiz-nokta',
        '8 maddelik kontrol listesi',
        steps(
          ['Üretim tarihi', 'DOT kodunun son dört hanesi hafta ve yıldır. Yaşını hesaplayın.'],
          ['Diş derinliği', 'İç kenar, orta ve dış kenarda ayrı ayrı ölçün. Yasal sınır 1,6 mm’dir, satın alırken bunun çok üstünü arayın.'],
          ['Yanak', 'Elinizi gezdirin; şişlik parmakla hissedilir. Kesik ve çatlaklara ışık tutun.'],
          ['İç yüzey', 'Yanak hizasında koyu halka ya da kauçuk tozu, havasız kullanım izidir.'],
          ['Tamir izi', 'Sırttaki düzgün bir yama kabul edilebilir. Yerini ve sayısını sorun.'],
          ['Topuk', 'Janta oturan kenarda kopma, tel çıkması ya da ezik olmamalı.'],
          ['Aşınma biçimi', 'Tek kenarı bitmiş lastik ses yapar ve titretir.'],
          ['Ebat ve endeks', 'Aracınızın etiketindeki değerlerle karşılaştırın.'],
        ),
      ),
      section(
        'dis-olcumu',
        'Kumpas yoksa diş nasıl ölçülür?',
        p('Lastik ana oluklarının içinde küçük kauçuk çıkıntılar vardır; üzerleri 1,6 mm’yi gösterir. Yanaktaki TWI yazısı ya da küçük üçgen, bu çıkıntıların hizasını işaret eder. Diş ile çıkıntı arasında gözle görülür bir fark yoksa lastiğin ömrü bitmiştir.'),
        p('Ucuz bir plastik diş ölçer cebe sığar ve tahmini ortadan kaldırır. Yeni bir binek lastiğinde diş genellikle 7–8 mm civarındadır. 4 mm ölçüyorsanız kullanılabilir dişin yarısından fazlası gitmiş demektir, çünkü son 1,6 mm kullanılamaz.'),
      ),
      section(
        'soru-listesi',
        'Satıcıya sorulacak sorular',
        list(
          'Bu lastik hangi araçtan söküldü ve neden?',
          'İki ya da dört adet eşi var mı, üretim tarihleri yakın mı?',
          'Tamir görmüş mü, neresinden?',
          'Hava basılıp kaçak kontrolü yapıldı mı?',
          'Takınca balansta sorun çıkarsa ne olacak?',
        ),
        note('Bu soruları bize de sorun. İadeyi, varsa güvenceyi ve montaj koşullarını satın almadan önce netleştirmek iki taraf için de iyidir.'),
      ),
      section(
        'internet',
        'Fotoğrafa bakarak lastik alınır mı?',
        p('Zor. Fotoğrafta iç yüzey, topuk ve kılcal çatlak görünmez; en sık saklanan kusurlar da bunlardır. Mecbursanız DOT kodunun, üç noktadan diş ölçümünün ve iç yüzeyin yakın fotoğrafını isteyin. Kargo ücretini ve sonradan ödeyeceğiniz montajla balansı da fiyata ekleyin.'),
        p('Yerinde görüp takılmasını izlemek bu belirsizliği ortadan kaldırır. Sorun montajda ortaya çıkarsa aynı anda konuşulur.'),
      ),
      section(
        'takildiktan-sonra',
        'Takıldıktan sonraki ilk hafta',
        list(
          'Ertesi sabah soğukken havasını ölçün.',
          'Düz ve boş bir yolda 80–90 km/s civarında titreme olup olmadığına dikkat edin.',
          'Birkaç yüz kilometre sonra bijonları ve yanakları yeniden kontrol edin.',
          'Yeni bir uğultu başladıysa lastiği ustaya gösterin.',
        ),
        p('İkinci el stoğumuz ebada göre değiştiği için gelmeden önce [arayıp ölçünüzü söyleyin](/iletisim). İki seçeneğin bütçesini karşılaştırmak isterseniz [ikinci el mi, sıfır mı](/blog/dardanos-ikinci-el-lastik) yazımızda basit bir hesap var. Sıfır modeller için [lastik kataloğu](/lastikler).'),
      ),
    ],
    faq: [
      { q: 'İkinci el lastik güvenli midir?', a: 'Yaşı uygun, dişi yeterli, yanağı ve içi hasarsız lastik düşük tempolu kullanımda iş görür. İncelenmeden alınan lastik güvenli sayılmaz.' },
      { q: 'Diş derinliği en az kaç olmalı?', a: 'Yasal alt sınır 1,6 mm’dir. Satın alırken 5 mm ve üzerini hedefleyin; daha azı kısa sürede yeniden masraf çıkarır.' },
      { q: 'Tamirli ikinci el lastik alınır mı?', a: 'Tamir sırt bölgesinde, tek ve düzgün yapılmışsa olabilir. Omuz ve yanak tamiri kesinlikle kabul edilmemelidir.' },
      { q: 'Kaplama lastik ile ikinci el lastik aynı şey mi?', a: 'Hayır. Kaplamada eski gövdeye yeni sırt işlenir, ikinci elde lastik olduğu gibi satılır. Hangisini aldığınızı mutlaka sorun.' },
    ],
  },
};
