// Cevatpaşa yazıları. Ortak bakış: apartmanlar, sokak kenarına park, Kordon’a yakınlık, aile araçları.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const CEVATPASA: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Kaldırıma sürten lastikte yalnızca yüzeysel bir sıyrık varsa değişim gerekmez. Yanakta şişlik, içindeki ipi gösteren kesik ya da kopan bir parça varsa lastik tamir edilmez, değiştirilir.',
      'Cevatpaşa’da aracını sokakta, kaldırım kenarına park edenlerin en sık karşılaştığı hasar bu. Hangisinin ciddi olduğunu ayırt etmeniz için örneklerle anlattık.',
    ],
    keyPoints: [
      'Yanak, lastiğin en ince ve tamir edilemeyen bölümüdür.',
      'Şişlik, iç iplerin koptuğunu gösterir ve küçülmez.',
      'Kesiğin uzunluğundan çok derinliği önemlidir.',
      'Lastiğin iç yanağını görmek için aracı kaldırmak gerekir.',
      'Kaldırıma dik ve yavaş yaklaşmak hasarı azaltır.',
    ],
    sections: [
      section(
        'hasar-tablosu',
        'Kaldırım izini okumak',
        table(
          'Yanak hasarı ve karar',
          ['Görünen', 'Anlamı', 'Karar'],
          ['Yüzeyde mat sürtünme izi', 'Dış kauçuk hafif aşınmış', 'Kullanılır, takip edilir'],
          ['Tırnağın takıldığı sığ çizik', 'Koruyucu katman çizilmiş', 'Ustaya gösterin'],
          ['Açılıp içi görünen kesik', 'İplere ulaşmış olabilir', 'Değişim'],
          ['Yumurta gibi şişlik', 'İç ipler kopmuş', 'Hemen değişim'],
          ['Jant koruma çıkıntısında kopma', 'Çoğunlukla görsel', 'Derinliğine bakılır'],
        ),
      ),
      section(
        'sislik',
        'Şişlik neden beklemeye gelmez?',
        p('Lastiğin gövdesini taşıyan ince ipler vardır. Kaldırımın köşesi yanağı jantla arasında sıkıştırınca bu iplerin bir kısmı kopar. Hava, kopan yerden dışarı doğru iter ve kabarcık oluşur. O noktada aracı artık yalnızca kauçuk tutar.'),
        p('Şişlik günlerce aynı kalabilir, sonra hız ve ısıyla bir anda patlayabilir. Hafta sonu yola çıkmadan önce yanakları elle yoklamak bir dakikanızı alır.'),
      ),
      section(
        'park-teknigi',
        'Lastiği yıpratmadan park etmek',
        list(
          'Yan aynayı aşağı çevirip kaldırımla mesafeyi görün.',
          'Kaldırıma çıkmak zorundaysanız dik açıyla ve yürüme hızında çıkın.',
          'Lastiği yarısı kaldırımda, yarısı aşağıda bırakmayın; yanak saatlerce katlı kalır.',
          'Araç dururken direksiyonu sonuna kadar çevirmeyin, sırtı zımparalar.',
          'Lastik havasını etiketteki değerde tutun; inik lastik kolay sıkışır.',
        ),
      ),
      section(
        'tek-mi-cift-mi',
        'Tek yanak hasarında kaç lastik değişir?',
        p('Hasar tek lastikteyse diğerinin dişine bakılır. Aynı aksın karşısındaki lastik neredeyse yeniyse aynı marka ve desenden bir adet yeterli olabilir. Belirgin aşınmışsa ikisini birlikte değiştirmek gerekir. Ayrıntılı tablo [2 mi, 4 lastik mi](/blog/dardanos-lastik-degisimi) yazımızda.'),
        p('Sert bir darbeden sonra direksiyon yamuk duruyorsa lastiğin yanı sıra jant ve rot ayarı da etkilenmiş olabilir. Bunun için [çukur ve darbe sonrası kontrol](/blog/ismetpasa-lastik-tamiri) yazısını okuyun.'),
        note('Karar vermekte zorlanıyorsanız yanağın iki fotoğrafını çekin: biri tam karşıdan, biri eğik ışıkta yandan. Şişlik ikinci fotoğrafta belli olur.'),
        p('Cevatpaşa’dan gelmeden önce fotoğrafı ve ebadı [WhatsApp’tan gönderin](/iletisim). Lastik değişecekse uygun modeli konuşur, balans ayarını da değişimle birlikte yaparız.'),
      ),
    ],
    faq: [
      { q: 'Yanaktaki şişlik tamir edilir mi?', a: 'Hayır. İç yapıdaki kopuk onarılamaz. Lastiği değiştirene kadar aracı mümkünse kullanmayın, zorunluysa çok yavaş gidin.' },
      { q: 'Kaldırıma sürttüm ama iz yok, sorun olur mu?', a: 'Hafif sürtmede genellikle olmaz. Sert vurduysanız birkaç gün boyunca hava basıncını ve yanağı izleyin.' },
      { q: 'Jant çizildi, lastik de etkilenir mi?', a: 'Çizik yüzeyselse etkilenmez. Jant kenarı eğildiyse hava kaçırabilir ve titreme yapar.' },
      { q: 'Yanak kesiğine yapıştırıcı sürsem olur mu?', a: 'Hayır, yalnızca görüntüyü kapatır. Yük taşıyan ipler onarılmadığı için risk aynen sürer.' },
      { q: 'Hasar kaskodan karşılanır mı?', a: 'Poliçenize bağlıdır. Bazı kaskolar lastik ve jantı yalnızca aracın başka bir yeri de hasar gördüyse ya da ek teminat aldıysanız karşılar. Lastiği attırmadan önce fotoğraf çekin, sigortanızı arayıp hangi belgenin istendiğini sorun ve sökülen lastiği saklayın.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Lastik basınç uyarı ışığı sabit yanıyorsa en az bir lastiğin havası düşüktür; önce dört lastiği soğukken ölçün. Işık çalıştırınca bir süre yanıp sönüyor, sonra sabit kalıyorsa sorun lastikte değil sistemde olabilir.',
      'Sabah Cevatpaşa’da aracını çalıştırıp göstergede bu işareti gören sürücüler için ne yapılacağını sıraladık.',
    ],
    keyPoints: [
      'Sabit ışık düşük basıncı, yanıp sönen ışık çoğunlukla sistem arızasını anlatır.',
      'Soğuk havada her 10°C düşüşte basınç yaklaşık 0,1 bar azalır.',
      'Uyarı genellikle basınç belirgin biçimde azaldığında yanar, erken uyarı değildir.',
      'Havayı tamamladıktan sonra bazı araçlarda sıfırlama gerekir.',
      'Aynı lastik ikinci kez indiyse delik ya da kaçak aranır.',
    ],
    sections: [
      section(
        'ilk-bes-dakika',
        'Işık yandığında ilk beş dakika',
        steps(
          ['Lastiklere bakın', 'Yere yayılmış bir lastik varsa aracı hareket ettirmeyin.'],
          ['Basıncı ölçün', 'Dört lastiği de ölçün; tahmin etmeyin.'],
          ['Etiketle karşılaştırın', 'Değer sürücü kapısının içinde ya da yakıt kapağındadır. Ön ve arka farklı olabilir.'],
          ['Eksik olanı tamamlayın', 'Hepsi benzer oranda düşükse neden büyük olasılıkla soğuk havadır.'],
          ['Not alın', 'Hangi lastiğin kaç bar olduğunu yazın, ertesi gün yeniden ölçün.'],
        ),
      ),
      section(
        'iki-sistem',
        'İki farklı uyarı sistemi vardır',
        table(
          'Aracınızda hangisi olabilir?',
          ['Özellik', 'Sensörlü (doğrudan)', 'Sensörsüz (dolaylı)'],
          ['Nasıl anlar?', 'Jant içindeki sensör basıncı ölçer', 'ABS, dönüş hızı farkını karşılaştırır'],
          ['Göstergede', 'Bazılarında her lastiğin değeri', 'Yalnızca uyarı ışığı'],
          ['Hava ekleyince', 'Çoğunlukla kendiliğinden söner', 'Sıfırlama gerekir'],
          ['Yaşlanınca', 'Sensörün pili biter', 'Pil yoktur'],
        ),
        p('Dolaylı sistem dört lastik birlikte indiğinde yanılabilir, çünkü aralarında fark oluşmaz. Bu nedenle ışığa güvenip ayda bir yapılan ölçümü bırakmayın.'),
      ),
      section(
        'soguk-mu-delik-mi',
        'Soğuk mu, delik mi?',
        p('Dört lastik de 0,1–0,2 bar eksikse mevsim geçişinden şüphelenin. Üçü normal, biri belirgin düşükse o lastikte kaçak vardır. Tamamladıktan bir gün sonra aynı lastik yeniden düştüyse beklemeyin.'),
        p('Kaçak sırttaki küçük bir vidadan, siboptan ya da jant kenarından olabilir. Nedenleri [yavaş inen lastik](/blog/guzelyali-lastik-tamiri) yazımızda tek tek yazdık. Erken gelen lastik çoğunlukla tamirle kurtulur, inik gezdirilen lastik çoğu zaman kurtulmaz.'),
      ),
      section(
        'sensorlu-lastik',
        'Sensörlü lastik tamire gelince',
        list(
          'Aracınızda sensör olduğunu işlem başlamadan söyleyin; sökümde sibop tarafına dikkat edilir.',
          'Köpük sprey kullandıysanız belirtin, sıvı sensörü kapatabilir.',
          'Mevsimlik ikinci jant takımınızda sensör yoksa uyarı ışığı yanık kalır.',
          'Sensör pili çoğu araçta yıllar içinde biter ve sensörle birlikte değişir.',
        ),
        note('Uyarı ışığını bantla kapatmak ya da sürekli sıfırlamak delik lastiği onarmaz, yalnızca haberinizi geciktirir.'),
        p('Cevatpaşa’dan yola çıkmadan önce hangi lastiğin indiğini ve basıncı [bize iletin](/iletisim). Lastik tamamen boşaldıysa sürmeyin, [yol yardım hattını](/yol-yardim) arayın.'),
      ),
    ],
    faq: [
      { q: 'Basınç ışığı yanarken yola devam edebilir miyim?', a: 'Önce ölçün. Lastik yalnızca biraz eksikse yavaşça hava istasyonuna gidin. Belirgin inikse sürmeyin.' },
      { q: 'Havayı tamamladım, ışık neden sönmedi?', a: 'Sistemin sıfırlanması ya da aracın birkaç kilometre sürülmesi gerekebilir. Yine sönmezse sensör kontrol edilir.' },
      { q: 'Lastik basıncını kaç günde bir ölçmeliyim?', a: 'Ayda bir ve uzun yoldan önce, lastik soğukken ölçün. Stepneyi de unutmayın.' },
      { q: 'Azot basmak uyarıyı engeller mi?', a: 'Hayır. Azot basınç kaybını biraz yavaşlatabilir, deliği kapatmaz. Kuru hava günlük kullanım için yeterlidir.' },
      { q: 'Işık yalnızca sabahları yanıp sonra sönüyorsa?', a: 'Basınç büyük olasılıkla sınırdadır. Gece soğuyunca değerin altına iner, yola çıkıp lastik ısınınca yeniden yükselir. Sönmesini çözüm saymayın, dört lastiği soğukken etiketteki değere tamamlayın.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Sabah aracınızı inik lastikle bulduysanız önce yanağa bakın, sonra lastiği şişirip havayı tutup tutmadığını izleyin. Beş on dakikada değer düşmüyorsa yavaşça servise gelebilirsiniz; hemen iniyorsa stepne takın ya da yol yardım isteyin.',
      'Cevatpaşa’da sokağa ya da apartman önüne park eden biri için iyi haber şu: araç duruyor, trafik tehlikesi az. Acele etmeden doğru karar verebilirsiniz.',
    ],
    keyPoints: [
      'Araç park hâlindeyken inen lastik çoğunlukla tamir edilebilir durumdadır.',
      'Aracı hareket ettirmeden önce hava basmak lastiği korur.',
      'Gece içinde birden fazla lastik indiyse kasıtlı hasarı da düşünün.',
      'İşe geç kalacaksanız aracı bırakıp öğleden sonrasını planlamak mümkündür.',
      'Eğimli sokakta kriko kullanmayın.',
    ],
    sections: [
      section(
        'sabah-plani',
        'Sabah karşılaştığınızda sıralı plan',
        steps(
          ['Oynatmayın', '“Biraz ileri alayım” demeyin; inik lastik birkaç metrede bile katlanır.'],
          ['Bakın', 'Yanakta kesik, sırtta çivi, sibopta kırık arayın.'],
          ['Şişirin', 'Küçük bir kompresörle etiketteki değere getirin.'],
          ['Dinleyin', 'Tıslama sesi kaçağın yerini gösterir.'],
          ['Karar verin', 'Hava duruyorsa servise gelin, durmuyorsa arayın.'],
        ),
      ),
      section(
        'gece-neden-iner',
        'Lastik neden hep gece inermiş gibi görünür?',
        p('Kaçak çoğu zaman gün içinde başlar. Sürerken lastik ısındığı için basınç yükselir ve kaybı gizler. Araç park edilip soğuyunca basınç düşer, saatler içinde kaçak da eklenir. Sabah gördüğünüz, dünkü çivinin sonucudur.'),
        p('Hava soğudukça etki büyür. İlk soğuk sabahlarda sınırda duran bir lastiğin aniden inik görünmesi bundandır.'),
      ),
      section(
        'iki-lastik',
        'İki lastik birden indiyse',
        p('Aynı gece iki ya da daha fazla lastiğin inmesi tesadüf olmayabilir. Yanaklarda düzgün kesik ya da sibop kapaklarının eksik olduğunu görürseniz aracı oynatmadan fotoğraf çekin ve polise bildirin. Kasko poliçeniz varsa sigortanızı arayın; tutanak istenebilir.'),
        table(
          'İnme biçimine göre olası neden',
          ['Durum', 'Olası neden'],
          ['Tek lastik, sırtta cisim', 'Çivi ya da vida'],
          ['Tek lastik, görünürde iz yok', 'Sibop ya da jant kenarı'],
          ['Aynı taraftaki iki lastik', 'Kaldırım ya da çukur darbesi'],
          ['Yanaklarda düzgün kesik', 'Kasıtlı hasar olabilir'],
          ['Dördü de biraz inik', 'Soğuk hava ve ihmal edilen ölçüm'],
        ),
      ),
      section(
        'sokakta-calisma',
        'Sokakta yardım beklerken',
        list(
          'Yanınızdaki araç çok yakınsa sahibine haber verin; tekerleğin yanında çalışma alanı gerekir.',
          'Apartmanın kapı numarasını ve sokağın giriş yönünü mesaja ekleyin.',
          'Bijon anahtarını ve varsa kilitli bijonun özel parçasını hazır edin.',
          'Aracın geçişi kapatıp kapatmadığını söyleyin.',
        ),
        p('Kilitli bijonun parçasını bulamıyorsanız bunu telefonda baştan belirtin. Kendiniz değiştirecekseniz düz zeminde çalışın ve [stepneyi güvenli takma](/blog/kepez-yol-yardim) adımlarına uyun.'),
        p('Cevatpaşa’da inik lastikle karşılaştığınızda [yol yardım sayfamızdaki](/yol-yardim) numarayı arayın. Hafta içi ve cumartesi dükkân 08:30’da açılır; daha erken bir saatte yola çıkmanız gerekiyorsa bunu da söyleyin.'),
      ),
    ],
    faq: [
      { q: 'Sabah inik bulduğum lastik çöpe mi gitti?', a: 'Büyük olasılıkla hayır. Üzerinde sürülmediyse ve yanağı sağlamsa çoğu delik tamir edilebilir.' },
      { q: 'Evdeki bisiklet pompasıyla şişirebilir miyim?', a: 'Göstergeli ayaklı pompayla olabilir ama uzun sürer. Çakmaklığa takılan küçük kompresör daha pratiktir.' },
      { q: 'Aracı akşama kadar inik bırakabilir miyim?', a: 'Birkaç saat için sorun olmaz. Mümkünse o köşeyi krikoyla hafifletin ya da şişirin; günlerce bırakmayın.' },
      { q: 'Lastiği yalnızca şişirip kullanmaya devam etsem?', a: 'Kaçak durmaz. Aynı lastik ikinci kez iniyorsa içine bakılması gerekir.' },
      { q: 'Lastiği yolda değil evin önünde değiştirmenin riski var mı?', a: 'Trafik az olsa da kriko aynı krikodur. Eğimli sokakta, yumuşak toprakta ya da park etmiş araçların arasında sıkışık çalışmayın. Zemin düz değilse yardım isteyin.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Motor bir miktar yağ tüketebilir; önemli olan ne kadar tükettiğidir. İki bakım arasında bir litreye kadar ekleme birçok araçta görülür. Her bin kilometrede çubuk alt çizgiye iniyorsa kaçak ya da motor içi aşınma araştırılmalıdır.',
      'Cevatpaşa’dan yağ eksiltme şikâyetiyle arayan sürücüler için evde yapılabilecek bir ölçüm yöntemi hazırladık.',
    ],
    keyPoints: [
      'Tüketimi anlamanın tek yolu düzenli ölçmek ve yazmaktır.',
      'Çubuktaki iki çizgi arası birçok araçta yaklaşık bir litredir.',
      'Egzozdan mavi duman, yağın yandığını düşündürür.',
      'Yerde leke yoksa kaçak yok demek değildir.',
      'Eksilen yağı tamamlamak yağ değişiminin yerine geçmez.',
    ],
    sections: [
      section(
        'olcum',
        '1.000 kilometrelik tüketim testi',
        steps(
          ['Başlangıç', 'Düz zeminde, motor durduktan on dakika sonra yağı üst çizgiye tamamlayın.'],
          ['Yazın', 'Kilometreyi ve tarihi not edin.'],
          ['Normal kullanın', 'Testi yalnızca uzun yolda ya da yalnızca şehirde yapmayın.'],
          ['Her 250 kilometrede bakın', 'Aynı yerde, aynı koşulda ölçün.'],
          ['Hesaplayın', '1.000 kilometre sonunda üst çizgiye dönmek için eklediğiniz miktar tüketiminizdir.'],
        ),
        note('Yağ çubuğu olmayan araçlarda ölçüm ekrandan yapılır. Kılavuzdaki motor sıcaklığı ve bekleme koşuluna uyun.'),
      ),
      section(
        'yag-nereye-gider',
        'Eksilen yağ nereye gider?',
        table(
          'Belirtiden nedene',
          ['Belirti', 'Olası neden'],
          ['Park yerinde damla', 'Tapa, filtre ya da karter contası'],
          ['Durunca yanık kokusu', 'Sıcak egzoza damlayan yağ'],
          ['İlk çalıştırmada mavi duman', 'Supap lastikleri'],
          ['Hızlanırken mavi duman', 'Segman ya da turbo'],
          ['Suyun içinde yağ izi', 'Conta ya da yağ soğutucu; aracı kullanmayın'],
        ),
        p('Bu tablo teşhis değil, yön gösterir. Motor içi işlem gerektiren durumda aracınızı motor ustasına yönlendiririz; biz yağ değişimi ve seviye kontrolünde yardımcı oluruz.'),
      ),
      section(
        'ne-artirir',
        'Tüketimi artıran alışkanlıklar',
        list(
          'Kılavuzdan daha ince yağ kullanmak.',
          'Değişimi binlerce kilometre geciktirmek.',
          'Motor soğukken yüksek devire çıkmak.',
          'Uzun süre yüksek hızda, tam yükle gitmek.',
          'Turbolu aracı sert kullanımın hemen ardından durdurmak.',
        ),
        p('Yağı kalınlaştırmak kısa süre rahatlama hissi verebilir. Yine de üreticinin izin verdiği aralığın dışına çıkmak yeni sorunlar doğurur; önce nedeni bulmak gerekir.'),
      ),
      section(
        'eklerken',
        'Ara ekleme yaparken',
        p('Üst üste küçük miktarlar ekleyin ve her seferinde ölçün. Aynı normda yağ kullanın; şişenin üzerindeki viskozite kadar üretici onayına da bakın. Bagajda bir litrelik kapalı şişe bulundurmak uzun yolda işinizi kolaylaştırır.'),
        p('Cevatpaşa’dan değişim için gelirken tüketim notunuzu getirin. İşlemin adımlarını [yağ değişiminde neler yapılır](/blog/barbaros-yag-degisimi) yazısında, yerde leke arama yöntemini [yağ kaçağı rehberinde](/blog/esenler-yag-degisimi) bulabilirsiniz. Uygun yağı öğrenmek için [arayın](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Bin kilometrede ne kadar yağ eksilmesi normal?', a: 'Sınır motora göre değişir ve kılavuzda yazar. Bazı üreticiler yarım litreye kadar tüketimi kabul eder; ani artış ise her zaman araştırılmalıdır.' },
      { q: 'Yağ eksiliyor ama duman yok, neden?', a: 'Az miktarda yanan yağ gözle görünmeyebilir. Sıcak parçalara damlayan küçük kaçaklar da yerde iz bırakmaz.' },
      { q: 'Yağ katkısı tüketimi keser mi?', a: 'Aşınmış parçayı onarmaz. Kullanmadan önce kılavuza ve ustaya danışın.' },
      { q: 'Yağ lambası yanana kadar beklenir mi?', a: 'Hayır. Kırmızı lamba basıncın düştüğünü gösterir ve o anda motor zarar görüyor olabilir. Seviyeyi ayda bir ölçün.' },
      { q: 'Yağ eksilten araçta değişim aralığını uzatabilir miyim?', a: 'Hayır. Sürekli taze yağ eklendiği için yağın yenilendiğini düşünmek yaygın bir yanılgıdır. Filtre dolmaya, eski yağdaki kir ve asit birikmeye devam eder. Yağ eksilten motorda aralığı uzatmak yerine kılavuzdaki sınırdan önce davranmak daha doğrudur.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Aile aracında sıfır lastik seçerken önce ıslak zeminde fren performansına, sonra sessizliğe ve konfora bakın. Spor desenli ve düşük profilli lastikler görünüşte çekicidir ama kasiste daha sert, uzun yolda daha gürültülü olabilir.',
      'Hafta içi Cevatpaşa’da okul ve iş, hafta sonu ailece uzun yol yapan bir araç için seçimi kolaylaştıran ölçütleri derledik.',
    ],
    keyPoints: [
      'Çocukla yolculukta en değerli özellik ıslakta kısa fren mesafesidir.',
      'Etiketteki dış gürültü değeri, kabinin içindeki sesle birebir aynı değildir.',
      'Yanak yüksekliği arttıkça kasis daha yumuşak geçilir.',
      'Tam yükte lastik basıncı yük tablosuna göre artırılır.',
      'Sessiz lastik bile düzensiz aşınınca uğuldar.',
    ],
    sections: [
      section(
        'oncelikler',
        'Aile aracı için öncelik sırası',
        table(
          'Neye ne kadar önem vermeli?',
          ['Ölçüt', 'Neden önemli?', 'Nereden bakılır?'],
          ['Islak zemin freni', 'Yağmurda son metreleri belirler', 'Etiketteki ıslak tutunma harfi'],
          ['Yük endeksi', 'Beş kişi ve bagaj', 'Araç etiketi ve yanak'],
          ['Gürültü', 'Uzun yol yorgunluğu', 'Etiketteki dB ve kullanıcı deneyimi'],
          ['Aşınma', 'Yıllık maliyet', 'Bağımsız testler ve garanti koşulları'],
          ['Yakıt', 'Her kilometrede küçük fark', 'Etiketteki yakıt harfi'],
        ),
      ),
      section(
        'sessizlik',
        'Lastik sesi nereden gelir?',
        p('Sırt blokları asfalta sırayla çarpar ve oluklarda sıkışan hava dışarı kaçar. Üreticiler farklı boyda blokları karışık dizerek bu sesi tek bir uğultu olmaktan çıkarır. Bazı modellerde lastiğin içine sesi emen köpük de konur.'),
        p('Asfaltın pürüzü lastik kadar etkilidir. Aynı lastik bir yolda sessiz, diğerinde gürültülü olabilir. Ses eskiden yokken sonradan başladıysa sorun model değil, aşınma ya da bilya olabilir.'),
      ),
      section(
        'konfor',
        'Konfor için profil ve basınç',
        p('205/55 R16 lastikte yanak yaklaşık 113 mm, 225/40 R18 lastikte yaklaşık 90 mm yüksekliktedir. Yüksek yanak darbeyi daha iyi yutar ve kaldırımda jantı korur. Aracınız birden fazla ebada izin veriyorsa küçük jantlı seçenek çoğunlukla hem daha konforlu hem daha ucuzdur.'),
        list(
          'Tek başınıza kullanırken normal yük değerini uygulayın.',
          'Aile ve bagajla çıkarken etiketteki tam yük değerine geçin.',
          'Konfor için havayı etiketin altına indirmeyin; lastik ısınır ve kenarlardan biter.',
        ),
      ),
      section(
        'dukkana-sorulacaklar',
        'Fiyat sorarken söyleyin',
        list(
          'Yıllık kilometreniz ve bunun ne kadarının uzun yol olduğu.',
          'Şikâyetiniz: ses, sertlik, yağmurda kayma ya da çabuk bitme.',
          'Mevcut lastiğin markası ve memnun olup olmadığınız.',
        ),
        p('Bu üç bilgiyle öneri yalnızca fiyata dayanmaz. Kataloğumuzdaki [Continental](/lastikler/continental), [Goodyear](/lastikler/goodyear) ve [Lassa](/lastikler/lassa) gibi markalar arasında karşılaştırma yapabiliriz.'),
        p('Etiketteki harflerin anlamı için [lastik etiketi yazımıza](/blog/dardanos-sifir-lastik), desen türleri için [simetrik, asimetrik ve yönlü lastik](/blog/ismetpasa-sifir-lastik) yazımıza bakın. Cevatpaşa’dan gelmeden önce ebadınızı iletirseniz elimizdeki seçenekleri hazırlarız.'),
      ),
    ],
    faq: [
      { q: 'En sessiz lastik hangisi?', a: 'Tek bir model söylemek doğru olmaz; araç, ebat ve asfalt sonucu değiştirir. Etiketteki desibel değeri iyi bir başlangıçtır.' },
      { q: 'Dört mevsim lastik aile aracı için uygun mu?', a: 'Şehir içi ağırlıklı ve ılıman koşullarda uygun olabilir. Sık sık karlı yola çıkıyorsanız kış lastiği daha doğrudur.' },
      { q: 'Jantı küçültmek konforu artırır mı?', a: 'Yanak yükseldiği için genellikle evet. Yeni ebadın üretici tarafından onaylı olması ve frene sığması gerekir.' },
      { q: 'Lastik sesi ile teker bilyası sesi nasıl ayrılır?', a: 'Bilya sesi çoğunlukla virajda yön değiştirince değişir, lastik sesi asfalta göre değişir. Emin olmak için kontrol ettirin.' },
      { q: 'Yeni lastiği kışa mı, yaza mı girerken almalıyım?', a: 'Yağışlar başlamadan almak en güvenli zamandır. Dört mevsim lastik düşünüyorsanız sonbahar başı, yaz lastiği için ilkbahar uygundur.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'İkinci el lastikte dört haneli DOT kodunun ilk ikisi üretim haftasını, son ikisi yılını gösterir: 3223, 2023 yılının 32. haftasıdır. Satın alırken beş yaşını geçmemiş lastikleri tercih edin; dişi derin ama yaşlı bir lastik iyi alışveriş değildir.',
      'Cevatpaşa’dan ikinci el lastik için yazanların çoğu yalnızca dişi soruyor. Oysa yaş ile dişi birlikte okumak gerekir.',
    ],
    keyPoints: [
      'DOT kodu lastiğin yalnızca bir yüzünde tam olarak yazabilir.',
      'Üç haneli tarih kodu 2000 öncesini gösterir; o lastik kullanılmaz.',
      'Beş yaş üstünde her yıl uzman kontrolü gerekir.',
      'Aynı aksa takılacak iki lastiğin üretim tarihleri yakın olmalıdır.',
      'Kazınmış ya da okunmayan tarih, vazgeçme nedenidir.',
    ],
    sections: [
      section(
        'dot-okuma',
        'DOT kodunu bulmak ve okumak',
        steps(
          ['Yanağa bakın', '“DOT” harfleriyle başlayan satırı arayın.'],
          ['Satırın sonuna gidin', 'Oval çerçeve içindeki dört rakam tarihtir.'],
          ['Göremiyorsanız çevirin', 'Tarih bazen yalnızca aracın iç tarafında kalan yüzde bulunur.'],
          ['Yaşı hesaplayın', '4822, 2022’nin kasım sonu demektir; bugünün tarihinden çıkarın.'],
          ['Dördünü de okuyun', 'Takım diye satılan lastiklerin yaşları birbirinden çok farklı olabilir.'],
        ),
      ),
      section(
        'yas-dis',
        'Yaş ve dişi birlikte değerlendirin',
        table(
          'İkinci el lastik karar tablosu',
          ['Yaş', '6 mm ve üstü', '4–6 mm', '4 mm altı'],
          ['0–3 yıl', 'İyi seçenek', 'Fiyatı uygunsa', 'Kısa ömürlü'],
          ['3–5 yıl', 'Kontrolle alınabilir', 'Geçici çözüm', 'Almayın'],
          ['5–7 yıl', 'Neden az kullanıldığını sorun', 'Önerilmez', 'Almayın'],
          ['7 yıl üstü', 'Almayın', 'Almayın', 'Almayın'],
        ),
        p('Tablo genel bir eşik verir. Güneşte ya da kötü depoda kalmış dört yaşındaki lastik, iyi korunmuş altı yaşındaki lastikten kötü durumda olabilir.'),
      ),
      section(
        'yas-belirtileri',
        'Tarih okunmuyorsa yaş nasıl anlaşılır?',
        list(
          'Sırt oluklarının dibinde kılcal çatlaklar.',
          'Tırnakla bastırınca hiç esnemeyen, cam gibi hamur.',
          'Yanakta kahverengiye dönen mat renk.',
          'Bükünce açılan ağ biçiminde çatlaklar.',
        ),
        p('Bunlardan biri varsa kesin yaşı öğrenmeye gerek kalmaz. Sertleşen lastik ıslak zeminde tutunmaz ve bunu diş derinliği telafi etmez.'),
        note('Yeni sürülmüş parlatıcı bu izleri kapatır. Islak bezle silip yeniden bakın.'),
      ),
      section(
        'cevatpasa-siparis',
        'Ölçü sorarken ne yazmalı?',
        p('Ebat, adet, aracın modeli ve kabul edeceğiniz en eski üretim yılını yazın. Örneğin “205/55 R16, iki adet, 2023 ve sonrası”. Bu ayrıntı gereksiz telefon trafiğini önler.'),
        p('Cevatpaşa’dan dükkâna gelmeden önce [stoğu sorun](/iletisim). Uzun süre depoda beklemiş ama hiç kullanılmamış lastikler için [ayrı bir rehberimiz](/blog/fevzipasa-ikinci-el-lastik) var. Bütçeniz elveriyorsa [sıfır lastiklere](/lastikler) de bakın.'),
      ),
    ],
    faq: [
      { q: 'DOT kodunda yalnızca harfler var, tarih yok. Neden?', a: 'Tarih muhtemelen lastiğin diğer yüzündedir. Lastik araçtan sökülmüşse çevirip bakın.' },
      { q: 'Altı yaşında ama hiç takılmamış lastik ikinci el sayılır mı?', a: 'Hayır, kullanılmamış eski üretim lastiktir. Saklama koşulu iyi ise değerlendirilebilir ama fiyatı buna göre olmalıdır.' },
      { q: 'Farklı yıllardan iki lastik aynı aksa takılır mı?', a: 'Aynı marka ve desense, yaş ve diş farkı küçükse olabilir. Birkaç yıllık fark tutunmayı değiştirir.' },
      { q: 'Üretim tarihi yasal olarak sınırlı mı?', a: 'Hususi araçlar için genel bir yaş sınırı bilmiyoruz; önemli olan lastiğin durumudur. Yine de üreticilerin çoğu on yılı üst sınır kabul eder.' },
      { q: 'Lastiği almadan önce tarihi satıcıdan nasıl istemeliyim?', a: 'Her lastik için DOT satırının yakın çekim fotoğrafını isteyin, tek fotoğrafla yetinmeyin. Fotoğrafta lastiğin deseni de görünürse aynı lastiğe ait olduğunu anlarsınız. Teslim alırken kodları mesajdaki fotoğraflarla karşılaştırın.' },
    ],
  },
};
