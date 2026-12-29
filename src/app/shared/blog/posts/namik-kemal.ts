// Namık Kemal yazıları. Ortak bakış: yoğun konut mahallesi, aile araçları, okul–iş rutini, bakımın ertelenmesi.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const NAMIK_KEMAL: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Lastik değişiminden sonra belirli bir hızda titreme varsa balansa, araç düz yolda bir tarafa gidiyorsa ya da direksiyon yamuk duruyorsa rot ayarına bakılır. İkisi farklı işlerdir: balans tekerleğin ağırlığını, rot tekerleğin açısını düzeltir.',
      'Namık Kemal’den arayan sürücülerin çoğu bu ikisini aynı şey sanıyor. Hangi belirtide hangisini istemeniz gerektiğini tabloyla ayırdık.',
    ],
    keyPoints: [
      'Titreme genellikle balans, çekme genellikle rot ya da basınçtır.',
      'Lastik değişiminde balans şarttır, rot ihtiyaca göre yapılır.',
      'Önce dört lastiğin basıncı eşitlenir, sonra teşhis konur.',
      'Tek kenardan aşınma, bozuk açının en güvenilir işaretidir.',
      'Rot ayarı eskimiş parçayı onarmaz.',
    ],
    sections: [
      section(
        'belirti-tablosu',
        'Belirtiden doğru işleme',
        table(
          'Balans mı, rot mu?',
          ['Belirti', 'Önce bakılacak', 'Sonra'],
          ['80–120 km/s arası direksiyon titremesi', 'Ön balans', 'Jant eğriliği'],
          ['Aynı hızda koltukta titreme', 'Arka balans', 'Lastik şekli'],
          ['Düz yolda bir yana gitme', 'Basınç farkı', 'Rot ayarı'],
          ['Direksiyon yamuk, araç düz', 'Rot ayarı', 'Darbe hasarı'],
          ['Yalnızca frende titreme', 'Fren diski', 'Ön düzen'],
          ['Her hızda uğultu', 'Lastik aşınması', 'Teker bilyası'],
        ),
      ),
      section(
        'balans',
        'Balans ne yapar?',
        p('Hiçbir lastik ve jant kusursuz dengede üretilmez. Birkaç gramlık fark, yüksek hızda tekerleği saniyede birçok kez aynı noktadan yere vurdurur. Makine ağır noktayı bulur, karşısına küçük ağırlık konur. Lastik janttan her ayrıldığında bu denge bozulduğu için işlem yenilenir.'),
        p('Bizde balans ayarı lastik değişimine dahildir. Değişimden haftalar sonra titreme başladıysa ağırlık düşmüş, janta çamur yapışmış ya da lastik darbe almış olabilir.'),
      ),
      section(
        'rot',
        'Rot ayarı ne zaman gerekir?',
        list(
          'Lastiğin yalnızca iç ya da dış kenarı bitmişse.',
          'Çukura ya da kaldırıma sert vurduysanız.',
          'Rot başı, salıncak gibi ön düzen parçası değiştiyse.',
          'Direksiyon düz giderken bir yana dönük duruyorsa.',
        ),
        p('Bu belirtiler yokken her lastik değişiminde rot yaptırmak zorunlu değildir. Yeni lastiğe para harcıyorsanız yine de kontrol ettirmek akıllıcadır; bozuk açı yeni takımı birkaç bin kilometrede bitirebilir. Rot ayarı için ön düzen cihazı olan bir servise gitmeniz gerekebilir, önceden sorun.'),
      ),
      section(
        'evde-test',
        'Servise gelmeden önce kısa deneme',
        steps(
          ['Basınçları eşitleyin', 'Aynı aksın iki yanı aynı değerde olsun.'],
          ['Düz ve boş bir yol seçin', 'Asfalt suyun akması için hafif eğimlidir, küçük kayma normaldir.'],
          ['Hızı not edin', 'Titreme kaçta başlıyor, kaçta bitiyor?'],
          ['Yerini belirleyin', 'Direksiyonda mı, koltukta mı hissediliyor?'],
          ['Freni deneyin', 'Yalnızca frende oluyorsa lastikçiden önce frene baktırın.'],
        ),
        note('Denemeyi trafikte yapmayın ve ellerinizi direksiyondan tamamen çekmeyin.'),
        p('Darbe aldıysanız [çukur sonrası kontrol](/blog/ismetpasa-lastik-tamiri) yazısına, montajın doğru yapıldığını anlamak için [7 adımlı montaj](/blog/barbaros-lastik-degisimi) yazısına bakın. Namık Kemal’den gelmeden önce notlarınızı [iletin](/iletisim), hangi kontrolle başlanacağını konuşalım.'),
      ),
    ],
    faq: [
      { q: 'Lastik değişince rot ayarı şart mı?', a: 'Hayır. Eski lastikler düzgün aşındıysa ve araç düz gidiyorsa beklenebilir. Tek kenar aşınması varsa gerekir.' },
      { q: 'Balans yapıldı ama titreme sürüyor, neden?', a: 'Eğri jant, şekli bozuk lastik, fren diski ya da ön düzen boşluğu olabilir. Titremenin hangi durumda çıktığını anlatın.' },
      { q: 'Balans ne sıklıkla yapılmalı?', a: 'Her lastik söküm ve takmada, ayrıca titreme hissettiğinizde. Belirti yokken sık aralıkla gerekmez.' },
      { q: 'Arka tekerleklere rot ayarı yapılır mı?', a: 'Arka süspansiyonu ayarlanabilen araçlarda yapılır. Ayarlanamayanlarda ölçüm yine de darbe hasarını gösterir.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'İnik lastikle gittiyseniz lastiğin kurtulup kurtulmayacağı mesafeye, hıza ve havanın ne kadar azaldığına bağlıdır. Delik küçük olsa bile iç yanakta soyulma ya da kauçuk tozu varsa tamir edilmez. Kesin yanıt, lastik janttan sökülüp içine bakılınca verilir.',
      'Namık Kemal’den “eve az kalmıştı, devam ettim” diyerek arayanlar için neye bakıldığını ve şansınızı nasıl artıracağınızı anlattık.',
    ],
    keyPoints: [
      'Hasarı delik değil, çoğu zaman havasız sürüş yapar.',
      'Yanaktaki koyu halka dışarıdan da görünebilir.',
      'Şişirince düzgün duran lastik sağlam demek değildir.',
      'İçi zarar gören lastik sonradan, sürerken patlayabilir.',
      'Kaç metre gittiğinizi ustaya doğru söyleyin.',
    ],
    sections: [
      section(
        'icinde-ne-olur',
        'Havasız lastiğin içinde ne olur?',
        p('Aracın ağırlığını lastik değil, içindeki hava taşır. Hava azalınca yanak dışa taşar ve her turda iki kat olur. Katlanan yerde ısı birikir, iç yüzeydeki sızdırmaz tabaka toz hâlinde dökülür. Bir süre sonra gövdeyi tutan ipler kopmaya başlar.'),
        p('Lastiği yeniden şişirdiğinizde yanak düzelir ve her şey normal görünür. Ama kopan ip geri birleşmez. Günler sonra, sıcak havada ve hızlı giderken yanak boydan boya açılabilir.'),
      ),
      section(
        'sans-tablosu',
        'Lastiğin kurtulma olasılığı',
        table(
          'Ne kadar ve nasıl gittiniz?',
          ['Durum', 'Olasılık'],
          ['Hava biraz eksik, uyarı yanınca geldiniz', 'Yüksek'],
          ['Yarı inik, yavaşça bir iki kilometre', 'Orta, içine bakılmalı'],
          ['Tamamen inik, birkaç yüz metre', 'Düşük'],
          ['Tamamen inik, kilometrelerce', 'Neredeyse yok'],
          ['Jant yere değdi', 'Yok, jant da kontrol edilir'],
        ),
        p('Tablo yalnızca beklentinizi ayarlamanız içindir. İnce yanaklı lastikler daha çabuk zarar görür, ağır araçta mesafe daha da kısalır.'),
      ),
      section(
        'usta-neye-bakar',
        'Ustanın baktığı dört iz',
        steps(
          ['Dış yanakta halka', 'Çepeçevre mat ya da mavimsi şerit, aşırı ısınmayı gösterir.'],
          ['İçeride toz', 'Sökünce dökülen siyah kırıntı, iç tabakanın soyulduğunu anlatır.'],
          ['Yanakta yumuşak bölge', 'Elle bükünce diğer yerlerden kolay katlanır.'],
          ['Topuk ve jant', 'Sıkışan kenarda ezik ve kesik aranır.'],
        ),
        note('Bu izlerden biri varsa “siz tamir edin, ben yavaş giderim” demeyin. Risk yalnızca sizi değil, yanınızdakileri de ilgilendirir.'),
      ),
      section(
        'sonraki-sefer',
        'Bir dahaki sefere lastiği kurtarmak için',
        list(
          'Basınç uyarısı yanınca ilk güvenli yerde durun.',
          'Bagajda çakmaklığa takılan küçük bir kompresör bulundurun.',
          'Araç bir yana çekiyorsa ya da arka taraf salınıyorsa devam etmeyin.',
          'Ayda bir basınç ölçün; yavaş kaçak böyle yakalanır.',
        ),
        p('Yakın mesafede ne yapılabileceğini [patlak lastikle dükkâna gelinir mi](/blog/barbaros-yol-yardim) yazısında karşılaştırdık. Lastik kurtulmadıysa ve bütçeniz sınırlıysa [ikinci el](/blog/kepez-ikinci-el-lastik) ile [sıfır](/lastikler) seçeneklerini birlikte değerlendirin.'),
        p('Namık Kemal’de lastiğiniz indiyse aracı oynatmadan [arayın](/yol-yardim). Lastiği söküp getirdiyseniz jantıyla birlikte getirin; ikisi beraber incelenir.'),
      ),
    ],
    faq: [
      { q: 'Lastiği şişirdim, düzgün duruyor. Kullanabilir miyim?', a: 'İnikken üzerinde gittiyseniz hayır. İçi görülmeden güvenli olduğu söylenemez.' },
      { q: 'Yarı inik lastikle otoyolda gittim, ne olur?', a: 'Yüksek hız ısınmayı artırır. Dışarıdan iz görünmese de lastiği söktürüp içine baktırın.' },
      { q: 'İnik lastik jantı da bozar mı?', a: 'Jant yere ya da kaldırıma değdiyse kenarı ezilebilir. Yeni lastikten önce jantın düzgünlüğü kontrol edilmelidir.' },
      { q: 'Tamir edilemeyen lastiği stepne yapsam?', a: 'Hayır. Yanağı zarar görmüş lastik stepnede de güvensizdir; en ihtiyaç duyduğunuz anda sizi yarı yolda bırakır.' },
      { q: 'Lastik sökülüp bakılınca tamir edilmezse ne olur?', a: 'Hasarlı yeri size göstermesini isteyin. Ardından stepneyle devam etmek, aynı ebatta tek lastik almak ya da akstaki iki lastiği yenilemek arasında diş farkına göre karar verilir.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Araçta çocuk varken lastik patlarsa önce aracı trafikten uzaklaştırın, dörtlüleri yakın ve lastiği değil çocukları düşünün. Güvenli bir cepte duruyorsanız kemerleri takılı beklesinler; yol kenarı tehlikeliyse onları trafiğe uzak kapıdan indirip bariyerin arkasına geçirin.',
      'Namık Kemal’den okul, kurs ya da akraba ziyareti için yola çıkan ailelerin aklında bulunması gereken sırayı yazdık.',
    ],
    keyPoints: [
      'Bir yetişkin çocuklarla kalır, diğeri telefon ve üçgenle ilgilenir.',
      'Araç krikodayken içinde kimse bulunmaz.',
      'Aramada araçta çocuk olduğunu söyleyin.',
      'Çocuk koltuğu bagaja konmaz, güvenli yerde tutulur.',
      'Bagajda su, battaniye ve küçük bir oyuncak büyük rahatlıktır.',
    ],
    sections: [
      section(
        'ilk-dakikalar',
        'İlk dakikalarda görev paylaşımı',
        steps(
          ['Sakin bir cümle kurun', '“Lastiğimiz indi, kenarda bekleyeceğiz” demek çocuğu rahatlatır.'],
          ['Yere karar verin', 'Aracın içinde mi, dışarıda mı daha güvenli?'],
          ['Doğru kapıyı kullanın', 'Yalnızca trafiğe uzak taraftan inilir.'],
          ['Çocuğun elini bırakmayın', 'Yol kenarında kucakta ya da el ele tutun.'],
          ['Arayın', 'Konum, araç, lastik ve yanınızdaki çocukların yaşını söyleyin.'],
        ),
      ),
      section(
        'ic-dis',
        'Araçta mı kalmalı, inmeli mi?',
        table(
          'Bulunduğunuz yere göre',
          ['Yer', 'Çocuklar nerede beklemeli?'],
          ['Otopark, benzin istasyonu', 'Binada ya da kaldırımda'],
          ['Mahalle sokağı', 'Kaldırımda, yetişkinle'],
          ['Geniş, güvenli cep', 'Araçta, kemerli'],
          ['Çevre yolunun dar kenarı', 'Bariyerin arkasında, araçtan uzakta'],
          ['Viraj ya da tepe ardı', 'Araçtan uzakta, güvenli yükseltide'],
        ),
        note('Lastik krikoyla değiştirilirken çocuklar araçtan inmiş olmalı. Aracın sallanması krikoyu kaydırabilir.'),
      ),
      section(
        'tek-yetiskin',
        'Tek yetişkinseniz',
        p('Çocuğu yalnız bırakıp uzağa üçgen koymaya çalışmayın. Dörtlüleri açık tutun, telefondan yardım isteyin ve bir yakınınızı haberdar edin. Lastiği kendiniz değiştirmeyi iyi bilseniz bile gözünüz sürekli yolda ve çocukta olacağı için beklemek daha güvenlidir.'),
        p('Bebek varsa havaya göre plan yapın. Yazın kapalı araç dakikalar içinde ısınır; gölge arayın. Kışın battaniye ve kuru kıyafet, motoru uzun süre çalıştırmaktan iyidir.'),
      ),
      section(
        'aile-cantasi',
        'Bagajda aile çantası',
        list(
          'Yetişkin ve çocuk için reflektif yelek.',
          'Su, uzun ömürlü atıştırmalık, ıslak mendil.',
          'İnce battaniye ve yağmurluk.',
          'El feneri ve araç şarj kablosu.',
          'Kilitli bijonun özel parçası.',
          'Yedek bez ve düzenli kullanılan ilacın bir dozu.',
        ),
        p('Tatil bagajının altında kalan stepne işe yaramaz. Bavulları yüklemeden önce stepneye, krikoya ve bu çantaya kolay ulaşabildiğinize bakın. Uzun yolculukta [bir hafta önceki lastik kontrolü](/blog/ismetpasa-lastik-degisimi) çoğu sorunu yola çıkmadan çözer.'),
        p('Yağmura yakalandıysanız [yağmurda yolda kalmak](/blog/esenler-yol-yardim) yazısına bakın. Namık Kemal’den ya da yoldan ararken [yol yardım sayfamızdaki](/yol-yardim) numarayı telefonunuza şimdiden kaydedin.'),
      ),
    ],
    faq: [
      { q: 'Çocuk araçta uyuyor, uyandırmalı mıyım?', a: 'Araç güvenli bir cepteyse ve kaldırılmayacaksa gerekmez. Krikoya alınacaksa ya da trafik yakınsa uyandırıp indirin.' },
      { q: 'Yol yardım gelince çocuk koltuğu ne olacak?', a: 'Lastik yerinde değişecekse koltuğu sökmeniz gerekmez. Aracı bırakacaksanız koltuğu yanınıza alın.' },
      { q: 'Okul saatine yetişmem gerekiyor, ne yapayım?', a: 'Aracı güvenli yere bırakıp çocuğu başka bir araçla gönderin, sonra lastikle ilgilenin. Bizi beklerken durumu anlatın.' },
      { q: '112’yi ne zaman aramalıyım?', a: 'Yaralanma, yangın ya da aracın trafiğin ortasında kalıp tehlike yaratması durumunda önce 112 aranır.' },
      { q: 'Çocuğa lastiğin neden indiğini nasıl anlatmalıyım?', a: 'Kısa ve sakin konuşun: “Tekerleğe çivi battı, bir usta gelip düzeltecek.” Ona küçük bir görev verin; gelen aracı gözlemek ya da feneri tutmak gibi. Meşgul olan çocuk yola doğru koşmaz, siz de telefondaki soruları daha rahat yanıtlarsınız.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Yağ değişimi birkaç yüz kilometre gecikirse genellikle hemen bir arıza çıkmaz. Binlerce kilometre gecikirse yağ koyulaşır, filtre dolar, dar kanallar tortulanır ve turbo ile yataklar zarar görmeye başlar. Geciktiyseniz panik yapmadan ilk uygun günde değiştirin.',
      'Namık Kemal’de okul, iş ve ev arasında “haftaya bakarım” diye ertelenen bakımın motorda neye yol açtığını aşama aşama anlattık.',
    ],
    keyPoints: [
      'Gecikme arttıkça zarar hızlanır.',
      'Bakım uyarısı arıza lambası değildir ama son tarihtir.',
      'Turbolu motorlar gecikmeye daha duyarlıdır.',
      'Çok geciken yağda ilk yeni yağ daha erken boşaltılabilir.',
      'Uyarıyı sıfırlamak bakım yapmak değildir.',
    ],
    sections: [
      section(
        'asamalar',
        'Gecikme arttıkça ne olur?',
        table(
          'Genel tablo; motor ve kullanıma göre değişir',
          ['Gecikme', 'İçeride olan', 'Yapılacak'],
          ['500 km’ye kadar', 'Belirgin değişim beklenmez', 'Randevu alın'],
          ['1.000–3.000 km', 'Katkılar azalır, yağ koyulaşır', 'Seviyeyi ölçün, geciktirmeyin'],
          ['3.000–8.000 km', 'Filtre dolar, tortu başlar', 'Hemen değiştirin'],
          ['8.000 km üstü', 'Kanal tıkanması, turbo ve yatak riski', 'Değişim ve usta değerlendirmesi'],
        ),
      ),
      section(
        'filtre-dolunca',
        'Filtre dolunca yağ nereye gider?',
        p('Yağ filtresinde bir emniyet valfi vardır. Kâğıt tıkanırsa valf açılır ve yağ süzülmeden dolaşır. Motor yağsız kalmaz, ama metal kırıntısı ve kurum da yataklara taşınır. Aracı kullanan kişi bunu ne duyar ne görür.'),
        p('Turboda ise yağ çok ince bir milin hem yatağı hem soğutucusudur. Bozulan yağ sıcakta kömürleşip besleme borusunu daraltır. Islık sesi ve çekiş düşüşü geldiğinde yağ değişimi artık tek başına yeterli olmayabilir.'),
      ),
      section(
        'geciktiyseniz',
        'Çok geciktirdiyseniz',
        steps(
          ['Ölçün', 'Seviye alt çizginin altındaysa sürmeden önce uygun yağla tamamlayın.'],
          ['Zorlamayın', 'Değişime kadar yüksek devir ve ağır yükten kaçının.'],
          ['Filtreyle değiştirin', 'Yalnızca yağı değiştirmek kirli filtreyi içeride bırakır.'],
          ['Eski yağı sorun', 'Çamur kıvamı ya da metal parıltısı varsa motor ustasına gösterin.'],
          ['İkinciyi öne alın', 'Ustanız önerirse yeni yağı bir kereliğine normalden önce boşaltın.'],
        ),
        note('Kırmızı yağ lambası bakım hatırlatması değildir. Yandığında motoru kapatın ve çalıştırmayın.'),
      ),
      section(
        'unutmamak',
        'Bir daha unutmamak için',
        list(
          'Telefon takvimine hem tarih hem kilometre yazın.',
          'Hatırlatmayı son güne değil, iki hafta öncesine koyun.',
          'Aracı kullanan herkes kaput içindeki etikete baksın.',
          'Lastik mevsim değişimiyle yağ kontrolünü aynı güne getirin.',
        ),
        p('Değişim sırasında neler yapıldığını [adım adım yağ değişimi](/blog/barbaros-yag-degisimi) yazısında, aralığın neden kısalabileceğini [kısa mesafe kullanım](/blog/kepez-yag-degisimi) yazısında anlattık.'),
        p('Namık Kemal’den gelecekseniz son bakım tarihini hatırlamasanız da sorun değil. Kilometreyi ve motor bilgisini [yazın](/iletisim), bugünü yeni başlangıç kabul edelim.'),
      ),
    ],
    faq: [
      { q: '1.000 kilometre geciktim, motor bozulur mu?', a: 'Seviye normalse büyük olasılıkla hayır. Yine de ilk uygun günde değiştirin ve gecikmeyi alışkanlık hâline getirmeyin.' },
      { q: 'Yağ ekleyerek değişimi erteleyebilir miyim?', a: 'Hayır. Eklenen yağ seviyeyi tamamlar, eskiyen yağı ve dolu filtreyi yenilemez.' },
      { q: 'Gecikme garantiyi etkiler mi?', a: 'Etkileyebilir. Garantisi süren araçta bakım koşullarını ve kabul edilen toleransı garanti kitapçığından okuyun.' },
      { q: 'Bakım uyarısını kendim sıfırlayabilir miyim?', a: 'Birçok araçta menüden yapılır. Yalnızca bakım gerçekten yapıldıktan sonra sıfırlayın.' },
      { q: 'Aracı yeni aldım, önceki sahibi geciktirmiş. Ne yapmalıyım?', a: 'Yağı ve filtreyi hemen değiştirip kilometreyi kaydedin. Eski yağın kıvamını sorun ve ilk bin kilometrede seviyeyi birkaç kez ölçün. Motorda ses, duman ya da belirgin eksilme varsa motor ustasına ayrıntılı kontrol yaptırın. Belgesiz geçmişe güvenmek yerine kendi bakım kaydınızı bugünden başlatın.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Bir takım sıfır lastiğin kaç kilometre gideceğini marka kadar basınç, rot ayarı, sürüş biçimi ve yer değişimi belirler. Aynı lastik bir araçta 30.000, diğerinde 60.000 kilometre dayanabilir. En büyük farkı, ayda bir yapılan basınç ölçümü yaratır.',
      'Namık Kemal’de her gün kullanılan aile aracının yeni lastiklerinden en uzun ömrü almanın yollarını önem sırasına göre verdik.',
    ],
    keyPoints: [
      'Eksik hava lastiği kenarlardan, fazla hava ortadan bitirir.',
      'Önden çekişli araçta ön lastikler belirgin biçimde hızlı aşınır.',
      '8.000–10.000 kilometrede yer değişimi aşınmayı eşitler.',
      'Dururken direksiyon çevirmek sırtı zımparalar.',
      'Kilometre dolmasa da yaş sınırı işler.',
    ],
    sections: [
      section(
        'kendi-hesabin',
        'Kendi lastiğinizin ömrünü hesaplayın',
        p('Yeni lastik 8 mm dişle geldiyse ve 3 mm’de değiştirmeyi planlıyorsanız kullanılacak 5 mm’niz vardır. 10.000 kilometre sonra 7 mm ölçtüyseniz milimetre başına 10.000 kilometre gidiyorsunuz demektir. Bu hızla toplam ömür yaklaşık 50.000 kilometredir.'),
        table(
          '10.000 km’deki aşınmaya göre kaba tahmin (8 mm’den 3 mm’ye)',
          ['Aşınma', 'Tahmini toplam', 'Yorum'],
          ['0,8 mm', 'Yaklaşık 62.000 km', 'Çok iyi'],
          ['1 mm', 'Yaklaşık 50.000 km', 'İyi'],
          ['1,5 mm', 'Yaklaşık 33.000 km', 'Basınç ve sürüşe bakın'],
          ['2,5 mm', 'Yaklaşık 20.000 km', 'Rot ve basınç kontrolü gerekir'],
        ),
      ),
      section(
        'dort-aliskanlik',
        'En çok kazandıran dört alışkanlık',
        steps(
          ['Ayda bir ölçün', 'Sabah, lastik soğukken ve etiketteki değere göre.'],
          ['Yer değiştirin', 'Yağ bakımıyla aynı döneme denk getirmek hatırlamayı kolaylaştırır.'],
          ['Yumuşak sürün', 'Sert kalkış ön lastiği, geç fren dört lastiği birden bitirir.'],
          ['Erken fark edin', 'Bir kenar diğerinden farklı aşınıyorsa hemen rot kontrolü isteyin.'],
        ),
      ),
      section(
        'mahalle-ici',
        'Mahalle içi kullanımın gizli aşındırıcıları',
        p('Şehir içinde kilometre azdır ama manevra çoktur. Park yerine sığmak için araç dururken direksiyon çevirmek, kasisi köşeden almak ve kaldırıma sürtmek lastiği uzun yoldan daha çok yorar. Aracı hafifçe hareket ettirirken direksiyonu çevirmek bile fark yaratır.'),
        list(
          'Kasisi iki tekerlekle birlikte ve düz geçin.',
          'Okul önünde ani kalkış yerine bir araç boyu erken yavaşlayın.',
          'Bagajda gereksiz ağırlık taşımayın.',
          'Mevsimi bitince kış lastiğini sökün; sıcakta hızla aşınır.',
        ),
      ),
      section(
        'ne-zaman-birakmali',
        'Ömrü uzatmanın sınırı',
        note('Amaç lastiği son milimetreye kadar kullanmak değildir. Yağmurlu mevsime 3 mm’nin altında dişle girmeyin.'),
        p('Yaş da sayılır. Az kullanılan araçta lastik kilometreyi doldurmadan sertleşir. Beşinci yıldan sonra her yıl kontrol ettirin.'),
        p('Yeni takım aldıysanız [ilk 500 kilometre](/blog/barbaros-sifir-lastik) ile başlayın. Düzensiz aşınma gördüyseniz [rot ve balans farkına](/blog/namik-kemal-lastik-degisimi) bakın. Seçim aşamasındaysanız [lastik markalarımızı](/lastikler) inceleyin.'),
        p('Namık Kemal’den fiyat sorarken yıllık kilometrenizi ve eski takımın kaç kilometre dayandığını [yazın](/iletisim). Bu iki sayı, doğru model için ebattan sonra en işe yarayan bilgidir.'),
      ),
    ],
    faq: [
      { q: 'Lastik üretici kilometre garantisi verir mi?', a: 'Bazı kampanyalarda koşullu garanti olabilir. Satın alırken belge ve koşulları sorun; sürüş kaynaklı aşınma çoğunlukla kapsam dışıdır.' },
      { q: 'Yumuşak hamurlu lastik daha mı çabuk biter?', a: 'Genellikle evet, karşılığında tutunması yüksektir. Günlük kullanımda dengeli bir model seçin.' },
      { q: 'Yer değişimini kendim yapabilir miyim?', a: 'Sehpa, düz zemin ve tork anahtarı varsa olabilir. Lastiğin yön okuna ve “outside” yazısına dikkat edin.' },
      { q: 'Azot lastik ömrünü uzatır mı?', a: 'Basıncı biraz daha uzun korur. Düzenli ölçülen normal havayla aradaki fark günlük kullanımda küçüktür.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'İkinci el lastik taktırdıktan sonra belirli hızda titreme balansı ya da şekil bozukluğunu, sürekli uğultu düzensiz aşınmayı, bir tarafa çekme iki lastik arasındaki farkı düşündürür. Yanakta şişlik ya da hızlı hava kaybı varsa beklemeden sökülmelidir.',
      'Namık Kemal’den ikinci el lastik alıp “bu ses normal mi?” diye soranlar için belirtileri ve ilk iki haftanın planını yazdık.',
    ],
    keyPoints: [
      'Belirtilerin çoğu ilk 100 kilometrede ortaya çıkar.',
      'Uğultunun nedeni genellikle testere dişi gibi aşınmış bloklardır.',
      'İki lastiği yer değiştirmek, sorunun hangisinde olduğunu gösterir.',
      'Fazla balans ağırlığı isteyen lastik şüphelidir.',
      'Satın alırken konuşulan koşulu yazılı tutun.',
    ],
    sections: [
      section(
        'belirtiler',
        'Ses ve titreme ne anlatıyor?',
        table(
          'Belirti, olası neden ve aciliyet',
          ['Belirti', 'Olası neden', 'Aciliyet'],
          ['Hızla artan uğultu', 'Eski araçta düzensiz aşınma', 'Birkaç gün içinde baktırın'],
          ['Belirli hızda titreme', 'Balans ya da oval lastik', 'Aynı hafta'],
          ['Düşük hızda tok vuruntu', 'Yassılaşma ya da kuşak ayrılması', 'Hemen'],
          ['Bir yana çekme', 'Diş ya da basınç farkı', 'Basıncı bugün ölçün'],
          ['Yanakta kabarma', 'Gövde hasarı', 'Kullanmayın'],
        ),
      ),
      section(
        'testere-disi',
        'Uğultunun arkasındaki aşınma',
        p('Önceki araçta amortisör ya da rot ayarı bozuksa sırt bloklarının bir kenarı yüksek, diğeri alçak kalır. Elinizi sırtta ileri geri gezdirdiğinizde bir yönde pürüzsüz, diğer yönde takılan bir yüzey hissedersiniz. Balans bunu düzeltmez, çünkü sorun ağırlıkta değil biçimdedir.'),
        p('Hafifse lastiği arkaya almak sesi azaltabilir ve birkaç bin kilometrede kısmen düzelebilir. Belirginse lastik konforlu hâle gelmez.'),
      ),
      section(
        'iki-hafta',
        'İlk iki haftanın planı',
        steps(
          ['1. gün', 'Boş bir yolda 90 km/s’ye kadar kademeli çıkıp titreme arayın.'],
          ['2. gün', 'Lastikler soğukken basınçları yazın.'],
          ['5. gün', 'Bijon sıkılığını kontrol ettirin.'],
          ['7. gün', 'Basıncı yeniden ölçün, yanakları iki yüzden inceleyin.'],
          ['14. gün', 'Sesi ilk günle karşılaştırın; artıyorsa geri dönün.'],
        ),
        note('Düşük hızda düzenli bir “tok tok” sesi geliyor ve sırtta kabarma görüyorsanız sürmeyi bırakın. Çelik kuşak ayrılıyor olabilir.'),
      ),
      section(
        'geri-donus',
        'Sorun çıktığında nasıl davranmalı?',
        list(
          'Belirtiyi hız, yol ve süreyle birlikte not edin.',
          'Lastikleri başka yerde söktürmeden aldığınız yere başvurun.',
          'Fiş, mesaj ve ilk günkü fotoğrafları saklayın.',
          'Hangi tekerlekte olduğunu bilmiyorsanız ön ve arka değişimini isteyin.',
        ),
        p('İkinci el üründe iade ve güvence koşulları satıcıya göre değişir. Bizden alırken de takmadan önce bu koşulları açıkça sorun. Alışverişten önce yapılacak incelemeyi [8 kontrol noktası](/blog/kepez-ikinci-el-lastik) yazımızda bulabilirsiniz.'),
        p('Sesin lastikten mi, ön düzenden mi geldiğinden emin değilseniz [rot ve balans tablosuna](/blog/namik-kemal-lastik-degisimi) bakın. Namık Kemal’den kısa bir ses kaydı ya da sırtın fotoğrafını [gönderin](/iletisim), neye bakılacağını söyleyelim. Yanlış çıkan lastik yerine [sıfır seçenekleri](/lastikler) de değerlendirebilirsiniz.'),
      ),
    ],
    faq: [
      { q: 'İkinci el lastiğin sesi zamanla geçer mi?', a: 'Hafif düzensiz aşınmada azalabilir. Ses artıyorsa ya da titreme eşlik ediyorsa geçmesini beklemeyin.' },
      { q: 'Balans ağırlığı çok fazla kondu, sorun mu?', a: 'Alışılmıştan fazla ağırlık, lastiğin ya da jantın düzgün olmadığını düşündürür. Salgısına bakılmasını isteyin.' },
      { q: 'Sesin hangi lastikten geldiğini nasıl anlarım?', a: 'Ön ve arka lastikleri yer değiştirin. Ses de yer değiştiriyorsa sorun lastiktedir.' },
      { q: 'Yalnızca iki lastiği ikinci el yaptım, araç dengesiz. Neden?', a: 'Ön ve arka arasında diş ya da sertlik farkı fazla olabilir. İyi dişli çiftin arkada olup olmadığını kontrol ettirin.' },
    ],
  },
};
