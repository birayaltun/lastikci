// Kemalpaşa yazıları. Ortak bakış: çarşı ve esnaf, iskeleye ve Kordon’a yakınlık, yük taşıyan küçük ticari araçlar.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const KEMALPASA: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Yük taşıyan araçta lastiğin ne zaman değişeceğini kilometre değil, arka lastiklerin aşınması ve yanağın durumu belirler. Arka dişler önden hızlı bitiyorsa araç çoğu zaman yüklü ve eksik havayla kullanılıyordur.',
      'Kemalpaşa’da çarşıya mal taşıyan, gün içinde defalarca yükleyip boşaltan esnaf için lastik masrafını düşürecek noktaları topladık.',
    ],
    keyPoints: [
      'Boş ve dolu araç için iki ayrı basınç değeri vardır.',
      'Aşırı yük, lastiği dişten önce yanaktan bitirir.',
      '“C” işaretli lastik gereken araca binek lastiği takılmaz.',
      'Haftalık basınç kontrolü en ucuz bakımdır.',
      'Değişimi işin en az olduğu güne planlamak gün kaybını önler.',
    ],
    sections: [
      section(
        'asinma',
        'Aşınma biçimi işletmenize ne söyler?',
        table(
          'Arka ve ön lastiğe bakın',
          ['Aşınma', 'Olası neden', 'Düzeltme'],
          ['Arkada iki kenar bitmiş', 'Yüklü ve havası eksik', 'Yüke göre basınç'],
          ['Arkada orta şerit bitmiş', 'Boşken fazla hava', 'Boş araç değerine dönüş'],
          ['Önde tek kenar bitmiş', 'Rot ayarı', 'Ön düzen kontrolü'],
          ['Yanakta kılcal çatlak', 'Yaş ve sürekli yük', 'Değişim planı'],
          ['Sırtta kopuk parçalar', 'Kaldırıma yüklü çıkma', 'Park alışkanlığı'],
        ),
      ),
      section(
        'yuk',
        'Yükü lastiğin gözünden hesaplayın',
        p('Yanaktaki yük endeksi tek lastiğin taşıyabileceği ağırlığı gösterir. Örneğin 104 endeksi 900 kilograma karşılık gelir. Arka akstaki iki lastiğin toplamı kâğıt üzerinde yeterli görünse de bu değer ancak doğru basınçta geçerlidir.'),
        p('Ruhsattaki azami yüklü ağırlığı aşmayın. Yükü yalnızca arka kapıya yakın dizmek arka lastiklere tasarlanandan çok ağırlık bindirir; ağır kolileri aks üzerine ve öne yakın yerleştirin.'),
        note('Sabah yüklenip öğlen boşalan araçta her seferinde hava değiştirmek pratik değildir. Günün ağır bölümündeki yüke göre ayarlayın ve değeri kılavuzdan doğrulayın.'),
      ),
      section(
        'gun-kaybetmemek',
        'İşi aksatmadan değişim',
        steps(
          ['Ölçüyü çıkarın', 'Lastik ebadını, “C” işaretini ve çift yazılı yük değerini fotoğraflayın.'],
          ['Önceden sorun', 'Ticari ebatlar her zaman hazır bulunmayabilir.'],
          ['Aracı boşaltın', 'Boş araç hem güvenli kaldırılır hem çabuk biter.'],
          ['Sakin saati seçin', 'Mal dağıtımının bittiği saati telefonla ayarlayın.'],
          ['Yedeği düşünün', 'Sökülenlerden iyi durumda olanı stepneye ayırın.'],
        ),
      ),
      section(
        'maliyet',
        'Masrafı düşüren küçük alışkanlıklar',
        list(
          'Araçta basınç ölçer bulundurun, her pazartesi soğukken ölçün.',
          'Her 10.000 kilometrede ön ve arka lastiklerin yerini değiştirmeyi sorun.',
          'Aracı birden fazla kişi kullanıyorsa kontrolü bir kişiye verin.',
          'Kilometre ve değişim tarihini torpidoda bir karta yazın.',
        ),
        p('Şehirler arası mal taşıyorsanız 15 Kasım–15 Nisan arasında kış lastiği zorunluluğu da takviminizde olsun; ayrıntılar [geçiş takvimi](/blog/kepez-lastik-degisimi) yazımızda. Kullanılmış ticari lastik düşünenler [ikinci el ticari lastik](/blog/kemalpasa-ikinci-el-lastik) rehberine baksın.'),
        p('Kemalpaşa’dan ebat fotoğrafını ve uygun saatinizi [WhatsApp’tan iletin](/iletisim). Balans ayarı lastik değişimine dahildir.'),
      ),
    ],
    faq: [
      { q: 'Ticari araçta yalnızca arka lastikleri değiştirebilir miyim?', a: 'Ön lastiklerin dişi ve yaşı uygunsa evet. Aynı akstaki iki lastik birlikte değişmelidir.' },
      { q: 'Yüklü araçta lastik havası ne kadar olmalı?', a: 'Kapı etiketindeki yüklü değer esas alınır. Ticari araçlarda bu değer binek araçlardan belirgin yüksektir, tahminle ayarlamayın.' },
      { q: 'Fiyat aynıysa binek lastiği takılır mı?', a: 'Hayır. Araç “C” tipi ya da yüksek yük endeksi istiyorsa binek lastiği yükü güvenle taşımaz.' },
      { q: 'Birden fazla aracımız var, birlikte bakılır mı?', a: 'Ebatları ve araç sayısını önceden yazın. Sırayla gelecek şekilde plan yapmak ikimiz için de kolay olur.' },
      { q: 'Aracı boşaltmadan lastik değişir mi?', a: 'Hafif yükte mümkün olabilir, ağır yükte önermeyiz. Kaldırma noktaları zorlanır ve yük kayabilir. Gelmeden önce aracın boş mu dolu mu olduğunu söyleyin.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Cam ya da sac parçasının açtığı kesik sırttaysa ve gövde katmanına ulaşmadıysa lastik kullanılmaya devam edebilir. Kesik hava kaçırıyorsa içine bakılır; altı milimetreden büyük, tel görünen ya da yanağa uzanan kesikler tamir edilmez.',
      'Kemalpaşa’da çarşı içinde yük indirip bindirirken kırık cam ve ambalaj telinin üzerinden geçmek kolaydır. Kesiği delikten ayırmanın yolunu anlattık.',
    ],
    keyPoints: [
      'Çivi delik açar, cam keser; tamir kuralları aynı sonucu vermez.',
      'Kesiğin derinliği, uzunluğundan önce gelir.',
      'Sırtta tel görünüyorsa lastiğin ömrü bitmiştir.',
      'Oluğa sıkışan cam her turda daha derine iner.',
      'Kesik yeri suyla temas ederse içerideki teller paslanabilir.',
    ],
    sections: [
      section(
        'delik-kesik',
        'Delik ile kesik arasındaki fark',
        p('Çivi lastiğin iplerini çoğunlukla aralayarak geçer. Geriye küçük, yuvarlak bir kanal kalır ve içten kapatılabilir. Keskin bir sac ise ipleri ve çelik telleri keserek ilerler. Dışarıdan aynı boyda görünen iki izden biri tamir edilir, diğeri edilmez.'),
        table(
          'Kesiğe göre karar',
          ['Kesiğin yeri ve hâli', 'Hava', 'Karar'],
          ['Sırt bloğunda yüzeysel', 'Tutuyor', 'Temizle ve takip et'],
          ['Oluk dibinde, derin', 'Tutuyor', 'Ustaya göster'],
          ['Sırtta, 6 mm’ye kadar', 'Kaçırıyor', 'İçten kontrol, uygunsa tamir'],
          ['Sırtta, tel görünüyor', 'Fark etmez', 'Değişim'],
          ['Omuz ya da yanakta', 'Fark etmez', 'Değişim'],
        ),
      ),
      section(
        'camin-uzerinden',
        'Kırık camın üzerinden geçtiyseniz',
        steps(
          ['Uygun yerde durun', 'Cam alanından çıkın, geri manevrayla tekrar üzerinden geçmeyin.'],
          ['Sırta bakın', 'Aracı yarım tur ilerletip lastiğin diğer yarısını da görün.'],
          ['Yüzeydekileri alın', 'Eldivenle ya da penseyle gevşek parçaları temizleyin.'],
          ['Derindekine dokunmayın', 'Gömülü parça deliği kapatıyor olabilir; önce basıncı ölçün.'],
          ['Akşam yeniden ölçün', 'Düşüş varsa lastiği servise getirin.'],
        ),
      ),
      section(
        'gizli-tehlike',
        'Hava tutan kesik neden izlenir?',
        p('Sırtın altındaki çelik kuşak lastiğin şeklini korur. Derin kesikten giren su ve tuz bu telleri paslandırır. Pas kauçukla telin arasını açar ve haftalar sonra sırtta kabarma başlar. Lastik hava kaybetmediği için sürücü sorunu fark etmez.'),
        list(
          'Kesiğin yanına tebeşirle işaret koyup fotoğrafını çekin.',
          'İki haftada bir aynı yere bakın, uzuyor mu karşılaştırın.',
          'Belirli bir hızda yeni titreşim başlarsa beklemeyin.',
        ),
      ),
      section(
        'esnaf-onlemi',
        'Yükleme yerinde alınacak önlem',
        list(
          'Yanaşmadan önce zemindeki palet çivisi ve çember telini süpürün.',
          'Araçta küçük bir süpürge ve eldiven taşıyın.',
          'Metal kepenk rayının üzerine lastiği bırakmayın.',
        ),
        note('Kesiği hızlı yapıştırıcıyla doldurmak ustanın hasarı görmesini zorlaştırır. Olduğu gibi getirin.'),
        p('Çivi battıysa [çivi ve vida rehberine](/blog/kepez-lastik-tamiri), tamir yöntemini merak ediyorsanız [fitil, yama ve mantar](/blog/dardanos-lastik-tamiri) yazısına bakın. Kemalpaşa’dan kesiğin yakın ve uzak iki fotoğrafını [gönderin](/iletisim). Lastik indiyse aracı sürmeden [yol yardım](/yol-yardim) isteyin.'),
      ),
    ],
    faq: [
      { q: 'Sırttaki küçük kesikler normal mi?', a: 'Yüzeysel çizikler zamanla her lastikte olur. Oluğun dibine inen ya da açılıp kapanan kesik gösterilmelidir.' },
      { q: 'Cam parçasını kendim çıkarabilir miyim?', a: 'Yüzeyde ve gevşekse evet. Derine gömülüyse çıkarmayın, hava birden boşalabilir.' },
      { q: 'Kesik lastikle yük taşınır mı?', a: 'Derinliği bilinmeden hayır. Yük, kesiği açar ve ısıyı artırır.' },
      { q: 'Kesiğe dıştan fitil atılır mı?', a: 'Fitil yuvarlak delik içindir. Uzun kesiği kapatmaz ve lastiği daha çok açabilir.' },
      { q: 'Aracın altına giren çember teli lastiğe zarar verir mi?', a: 'Verebilir. Tel, aksa ya da frene dolanıp lastiğin görünmeyen iç yanağını kesebilir. Tıkırtı ya da sürtme sesi duyarsanız durun. Aracı çalıştırıp çözülmesini beklemeyin; motor kapalıyken bakın, sıkıştıysa çekmeden yardım isteyin.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Feribot sırasında lastiğinizin indiğini görürseniz görevliye haber verin, sıradan güvenli biçimde ayrılın ve gemiye inik lastikle binmeyin. Güvertede lastik değiştirmek hem yasaklanabilir hem tehlikelidir; sefer kaçar, bir sonrakine binilir.',
      'Kemalpaşa iskeleye ve Kordon’a yakın bir mahalle. Karşıya geçerken ya da çarşıda işiniz varken lastiğiniz inerse sırasıyla ne yapacağınızı yazdık.',
    ],
    keyPoints: [
      'Görevliye erken haber vermek arkanızdaki sırayı da rahatlatır.',
      'İnik lastik rampada janta binip yırtılabilir.',
      'Sıraya girmeden yapılan kısa bakış sorunu önler.',
      'Yardım çağırırken hangi tarafta olduğunuzu söyleyin.',
      'Karşıya geçtiyseniz oradaki yardım seçeneklerini de sorun.',
    ],
    sections: [
      section(
        'sirada',
        'Feribot sırasında ne yapmalı?',
        steps(
          ['Dörtlüleri yakın', 'Arkadaki araç sizin yerinizde kalacağınızı bilsin.'],
          ['Görevliyi çağırın', 'Kenara alınacak yeri onlar gösterir.'],
          ['Kısa mesafe yanaşın', 'Yalnızca sıradan çıkacak kadar, yürüme hızında ilerleyin.'],
          ['Lastiğe bakın', 'Şişirilebilir mi, stepne mi gerekiyor?'],
          ['Biletinizi sorun', 'Sonraki seferde kullanılıp kullanılmayacağını gişeden öğrenin.'],
          ['Arayın', 'İskele tarafında olduğunuzu ve aracın kenara alındığını söyleyin.'],
        ),
      ),
      section(
        'gemide-fark',
        'Gemide fark ettiyseniz',
        p('Araç güvertesinde aralıklar dardır ve gemi hareket eder; kriko kullanılmaz. Mürettebata haber verin, küçük kompresörünüz varsa izin isteyip yalnızca hava tamamlayın. Yanaşınca inişte size öncelik ya da yardım verebilirler.'),
        p('İniş rampasında yavaş olun. Yarım inik lastik rampa kenarında jantla demir arasında sıkışır. İner inmez ilk güvenli cepte durun ve durumu yeniden değerlendirin.'),
        note('Yarımada tarafında kaldıysanız bunu telefonda ilk söyleyeceğiniz şey yapın. Ulaşım süresi değişir; oradaki bir servis daha hızlı olabilir.'),
      ),
      section(
        'carsida',
        'Çarşı içinde kaldıysanız',
        table(
          'Nerede bekleyebilirsiniz?',
          ['Yer', 'Yapılacak'],
          ['Yükleme alanı', 'Esnafa haber verip aracın üzerine not bırakın'],
          ['Dar, tek yönlü sokak', 'Geçişi kapatıyorsanız hemen arayın'],
          ['Otopark', 'Görevliye bölüm ve plaka bildirin'],
          ['Yayaya açık alan yakını', 'Araç girişine izin verilen kapıyı tarif edin'],
        ),
        p('Kalabalık bir sokakta lastik değiştirirken bijonlar kolayca kaybolur. Söktüğünüz parçaları jant kapağının içine koyun ve çocukların çevrede durmasına izin vermeyin.'),
      ),
      section(
        'sefer-oncesi',
        'Sefere çıkmadan bir dakikalık bakış',
        list(
          'Dört lastiğe karşıdan bakın; basık duran var mı?',
          'Basınç uyarısı yanıyorsa sıraya girmeden ölçün.',
          'Bagaj dolu olsa da stepneye ulaşabildiğinizden emin olun.',
          'Telefonunuz şarjlı olsun.',
        ),
        p('Kepez tarafındaki limanı kullanıyorsanız [sefere yetişirken lastik patlarsa](/blog/kepez-yol-yardim) yazısına bakın. Uzun yol planınız varsa [yola çıkmadan bir hafta önceki kontrol](/blog/ismetpasa-lastik-degisimi) işinize yarar.'),
        p('Kemalpaşa’da yolda kaldığınızda konumu ve en yakın işletmenin adını yazıp [yol yardım hattımızı](/yol-yardim) arayın.'),
      ),
    ],
    faq: [
      { q: 'İnik lastikle feribota binebilir miyim?', a: 'Binmeyin. Rampada lastik ve jant zarar görür, inişte arkadaki araçları da bekletirsiniz.' },
      { q: 'Feribotta tamir spreyi kullanılır mı?', a: 'Kapalı güvertede kullanmayın; bazı ürünler yanıcıdır. İnince açık havada, etiketindeki talimata göre kullanın.' },
      { q: 'Gelibolu tarafına da geliyor musunuz?', a: 'Konumunuzu ve durumu telefonda söyleyin. Mesafeye ve o anki duruma göre ne yapılabileceğini konuşalım.' },
      { q: 'Çarşıda aracı bırakıp gitsem olur mu?', a: 'Trafiği kapatmıyorsa ve park yasağı yoksa olabilir. Ön cama telefon numaranızı bırakın.' },
      { q: 'Randevulu bir seferi kaçırırsam ne yapmalıyım?', a: 'Önce işletmenin gişesine ya da müşteri hattına durumu anlatın; değişiklik koşulları sefere ve bilet türüne göre farklıdır. Lastik yerinde stepneye geçilecek durumdaysa bir sonraki sefere yetişme ihtimaliniz olur. Lastik değişmesi gerekiyorsa acele etmeyin, aracı yola hazır hâle getirip öyle binin. Karşıya geçince önünüzde uzun yol varsa eksik havayla ya da ince stepneyle devam etmemek gerekir.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Gün boyu dur-kalk yapan dağıtım aracında motor, göstergedeki kilometreden daha çok çalışır. Yağı yalnızca kilometreye göre değil, çalışma saatine ve takvime göre de değiştirmek gerekir; üreticinin ağır kullanım aralığını esas alın.',
      'Kemalpaşa çarşısında günde birkaç kilometre yapıp saatlerce çalışan araçlar bunun tipik örneğidir.',
    ],
    keyPoints: [
      'Rölantide geçen süre kilometreye yazılmaz ama yağı eskitir.',
      'Ağır kullanım aralığı çoğu kılavuzda ayrı satırda verilir.',
      'Yükleme sırasında motoru kapatmak hem yağ hem yakıt kazandırır.',
      'Dizel araçta sürekli kısa yol, partikül filtresini de yorar.',
      'Araç işin parçasıysa bakım tarihi muhasebe takviminde olmalıdır.',
    ],
    sections: [
      section(
        'saat-kilometre',
        'Kilometre değil, saat',
        p('Bir örnekle bakalım. Günde 20 kilometreyi ortalama 10 km/s hızla yapan araç iki saat çalışır. Aynı iki saatte uzun yoldaki bir araç 180 kilometre gider. Göstergede dokuz kat fark vardır, ama iki motor da aynı süre dönmüştür.'),
        table(
          'Aynı çalışma süresi, farklı kilometre',
          ['Kullanım', 'Ortalama hız', '100 saatte yol'],
          ['Çarşı içi dağıtım', '10 km/s', '1.000 km'],
          ['Şehir içi karışık', '30 km/s', '3.000 km'],
          ['Şehirler arası', '90 km/s', '9.000 km'],
        ),
        p('Bu hesap kesin bir kural değil, düşünme biçimidir. Aracınızda motor çalışma saati gösteriliyorsa not edin; gösterilmiyorsa günlük süreyi tahmin edip bakım aralığını ustayla birlikte kısaltın.'),
      ),
      section(
        'rolanti',
        'Rölantide yağa ne olur?',
        p('Düşük devirde yanma daha soğuktur. Yanmamış yakıt ve su buharı yağa karışır, uzun yolda buharlaşacak nem içeride kalır. Yağ inceldikçe yataklar arasında oluşturduğu film zayıflar. Kapağın altındaki krem renkli köpük, nemin ilk işaretlerinden biridir.'),
        note('Köpük, motor ısındıkça kayboluyorsa çoğunlukla kısa yol nemidir. Sürekli artıyor ve antifriz de eksiliyorsa conta arızası olabilir, bekletmeyin.'),
      ),
      section(
        'esnaf-plani',
        'Dükkân aracı için bakım planı',
        steps(
          ['Kılavuza bakın', '“Ağır koşullar” satırındaki kilometre ve süreyi bulun.'],
          ['Hangisi önceyse', 'Kilometre ya da takvimden ilk dolanı esas alın.'],
          ['Haftalık ölçün', 'Pazartesi sabahı yağ ve lastik havasını birlikte kontrol edin.'],
          ['Ayda bir uzun sürün', 'Dizel aracı yarım saat kadar sabit hızda kullanmak nemi ve kurumu azaltır.'],
          ['Yedek gün belirleyin', 'Değişimi dağıtımın en hafif olduğu güne koyun.'],
        ),
      ),
      section(
        'kapatmak',
        'Motoru kapatmalı mı?',
        p('Mal indirme birkaç dakikadan uzun sürecekse kapatın. Sıcak motoru yeniden çalıştırmak, on dakika rölantide bırakmaktan daha az yıpratır. Soğutuculu araçta kompresör motorla çalışıyorsa üreticinin talimatına uyun.'),
        list(
          'Turbolu motoru ağır yükten sonra bir dakika kadar rölantide dinlendirip kapatın.',
          'Akü zayıfsa sık çalıştırma sorun çıkarır; önce aküyü ölçtürün.',
        ),
        p('Özel aracınız için [kısa mesafede yağ ömrü](/blog/kepez-yag-degisimi) yazısına, geciken bakımın sonuçları için [yağ değişimi ertelenirse](/blog/namik-kemal-yag-degisimi) yazısına bakın.'),
        p('Kemalpaşa’dan gelmeden önce aracınızın motorunu, günlük kullanımını ve boş saatinizi [bize söyleyin](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Az kilometre yaptım, yağ neden siyah?', a: 'Dizel motorda yağ kısa sürede kararır, bu normaldir. Karar için renge değil süreye ve kullanıma bakın.' },
      { q: 'Start-stop sistemi motora zarar verir mi?', a: 'Bu sistemli araçların marş ve yatakları buna göre tasarlanır. Doğru yağ ve sağlam akü kullanmak yeterlidir.' },
      { q: 'Ağır kullanım aralığı ne kadar kısadır?', a: 'Üreticiye göre değişir, sıklıkla normal aralığın yarısı civarındadır. Kılavuzdaki satırı esas alın.' },
      { q: 'Yağ ömrü göstergesine güvenebilir miyim?', a: 'Birçok sistem rölanti ve sıcaklığı hesaba katar. Yine de takvim sınırını geçmeyin ve seviyeyi elle ölçün.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Kış lastiği alırken yanakta üç tepeli dağ içinde kar tanesi sembolünü (3PMSF) arayın. Bu işaret lastiğin karda belirli bir testi geçtiğini gösterir; yalnızca M+S yazısı ise üreticinin beyanıdır ve tek başına kış performansı kanıtı değildir.',
      'Kemalpaşa’dan her yıl kasım yaklaşırken “hangi yazıya bakayım?” sorusu geliyor. İşaretleri ve satın alma sırasını anlattık.',
    ],
    keyPoints: [
      '3PMSF sembolü test sonucuna, M+S yazısı beyana dayanır.',
      'Kış lastiğinin farkı yalnızca desen değil, soğukta yumuşak kalan hamurdur.',
      'İki kış lastiği değil, dört kış lastiği takılır.',
      'Diş 4 mm’nin altına inince kar performansı hızla düşer.',
      'Kasım öncesi sormak hem ebat hem gün seçeneği bırakır.',
    ],
    sections: [
      section(
        'semboller',
        'Yanaktaki kış işaretleri',
        table(
          'İşaretlerin anlamı',
          ['İşaret', 'Ne anlatır?', 'Nerede görülür?'],
          ['3PMSF (dağ ve kar tanesi)', 'Karda test edilmiştir', 'Kış ve birçok dört mevsim lastik'],
          ['M+S', 'Çamur ve kar beyanı', 'Kış, dört mevsim, bazı arazi lastikleri'],
          ['Yalnızca kar tanesi resmi', 'Reklam öğesi olabilir', 'Kutuda ya da ilanda'],
          ['Ice grip sembolü', 'Buz tutunması', 'Kuzey tipi lastikler'],
        ),
        note('Ticari araçla şehirler arası taşımacılık yapıyorsanız hangi işaretin kabul edildiğini güncel tebliğden doğrulayın.'),
      ),
      section(
        'hamur',
        'Kış lastiği neden soğukta tutunur?',
        p('Yaz lastiğinin hamuru sıcakta sağlam kalacak şekilde hazırlanır ve soğukta sertleşir. Kış lastiği daha fazla doğal kauçuk ve silika içerdiği için 7°C’nin altında da esner. Sırttaki ince kılcal kanallar karı ısırır, ıslak asfalttaki su filmini böler.'),
        p('Çanakkale merkezde yoğun kar her yıl uzun sürmeyebilir. Buna karşılık soğuk ve ıslak sabahlar aylarca devam eder. Çevre ilçelere ya da yüksek kesimlere gidiyorsanız fark daha da belirginleşir.'),
      ),
      section(
        'neden-dort',
        'Neden dört lastik?',
        p('Yalnızca öne kış lastiği takılan araçta ön taraf tutunur, arka taraf kayar. İlk ıslak virajda aracın arkası öne geçmeye çalışır. Yalnızca arkaya takıldığında ise araç dönmez, düz gider. Dört lastik birlikte takıldığında davranış öngörülebilir kalır.'),
      ),
      section(
        'satin-alma',
        'Satın alırken izlenecek sıra',
        steps(
          ['Ebadı doğrulayın', 'Kılavuzda kış için izin verilen daha dar ebat olabilir.'],
          ['Yıllık kışlık kilometreyi hesaplayın', 'Az kullanıyorsanız dört mevsim lastik de masada olsun.'],
          ['Islak tutunma harfine bakın', 'Kışın günlerin çoğu karlı değil, ıslaktır.'],
          ['Üretim tarihini kontrol edin', 'Kış lastiği birkaç mevsim kullanılacağı için taze üretim avantajdır.'],
          ['Saklama yerini düşünün', 'Sökülen yaz takımı serin ve karanlık yerde durmalıdır.'],
        ),
        p('Yaz, kış ve dört mevsim arasında kararsızsanız [karşılaştırma yazımızı](/blog/guzelyali-sifir-lastik), takma zamanı için [geçiş takvimini](/blog/kepez-lastik-degisimi) okuyun. Markaları [lastikler sayfasında](/lastikler) görebilirsiniz.'),
        p('Kemalpaşa’dan ebadınızı ve bütçenizi [iletin](/iletisim). İstediğiniz model elimizde değilse bunu gelmeden önce söyleyelim.'),
      ),
    ],
    faq: [
      { q: 'M+S yazan lastik kış lastiği midir?', a: 'Her zaman değil. Yanında 3PMSF sembolü yoksa kar performansı testle doğrulanmış sayılmaz.' },
      { q: 'Kış lastiği varken zincir gerekir mi?', a: 'Yoğun kar ve buzda ya da levhanın zorunlu kıldığı yolda gerekebilir. Dağ yoluna çıkıyorsanız bagajda bulundurun.' },
      { q: 'Kış lastiği kaç mevsim kullanılır?', a: 'Kilometreye bağlıdır. Dişi 4 mm’nin üstünde, yaşı uygun ve hamuru yumuşaksa kullanılmaya devam eder.' },
      { q: 'Dar kış lastiği daha mı iyi?', a: 'Karda ve su birikintisinde avantaj sağlayabilir. Yalnızca aracın onaylı ebatları arasından seçilmelidir.' },
      { q: 'Yazlık lastiklerim yeni, yine de kış lastiği almalı mıyım?', a: 'Soğuk aylarda her sabah yola çıkıyorsanız fayda sağlar. İki takım dönüşümlü kullanıldığı için her biri daha geç biter; masraf sandığınız kadar ikiye katlanmaz.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'Hafif ticari araca ikinci el lastik alınacaksa ilk şart yük endeksidir. Lastik “C” tipi, aracın istediği yük değerinde ve kaplama değilse, ardından yaşı ve iç yüzeyi incelenir. Bu üç koşuldan biri tutmuyorsa ucuz lastik işinizi durdurur.',
      'Kemalpaşa’da aracını ekmek teknesi olarak kullanan esnafa ikinci elin nerede uygun, nerede yanlış seçim olduğunu açıkça anlattık.',
    ],
    keyPoints: [
      'Yük endeksi düşük lastik, dişi yeni olsa da alınmaz.',
      '112/110 gibi çift değer, tek ve çift tekerlek içindir.',
      'Sürekli yüklü kullanılmış lastiğin yanağı yorgun olabilir.',
      'Arka aksta eş olmayan lastik yükü dengesiz taşır.',
      'Bir günlük iş kaybı, lastikten kazanılan farkı siler.',
    ],
    sections: [
      section(
        'yuk-kodu',
        'Yük kodunu okumak',
        table(
          'Sık görülen yük endeksleri (tek lastik)',
          ['Endeks', 'Taşıma', 'Not'],
          ['91', '615 kg', 'Binek lastiklerinde yaygın'],
          ['99', '775 kg', 'Güçlendirilmiş binek ve küçük ticari'],
          ['104', '900 kg', 'Hafif ticari'],
          ['109', '1.030 kg', 'Panelvan'],
          ['112', '1.120 kg', 'Büyük panelvan'],
        ),
        p('Kapı etiketinizde yazan endeks alt sınırdır. Daha yükseği takılabilir, daha düşüğü takılamaz. 205/75 R16 C 110/108 gibi yazılarda ilk sayı tek tekerleğe, ikinci sayı arkada yan yana çift tekerleğe aittir.'),
      ),
      section(
        'inceleme',
        'Ticari lastikte ek kontroller',
        steps(
          ['Geçmişi sorun', 'Yük taşıyan araçtan mı, seyrek kullanılan bir araçtan mı söküldü?'],
          ['Yanağı bükün', 'Çatlak yalnızca bükünce görünebilir.'],
          ['Topuğu inceleyin', 'Aşırı yükte jant kenarı topuğu keser.'],
          ['Kaplama mı bakın', 'Sırt ile omuz arasındaki birleşim çizgisi ve kaplama yazısı ipucudur.'],
          ['Eşini isteyin', 'Aynı aks için aynı marka, desen ve yakın diş alın.'],
        ),
      ),
      section(
        'nerede-uygun',
        'Nerede uygun, nerede değil?',
        list(
          '**Uygun olabilir:** Şehir içinde hafif yükle az çalışan araç, tam boy stepne ihtiyacı, kısa süre sonra satılacak araç.',
          '**Uygun değil:** Her gün tam yük, şehirler arası dağıtım, yolcu taşıma.',
          '**Kesinlikle olmaz:** Yük endeksi düşük, yanağı çatlak ya da geçmişi bilinmeyen tek lastik.',
        ),
        note('Yolcu taşıyan araçta tasarrufu lastikten yapmayın. Sorumluluk yalnızca araçla sınırlı değildir.'),
      ),
      section(
        'hesap',
        'İşletme gözüyle hesap',
        p('İkinci el takımın fiyatına montajı ve muhtemel ikinci değişimi ekleyin. Sonra bir gün yolda kalmanın maliyetini yazın: teslim edilemeyen mal, bekleyen müşteri, yol yardım. Araç her gün çalışıyorsa sıfır lastik çoğu zaman daha sakin bir seçimdir.'),
        p('Kilometre başına hesap için [ikinci el mi, sıfır mı](/blog/dardanos-ikinci-el-lastik) yazısındaki yöntemi kullanabilirsiniz. Lastik ömrünü yüke göre uzatmak için [esnaf aracında lastik değişimi](/blog/kemalpasa-lastik-degisimi) yazısını okuyun.'),
        p('Kemalpaşa’dan sorarken ebadı, yük endeksini ve adedi [birlikte yazın](/iletisim). Ticari ebatlarda ikinci el her zaman bulunmaz; sıfır seçeneği de aynı mesajda isteyebilirsiniz.'),
      ),
    ],
    faq: [
      { q: 'Panelvana binek lastiği takılır mı?', a: 'Ebadı aynı olsa bile yük endeksi yetmiyorsa takılmaz. “C” işareti ve etiketteki değer aranmalıdır.' },
      { q: 'Kaplama lastik hafif ticaride kullanılır mı?', a: 'Kullanan işletmeler vardır, ancak kaplamanın kalitesi ve gövdenin geçmişi belirleyicidir. Ön aks için önermeyiz.' },
      { q: 'Önde sıfır, arkada ikinci el olur mu?', a: 'Her aks kendi içinde eş, yük değerleri uygun ve arka lastiklerin dişi yeterliyse mümkündür. Yağmurda arkadaki zayıf lastik dengeyi bozar.' },
      { q: 'İkinci el ticari kış lastiği alınır mı?', a: 'Yaşı, dişi ve sembolü uygunsa düşünülebilir. Zorunlu dönemde geçerlilik için güncel kuralı doğrulayın.' },
      { q: 'Aldığım ticari lastiği ilk ne zaman kontrol ettirmeliyim?', a: 'İlk yüklü günün akşamında basınca ve yanaklara bakın. Bir hafta sonra bijon sıkılığını ve aşınma biçimini yeniden kontrol ettirin.' },
    ],
  },
};
