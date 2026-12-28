// Güzelyalı yazıları. Ortak bakış: sahil, çam ormanı, yazlık ve konaklama; araç uzun süre park halinde kalır.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const GUZELYALI: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Yazlıkta bekleyen aracın lastiği, dişleri derin olsa bile yaşına ve yanak durumuna göre değişir. Kauçuk araç hareket etmezken de sertleşir; bu yüzden az kilometre yapan araçta kararı yalnızca diş derinliğine bakarak vermek yanıltır.',
      'Güzelyalı’da aracını sezon boyunca kullanıp kışın kapalı bırakanlar için neye, hangi sırayla bakılacağını anlattık.',
    ],
    keyPoints: [
      'Yasal alt sınır 1,6 mm diş derinliğidir; güvenli sürüş için o noktayı beklemeyin.',
      'Lastiğin üretim haftası ve yılı yanaktaki DOT kodunun son dört hanesinde yazar.',
      'Yanakta çatlak, balon ya da kesik varsa diş derinliğine bakılmaksızın değişim gerekir.',
      'Uzun park sonrası titreme genelde lastiğin yere basan yüzünün düzleşmesindendir.',
      'Can Oto Lastik’te balans ayarı lastik değişimine dahildir.',
    ],
    sections: [
      section(
        'neden-yaslanir',
        'Hareket etmeyen lastik neden yaşlanır?',
        p('Lastik hamuru, güneş ve oksijenle temas ettikçe esnekliğini kaybeder. Düzenli kullanılan lastikte karışımın içindeki koruyucu maddeler hareketle yüzeye taşınır. Aylarca aynı yerde duran araçta bu yenilenme olmaz, yanakta ince çatlaklar daha çabuk görünür.'),
        p('Güzelyalı’nın bir yanı Çanakkale Boğazı, bir yanı çam ormanıdır. Açıkta duran araç yazın güneşi doğrudan alır. Kapalı garaj ya da gölgelik imkânınız varsa kullanın; yoksa en azından lastikleri güneşten koruyacak bir örtü işe yarar.'),
      ),
      section(
        'sezon-kontrolu',
        'Sezonun ilk sürüşünden önce 5 kontrol',
        steps(
          ['Havayı ölçün', 'Lastikler soğukken ölçüm yapın. Doğru değer sürücü kapısı içindeki etikette ya da kullanım kılavuzunda yazar, lastiğin yanağında yazan değer azami basınçtır.'],
          ['Yanağa bakın', 'Direksiyonu tam kırıp ön lastiklerin iç yüzünü de görün. Çatlak, şişlik ve kesik arayın.'],
          ['Üretim tarihini okuyun', '“DOT” ile başlayan kodun son dört hanesi hafta ve yıldır: 2321, 2021 yılının 23. haftası demektir.'],
          ['Dişi ölçün', 'Olukların içindeki küçük çıkıntılar aşınma göstergesidir. Diş bu çıkıntıyla aynı hizaya geldiyse lastik bitmiştir.'],
          ['Kısa bir deneme yapın', 'İlk kilometrelerde düşük hızla gidin. Titreme birkaç kilometre sonra geçmiyorsa kontrole getirin.'],
        ),
        note('Çok inmiş bir lastikle “en yakın yerde şişiririm” diyerek yola çıkmayın. Havasız lastik birkaç yüz metrede yanaktan zarar görür ve tamir edilebilecekken çöpe gider.'),
      ),
      section(
        'karar',
        'Değiştirmeli mi, bir sezon daha gider mi?',
        table(
          'Bekleyen araçta lastik değişim kararı',
          ['Gördüğünüz durum', 'Anlamı', 'Öneri'],
          ['Yanakta balon', 'İçteki taşıyıcı iplikler kopmuş', 'Hemen değiştirin'],
          ['Yanakta derin çatlak', 'Kauçuk esnekliğini yitirmiş', 'Değiştirin'],
          ['Yüzeyde kılcal çatlak', 'Yaşlanma başlamış', 'Ustaya gösterin, sık kontrol edin'],
          ['Diş 3 mm’nin altında', 'Islak zeminde tutunma azalır', 'Değişimi planlayın'],
          ['Diş iyi, lastik 10 yaşında', 'Görünmeyen sertleşme olabilir', 'Diş derinliğine bakmadan değiştirin'],
          ['İlk kilometrelerde titreme', 'Geçici düzleşme olabilir', 'Geçmezse balans ve lastik kontrolü'],
        ),
        p('Lastik üreticileri genel olarak beşinci yıldan sonra yılda bir uzman kontrolü, onuncu yılda ise görünüşü iyi olsa da değişim önerir. Stepne de bu hesaba dahildir; yıllardır bagajda duran yedek lastik, ihtiyaç anında sizi yolda bırakabilir.'),
      ),
      section(
        'degisim-gunu',
        'Değişim günü ne yapılır?',
        p('Önce aracın ölçüsü ve kullanım şekli konuşulur, uygun lastik seçilir. Eski lastik sökülürken jantın lastiğe oturan kenarı ve sibop kontrol edilir. Deniz kenarında kullanılan araçlarda jant kenarında oluşan pas ya da oksit temizlenmezse yeni lastik de hava kaçırabilir. Montajın ardından balans yapılır, bijonlar doğru sırayla sıkılır.'),
        p('Yeni lastiğin ilk birkaç yüz kilometresinde sert fren ve ani manevradan kaçının; yüzeydeki üretim kalıntısı aşınınca asıl tutunma ortaya çıkar. Bijonların 50–100 km sonra yeniden kontrol edilmesi de iyi bir alışkanlıktır.'),
      ),
      section(
        'kis-parki',
        'Aracı kışın bırakırken lastiği korumanın yolu',
        list(
          'Park etmeden önce lastikleri üreticinin önerdiği üst değere yakın basınca getirin.',
          'Aracı yağ, yakıt ya da çözücü dökülmüş zeminde bırakmayın.',
          'Birisi ara ara uğruyorsa aracı kısa bir tur attırsın; yere basan nokta değişsin.',
          'Dönüşte ilk iş hava ölçmek olsun, sonra yola çıkın.',
        ),
      ),
      section(
        'guzelyali-randevu',
        'Güzelyalı’dan gelecekler için',
        p('Dükkânımız Çanakkale Barbaros Sanayi Sitesi’nde; pazartesiden cumartesiye 08.30–19.00 arasında açığız. Randevusuz gelebilirsiniz, ancak boş yere yol yapmamak için önce arayıp lastik ölçünüzü söylemenizi öneririz. Böylece uygun lastiğin elimizde olup olmadığını baştan netleştiririz.'),
        p('Hangi tipte lastik alacağınıza karar vermediyseniz [yaz lastiği mi, dört mevsim mi](/blog/guzelyali-sifir-lastik) yazımıza bakabilir, adres ve yol tarifi için [iletişim sayfamızı](/iletisim) açabilirsiniz.'),
      ),
    ],
    faq: [
      { q: 'Lastik kaç yılda bir değişmeli?', a: 'Sabit bir yasal süre yoktur. Beşinci yıldan sonra yılda bir kontrol, onuncu yılda diş derinliğinden bağımsız değişim yaygın üretici önerisidir. Çatlak ya da balon varsa yaş beklenmez.' },
      { q: 'Uzun süre yatan araç neden titrer?', a: 'Lastiğin yere basan bölümü düzleşir. Çoğu zaman lastik ısınınca birkaç kilometrede düzelir. Düzelmiyorsa balans ayarı ya da lastik değişimi gerekebilir.' },
      { q: 'Lastik değişiminde balans ücreti ayrı mı?', a: 'Hayır, balans ayarı lastik değişimi hizmetimize dahildir.' },
      { q: 'Pazar günü lastik değiştirebilir miyim?', a: 'Dükkânımız pazar günü kapalıdır. Yolda kaldıysanız yol yardım hattımızı arayabilirsiniz.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Birkaç günde bir havası inen lastikte sorun çoğunlukla küçük bir çivi, eskimiş sibop ya da jantla lastik arasındaki kaçaktır. Üçü de büyük arıza değildir, ama hava basıp geçmek lastiğin içten yıpranmasına yol açar.',
      'Bu yazıda yavaş kaçağın nedenlerini, kaynağını evde nasıl arayacağınızı ve Güzelyalı gibi deniz kıyısında neden jant kenarına ayrıca bakmak gerektiğini anlatıyoruz.',
    ],
    keyPoints: [
      'Sağlam lastik de zamanla az miktarda hava kaybeder; haftada birkaç kez şişirmek normal değildir.',
      'En sık nedenler: batan cisim, sibop, jant kenarında pas, jant çatlağı ve eski tamir.',
      'Köpüklü su ile kaçağın yerini çoğu zaman kendiniz bulabilirsiniz.',
      'Düşük basınçla kullanılan lastik içten ezilir ve tamir şansını kaybeder.',
      'Yanaktan kaçıran lastik tamir edilmez, değiştirilir.',
    ],
    sections: [
      section(
        'normal-mi',
        'Ne kadar hava kaybı normaldir?',
        p('Hava, kauçuğun içinden çok yavaş da olsa sızar; sıcaklık düştüğünde de basınç azalır. Bu nedenle ayda bir ölçüm yapıp birkaç birim eklemek olağandır. Dört lastikten **yalnızca biri** diğerlerinden belirgin biçimde hızlı iniyorsa orada bir kaçak var demektir.'),
        p('Şüphelendiğiniz lastiği doğru basınca getirin, tarihi ve değeri not alın, iki gün sonra yine soğukken ölçün. Elinizdeki iki rakam, ustaya “arada bir iniyor” demekten çok daha fazlasını anlatır.'),
      ),
      section(
        'bes-neden',
        'Yavaş inen lastiğin 5 nedeni',
        list(
          '**Batan cisim:** Küçük bir vida deliği hem açar hem tıkar. Lastik haftalarca idare eder, sonra bir anda iner.',
          '**Sibop:** Kauçuk sibop zamanla çatlar, içindeki iğne kirlenir. Kapağın eksik olması kum ve nemi içeri alır.',
          '**Jant kenarı:** Lastiğin oturduğu yüzeydeki pas ya da oksit, havanın sızacağı ince bir yol bırakır.',
          '**Jant hasarı:** Çukura sert girince jant eğilebilir ya da çatlayabilir. Lastik sağlamdır, hava janttan kaçar.',
          '**Eski tamir:** Yıllar önce atılmış bir fitil gevşeyebilir.',
        ),
      ),
      section(
        'deniz-etkisi',
        'Deniz kıyısında jant kenarı neden daha önemli?',
        p('Tuzlu ve nemli hava metalde korozyonu hızlandırır. Güzelyalı’da Boğaz’a yakın duran araçlarda, özellikle çelik jantlarda, lastiğin jantla birleştiği kenar pas tutabilir. Alüminyum jantta ise boyanın attığı yerlerde beyaz, tozlu bir oksit tabakası görülür.'),
        p('Bu durumda delik aramak sonuç vermez, çünkü delik yoktur. Çözüm lastiği sökmek, jant kenarını temizlemek ve lastiği yeniden oturtmaktır. Aracı tatlı suyla yıkarken jantların iç yüzünü de durulamak sorunun tekrarını geciktirir.'),
      ),
      section(
        'evde-kontrol',
        'Evde köpük testi nasıl yapılır?',
        steps(
          ['Lastiği şişirin', 'Kabarcığın görünmesi için lastik doğru basınçta olmalıdır.'],
          ['Köpüklü su hazırlayın', 'Bir kaba su ve biraz bulaşık deterjanı koyun, sünger ya da püskürtücü kullanın.'],
          ['Sibobu ıslatın', 'Kapağı çıkarıp ağzını ve kökünü köpürtün.'],
          ['Jant kenarını dolaşın', 'Lastiğin jantla birleştiği çizgiyi tüm çevresinde ıslatın.'],
          ['Sırtı tarayın', 'Aracı biraz ileri alıp yere basan bölümü de kontrol edin. Sürekli büyüyen kabarcık kaçağın yeridir.'],
        ),
        note('Batmış bir çivi görürseniz evde çıkarmayın. Yerini tebeşirle işaretleyin; çivi yerindeyken lastik genelde daha yavaş iner.'),
      ),
      section(
        'tamir-sureci',
        'Dükkânda tamir nasıl ilerler?',
        p('Önce kaçağın yeri bulunur. Delik sırt bölgesindeyse lastiğin içi de kontrol edilir; havasız kullanımdan kalan ezilme izi yoksa tamir yapılır. Sorun sibopsa sibop değişir, jant kenarıysa yüzey temizlenir. Yanak hasarında ise tamir önermeyiz ve nedenini lastiğin üzerinde gösteririz.'),
        p('Tamir yöntemlerinin farkını merak ediyorsanız [fitil, yama ve mantar karşılaştırmamızı](/blog/dardanos-lastik-tamiri) okuyabilirsiniz. Lastiğiniz tamamen indiyse aracı sürmeyin, [yol yardım](/yol-yardim) isteyin.'),
      ),
    ],
    faq: [
      { q: 'İnen lastiği sürekli şişirerek kullanabilir miyim?', a: 'Kısa süreliğine, en yakın kontrole kadar evet. Uzun süre böyle kullanılan lastik düşük basınçta ısınır, yanağı içten yıpranır ve tamir edilemez hale gelebilir.' },
      { q: 'Lastiğimde çivi yok ama iniyor, neden?', a: 'Sibop, jant kenarındaki pas ya da jant çatlağı olabilir. Köpüklü su testi hangisi olduğunu çoğu zaman gösterir.' },
      { q: 'Basınç uyarı ışığı yandı ama lastik dolu görünüyor, ne yapmalıyım?', a: 'Göz yanıltır, özellikle ince yanaklı lastiklerde. Dört lastiği de soğukken ölçün. Değerler doğruysa sistemin sıfırlanması gerekebilir.' },
      { q: 'Sibop değişimi için lastik sökülür mü?', a: 'Yalnızca sibop iğnesi arızalıysa sökmeden değişir. Sibobun kendisi çatladıysa lastiğin jant kenarından ayrılması gerekir.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Güzelyalı’da lastiğiniz patlarsa önce aracı trafikten uzak, düz bir yere alın, dörtlüleri yakın ve telefonunuzdan konum paylaşarak yol yardım isteyin. Patlak lastikle otele kadar gitmeye çalışmak çoğu zaman lastikle birlikte jantı da bitirir.',
      'Bölgeyi tanımayan misafirler için, panik yapmadan izlenecek yolu sırasıyla yazdık.',
    ],
    keyPoints: [
      'Patlama anında frene asılmayın; direksiyonu düz tutup hızı yavaşça düşürün.',
      'Araçta oturmak yerine, güvenliyse yolun dışında bekleyin.',
      'Sokak adını bilmiyorsanız WhatsApp’tan konum göndermek en doğru tariftir.',
      'Ararken lastik ölçüsünü ve stepne olup olmadığını söyleyin.',
      'Kiralık araçta tamirden önce kiralama şirketini de arayın.',
    ],
    sections: [
      section(
        'ilk-anlar',
        'Patlama anında ilk 10 saniye',
        p('Ani bir ses, ardından aracın bir yana çekmesi ve direksiyonda ağırlaşma hissedersiniz. Refleks olarak sert frene basmak aracı savurabilir. Direksiyonu iki elle düz tutun, ayağınızı gazdan çekin ve aracın kendi kendine yavaşlamasını bekleyin. Hız düştükten sonra hafif frenle sağa yanaşın.'),
        p('Çam ağaçlarının altından geçen yollarda dökülen iğneler, ıslandığında zemini kayganlaştırır. Böyle bir yerde ani manevradan özellikle kaçının.'),
      ),
      section(
        'guvenli-durus',
        'Nerede ve nasıl durulur?',
        steps(
          ['Düz ve görünür bir yer seçin', 'Viraj içi, tepe üstü ve yumuşak toprak banket uygun değildir. Kriko sert zemin ister.'],
          ['Dörtlüleri yakın, el frenini çekin', 'Manuel araçta vitese takın, otomatikte P konumuna alın.'],
          ['Reflektörü yerleştirin', 'Yaklaşan sürücünün sizi erken fark edeceği bir mesafeye koyun. Yerleştirirken kendiniz de trafiğe dikkat edin.'],
          ['Yolcuları indirin', 'Trafik tarafındaki kapıyı kullanmadan inin; varsa bariyerin arkasında bekleyin. Çocukların elini bırakmayın.'],
        ),
        note('Aracı güvenli bir yere çekemiyor ve trafik için tehlike oluşturuyorsanız önce 112’yi arayın.'),
      ),
      section(
        'telefonda',
        'Aradığınızda bize ne söylemelisiniz?',
        list(
          '**Konum:** WhatsApp’tan canlı ya da sabit konum. Yanına yakındaki otel, site ya da işletmenin adını yazın.',
          '**Araç:** Marka, model ve renk; sizi uzaktan tanıyalım.',
          '**Lastik ölçüsü:** Yanakta yazan 205/55 R16 gibi ifade. Fotoğrafını çekip göndermeniz yeterli.',
          '**Hasar:** Tamamen mi indi, yanak yırtıldı mı, bir cisim mi battı?',
          '**Stepne:** Var mı, havası yerinde mi? Bijon anahtarı ve varsa kilitli bijonun adaptörü araçta mı?',
        ),
        p('Bu bilgiler, yanımıza doğru malzemeyi alıp gelmemizi sağlar. Ulaşım süresi o anki yoğunluğa ve yerinize göre değişir; tahmini süreyi telefonda söyleriz.'),
      ),
      section(
        'misafirler',
        'Kiralık araçla ya da yabancı bir araçla geldiyseniz',
        p('Kiralama sözleşmelerinin çoğunda lastik hasarı ayrı bir maddedir. Tamir ya da değişimden önce şirketi arayıp onay alın, hasarın fotoğrafını çekin ve belgeyi saklayın. Aynı öneri kaskosunda yol yardım bulunan araçlar için de geçerlidir.'),
        p('Arkadaşınızın aracını kullanıyorsanız kilitli bijon adaptörünün yerini önceden sorun. Genelde torpidoda ya da stepnenin yanındadır, bulunamadığında en basit lastik değişimi bile uzar.'),
      ),
      section(
        'yola-cikmadan',
        'Dönüş yoluna çıkmadan önce',
        p('Tatil dönüşünde araç çoğu zaman gelişten daha yüklüdür. Kullanım kılavuzunda tam yük için ayrı bir lastik basıncı yazar; bagaj doluysa bu değeri kullanın. Stepnenin havasını da aynı anda ölçtürün.'),
        p('Lastiğiniz geçici olarak tamir edildiyse uzun yola çıkmadan kontrol ettirin. Hattımıza her zaman ulaşabilirsiniz: ayrıntılar [yol yardım sayfamızda](/yol-yardim). Lastiğin yavaş yavaş indiğini fark ettiyseniz önce [inen lastiğin nedenlerini](/blog/guzelyali-lastik-tamiri) okuyun.'),
      ),
    ],
    faq: [
      { q: 'Patlak lastikle otelime kadar gidebilir miyim?', a: 'Önermeyiz. Havasız lastik birkaç yüz metrede yanaktan parçalanır, jant yere değerse o da eğilir. Yalnızca trafikten çıkmak için birkaç metre ilerleyin.' },
      { q: 'Pazar günü Güzelyalı’da yol yardım alabilir miyim?', a: 'Dükkânımız pazar günü kapalı olsa da yol yardım hattımıza her zaman ulaşabilirsiniz.' },
      { q: 'Konumumu bilmiyorum, nasıl tarif ederim?', a: 'WhatsApp’ta mesaj ekleme simgesinden “Konum” seçeneğini açıp mevcut konumunuzu gönderin. İnternetiniz yoksa yakındaki bir işletmenin adını söyleyin.' },
      { q: 'Yol yardım ücreti ne kadar?', a: 'Bulunduğunuz yere ve yapılacak işleme göre değişir. Yola çıkmadan önce telefonda sorabilirsiniz.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Evet, az kullanılan araçta motor yağı kilometre dolmadan da değişir. Üreticiler değişim aralığını “şu kadar kilometre **ya da** şu kadar ay, hangisi önce dolarsa” diye verir; yılda birkaç bin kilometre yapan araçta önce dolan neredeyse her zaman süredir.',
      'Güzelyalı’daki yazlığında ikinci bir araç tutanların en sık atladığı bakım da budur.',
    ],
    keyPoints: [
      'Bakım kitapçığındaki süre sınırı, kilometre düşük olsa da geçerlidir.',
      'Yağ, motor kapalıyken de nem alır ve katkıları zamanla zayıflar.',
      'Uzun yatan araçta yağ değişimini sezon başına denk getirmek pratiktir.',
      'Yağ seviyesi düz zeminde, motor durduktan birkaç dakika sonra ölçülür.',
      'Yağla birlikte yağ filtresi de değişmelidir.',
    ],
    sections: [
      section(
        'yag-neden-eskir',
        'Araç yatarken yağa ne olur?',
        p('Motor yağı yalnızca yağlamaz; asitleri nötrler, kurumu taşır, metal yüzeyi pastan korur. Bu işleri içindeki katkılar yapar ve katkılar zamanla tükenir. Motor soğuyup ısındıkça içeride oluşan nem yağa karışır. Uzun yolda bu nem buharlaşıp atılır, beş dakikalık market turunda ise yağın içinde kalır.'),
        p('Araç bütün kış yattığında eski yağdaki asit ve nem motorun içinde bekler. Bu yüzden aracı bırakmadan önce yağı değiştirmek, bahara bırakmaktan daha koruyucudur. Bunu kaçırdıysanız sezonun ilk uzun yolundan önce yaptırın.'),
      ),
      section(
        'takvim',
        'Yazlık aracı için pratik bakım takvimi',
        table(
          'Mevsime göre yapılacaklar',
          ['Zaman', 'Yapılacak', 'Neden?'],
          ['Sezon başı', 'Yağ seviyesi, antifriz, lastik havası', 'Kış boyunca eksilme olabilir'],
          ['Sezon ortası', 'Yağ seviyesi ve cam suyu', 'Sıcakta ve uzun yolda tüketim artar'],
          ['Sezon sonu', 'Süresi dolduysa yağ ve filtre', 'Motor kışı temiz yağla geçirir'],
          ['Araç kapanırken', 'Akü ve yakıt durumu', 'İlk çalıştırmada sorun çıkmaz'],
        ),
        p('Takvimi hatırlamak için değişim tarihini telefonunuza bir yıl sonrasına alarm olarak kaydedin. Motor kaputunun içine yapıştırılan etiket de aynı işi görür.'),
      ),
      section(
        'seviye-olcme',
        'Yağ seviyesi doğru nasıl ölçülür?',
        steps(
          ['Düz bir yere park edin', 'Eğimli zeminde çubuk yanlış değer gösterir.'],
          ['Bekleyin', 'Motoru durdurduktan sonra yağın kartere süzülmesi için birkaç dakika verin.'],
          ['Çubuğu silip yeniden daldırın', 'İlk çekişteki iz yanıltır, ikinci okumaya bakın.'],
          ['İki çizginin arasını arayın', 'Alt çizginin altı tehlikelidir. Üst çizginin üstü de zararlıdır, fazla yağ köpürür.'],
        ),
        note('Bazı yeni araçlarda çubuk yoktur, seviye gösterge ekranından okunur. Kılavuzunuza bakın.'),
      ),
      section(
        'renk',
        'Rengi koyu olan yağ bitmiş midir?',
        p('Tek başına hayır. Dizel motorda yeni yağ bile kısa sürede kararır, çünkü kurumu taşımak görevidir. Asıl uyarı işaretleri farklıdır: yağın sütlü, kahverengi bir köpüğe dönmesi soğutma suyunun karıştığını; içinde parlak metal tozu görülmesi aşınmayı düşündürür. İkisinde de aracı çalıştırmadan ustaya danışın.'),
        p('Kapak altında az miktarda açık renk köpük ise kısa mesafe kullanılan araçlarda yoğunlaşan nemden de olabilir. Uzunca bir sürüşten sonra kaybolup kaybolmadığına bakın.'),
      ),
      section(
        'servis',
        'Değişim için gelirken yanınızda ne olsun?',
        list(
          'Ruhsat ya da aracın motor bilgisi; doğru yağ normu buna göre seçilir.',
          'Biliyorsanız son değişimin tarihi, kilometresi ve kullanılan yağın adı.',
          'Fark ettiğiniz belirtiler: yağ lambası, yerde leke, egzozdan mavi duman.',
        ),
        p('Barbaros Sanayi Sitesi’ndeki dükkânımızda yağ değişimiyle birlikte lastiklerinizin havasını ve yanaklarını da gözden geçirtebilirsiniz. Bekleyen araçlarda nelere bakıldığını [yazlıkta bekleyen lastik rehberimizde](/blog/guzelyali-lastik-degisimi) anlattık. Uygun saat için [bizi arayın](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Yılda 2.000 km yapıyorum, yağı her yıl değiştirmeli miyim?', a: 'Bakım kitapçığınızda süre sınırı bir yılsa evet. Bazı araçlarda bu süre daha uzundur; doğru cevap aracınızın kitapçığındadır.' },
      { q: 'Yağ eksildiyse üstüne eklemek yeterli mi?', a: 'Aynı normda yağ eklemek seviyeyi kurtarır ama eski yağı yenilemez. Sık eksiliyorsa kaçak ya da yakma olabilir, kontrol ettirin.' },
      { q: 'Aracı kışın ara ara çalıştırmak iyi mi?', a: 'Yerinde birkaç dakika çalıştırmak motoru yeterince ısıtmaz, nem bırakır. Mümkünse aracı kısa bir süre gerçekten sürün.' },
      { q: 'Yağ filtresi her seferinde değişir mi?', a: 'Evet, öyle yapılmalıdır. Eski filtre içinde kirli yağ tutar ve yeni yağa karıştırır.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Aracınızı yalnızca yaz aylarında Güzelyalı’da kullanıyorsanız yaz lastiği, dört mevsim bölgede yaşayıp ara sıra soğuk yola çıkıyorsanız dört mevsim lastik çoğu zaman yeterlidir. Kışın sık sık yüksek kesimlere gidiyorsanız ayrı bir kış takımı daha doğrudur.',
      'Sıfır lastik almadan önce karşılaştırmanız gerekenleri kullanım şekline göre ayırdık.',
    ],
    keyPoints: [
      'Lastik tipini takvim değil, sizin hangi ayda nerede sürdüğünüz belirler.',
      'Yaz lastiği sıcak zeminde, kış lastiği yaklaşık 7°C’nin altında daha iyi tutunur.',
      'Dört mevsim lastik bir uzlaşmadır; iki uçta da uzmanı kadar iyi değildir.',
      'Hususi araçta kış lastiği yasal zorunluluk değildir, ticari taşımacılıkta zorunludur.',
      'Dört tekerde aynı tip lastik kullanılmalıdır.',
    ],
    sections: [
      section(
        'uc-tip',
        'Üç lastik tipi arasındaki gerçek fark',
        p('Fark yalnızca desen değildir. Kış lastiğinin hamuru soğukta yumuşak kalacak biçimde hazırlanır, üzerindeki ince kılcal kesikler karı tutar. Yaz lastiği ise sıcakta formunu korur; daha az esner, fren mesafesi kısalır.'),
        table(
          'Yaz, kış ve dört mevsim lastik karşılaştırması',
          ['Koşul', 'Yaz lastiği', 'Dört mevsim', 'Kış lastiği'],
          ['Sıcak, kuru yol', 'En iyi', 'Yeterli', 'Yumuşar, çabuk aşınır'],
          ['Yağmurlu ılık hava', 'Çok iyi', 'İyi', 'Orta'],
          ['Soğuk ama karsız yol', 'Sertleşir', 'İyi', 'Çok iyi'],
          ['Kar ve buzlanma', 'Uygun değil', 'Hafif karda idare eder', 'En iyi'],
          ['Yılda iki kez değişim', 'Kış takımı varsa gerekir', 'Gerekmez', 'Gerekir'],
        ),
      ),
      section(
        'senaryolar',
        'Hangi kullanıcı ne almalı?',
        list(
          '**Haziranda gelip eylülde dönen aile:** Yaz lastiği. Yüklü araçla, sıcak asfaltta uzun yol yapılır; fren performansı ön plandadır.',
          '**Emekli olup yıl boyu burada yaşayan çift:** Dört mevsim. Mesafeler kısa, iklim ılımandır, depolama derdi olmaz.',
          '**Kışın sık sık şehir dışına çıkan sürücü:** Yaz ve kış için iki ayrı takım. Her takım yılın yarısında çalıştığı için ikisi de daha geç biter.',
          '**Transfer ve servis yapan işletme:** Ticari taşımacılık kuralları geçerlidir; kış döneminde uygun lastik zorunludur.',
        ),
        p('Şehirlerarası yolcu ve yük taşıyan ticari araçlarda kış lastiği zorunluluğu 15 Kasım–15 Nisan arasında uygulanır. Hususi otomobil bu kapsamda değildir. Dört mevsim lastik alacaksanız yanağında **dağ ve kar tanesi** işareti bulunanı tercih edin; bu işaret karda test edildiğini gösterir.'),
      ),
      section(
        'sicak-yol',
        'Yazın uzun yol yapan için basınç ve yük',
        p('Tatil yolunda lastiği en çok zorlayan, düşük hava ile ağır yükün birleşmesidir. Yanak fazla esner, ısınır ve en zayıf yerinden pes eder. Yeni lastik bu hatayı affetmez. Yola çıkmadan önce soğukken ölçüm yapın, araç doluysa kılavuzdaki tam yük değerini kullanın.'),
        p('Römork ya da tekne çekiyorsanız bunu lastik seçerken söyleyin. Yük endeksi aracın ruhsat değerinin altına inmemelidir.'),
      ),
      section(
        'markalar',
        'Marka seçerken nasıl düşünmeli?',
        p('Lassa, Continental, Laufenn, Matador ve GoodYear seçenekleriyle çalışıyoruz. Aynı markanın bile ekonomik, konfor odaklı ve performans modelleri vardır; bu nedenle “en iyi marka” yerine “benim kullanımıma uygun model” sorusu daha doğru sonuç verir. Modelleri [lastik kataloğumuzda](/lastikler) mevsim bilgisiyle görebilirsiniz.'),
        p('Aynı ebattaki iki lastik arasındaki fiyat farkının nedenini [lastik etiketi rehberimizde](/blog/dardanos-sifir-lastik) açıkladık.'),
      ),
      section(
        'siparis',
        'Fiyat ve stok sormadan önce',
        steps(
          ['Ölçünüzü okuyun', 'Yanaktaki 195/65 R15 91H benzeri ifadenin fotoğrafını çekin.'],
          ['Kullanımınızı anlatın', 'Yılda kaç kilometre yaptığınızı ve kışın burada olup olmadığınızı söyleyin.'],
          ['Arayın', 'Uygun seçenekleri, fiyatı ve stok durumunu paylaşalım. Elimizde yoksa bunu da baştan söyleriz.'],
          ['Montaja gelin', 'Barbaros Sanayi Sitesi’ndeki dükkânımızda montaj ve balans birlikte yapılır.'],
        ),
      ),
    ],
    faq: [
      { q: 'Dört mevsim lastik Çanakkale için yeterli mi?', a: 'Kıyı kesiminde günlük kullanım yapan çoğu sürücü için evet. Kışın sık sık karlı ve yüksek yollara çıkıyorsanız kış lastiği daha güvenlidir.' },
      { q: 'Özel aracımda kış lastiği takmak zorunlu mu?', a: 'Hayır, zorunluluk ticari yolcu ve yük taşımacılığı için geçerlidir. Yine de soğuk havada fren mesafesi açısından tavsiye edilir.' },
      { q: 'Önde kış, arkada yaz lastiği olur mu?', a: 'Olmaz. Ön ve arka farklı tutunduğunda araç virajda ve frende dengesizleşir. Dört tekerde aynı tip kullanın.' },
      { q: 'Kış lastiğini yazın da kullansam ne olur?', a: 'Sıcakta yumuşayan hamur fren mesafesini uzatır ve lastik çok daha hızlı aşınır. Kazanç gibi görünse de sonunda daha pahalıya gelir.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'Yılda birkaç ay, kısa mesafede ve düşük hızda kullanılan araç için iyi durumdaki ikinci el lastik mantıklı olabilir. Aileyle uzun yola çıkılan, yüklü ya da yüksek hızda kullanılan araçta ise sıfır lastik daha doğru karardır.',
      'Güzelyalı’da ikinci bir “yazlık arabası” olanlar bu soruyu sık sorar. Kararı kolaylaştıracak ölçütleri aşağıda bulabilirsiniz.',
    ],
    keyPoints: [
      'İkinci el lastikte ilk bakılacak şey diş değil, üretim tarihidir.',
      'Az kullanılan araçta lastik aşınarak değil, yaşlanarak biter.',
      'Aynı aksa aynı ebat, aynı desen ve birbirine yakın dişte iki lastik takılır.',
      'Yanağı hasarlı lastik ne kadar ucuz olursa olsun alınmaz.',
      'Stok sürekli değişir; gelmeden önce ebat sorun.',
    ],
    sections: [
      section(
        'kim-icin',
        'İkinci el lastik kimler için uygundur?',
        table(
          'Kullanım şekline göre değerlendirme',
          ['Kullanım', 'İkinci el', 'Neden?'],
          ['Site ile market arası kısa turlar', 'Uygun olabilir', 'Hız ve yük düşük'],
          ['Yakında satılacak araç', 'Uygun olabilir', 'Uzun ömre ihtiyaç yok'],
          ['Tek lastik zarar gördü, diğerleri yarı ömründe', 'Uygun olabilir', 'Benzer diş derinliği bulunabilir'],
          ['Stepne ihtiyacı', 'Uygun olabilir', 'Yaşı ve ebadı doğruysa'],
          ['Aileyle şehirlerarası yol', 'Sıfır önerilir', 'Yüksek hız, sıcak ve yük'],
          ['Karlı, yüksek yollar', 'Sıfır önerilir', 'Kış lastiği dişi azaldıkça işlevini yitirir'],
        ),
      ),
      section(
        'yas-once',
        'Az kullanılan araçta neden önce yaşa bakılır?',
        p('Yılda iki bin kilometre yapan araç, bir lastiğin dişini on yılda bile bitiremeyebilir. O halde “dişi dolgun” diye alınan yaşlı bir lastik size hiçbir avantaj sağlamaz: diş bitmeden kauçuk sertleşir. Bunun yerine dişi biraz daha az ama üretim tarihi yeni olan lastik, yazlık aracı için daha doğru seçimdir.'),
        p('Üretim tarihini yanaktaki DOT kodunun son dört hanesinden okuyun. İlk iki hane hafta, son iki hane yıldır. Kod bazen lastiğin iç yüzünde kalır; göremiyorsanız göstermesini isteyin.'),
      ),
      section(
        'eslestirme',
        'Tek lastik alacaksanız eşini bulmak',
        p('Bir lastiğiniz kullanılamaz hale geldiyse ve aynı aksın diğer lastiği hâlâ iyiyse, ona yakın diş derinliğinde bir ikinci el bulmak yepyeni tek lastik takmaktan daha dengeli olabilir. Dikkat edilecekler:'),
        list(
          'Ebat, yük endeksi ve hız sembolü mevcut lastikle aynı ya da aracın izin verdiği değerde olmalı.',
          'Marka ve desen mümkünse aynı olmalı; aynı aksa yazlık ve kışlık karıştırılmamalı.',
          'Dişler arasındaki fark küçük olmalı. Büyük fark aracı frende bir yana çekebilir.',
          'Dört çeker araçta üreticinin izin verdiği fark çok daha azdır; önce kılavuza bakın.',
        ),
      ),
      section(
        'almayin',
        'Şu durumlarda fiyatına bakmadan vazgeçin',
        list(
          'Yanakta balon, kesik ya da derin çatlak',
          'İçten bakıldığında yanak boyunca koyu, ezilmiş bir halka',
          'Yanakta ya da omuzda yapılmış eski tamir',
          'Aşınma göstergesine yaklaşmış diş',
          'Silinmiş, kazınmış ya da okunmayan üretim kodu',
        ),
        note('İkinci el lastiğin iç yüzünü görmeden karar vermeyin. Havasız kullanılmış bir lastik dışarıdan tertemiz görünebilir.'),
      ),
      section(
        'nasil-sorulur',
        'Güzelyalı’dan gelmeden önce',
        p('İkinci el lastikte her ebat her zaman bulunmaz. Arayıp ölçünüzü, kaç adet istediğinizi ve aracı nasıl kullandığınızı söyleyin; elimizdeki lastiğin üretim yılını ve diş durumunu sorun. Boşuna yol yapmamış olursunuz.'),
        p('Dükkânda lastiği birlikte inceleyelim, içinize sinmezse sıfır seçeneklere bakalım. Kontrol maddelerinin tamamı [ikinci el lastikte 8 nokta](/blog/kepez-ikinci-el-lastik) yazımızda, yeni lastik modelleri [kataloğumuzda](/lastikler). Telefon ve adres için [iletişim](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'İkinci el lastik en fazla kaç yaşında olmalı?', a: 'Kesin bir yasal sınır yoktur, ancak yaş ne kadar küçükse o kadar iyidir. Beş yaşını geçmiş lastikte dikkatli olun, on yaşına yaklaşanı dişi dolgun olsa da almayın.' },
      { q: 'Stepne için ikinci el lastik alınır mı?', a: 'Ebadı uygun, yaşı makul ve hasarsızsa alınabilir. Stepnenin havasını birkaç ayda bir ölçmeyi unutmayın.' },
      { q: 'İkinci el lastiğe balans yapılır mı?', a: 'Evet, sıfır lastik gibi balansı yapılmalıdır. Balans tutmayan ya da çok ağırlık isteyen lastikte şekil bozukluğu olabilir.' },
      { q: 'İkinci el kış lastiği almak mantıklı mı?', a: 'Dişi yeterince derinse olabilir. Kış lastiği karda dişiyle çalışır; 4 mm’nin altına inmiş bir kış lastiğinden beklenen tutunma alınamaz.' },
    ],
  },
};
