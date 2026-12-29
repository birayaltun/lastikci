// İsmetpaşa yazıları. Ortak bakış: kent merkezi, oteller, şehre gelip giden ve uzun yola çıkan sürücüler, kapalı otopark.
import { BlogContent, list, note, p, section, steps, table } from '../blog.types';

export const ISMETPASA: Record<string, BlogContent> = {
  'lastik-degisimi': {
    intro: [
      'Uzun yola çıkmadan önce lastikleri yola bir hafta kala kontrol edin. Dişi 3 mm’nin altındaysa, yanağında şişlik varsa ya da altı yaşını geçmiş ve sertleşmişse yolculuktan önce değiştirin; sınırdaki lastiği “dönüşte bakarım” diye bırakmayın.',
      'İsmetpaşa’dan bayram, tatil ya da iş için yola çıkacak sürücülere tarih sırasına göre bir hazırlık planı verdik.',
    ],
    keyPoints: [
      'Yeni lastiği yola çıkmadan birkaç gün önce taktırın.',
      'Tam yükte basınç, etiketteki yüklü değere çıkarılır.',
      'Basınç yolda, sıcakken düşürülmez.',
      'Stepne, kriko ve bijon anahtarı da kontrol listesindedir.',
      'Her molada lastiklere bakmak yarım dakika sürer.',
    ],
    sections: [
      section(
        'geri-sayim',
        'Yolculuktan önceki bir hafta',
        table(
          'Gün gün hazırlık',
          ['Zaman', 'Yapılacak'],
          ['7 gün önce', 'Diş, yaş ve yanak kontrolü; ebadı sorma'],
          ['4–5 gün önce', 'Gerekiyorsa değişim ve balans'],
          ['2–3 gün önce', 'Şehirde deneme, titreme ve çekme var mı?'],
          ['1 gün önce', 'Soğukken yüke göre basınç, stepne kontrolü'],
          ['Yola çıkarken', 'Dört lastiğe son bakış, zemin lekesi'],
        ),
        p('Araya koyduğunuz birkaç gün boşuna değildir. Yeni lastik bu sürede yola alışır, bijonlar yeniden kontrol edilebilir ve bir sorun varsa otoyolda değil mahallede ortaya çıkar.'),
      ),
      section(
        'degisir-mi',
        'Yolculuk bu lastikle çıkarılır mı?',
        p('Kendinize üç soru sorun. Yağmura yakalanırsam bu diş suyu boşaltır mı? Aracı tam yüklediğimde yanak dayanır mı? Gece saatinde bozulursa ne yaparım? Yanıtlardan biri sizi rahatsız ediyorsa değişim yolculuktan önceye alınmalıdır.'),
        list(
          '4 mm ve üstü, 5 yaş altı, hasarsız: yola uygun.',
          '3–4 mm: mevsime ve yola göre değerlendirilir.',
          '3 mm altı: uzun yoldan önce değiştirin.',
          'Şişlik, derin kesik, tel görünümü: diş ne olursa olsun değiştirin.',
        ),
      ),
      section(
        'yuk-ve-basinc',
        'Yük, basınç ve ısı',
        p('Lastiği yolda bozan şey çoğunlukla ısıdır. Eksik hava yanağın daha fazla esnemesine, esneme de ısınmaya yol açar. Dolu bagaj ve yüksek hız bunu büyütür. Kapı etiketinde genellikle iki değer vardır: normal yük ve tam yük. Bagaj ve arka koltuk doluysa ikincisini kullanın.'),
        note('Molada ölçtüğünüz basınç, sabahkinden yüksek çıkar. Bu normaldir; havayı indirmeyin.'),
      ),
      section(
        'mola',
        'Molada yarım dakikalık tur',
        steps(
          ['Yürüyün', 'Aracın çevresinde bir tur atıp dört lastiğe bakın.'],
          ['Karşılaştırın', 'Biri diğerlerinden daha basık görünüyorsa ölçün.'],
          ['Koklayın', 'Yanık kauçuk ya da balata kokusu, dinlenme değil kontrol ister.'],
          ['Temizleyin', 'Sırt oluklarına sıkışan taşı kalemle çıkarın; çiviyse çıkarmayın.'],
        ),
        p('Lastiğin yanında yağ ve sıvıları da gözden geçirin: [uzun yol öncesi yağ kontrolü](/blog/ismetpasa-yag-degisimi). Yeni lastikle çıkıyorsanız [ilk 500 kilometre](/blog/barbaros-sifir-lastik) yazısına bakın.'),
        p('İsmetpaşa’dan yola çıkış tarihinizi ve ebadınızı [şimdiden bildirin](/iletisim). Bayram ve sezon öncesi günler yoğun geçebilir; birkaç gün erken davranmak seçenekleri artırır.'),
      ),
    ],
    faq: [
      { q: 'Yola çıkacağım gün lastik değiştirsem olur mu?', a: 'Olur ama ideal değildir. İlk kilometrelerde hızınızı düşük tutun ve ilk molada bijonlarla basıncı kontrol edin.' },
      { q: 'Uzun yolda lastik havası fazla mı olmalı?', a: 'Etiketteki tam yük değerini kullanın. Bunun üstüne çıkmak tutunmayı azaltır ve ortadan aşındırır.' },
      { q: 'Tamirli lastikle uzun yola çıkılır mı?', a: 'İçten ve kurallara uygun tamir edilmiş, basıncı günlerdir sabit bir lastikle çıkılabilir. Dıştan atılmış fitili önce kontrol ettirin.' },
      { q: 'Karavan ya da römork çekiyorum, fark eder mi?', a: 'Eder. Arka aksa binen yük artar; kılavuzdaki römork basıncını uygulayın ve römork lastiğinin yaşına da bakın.' },
    ],
  },

  'lastik-tamiri': {
    intro: [
      'Çukura sert girdikten sonra güvenli bir yerde durun, lastiğin iç ve dış yanağında şişlik, jant kenarında ezik arayın. Araç çekiyor, titriyor ya da lastik hava kaybediyorsa yola devam etmeyin. Yanaktaki şişlik tamir edilmez, hafif jant eziği ise çoğu zaman düzeltilebilir.',
      'İsmetpaşa’da yağmur suyuyla dolmuş bir çukuru görememek herkesin başına gelebilir. Darbeden sonraki ilk saat ve ilk hafta için yapılacakları ayırdık.',
    ],
    keyPoints: [
      'Darbenin izi bazen günler sonra ortaya çıkar.',
      'İç yanak dışarıdan görünmez, özellikle bakılmalıdır.',
      'Direksiyonun yamuk durması ön düzeni işaret eder.',
      'Jant ezikse yeni lastik de hava kaçırır.',
      'İnce yanaklı lastik darbeyi janta daha çok iletir.',
    ],
    sections: [
      section(
        'ilk-saat',
        'Darbeden hemen sonra',
        steps(
          ['Hissedin', 'Direksiyon, ses ve titreşim değişti mi?'],
          ['Durun', 'Dörtlülerle uygun bir yere yanaşın.'],
          ['Dış yüze bakın', 'Yanakta kabarcık, jantta kırık ya da göçük arayın.'],
          ['İç yüze bakın', 'Direksiyonu çevirip telefon ışığıyla iç kenarı görün.'],
          ['Basıncı ölçün', 'Yarım saat sonra yeniden ölçüp karşılaştırın.'],
        ),
      ),
      section(
        'belirti-hasar',
        'Belirtiye göre olası hasar',
        table(
          'Çukur sonrası hasar tablosu',
          ['Belirti', 'Olası hasar', 'İzlenecek yol'],
          ['Yanakta kabarcık', 'İç ipler kopmuş', 'Lastik değişimi'],
          ['Yavaş hava kaybı', 'Jant kenarı ezik', 'Jant düzeltme ya da değişim'],
          ['Belirli hızda titreme', 'Jant eğri, balans düşmüş', 'Balansta kontrol'],
          ['Direksiyon yamuk', 'Rot ayarı ya da rot kolu', 'Ön düzen kontrolü'],
          ['Tıkırtı', 'Süspansiyon parçası', 'Mekanik servis'],
        ),
        p('Lastik, balans ve jantın hava kaçırıp kaçırmadığı lastikçide görülür. Süspansiyon ve rot tarafında parça hasarı varsa ilgili ustaya gitmeniz gerekir.'),
      ),
      section(
        'ilk-hafta',
        'İlk hafta neyi izlemeli?',
        p('Darbede yıpranan ip hemen kopmayabilir. İlk gün düz olan yanakta üç gün sonra kabarcık çıkabilir. Bir hafta boyunca park ettiğiniz yerde yanağa bakın ve basıncı iki kez ölçün.'),
        list(
          'Yeni bir uğultu ya da titreme not edin.',
          'Direksiyonu bıraktığınızda aracın yönünü izleyin.',
          'Aynı köşeden gelen hafif vuruntuyu dinleyin.',
        ),
        note('Yüksek hıza çıkmanız gerekiyorsa darbeden sonra lastiği içten gösterin. Dışarıdan kusursuz görünen yanağın içinde ezilme çizgisi bulunabilir.'),
      ),
      section(
        'belge',
        'Zararı belgelemek isterseniz',
        p('Çukurun, yolun ve hasarın fotoğrafını tarih görünecek biçimde çekin; yakındaki bir referans noktasını da kareye alın. Kasko poliçeniz lastik ve jantı kapsıyor olabilir. Başvurmadan önce lastiği attırmayın ve hangi belgelerin gerektiğini sigortanıza sorun.'),
        p('Kaldırım kaynaklı sıyrıklarda karar farklıdır; [yanak hasarı tablosuna](/blog/cevatpasa-lastik-degisimi) bakın. Titreme sürüyorsa [rot ve balans farkı](/blog/namik-kemal-lastik-degisimi) yazısı yardımcı olur.'),
        p('İsmetpaşa’dan gelmeden önce lastiğin ve jantın fotoğrafını [gönderin](/iletisim). Araç güvenli gitmiyorsa [yol yardım](/yol-yardim) isteyin.'),
      ),
    ],
    faq: [
      { q: 'Çukura girdim ama lastik inmedi, yine de baktırmalı mıyım?', a: 'Darbe sertse evet. Yanak ve jantın iç tarafındaki hasar hava kaybı olmadan da bulunabilir.' },
      { q: 'Eğilen jant düzeltilir mi?', a: 'Hafif ezikler jant ustalarınca düzeltilebilir. Çatlak ya da derin göçük varsa değişim daha güvenlidir.' },
      { q: 'Çukurdan sonra rot ayarı gerekir mi?', a: 'Direksiyon yamuksa ya da araç çekiyorsa gerekir. Belirti yoksa bile sert darbeden sonra kontrol ettirmek iyidir.' },
      { q: 'Çukura girerken fren yapmalı mıyım?', a: 'Önceden yavaşlayın, tam girerken freni bırakın. Kilitli tekerlek darbeyi daha sert alır.' },
      { q: 'Darbeden sonra lastiğin yerini değiştirmek işe yarar mı?', a: 'Belirtinin yerini anlamaya yardım eder: titreme direksiyondan koltuğa geçtiyse sorun o tekerlektedir. Hasarı gidermez. Yanakta şişlik varsa yer değiştirmeyi hiç denemeyin, lastik sökülmelidir.' },
    ],
  },

  'yol-yardim': {
    intro: [
      'Kapalı otoparkta lastiğiniz inikse aracı oynatmadan kat, bölüm ve otopark yüksekliğini öğrenin, sonra arayın. Yardım aracının girip giremeyeceğini en çok tavan yüksekliği belirler; bu bilgi baştan gelirse uygun ekipman hazırlanır.',
      'İsmetpaşa, otellerin bulunduğu merkezi bir mahalle. Otelde kalan, hastane ya da iş için gelip aracını otoparka bırakan sürücüler için yazdık.',
    ],
    keyPoints: [
      'Tavan yüksekliği otopark girişindeki tabelada yazar.',
      'Kapalı alanda telefon ve GPS çekmeyebilir; adresi yazıyla gönderin.',
      'Rampada kriko kullanılmaz.',
      'Otopark görevlisine haber vermek hem güvenlik hem alan sağlar.',
      'Çıkış bariyeri ve bilet süresini unutmayın.',
    ],
    sections: [
      section(
        'ne-soylemeli',
        'Otoparktan ararken vereceğiniz bilgiler',
        list(
          'Otoparkın ya da otelin adı ve araç giriş kapısının bulunduğu sokak.',
          'Kat, bölüm harfi ve park yeri numarası.',
          'Girişteki azami yükseklik.',
          'Aracın önünde ve yanında ne kadar boşluk olduğu.',
          'Lastiğin ebadı, stepne ve bijon anahtarının durumu.',
        ),
        p('Kapalı alanda bağlantınız zayıfsa önce yukarı çıkıp mesajı gönderin. Konum işareti bina içinde yanlış sokağı gösterebilir; bu yüzden adı ve kapıyı ayrıca yazın.'),
      ),
      section(
        'cozumler',
        'Duruma göre çözüm',
        table(
          'Otoparkta inik lastik',
          ['Durum', 'Olası çözüm'],
          ['Yavaş inmiş, yanak sağlam', 'Şişirip servise geçmek'],
          ['Stepne var, zemin düz', 'Yerinde stepneye geçiş'],
          ['Stepne yok, delik sırtta', 'Lastiği söküp tamire götürmek'],
          ['Yanak yırtık, stepne yok', 'Uygun ebatta lastik bulunması'],
          ['Araç rampada kalmış', 'Önce düz alana güvenli taşıma'],
        ),
      ),
      section(
        'rampa',
        'Rampada kaldıysanız',
        steps(
          ['Araçtan önce insanı düşünün', 'Dörtlüleri yakın, el frenini çekin, yolcuları rampadan uzaklaştırın.'],
          ['Görevliye haber verin', 'Girişin geçici olarak kapatılmasını isteyin.'],
          ['Takoz koyun', 'Tekerleğin aşağı bakan tarafına.'],
          ['Krikoyu çıkarmayın', 'Eğimde kaldırılan araç kayabilir.'],
          ['Arayın', 'Rampada olduğunuzu ilk cümlede söyleyin.'],
        ),
        note('Kapalı otoparkta motoru uzun süre çalıştırmayın. Egzoz gazı birikir.'),
      ),
      section(
        'misafirler',
        'Şehre misafir geldiyseniz',
        p('Kiralık araç kullanıyorsanız lastiğe işlem yaptırmadan önce kiralama şirketini arayın; sözleşme belirli bir servis isteyebilir. Kendi aracınızla geldiyseniz ruhsatı ve kilitli bijon parçasını odada değil, yanınızda bulundurun.'),
        p('Dönüş yolculuğu yakınsa tamirden sonra birkaç saat bekleyip basıncı yeniden ölçün. Lastik kurtulmuyorsa ve vaktiniz darsa [geçici çözüm olarak ikinci el lastik](/blog/ismetpasa-ikinci-el-lastik) yazısındaki sınırlara bakın.'),
        p('İsmetpaşa’da açık alanda, sokakta kaldıysanız durum daha basittir: konumu paylaşıp [yol yardım hattımızı](/yol-yardim) arayın. Şehirler arası yola çıkmadan önce [uzun yol lastik planını](/blog/ismetpasa-lastik-degisimi) da okuyun.'),
      ),
    ],
    faq: [
      { q: 'Kapalı otoparka yol yardım girebilir mi?', a: 'Yüksekliğe ve girişe bağlıdır. Tabeladaki değeri söyleyin; gerekirse yalnızca el ekipmanıyla girilir.' },
      { q: 'Otelin valesi aracı inik lastikle getirebilir mi?', a: 'Hayır, aracı oynatmamasını isteyin. Birkaç metre bile lastiği tamir edilemez hâle getirebilir.' },
      { q: 'Lastiği otoparkta tamir edebilir misiniz?', a: 'Kalıcı tamir için lastiğin sökülüp içine bakılması gerekir. Yerinde stepneye geçilip lastik dükkâna götürülebilir.' },
      { q: 'Gece otoparkta kaldım, sabahı bekleyebilir miyim?', a: 'Araç güvenli bir yerdeyse ve aceleniz yoksa bekleyebilirsiniz. Aceleniz varsa yol yardım hattımızı arayın.' },
      { q: 'Aracı otoparkta bırakıp işime gidebilir miyim?', a: 'Genellikle evet, kapalı otoparkın avantajı da budur. Görevliye lastiğin indiğini ve aracın o gün oynatılmayacağını söyleyin, ücretin nasıl işlediğini öğrenin. Anahtarı kime bırakacağınızı bizimle konuşmadan karar vermeyin. Kilitli bijonun özel parçasını kolay bulunacak bir yere koyun ve ruhsatın araçta mı, sizde mi olduğunu belirtin. Dönüş saatinizi yazarsanız işlem sizin programınıza göre planlanabilir.' },
    ],
  },

  'yag-degisimi': {
    intro: [
      'Uzun yola çıkmadan önce yağ seviyesini ölçün, bir sonraki bakıma kaç kilometre kaldığını hesaplayın. Yolculuğun toplamı kalan kilometreyi aşıyorsa yağı dönüşte değil, yola çıkmadan değiştirin.',
      'İsmetpaşa’dan uzun yola hazırlanan sürücüler için yağın yanında antifriz, cam suyu ve freni de kapsayan kısa bir liste çıkardık.',
    ],
    keyPoints: [
      'Gidiş ve dönüş kilometresini birlikte hesaplayın.',
      'Yağ, antifriz ve fren hidroliği ayrı ayrı kontrol edilir.',
      'Radyatör kapağı sıcak motorda açılmaz.',
      'Kaynağı belli olmayan yağ yerine bagajda doğru yağdan bir litre taşıyın.',
      'Yağ değişimini yolculuktan birkaç gün önce yaptırın.',
    ],
    sections: [
      section(
        'hesap',
        'Basit bir kilometre hesabı',
        p('Diyelim ki son değişimin üstünden 8.500 kilometre geçti ve aracınız için aralık 10.000. Gidiş dönüş 1.800 kilometre yapacaksanız yolculuğun sonunda sınırı aşarsınız. Değişimi öne almak birkaç yüz kilometrelik yağ ömründen vazgeçmek demektir, ama tam yükte ve sıcakta eski yağla gitmekten iyidir.'),
        table(
          'Yola çıkmadan karar',
          ['Kalan kilometre', 'Yolculuk toplamı', 'Öneri'],
          ['5.000', '1.500', 'Seviyeyi ölçüp çıkın'],
          ['1.500', '1.500', 'Çıkmadan değiştirin'],
          ['500', 'Herhangi', 'Çıkmadan değiştirin'],
          ['Bilinmiyor', 'Herhangi', 'Değiştirip yeni kayıt başlatın'],
        ),
      ),
      section(
        'bes-sivi',
        'Beş sıvı, beş dakika',
        steps(
          ['Motor yağı', 'Düz zeminde, motor durduktan birkaç dakika sonra; iki çizginin arasında olmalı.'],
          ['Antifriz', 'Motor soğukken genleşme kabındaki çizgiye bakın.'],
          ['Fren hidroliği', 'Kaptaki seviye düştüyse yalnızca eklemeyin, nedenini öğrenin.'],
          ['Cam suyu', 'Yolda en çabuk biten sıvıdır; kışın donmaya karşı uygun olanını koyun.'],
          ['AdBlue', 'Dizel aracınızda varsa kalan menzili göstergeden okuyun.'],
        ),
        note('Genleşme kabını sıcakken açmayın. Basınçlı sıcak su ciddi yanığa yol açar.'),
      ),
      section(
        'yolda',
        'Yolda uyarı yanarsa',
        list(
          '**Kırmızı yağ lambası:** Güvenli biçimde durup motoru kapatın. Seviye tam olsa bile yeniden çalıştırmayın.',
          '**Sarı yağ seviye uyarısı:** İlk uygun yerde ölçün, uygun yağla tamamlayın.',
          '**Hararet göstergesi yükseliyor:** Klimayı kapatın, güvenli yerde durun, kapağı açmadan soğumasını bekleyin.',
        ),
        p('Sarı uyarı bilgi verir, kırmızı uyarı durmanızı ister. Bu ayrımı araçtaki diğer sürücülere de anlatın.'),
      ),
      section(
        'zamanlama',
        'Değişimi son sabaha bırakmayın',
        p('Bakımdan sonra birkaç gün şehirde dolaşmak, tapa ya da filtreden damlama olup olmadığını görmenizi sağlar. Sabah park yerinize bakmanız yeterlidir. Ne arayacağınızı [yerdeki yağ lekesi](/blog/esenler-yag-degisimi) yazımızda anlattık.'),
        p('Aynı ziyarette lastik basıncını da yolculuk yüküne göre ayarlayabilirsiniz; plan için [uzun yol öncesi lastik kontrolü](/blog/ismetpasa-lastik-degisimi). Dönüşte kilometreyi yeniden not edin, tam yükle ve sıcakta geçen uzun yol yağ tüketimini değiştirebilir.'),
        p('İsmetpaşa’dan gelecekseniz aracınızın motor bilgisini ve çıkış gününüzü [önceden yazın](/iletisim).'),
      ),
    ],
    faq: [
      { q: 'Uzun yol yağı daha mı çabuk eskitir?', a: 'Sabit hızda uzun yol, kısa şehir içi kullanıma göre motoru daha az yorar. Tam yük, yüksek hız ve aşırı sıcak ise yağı zorlar.' },
      { q: 'Yolda farklı marka yağ ekleyebilir miyim?', a: 'Zorunlu durumda aynı norm ve viskozitede yağ eklenebilir. Dönüşte normal değişim planınıza bakın.' },
      { q: 'Yolculuktan dönünce yağ değişmeli mi?', a: 'Aralık dolmadıysa gerekmez. Seviyeyi ölçün ve kalan kilometreyi yeniden hesaplayın.' },
      { q: 'Klima için yağ kontrolü gerekir mi?', a: 'Klima gazı ve yağı motor yağından ayrıdır. İyi soğutmuyorsa klima servisine gösterin.' },
      { q: 'Bagajda taşıdığım yağ şişesi bozulur mu?', a: 'Kapağı açılmamış şişe serin yerde yıllarca dayanabilir, son kullanma bilgisi ambalajda yazar. Bagajda dik durmasını sağlayın ve devrilmesin diye sabitleyin. Açılmış şişeyi sıkıca kapatın, içine toz ve nem girmişse kullanmayın.' },
    ],
  },

  'sifir-lastik': {
    intro: [
      'Simetrik desen ekonomik ve uzun ömürlü, asimetrik desen ıslak ve kuru tutunma arasında dengeli, yönlü desen ise suyu boşaltmada başarılıdır. Günlük kullanan bir binek araç için asimetrik desen çoğu zaman en dengeli seçenektir.',
      'İsmetpaşa’dan lastik sorarken “desen farkı gerçekten önemli mi?” diyenler için üç deseni yan yana koyduk.',
    ],
    keyPoints: [
      'Desenin görünüşü tek başına kaliteyi göstermez.',
      'Yönlü lastik okun gösterdiği tarafa dönmelidir.',
      'Asimetrik lastiğin “outside” yazan yüzü dışarıda kalır.',
      'Hamur karışımı, desen kadar belirleyicidir.',
      'Aynı aksta iki farklı desen kullanılmaz.',
    ],
    sections: [
      section(
        'uc-desen',
        'Üç deseni yan yana görelim',
        table(
          'Desen türlerinin karşılaştırması',
          ['Özellik', 'Simetrik', 'Asimetrik', 'Yönlü'],
          ['Görünüm', 'İki yarısı aynı', 'İç ve dış farklı', 'V biçiminde oklar'],
          ['Güçlü yanı', 'Uygun fiyat, uzun ömür', 'Denge, viraj tutunması', 'Su boşaltma'],
          ['Zayıf yanı', 'Sınırda daha az tutunma', 'Montaj yüzüne dikkat ister', 'Yer değişimi sınırlı'],
          ['Tipik kullanım', 'Şehir içi, küçük araç', 'Binek, uzun yol', 'Kış lastiği, spor araç'],
        ),
      ),
      section(
        'asimetrik',
        'Asimetrik desen nasıl çalışır?',
        p('Dış omuzdaki büyük bloklar virajda aracın yükünü taşır. İç taraftaki oluklar suyu dışarı atar. Orta şerit ise düz yolda yön duygusunu korur. Bir lastiğin içinde üç ayrı görev paylaştırılmıştır.'),
        p('Bu yüzden ters takılan asimetrik lastik çalışır gibi görünür ama virajda ve yağmurda beklenen performansı vermez. Montajdan sonra dört tekerlekte de “outside” yazısının dışarıdan okunduğuna bakın.'),
      ),
      section(
        'yer-degisimi',
        'Desen, yer değişimini nasıl etkiler?',
        list(
          '**Simetrik:** Ön, arka ve çapraz değişime uygundur.',
          '**Asimetrik:** Dış yüzü dışarıda kaldığı sürece yer değiştirebilir.',
          '**Yönlü:** Yalnızca aynı taraftaki ön ve arka yer değiştirir. Çapraz değişim için lastiğin janttan sökülmesi gerekir.',
        ),
        note('Stepneniz yönlü lastikse aracın bir tarafında ters dönecektir. Kısa ve yavaş kullanın, özellikle yağmurda dikkat edin.'),
      ),
      section(
        'secim',
        'Kendi kullanımınıza göre seçin',
        steps(
          ['Yolunuzu yazın', 'Şehir içi, uzun yol ve bozuk yol oranını belirleyin.'],
          ['Etikete bakın', 'Aynı desende iki lastiğin ıslak tutunma harfi farklı olabilir.'],
          ['Eşleştirin', 'Yalnızca iki lastik alıyorsanız kalan ikisiyle uyumunu sorun.'],
          ['Bütçeyi paylaştırın', 'Gösterişli desen yerine iyi hamurlu modele öncelik verin.'],
        ),
        p('Aynı marka içinde bile bir model sessizlik, diğeri sportif tutunma için tasarlanır. Bu yüzden yalnızca marka adı ya da fotoğraf karar vermeye yetmez.'),
        p('Kataloğumuzda [Lassa](/lastikler/lassa), [Laufenn](/lastikler/laufenn) ve [Matador](/lastikler/matador) gibi farklı bütçelere uygun markalar bulunuyor. Sessizlik ve konfor önceliğinizse [aile aracı için lastik seçimi](/blog/cevatpasa-sifir-lastik) yazısını okuyun. İsmetpaşa’dan ebadınızı [yazın](/iletisim), elimizdeki desenleri söyleyelim.'),
      ),
    ],
    faq: [
      { q: 'Önde yönlü, arkada asimetrik lastik olur mu?', a: 'Her aks kendi içinde eşse çoğu araçta kullanılabilir. En öngörülebilir davranış dört aynı lastikle elde edilir.' },
      { q: 'Yönlü lastik ters takılırsa ne olur?', a: 'Suyu dışarı atmak yerine ortaya toplar, ses ve aşınma artar. Fark ettiğinizde düzelttirin.' },
      { q: 'Derin desen her zaman daha mı iyi?', a: 'Kar ve su için yararlıdır. Kuru yolda çok esnek bloklar tepkiyi yumuşatır; bu yüzden mevsime göre seçilir.' },
      { q: 'Hangi desen daha sessiz?', a: 'Modele göre değişir. Genellikle yönlü ve iri bloklu desenler daha çok duyulur; etiketteki dB değerine bakın.' },
      { q: 'Eski lastiğimin deseni üretimden kalktı, ne yapmalıyım?', a: 'Yalnızca bir aksı yeniliyorsanız iki yeni lastiği birbirine eş alın, eski ikiliyi diğer aksta kullanın. Markanın yeni modeli çoğu zaman benzer karakterdedir, yine de ıslak tutunma harfini karşılaştırın.' },
    ],
  },

  'ikinci-el-lastik': {
    intro: [
      'Yolda lastiğiniz yırtıldı ve ebadınızın sıfırı o gün bulunamıyorsa aynı ebatta, yaşı uygun ve içi görülmüş bir ikinci el lastik geçici çözüm olabilir. Yük ve hız değeri tutmalı, diş derinliği aynı akstaki lastiğe yakın olmalıdır.',
      'İsmetpaşa’da konaklarken ya da şehirden geçerken bu durumda kalanlara acele kararın sınırlarını anlattık.',
    ],
    keyPoints: [
      '“Geçici” sözünün bir kilometre ve tarih karşılığı olsun.',
      'Ebat aynı olsa bile yük ve hız kodu ayrıca kontrol edilir.',
      'Diş farkı fazlaysa lastik çekişli olmayan aksa alınır.',
      'Dört çeker araçta tek ikinci el lastik risklidir.',
      'Aceleniz var diye iç yüzey kontrolünden vazgeçmeyin.',
    ],
    sections: [
      section(
        'secenekler',
        'Sıfır bulunamadığında seçenekleriniz',
        table(
          'Hangi durumda ne yapılır?',
          ['Seçenek', 'Ne zaman uygun?', 'Sınırı'],
          ['Tam boy stepne', 'Yaşı ve havası uygunsa', 'Diş farkını kontrol edin'],
          ['İnce stepne', 'Şehir içi kısa mesafe', '80 km/s, uzun yola uygun değil'],
          ['İkinci el eş lastik', 'Aynı gün yola çıkılacaksa', 'Eve varınca yeniden değerlendirin'],
          ['Bir gün beklemek', 'Yolculuk ertelenebiliyorsa', 'Sıfır lastik getirtilebilir mi sorun'],
        ),
      ),
      section(
        'aceleyle-secim',
        'Beş dakikada güvenli kontrol',
        steps(
          ['Ebat ve kodlar', '205/55 R16 yazısının ardından gelen 91V gibi değeri okuyun.'],
          ['Üretim tarihi', 'Beş yaşını geçmemiş olsun.'],
          ['İç yüzey', 'Lastik janta takılmadan içini görün, koyu halka ve yama arayın.'],
          ['Diş', 'Kalan lastikle farkı ölçün.'],
          ['Balans', 'Takıldıktan sonra makinede yalpası var mı bakın.'],
        ),
        note('Lastiğin içini göstermek istemeyen satıcıdan, geciktiğiniz için almayın.'),
      ),
      section(
        'hangi-aksa',
        'Geçici lastik hangi tekerleğe takılır?',
        p('Önden çekişli bir araçta farklı aşınmış iki lastiği öne koymak direksiyonu bir tarafa çeker ve diferansiyeli yorar. Patlak öndeyse arkadaki eş iki lastiği öne almak, geçici lastiği arkaya koymak bir çözümdür. Ancak iyi dişli ikilinin arkada kalması denge için önemlidir; son karar dört lastiğin ölçüsüne göre verilir.'),
        p('Dört çeker araçta çevre farkı aktarma organlarını zorlar. Bu araçlarda üreticinin izin verdiği farkı öğrenmeden tek lastik takmayın.'),
      ),
      section(
        'sonrasi',
        'Eve döndükten sonra',
        list(
          'İlk hafta içinde kalıcı lastik için ölçü ve fiyat sorun.',
          'Geçici lastiği sağlamsa stepneye ayırın.',
          'Aynı aksı eş lastikle tamamlayın.',
          'Aracın çekip çekmediğini boş bir yolda kontrol edin.',
        ),
        p('Yol boyunca hızınızı düşük tutun ve ilk molada basınçla bijonlara bakın. İkinci el lastiği kalıcı düşünüyorsanız [yaş ve diş tablosunu](/blog/cevatpasa-ikinci-el-lastik) kullanın.'),
        p('İsmetpaşa’dan yazarken ebadınızı, hangi tekerleğin patladığını ve ne zaman yola çıkacağınızı [birlikte belirtin](/iletisim). Araç hareket edemiyorsa önce [yol yardım](/yol-yardim) isteyin; otelin otoparkındaysanız [kapalı otopark rehberine](/blog/ismetpasa-yol-yardim) bakın.'),
      ),
    ],
    faq: [
      { q: 'Tek ikinci el lastikle otoyola çıkılır mı?', a: 'Ebat, yük ve hız değeri uygun, diş farkı küçük ve balansı düzgünse dikkatli sürüşle çıkılabilir. Hızınızı düşük tutun.' },
      { q: 'Aynı ebadın farklı desenini taksam?', a: 'Aynı aksta farklı desen önerilmez. Zorunlu kaldıysanız yalnızca en kısa sürede değiştirmek üzere kullanın.' },
      { q: 'İkinci el kış lastiği yazın geçici olur mu?', a: 'Kuru ve sıcakta fren mesafesi uzar, diğer lastiklerle davranışı farklıdır. Aynı mevsim tipini arayın.' },
      { q: 'Elinizde yoksa ne yapıyorsunuz?', a: 'Stok ebada göre değişir. Arayıp ölçünüzü söyleyin; sıfır ve ikinci el seçeneklerden hangisinin mümkün olduğunu konuşalım.' },
      { q: 'Geçici lastiği taktırırken eski lastiği yanıma almalı mıyım?', a: 'Yanak sağlam ve delik sırttaysa evet, evinize dönünce tamir edilebilir mi diye baktırabilirsiniz. Yırtılmışsa taşımanın anlamı yoktur, bırakmak istediğinizi söyleyin.' },
    ],
  },
};
