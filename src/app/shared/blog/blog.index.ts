// Blog yazılarının listesi. Her yazı bir bölge + bir hizmettir; adresi /blog/<bölge>-<hizmet>.
// Yazı gövdeleri posts/<bölge>.ts dosyalarındadır ve yalnızca yazı açılınca yüklenir.
//
// Yeni bölge: BLOG_AREAS'a ekle → BLOG_POSTS'a kayıtlarını ekle → posts/<bölge>.ts yaz → blog.loader.ts'e ekle.
// Sayfa, sitemap, blog listesi ve bölge seçici kendiliğinden güncellenir (eksik içeriği blog.spec.ts yakalar).

export interface BlogArea {
  readonly slug: string;
  readonly name: string;
}

export interface BlogService {
  readonly slug: string;
  readonly title: string;
  /** Hizmetin sitedeki sayfası (yazı içindeki kategori bağlantısı) */
  readonly path: string;
  readonly imageAlt: string;
  /** Yazıdaki iletişim kartının metni (contact-card-component) */
  readonly contactTitle: string;
  readonly contactText: string;
}

export interface BlogPostSummary {
  readonly slug: string;
  readonly area: BlogArea;
  readonly service: BlogService;
  readonly title: string;
  /** En fazla 60 karakter */
  readonly seoTitle: string;
  /** 120–160 karakter */
  readonly seoDescription: string;
  readonly excerpt: string;
  /** YYYY-AA-GG */
  readonly publishedAt: string;
  /** 960×600 */
  readonly image: string;
  /** 1200×630 JPG */
  readonly ogImage: string;
}

export const BLOG_AREAS: readonly BlogArea[] = [
  { slug: 'guzelyali', name: 'Güzelyalı' },
  { slug: 'kepez', name: 'Kepez' },
  { slug: 'dardanos', name: 'Dardanos' },
  { slug: 'barbaros', name: 'Barbaros' },
  { slug: 'cevatpasa', name: 'Cevatpaşa' },
  { slug: 'esenler', name: 'Esenler' },
  { slug: 'ismetpasa', name: 'İsmetpaşa' },
  { slug: 'kemalpasa', name: 'Kemalpaşa' },
  { slug: 'fevzipasa', name: 'Fevzipaşa' },
  { slug: 'namik-kemal', name: 'Namık Kemal' },
];

/** Yalnızca blogun konuları; ana sayfadaki hizmet kartları site.data.ts `services`'ten gelir. */
export const BLOG_SERVICES: readonly BlogService[] = [
  {
    slug: 'lastik-degisimi',
    title: 'Lastik Değişimi',
    path: '/iletisim',
    imageAlt: 'Lastik değişimi yapan usta',
    contactTitle: 'Lastiğiniz değişecek mi?',
    contactText: 'Ölçünüzü söyleyin, uygun lastiği ve fiyatı paylaşalım. Balans ayarı değişime dahildir.',
  },
  {
    slug: 'lastik-tamiri',
    title: 'Lastik Tamiri',
    path: '/iletisim',
    imageAlt: 'Patlak lastik tamiri',
    contactTitle: 'Lastiğiniz mi iniyor?',
    contactText: 'Lastiğin fotoğrafını gönderin ya da arayın; ne yapmanız gerektiğini söyleyelim.',
  },
  {
    slug: 'yol-yardim',
    title: 'Yol Yardım',
    path: '/yol-yardim',
    imageAlt: 'Lastik yol yardım hizmeti',
    contactTitle: 'Yolda mı kaldınız?',
    contactText: 'Hemen arayın, konumunuzu paylaşın. Yol yardım hattımıza her zaman ulaşabilirsiniz.',
  },
  {
    slug: 'yag-degisimi',
    title: 'Yağ Değişimi',
    path: '/iletisim',
    imageAlt: 'Motor yağı değişimi',
    contactTitle: 'Yağ değişim zamanı mı geldi?',
    contactText: 'Aracınızın marka, model ve motorunu yazın; uygun yağı ve fiyatı söyleyelim.',
  },
  {
    slug: 'sifir-lastik',
    title: 'Sıfır Lastik',
    path: '/lastikler',
    imageAlt: 'Yan yana üç sıfır lastik',
    contactTitle: 'Sıfır lastik fiyatı alın',
    contactText: 'Lastik ölçünüzü ya da yanağın fotoğrafını gönderin, seçenekleri ve fiyatı paylaşalım.',
  },
  {
    slug: 'ikinci-el-lastik',
    title: 'İkinci El Lastik',
    path: '/iletisim',
    imageAlt: 'Takılı lastiği inceleyen usta',
    contactTitle: 'İkinci el lastik sorun',
    contactText: 'Ölçünüzü ve kaç adet istediğinizi yazın, elimizde uygun lastik olup olmadığına bakalım.',
  },
];

type Entry = Pick<BlogPostSummary, 'title' | 'seoTitle' | 'seoDescription' | 'excerpt' | 'publishedAt'>;

function post(areaSlug: string, serviceSlug: string, entry: Entry): BlogPostSummary {
  const area = BLOG_AREAS.find((a) => a.slug === areaSlug);
  const service = BLOG_SERVICES.find((s) => s.slug === serviceSlug);
  if (!area || !service) throw new Error(`Bilinmeyen blog bölgesi ya da hizmeti: ${areaSlug}-${serviceSlug}`);
  return {
    ...entry,
    slug: `${areaSlug}-${serviceSlug}`,
    area,
    service,
    image: `/blog-${serviceSlug}.webp`,
    ogImage: `/og-blog-${serviceSlug}.jpg`,
  };
}

export const BLOG_POSTS: readonly BlogPostSummary[] = [
  // ---------- Güzelyalı ----------
  post('guzelyali', 'lastik-degisimi', {
    title: 'Güzelyalı Lastik Değişimi: Yazlıkta Bekleyen Aracın Lastiği Ne Zaman Değişir?',
    seoTitle: 'Güzelyalı Lastik Değişimi | Can Oto Lastik',
    seoDescription:
      'Güzelyalı lastik değişimi rehberi: yazlıkta uzun süre bekleyen araçta lastik yaşı, düzleşme ve çatlak kontrolü, değişim zamanı ve montaj adımları.',
    excerpt: 'Dişi derin görünen lastik de yaşlanır. Aylarca park halinde kalan araçlar için kontrol listesi ve değişim kararı.',
    publishedAt: '2026-12-27',
  }),
  post('guzelyali', 'lastik-tamiri', {
    title: 'Güzelyalı Lastik Tamiri: Birkaç Günde Bir İnen Lastiğin 5 Nedeni',
    seoTitle: 'Güzelyalı Lastik Tamiri | Yavaş İnen Lastik',
    seoDescription:
      'Güzelyalı lastik tamiri: yavaş yavaş hava kaçıran lastikte sibop, jant kenarı ve çivi kontrolü. Kaçak nasıl bulunur, ne zaman tamir edilir?',
    excerpt: 'Patlamıyor ama hep iniyor. Yavaş hava kaçağının nedenleri, evde yapılabilecek kontrol ve serviste izlenen yol.',
    publishedAt: '2026-12-27',
  }),
  post('guzelyali', 'yol-yardim', {
    title: 'Güzelyalı Yol Yardım: Tatilde Lastik Patlarsa Adım Adım Ne Yapmalı?',
    seoTitle: 'Güzelyalı Yol Yardım | Lastik Patlarsa Ne Yapmalı?',
    seoDescription:
      'Güzelyalı yol yardım: tatilde ya da sahil yolunda lastiğiniz patlarsa güvenli duruş, konum paylaşma ve telefonda verilecek bilgiler adım adım.',
    excerpt: 'Yolu bilmeyen misafirler için güvenli duruş, konumu doğru tarif etme ve ekibi beklerken dikkat edilecekler.',
    publishedAt: '2026-12-27',
  }),
  post('guzelyali', 'yag-degisimi', {
    title: 'Güzelyalı Yağ Değişimi: Az Kullanılan Araçta Kilometre Dolmadan Yağ Değişir mi?',
    seoTitle: 'Güzelyalı Yağ Değişimi | Az Kullanılan Araçlar',
    seoDescription:
      'Güzelyalı yağ değişimi: yılda az kilometre yapan yazlık aracında yağ neden zamana göre değişir, seviye nasıl ölçülür, sezon öncesi ne kontrol edilir?',
    excerpt: 'Araç yatarken yağ da eskir. Kilometre yerine takvime bakmanız gereken durumlar ve sezon öncesi kontroller.',
    publishedAt: '2026-12-27',
  }),
  post('guzelyali', 'sifir-lastik', {
    title: 'Güzelyalı Sıfır Lastik: Yaz Lastiği mi, Dört Mevsim mi Almalı?',
    seoTitle: 'Güzelyalı Sıfır Lastik | Yaz mı, Dört Mevsim mi?',
    seoDescription:
      'Güzelyalı sıfır lastik satışı: sahilde yaşayan ve yazlıkçılar için yaz, kış ve dört mevsim lastik karşılaştırması, kullanım şekline göre doğru seçim.',
    excerpt: 'Yalnızca yazın gelenle kışı da burada geçirenin ihtiyacı aynı değil. Kullanıma göre lastik tipi seçimi.',
    publishedAt: '2026-12-27',
  }),
  post('guzelyali', 'ikinci-el-lastik', {
    title: 'Güzelyalı İkinci El Lastik: Yazlık Aracı İçin Mantıklı Bir Seçim mi?',
    seoTitle: 'Güzelyalı İkinci El Lastik | Kimler İçin Uygun?',
    seoDescription:
      'Güzelyalı ikinci el lastik arayanlar için rehber: hangi araçta mantıklı, hangi durumda sıfır lastik daha doğru, az kullanılan araçta nelere bakılır?',
    excerpt: 'Yılda birkaç ay kullanılan araçta ikinci el lastiğin uygun olduğu ve olmadığı durumlar, net örneklerle.',
    publishedAt: '2026-12-27',
  }),

  // ---------- Kepez ----------
  post('kepez', 'lastik-degisimi', {
    title: 'Kepez Lastik Değişimi: Kış ve Yaz Lastiğine Ne Zaman Geçilmeli?',
    seoTitle: 'Kepez Lastik Değişimi | Kış ve Yaz Geçiş Takvimi',
    seoDescription:
      'Kepez lastik değişimi: kış ve yaz lastiğine geçiş zamanı, ticari araçlarda 15 Kasım–15 Nisan zorunluluğu, balans ve sökülen lastiği saklama önerileri.',
    excerpt: 'Her gün yola çıkanlar için mevsim geçiş takvimi, ticari araç zorunluluğu ve sökülen takımı doğru saklama.',
    publishedAt: '2026-12-27',
  }),
  post('kepez', 'lastik-tamiri', {
    title: 'Kepez Lastik Tamiri: Lastiğe Çivi Battı, Tamir Olur mu?',
    seoTitle: 'Kepez Lastik Tamiri | Çivi Batan Lastik Tamir Olur mu?',
    seoDescription:
      'Kepez lastik tamiri: lastiğe çivi ya da vida battığında çıkarmalı mı, hangi bölge tamir edilir, yanak hasarında neden değişim gerekir? Kısa ve net cevaplar.',
    excerpt: 'Çiviyi çıkarmalı mı, onunla kaç kilometre gidilir, hangi delik tamir olur? Hasarın yerine göre karar tablosu.',
    publishedAt: '2026-12-27',
  }),
  post('kepez', 'yol-yardim', {
    title: 'Kepez Yol Yardım: İşe, Limana ya da Havalimanına Giderken Lastik Patlarsa',
    seoTitle: 'Kepez Yol Yardım | Lastik Patladığında Hızlı Çözüm',
    seoDescription:
      'Kepez yol yardım: acele bir yolculukta lastik patlarsa stepne, tamir kiti ve yol yardım arasında nasıl seçim yapılır, stepneyle nasıl gidilir?',
    excerpt: 'Zaman darsa stepne mi, tamir kiti mi, yol yardım mı? Üç seçeneğin karşılaştırması ve stepneyle sürüş kuralları.',
    publishedAt: '2026-12-27',
  }),
  post('kepez', 'yag-degisimi', {
    title: 'Kepez Yağ Değişimi: Kısa Mesafe Kullanım Motor Yağını Neden Erken Eskitir?',
    seoTitle: 'Kepez Yağ Değişimi | Kısa Mesafede Yağ Ömrü',
    seoDescription:
      'Kepez yağ değişimi: her gün kısa mesafe yapan araçta yağ neden erken eskir, değişim aralığı nasıl belirlenir, hangi belirtiler ertelemeye gelmez?',
    excerpt: 'Ev, okul, iş, market: motor ısınmadan duran araçta yağın başına gelenler ve değişim aralığını belirleme yolu.',
    publishedAt: '2026-12-27',
  }),
  post('kepez', 'sifir-lastik', {
    title: 'Kepez Sıfır Lastik Alırken Ebat Nasıl Okunur? 205/55 R16 91V Ne Demek?',
    seoTitle: 'Kepez Sıfır Lastik | Lastik Ebadı Nasıl Okunur?',
    seoDescription:
      'Kepez sıfır lastik satışı: 205/55 R16 91V gibi lastik ebatları nasıl okunur, yük ve hız kodu neden önemlidir, ticari araç lastiği nasıl seçilir?',
    excerpt: 'Yanaktaki rakamların anlamı, fiyat sormadan önce hazırlanacak bilgiler ve hafif ticaride “C” işareti.',
    publishedAt: '2026-12-27',
  }),
  post('kepez', 'ikinci-el-lastik', {
    title: 'Kepez İkinci El Lastik Alırken Kontrol Edilecek 8 Nokta',
    seoTitle: 'Kepez İkinci El Lastik | Alırken 8 Kontrol',
    seoDescription:
      'Kepez ikinci el lastik alırken üretim tarihi, diş derinliği, yanak, eski tamir izi ve topuk kontrolü. Lastiği almadan önce bakılacak 8 nokta.',
    excerpt: 'Parlak görünen lastik sağlam demek değildir. Satın almadan önce beş dakikada yapılacak sekiz kontrol.',
    publishedAt: '2026-12-27',
  }),

  // ---------- Dardanos ----------
  post('dardanos', 'lastik-degisimi', {
    title: 'Dardanos Lastik Değişimi: 2 Lastik mi, 4 Lastik mi Değiştirmeli?',
    seoTitle: 'Dardanos Lastik Değişimi | 2 mi, 4 Lastik mi?',
    seoDescription:
      'Dardanos lastik değişimi: iki lastik değiştirmek yeterli mi, yeni lastikler öne mi arkaya mı takılır, dört çeker araçta ne yapılır? Bütçeye uygun plan.',
    excerpt: 'Bütçe sınırlıyken kaç lastik değişmeli, yeniler hangi aksa takılmalı? Diş derinliğine göre karar rehberi.',
    publishedAt: '2026-12-27',
  }),
  post('dardanos', 'lastik-tamiri', {
    title: 'Dardanos Lastik Tamiri: Fitil, Yama ve Mantar Arasındaki Fark',
    seoTitle: 'Dardanos Lastik Tamiri | Fitil, Yama, Mantar Farkı',
    seoDescription:
      'Dardanos lastik tamiri: fitil, içten yama ve mantar tamir yöntemleri nasıl çalışır, hangisi kalıcıdır, köpük sprey sıkılan lastik tamir edilir mi?',
    excerpt: 'Tamirciye gittiğinizde duyduğunuz terimlerin anlamı, yöntemlerin karşılaştırması ve sprey kullananlara notlar.',
    publishedAt: '2026-12-27',
  }),
  post('dardanos', 'yol-yardim', {
    title: 'Dardanos Yol Yardım: Gece Lastik Patlarsa Yeni Sürücüler İçin Rehber',
    seoTitle: 'Dardanos Yol Yardım | Gece Lastik Patlarsa',
    seoDescription:
      'Dardanos yol yardım: gece yolda kalan yeni sürücüler için güvenli bekleme, aramada söylenecekler, bagaj çantası ve sık yapılan hatalar rehberi.',
    excerpt: 'Karanlıkta, belki ilk kez başınıza geliyor. Sakin kalmak için sıralı plan ve bagajda bulunması gerekenler.',
    publishedAt: '2026-12-27',
  }),
  post('dardanos', 'yag-degisimi', {
    title: 'Dardanos Yağ Değişimi: İkinci El Araba Aldım, İlk Bakımda Ne Yapılmalı?',
    seoTitle: 'Dardanos Yağ Değişimi | İkinci El Araçta İlk Bakım',
    seoDescription:
      'Dardanos yağ değişimi: geçmişi belirsiz ikinci el araçta ilk bakım, 5W-30 gibi yağ kodlarının anlamı, filtreler ve bakım kaydı tutma önerileri.',
    excerpt: 'Bakım geçmişini bilmediğiniz araçta sıfır noktası oluşturma, yağ kodunu okuma ve kayıt tutma.',
    publishedAt: '2026-12-27',
  }),
  post('dardanos', 'sifir-lastik', {
    title: 'Dardanos Sıfır Lastik: Lastik Etiketi Nasıl Okunur, Fiyat Farkı Nereden Gelir?',
    seoTitle: 'Dardanos Sıfır Lastik | Etiket Okuma ve Seçim',
    seoDescription:
      'Dardanos sıfır lastik satışı: yakıt, ıslak zemin ve gürültü etiketini okuma, üretim tarihi kontrolü ve bütçeye göre doğru lastiği seçme rehberi.',
    excerpt: 'Aynı ebatta iki lastiğin fiyatı neden farklı? Etiketteki üç bilgi ve bütçeyi doğru yere harcamanın yolu.',
    publishedAt: '2026-12-27',
  }),
  post('dardanos', 'ikinci-el-lastik', {
    title: 'Dardanos İkinci El Lastik mi, Sıfır Lastik mi? Gerçek Maliyet Hesabı',
    seoTitle: 'Dardanos İkinci El Lastik | Sıfırla Maliyet Farkı',
    seoDescription:
      'Dardanos ikinci el lastik ile sıfır lastik karşılaştırması: kalan diş derinliğine göre maliyet hesabı, montaj payı ve bütçesi sınırlı sürücüye öneriler.',
    excerpt: 'Ucuz olan her zaman hesaplı değildir. Kalan dişe göre basit bir hesapla iki seçeneği yan yana koyun.',
    publishedAt: '2026-12-27',
  }),

  // ---------- Barbaros ----------
  post('barbaros', 'lastik-degisimi', {
    title: 'Barbaros Lastik Değişimi: Doğru Yapılan Montaj Nasıl Anlaşılır?',
    seoTitle: 'Barbaros Lastik Değişimi | Doğru Montajın 7 Adımı',
    seoDescription:
      'Barbaros lastik değişimi: jant temizliği, sibop, dönüş yönü, balans ve tork anahtarıyla sıkma. İyi montajın 7 adımı ve hatalı montajın belirtileri.',
    excerpt: 'Yeni lastik neden titrer ya da hava kaçırır? Montajı izlerken bakacağınız yedi nokta ve hatayı ele veren belirtiler.',
    publishedAt: '2026-12-29',
  }),
  post('barbaros', 'lastik-tamiri', {
    title: 'Barbaros Lastik Tamiri: Run-Flat Lastik Tamir Edilir mi?',
    seoTitle: 'Barbaros Lastik Tamiri | Run-Flat Tamir Olur mu?',
    seoDescription:
      'Barbaros lastik tamiri: run-flat lastik hangi durumda tamir edilir, havasız kaç kilometre gider, basınç uyarısı yandığında ne yapılmalı? Karar tablosu.',
    excerpt: 'Havasız gidebilen lastik her zaman kurtulmaz. Tamir kararını belirleyen işaretler ve uyarı yandığında izlenecek yol.',
    publishedAt: '2026-12-29',
  }),
  post('barbaros', 'yol-yardim', {
    title: 'Barbaros Yol Yardım: Patlak Lastikle Dükkâna Kadar Gidilir mi?',
    seoTitle: 'Barbaros Yol Yardım | Patlak Lastikle Gidilir mi?',
    seoDescription:
      'Barbaros yol yardım: inik ya da patlak lastikle kısa mesafe gitmek ne zaman mümkün, ne zaman lastiği ve jantı bitirir? Duruma göre karar tablosu.',
    excerpt: '“Şurası iki sokak ötesi” demeden önce okuyun. Şişirip gelmek ile yerinden oynatmamak arasındaki sınır.',
    publishedAt: '2026-12-29',
  }),
  post('barbaros', 'yag-degisimi', {
    title: 'Barbaros Yağ Değişimi: İşlem Sırasında Neler Yapılır, Hangi Filtreler Değişir?',
    seoTitle: 'Barbaros Yağ Değişimi | Adımlar ve Filtreler',
    seoDescription:
      'Barbaros yağ değişimi: eski yağın boşaltılmasından seviye kontrolüne tüm adımlar, yağ, hava, polen ve yakıt filtresinin görevi, fazla yağın zararı.',
    excerpt: 'Yedi adımda yağ değişimi, dört filtrenin görevi ve “biraz fazla koyalım” demenin neden yanlış olduğu.',
    publishedAt: '2026-12-29',
  }),
  post('barbaros', 'sifir-lastik', {
    title: 'Barbaros Sıfır Lastik: Yeni Lastikle İlk 500 Kilometre Nasıl Sürülür?',
    seoTitle: 'Barbaros Sıfır Lastik | Yeni Lastikte İlk 500 km',
    seoDescription:
      'Barbaros sıfır lastik satışı ve montaj sonrası: yeni lastiğin alışma süresi, ilk 500 kilometrede sürüş, bijon ve basınç kontrolü, normal olmayan işaretler.',
    excerpt: 'Yeni lastik ilk gün tam tutunmaz. Kilometre kilometre alışma planı ve hangi belirtinin normal olmadığı.',
    publishedAt: '2026-12-29',
  }),
  post('barbaros', 'ikinci-el-lastik', {
    title: 'Barbaros İkinci El Lastik: Sökülen Lastik Satılır mı, Stepne mi Olur, Atılır mı?',
    seoTitle: 'Barbaros İkinci El Lastik | Eski Lastik Ne Yapılır?',
    seoDescription:
      'Barbaros ikinci el lastik rehberi: araçtan sökülen lastik yeniden kullanılır mı, stepne olur mu, ne zaman geri dönüşüme verilir? Diş ve yaşa göre karar.',
    excerpt: 'Sökülen dört lastiğin hepsi çöp değildir. Diş, yaş ve hasara göre hangisini saklayacağınızı gösteren tablo.',
    publishedAt: '2026-12-29',
  }),

  // ---------- Cevatpaşa ----------
  post('cevatpasa', 'lastik-degisimi', {
    title: 'Cevatpaşa Lastik Değişimi: Kaldırıma Sürten Lastik Değişmeli mi?',
    seoTitle: 'Cevatpaşa Lastik Değişimi | Kaldırım ve Yanak Hasarı',
    seoDescription:
      'Cevatpaşa lastik değişimi: kaldırıma sürten lastikte çizik, kesik ve şişlik nasıl ayırt edilir, hangisi değişim gerektirir, park ederken nasıl korunur?',
    excerpt: 'Sokağa park edenlerin en sık derdi. Zararsız sıyrık ile değişim isteyen yanak hasarını ayırma rehberi.',
    publishedAt: '2026-12-29',
  }),
  post('cevatpasa', 'lastik-tamiri', {
    title: 'Cevatpaşa Lastik Tamiri: Lastik Basınç Uyarı Işığı Yandı, Delik mi Var?',
    seoTitle: 'Cevatpaşa Lastik Tamiri | Basınç Uyarı Işığı Yandı',
    seoDescription:
      'Cevatpaşa lastik tamiri: basınç uyarı ışığı neden yanar, soğuk hava mı yoksa delik mi, sensörlü ve sensörsüz sistem farkı, ışık sönmezse ne yapılır?',
    excerpt: 'Göstergedeki sarı işaret bazen soğuktan, bazen çividendir. İkisini ayırmanın basit ölçüm yöntemi.',
    publishedAt: '2026-12-29',
  }),
  post('cevatpasa', 'yol-yardim', {
    title: 'Cevatpaşa Yol Yardım: Sabah Aracınızı İnik Lastikle Bulduysanız',
    seoTitle: 'Cevatpaşa Yol Yardım | Sabah Lastik İnikse',
    seoDescription:
      'Cevatpaşa yol yardım: apartman önünde sabah inik bulunan lastikte ilk yapılacaklar, gece neden iner, iki lastik birden indiyse nasıl davranılmalı?',
    excerpt: 'İşe geç kalmak üzeresiniz ve lastik yerde. Aracı oynatmadan önce atılacak beş adım.',
    publishedAt: '2026-12-29',
  }),
  post('cevatpasa', 'yag-degisimi', {
    title: 'Cevatpaşa Yağ Değişimi: Motor Neden Yağ Eksiltir, Ne Kadarı Normal?',
    seoTitle: 'Cevatpaşa Yağ Değişimi | Motor Neden Yağ Eksiltir?',
    seoDescription:
      'Cevatpaşa yağ değişimi: iki bakım arasında yağ eksilmesi ne kadar normal, 1.000 kilometrelik tüketim testi nasıl yapılır, mavi duman ne anlama gelir?',
    excerpt: 'Yerde leke yok ama seviye düşüyor. Evde yapılacak tüketim testi ve belirtiden nedene giden tablo.',
    publishedAt: '2026-12-29',
  }),
  post('cevatpasa', 'sifir-lastik', {
    title: 'Cevatpaşa Sıfır Lastik: Aile Aracı İçin Sessiz ve Konforlu Lastik Seçimi',
    seoTitle: 'Cevatpaşa Sıfır Lastik | Aile Aracı İçin Seçim',
    seoDescription:
      'Cevatpaşa sıfır lastik satışı: aile aracı için ıslak fren, sessizlik, konfor ve yük endeksine göre lastik seçimi. Fiyat sormadan önce bilmeniz gerekenler.',
    excerpt: 'Okul, iş ve hafta sonu yolu için önce neye bakmalı? Fren, gürültü ve konfor arasında öncelik sırası.',
    publishedAt: '2026-12-29',
  }),
  post('cevatpasa', 'ikinci-el-lastik', {
    title: 'Cevatpaşa İkinci El Lastik: Üretim Tarihi Nasıl Okunur, Kaç Yaşına Kadar Alınır?',
    seoTitle: 'Cevatpaşa İkinci El Lastik | DOT Tarihi Okuma',
    seoDescription:
      'Cevatpaşa ikinci el lastik alırken DOT kodundan üretim tarihi okuma, yaş ve diş derinliğine göre karar tablosu, tarihi okunmayan lastikte yaş belirtileri.',
    excerpt: 'Dişi derin ama yaşlı lastik iyi alışveriş değildir. Dört haneli kodu okuyup kararı tabloya bırakın.',
    publishedAt: '2026-12-29',
  }),

  // ---------- Esenler ----------
  post('esenler', 'lastik-degisimi', {
    title: 'Esenler Lastik Değişimi: Araç Muayenesinden Önce Lastik Kontrolü',
    seoTitle: 'Esenler Lastik Değişimi | Muayene Öncesi Kontrol',
    seoDescription:
      'Esenler lastik değişimi: araç muayenesinden önce diş derinliği, yanak, ebat ve aks eşliği kontrolü. Lastikten kalmamak için on dakikalık ön kontrol.',
    excerpt: 'Randevudan bir hafta önce yapılacak on dakikalık kontrol ve lastikle ilgili en sık takılan noktalar.',
    publishedAt: '2026-12-29',
  }),
  post('esenler', 'lastik-tamiri', {
    title: 'Esenler Lastik Tamiri: Tamir Edilen Lastik Neden Yeniden İner?',
    seoTitle: 'Esenler Lastik Tamiri | Tamirli Lastik Yine İniyorsa',
    seoDescription:
      'Esenler lastik tamiri: tamir edilen lastik yeniden hava kaçırıyorsa beş olası neden, üç günlük basınç takibi ve ikinci tamirde istenecek kontroller.',
    excerpt: 'Dün tamir oldu, bugün yine indi. Kaçağın beş olası nedeni ve geri götürdüğünüzde isteyecekleriniz.',
    publishedAt: '2026-12-29',
  }),
  post('esenler', 'yol-yardim', {
    title: 'Esenler Yol Yardım: Yağmurda Lastik Patlarsa ve Araç Kızaklarsa Ne Yapmalı?',
    seoTitle: 'Esenler Yol Yardım | Yağmurda Lastik Patlarsa',
    seoDescription:
      'Esenler yol yardım: yağmurda lastik patladığında güvenli duruş, ıslak zeminde lastik değiştirme kararı ve kızaklama anında yapılması gerekenler.',
    excerpt: 'Görüş az, zemin kaygan. Yağmurda durma, bekleme ve kızaklamayı atlatma adımları.',
    publishedAt: '2026-12-29',
  }),
  post('esenler', 'yag-degisimi', {
    title: 'Esenler Yağ Değişimi: Park Yerindeki Leke Yağ Kaçağı mı?',
    seoTitle: 'Esenler Yağ Değişimi | Yağ Kaçağı Nasıl Anlaşılır?',
    seoDescription:
      'Esenler yağ değişimi ve kaçak kontrolü: park yerindeki lekeyi renginden tanıma, karton testi, tapa ve filtre kaçağı, hangi sıvıda araç kullanılmaz?',
    excerpt: 'Aracın altındaki damla su mu, yağ mı, fren hidroliği mi? Rengine ve yerine göre tanıma rehberi.',
    publishedAt: '2026-12-29',
  }),
  post('esenler', 'sifir-lastik', {
    title: 'Esenler Sıfır Lastik: Elektrikli ve Hibrit Araca Hangi Lastik Takılır?',
    seoTitle: 'Esenler Sıfır Lastik | Elektrikli ve Hibrit Araçlar',
    seoDescription:
      'Esenler sıfır lastik satışı: elektrikli ve hibrit araçta yük endeksi, XL ve HL işareti, menzil ve sessizlik. Özel EV lastiği gerçekten şart mı?',
    excerpt: 'Ağır batarya ve anlık tork lastikten ne ister? XL, HL ve EV işaretlerinin sade açıklaması.',
    publishedAt: '2026-12-29',
  }),
  post('esenler', 'ikinci-el-lastik', {
    title: 'Esenler İkinci El Lastik: Jantlı Takım Alırken Ölçüler Nasıl Kontrol Edilir?',
    seoTitle: 'Esenler İkinci El Lastik | Jantlı Takım Alma Rehberi',
    seoDescription:
      'Esenler ikinci el lastik ve jant takımı alırken bijon aralığı, ET, göbek çapı ve jant genişliği nasıl okunur? Eğri jantı anlama ve kontrol adımları.',
    excerpt: 'Hazır kış takımı cazip, ama jant uymazsa işe yaramaz. ET, göbek ve bijon ölçüsünü okuma rehberi.',
    publishedAt: '2026-12-29',
  }),

  // ---------- İsmetpaşa ----------
  post('ismetpasa', 'lastik-degisimi', {
    title: 'İsmetpaşa Lastik Değişimi: Uzun Yola Çıkmadan Önce Lastik Planı',
    seoTitle: 'İsmetpaşa Lastik Değişimi | Uzun Yol Öncesi Kontrol',
    seoDescription:
      'İsmetpaşa lastik değişimi: uzun yola çıkmadan bir hafta önce diş, yaş ve basınç kontrolü, yüke göre hava ayarı ve molada yapılacak kısa lastik turu.',
    excerpt: 'Bayram ve tatil yolundan önce gün gün hazırlık. Sınırdaki lastik yola çıkar mı, nasıl karar verilir?',
    publishedAt: '2026-12-29',
  }),
  post('ismetpasa', 'lastik-tamiri', {
    title: 'İsmetpaşa Lastik Tamiri: Çukura Girdikten Sonra Lastik ve Jant Kontrolü',
    seoTitle: 'İsmetpaşa Lastik Tamiri | Çukur Sonrası Kontrol',
    seoDescription:
      'İsmetpaşa lastik tamiri: çukura girdikten sonra yanak şişliği, jant eğriliği ve titreme nasıl anlaşılır, hangi hasar tamir edilir, ilk hafta ne izlenir?',
    excerpt: 'Sert bir darbe aldınız ama lastik inmedi. İlk saatte ve ilk haftada bakılacak yerler.',
    publishedAt: '2026-12-29',
  }),
  post('ismetpasa', 'yol-yardim', {
    title: 'İsmetpaşa Yol Yardım: Kapalı Otoparkta ya da Otelde Lastik İnerse',
    seoTitle: 'İsmetpaşa Yol Yardım | Otoparkta Lastik İnerse',
    seoDescription:
      'İsmetpaşa yol yardım: kapalı otoparkta ya da otelde lastik inerse tavan yüksekliği, konum tarifi ve rampada kalan araç için güvenli çözüm adımları.',
    excerpt: 'Telefon çekmiyor, tavan alçak, çıkış rampa. Otoparktan ararken hangi bilgiler işi hızlandırır?',
    publishedAt: '2026-12-29',
  }),
  post('ismetpasa', 'yag-degisimi', {
    title: 'İsmetpaşa Yağ Değişimi: Uzun Yoldan Önce mi, Sonra mı Yapılmalı?',
    seoTitle: 'İsmetpaşa Yağ Değişimi | Uzun Yoldan Önce mi?',
    seoDescription:
      'İsmetpaşa yağ değişimi: uzun yola çıkmadan kalan kilometreyi hesaplama, yağ, antifriz ve fren hidroliği kontrolü, yolda yanan uyarıların anlamı.',
    excerpt: 'Gidiş dönüş kilometresini hesaba katın. Basit bir tabloyla değişim zamanı ve beş dakikalık sıvı kontrolü.',
    publishedAt: '2026-12-29',
  }),
  post('ismetpasa', 'sifir-lastik', {
    title: 'İsmetpaşa Sıfır Lastik: Simetrik, Asimetrik ve Yönlü Desen Farkı',
    seoTitle: 'İsmetpaşa Sıfır Lastik | Lastik Deseni Seçimi',
    seoDescription:
      'İsmetpaşa sıfır lastik satışı: simetrik, asimetrik ve yönlü lastik desenlerinin farkı, montaj yönü, yer değişimi ve kullanıma göre doğru seçim.',
    excerpt: 'Desen yalnızca görüntü değildir. Üç desenin güçlü ve zayıf yanları, montaj ve yer değişimi kuralları.',
    publishedAt: '2026-12-29',
  }),
  post('ismetpasa', 'ikinci-el-lastik', {
    title: 'İsmetpaşa İkinci El Lastik: Yolda Kalınca Geçici Çözüm Olur mu?',
    seoTitle: 'İsmetpaşa İkinci El Lastik | Geçici Çözüm Olur mu?',
    seoDescription:
      'İsmetpaşa ikinci el lastik: yolculukta lastik yırtıldığında sıfırı bulunamıyorsa geçici çözüm ne kadar güvenli, hangi aksa takılır, ne zaman değişir?',
    excerpt: 'Bugün yola çıkmanız gerekiyor ama sıfırı yok. Acele kararın sınırları ve beş dakikalık güvenlik kontrolü.',
    publishedAt: '2026-12-29',
  }),

  // ---------- Kemalpaşa ----------
  post('kemalpasa', 'lastik-degisimi', {
    title: 'Kemalpaşa Lastik Değişimi: Yük Taşıyan Esnaf Aracında Lastik Neden Çabuk Biter?',
    seoTitle: 'Kemalpaşa Lastik Değişimi | Esnaf ve Yük Araçları',
    seoDescription:
      'Kemalpaşa lastik değişimi: yük taşıyan esnaf aracında aşınma biçimi, yüklü ve boş basınç farkı, yük endeksi ve işi aksatmadan değişim planı.',
    excerpt: 'Arka lastikler hep erken mi bitiyor? Aşınmanın anlattıkları ve gün kaybetmeden değişim planı.',
    publishedAt: '2026-12-29',
  }),
  post('kemalpasa', 'lastik-tamiri', {
    title: 'Kemalpaşa Lastik Tamiri: Cam ve Metal Kesiği Olan Lastik Kurtulur mu?',
    seoTitle: 'Kemalpaşa Lastik Tamiri | Cam Kesiği Tamir Olur mu?',
    seoDescription:
      'Kemalpaşa lastik tamiri: cam ya da sac kesiği olan lastik tamir edilir mi, delik ile kesik farkı, hava tutan derin kesik neden izlenmeli? Karar tablosu.',
    excerpt: 'Çivi delik açar, cam keser. Kesiğin yeri ve derinliğine göre tamir, takip ya da değişim kararı.',
    publishedAt: '2026-12-29',
  }),
  post('kemalpasa', 'yol-yardim', {
    title: 'Kemalpaşa Yol Yardım: Feribot Sırasında Lastik İnerse Ne Yapmalı?',
    seoTitle: 'Kemalpaşa Yol Yardım | Feribot Sırasında Lastik',
    seoDescription:
      'Kemalpaşa yol yardım: feribot sırasında, gemide ya da çarşı içinde lastik inerse sırayla ne yapılır, kime haber verilir, araç nerede bekletilir?',
    excerpt: 'Sıra ilerliyor, lastik iniyor. İskelede, güvertede ve çarşı sokağında izlenecek yol.',
    publishedAt: '2026-12-29',
  }),
  post('kemalpasa', 'yag-degisimi', {
    title: 'Kemalpaşa Yağ Değişimi: Dur-Kalk Çalışan Dağıtım Aracında Yağ Ömrü',
    seoTitle: 'Kemalpaşa Yağ Değişimi | Dağıtım Aracında Yağ Ömrü',
    seoDescription:
      'Kemalpaşa yağ değişimi: çarşıda dur-kalk çalışan dağıtım aracında kilometre yerine çalışma saati, rölantinin yağa etkisi ve esnaf için bakım planı.',
    excerpt: 'Gösterge az yazıyor ama motor saatlerce çalışıyor. Kilometre yerine saatle düşünmenin yolu.',
    publishedAt: '2026-12-29',
  }),
  post('kemalpasa', 'sifir-lastik', {
    title: 'Kemalpaşa Sıfır Lastik: Kış Lastiği Alırken 3PMSF ve M+S Ne Demek?',
    seoTitle: 'Kemalpaşa Sıfır Lastik | Kış Lastiği İşaretleri',
    seoDescription:
      'Kemalpaşa sıfır lastik satışı: kış lastiği alırken 3PMSF ve M+S işaretlerinin farkı, neden dört lastik gerektiği ve satın almada izlenecek beş adım.',
    excerpt: 'Yanaktaki kar tanesi her zaman aynı şeyi anlatmaz. Test edilmiş kış lastiğini tanıma rehberi.',
    publishedAt: '2026-12-29',
  }),
  post('kemalpasa', 'ikinci-el-lastik', {
    title: 'Kemalpaşa İkinci El Lastik: Hafif Ticari Araçta Yük Endeksi Uyarısı',
    seoTitle: 'Kemalpaşa İkinci El Lastik | Hafif Ticari Araçlar',
    seoDescription:
      'Kemalpaşa ikinci el lastik: hafif ticari araçta yük endeksi, C işareti ve kaplama kontrolü. İkinci el nerede uygun, nerede işinizi durdurur?',
    excerpt: 'Ucuz lastik bir iş gününü götürebilir. Panelvan ve kamyonet için yük kodu tablosu ve ek kontroller.',
    publishedAt: '2026-12-29',
  }),

  // ---------- Fevzipaşa ----------
  post('fevzipasa', 'lastik-degisimi', {
    title: 'Fevzipaşa Lastik Değişimi: Eski Model Araca Uygun Lastik Nasıl Bulunur?',
    seoTitle: 'Fevzipaşa Lastik Değişimi | Eski Araç Lastikleri',
    seoDescription:
      'Fevzipaşa lastik değişimi: eski model araçta 13 ve 14 inç ebatlar, 155 R13 gibi yazıların anlamı, paslı jant ve bijonlarla güvenli montaj önerileri.',
    excerpt: 'Yılların emektarına lastik ararken: eski ebat yazıları, paslı jant ve sökmeden önce sorulacaklar.',
    publishedAt: '2026-12-29',
  }),
  post('fevzipasa', 'lastik-tamiri', {
    title: 'Fevzipaşa Lastik Tamiri: Şambrelli ve Şambrelsiz Lastik Farkı',
    seoTitle: 'Fevzipaşa Lastik Tamiri | Şambrelli Lastik Tamiri',
    seoDescription:
      'Fevzipaşa lastik tamiri: şambrelli ve şambrelsiz lastik nasıl ayırt edilir, şambrel tamiri adımları, şambrelsiz lastiğe şambrel koymak neden riskli?',
    excerpt: 'Klasik araçtan römorka şambrel hâlâ kullanımda. Tamir adımları ve yapılmaması gereken yaygın hata.',
    publishedAt: '2026-12-29',
  }),
  post('fevzipasa', 'yol-yardim', {
    title: 'Fevzipaşa Yol Yardım: Dar Sokakta Lastik İnerse Yer Nasıl Tarif Edilir?',
    seoTitle: 'Fevzipaşa Yol Yardım | Dar Sokakta Lastik İnerse',
    seoDescription:
      'Fevzipaşa yol yardım: dar sokakta lastik indiğinde yeri doğru tarif etme, aracın kaldırılabileceği zemin, geçişi kapatınca yapılacaklar ve park önerileri.',
    excerpt: 'Yardım aracı sokağa girebilir mi? Tarif, zemin ve geçiş için telefonda söylenecek üç bilgi.',
    publishedAt: '2026-12-29',
  }),
  post('fevzipasa', 'yag-degisimi', {
    title: 'Fevzipaşa Yağ Değişimi: Eski Motora Mineral mi, Sentetik Yağ mı?',
    seoTitle: 'Fevzipaşa Yağ Değişimi | Eski Motora Hangi Yağ?',
    seoDescription:
      'Fevzipaşa yağ değişimi: yüksek kilometreli eski motorda mineral, yarı sentetik ve tam sentetik yağ farkı, geçişte dikkat edilecekler, kalın yağ yanılgısı.',
    excerpt: '“Sentetiğe geçersem kaçırır mı?” sorusuna sakin bir yanıt ve emektar araç için sade bakım düzeni.',
    publishedAt: '2026-12-29',
  }),
  post('fevzipasa', 'sifir-lastik', {
    title: 'Fevzipaşa Sıfır Lastik: Ebadınız Bulunmuyorsa Eşdeğer Lastik Hesabı',
    seoTitle: 'Fevzipaşa Sıfır Lastik | Eşdeğer Ebat Hesaplama',
    seoDescription:
      'Fevzipaşa sıfır lastik satışı: ebadı bulunmayan araç için eşdeğer lastik hesabı, dış çap farkı tablosu, kilometre saatine etkisi ve son kontroller.',
    excerpt: '195/65 R15 yerine ne takılır? Dış çapı kendiniz hesaplayın, sonra yük ve onay listesini kontrol edin.',
    publishedAt: '2026-12-29',
  }),
  post('fevzipasa', 'ikinci-el-lastik', {
    title: 'Fevzipaşa İkinci El Lastik: Depoda Beklemiş Kullanılmamış Lastik Alınır mı?',
    seoTitle: 'Fevzipaşa İkinci El Lastik | Depoda Beklemiş Lastik',
    seoDescription:
      'Fevzipaşa ikinci el lastik ve eski üretim sıfır lastik: depoda beklemiş lastik ne zaman alınır, saklama izleri nasıl anlaşılır, kaç yaşında vazgeçilir?',
    excerpt: 'Hiç takılmamış olması taze olduğu anlamına gelmez. Depo izlerini okuma ve beş adımlı değerlendirme.',
    publishedAt: '2026-12-29',
  }),

  // ---------- Namık Kemal ----------
  post('namik-kemal', 'lastik-degisimi', {
    title: 'Namık Kemal Lastik Değişimi: Rot Ayarı ile Balans Arasındaki Fark',
    seoTitle: 'Namık Kemal Lastik Değişimi | Rot mu, Balans mı?',
    seoDescription:
      'Namık Kemal lastik değişimi sonrası titreme ve çekme: rot ayarı ile balans farkı, belirtiye göre hangi işlem gerekir, servise gelmeden yapılacak deneme.',
    excerpt: 'Araç titriyor mu, çekiyor mu? Belirtiden doğru işleme götüren tablo ve kısa yol denemesi.',
    publishedAt: '2026-12-29',
  }),
  post('namik-kemal', 'lastik-tamiri', {
    title: 'Namık Kemal Lastik Tamiri: İnik Lastikle Gittim, Lastik Kurtulur mu?',
    seoTitle: 'Namık Kemal Lastik Tamiri | İnik Lastikle Gittiyseniz',
    seoDescription:
      'Namık Kemal lastik tamiri: inik lastikle sürüş iç yanağa ne yapar, lastiğin kurtulma olasılığı nedir, ustanın baktığı dört iz ve lastiği koruma yolları.',
    excerpt: 'Delik küçük ama birkaç yüz metre havasız gittiniz. Lastiğin kurtulup kurtulmayacağını belirleyen izler.',
    publishedAt: '2026-12-29',
  }),
  post('namik-kemal', 'yol-yardim', {
    title: 'Namık Kemal Yol Yardım: Araçta Çocuk Varken Lastik Patlarsa',
    seoTitle: 'Namık Kemal Yol Yardım | Çocukla Yolda Kalınca',
    seoDescription:
      'Namık Kemal yol yardım: araçta çocuk varken lastik patlarsa güvenli bekleme yeri, görev paylaşımı, tek yetişkin için öneriler ve bagajda aile çantası.',
    excerpt: 'Önce çocuklar, sonra lastik. Nerede beklenir, kim ne yapar, bagajda ne bulunur?',
    publishedAt: '2026-12-29',
  }),
  post('namik-kemal', 'yag-degisimi', {
    title: 'Namık Kemal Yağ Değişimi: Bakım Gecikirse Motorda Ne Olur?',
    seoTitle: 'Namık Kemal Yağ Değişimi | Yağ Bakımı Gecikirse',
    seoDescription:
      'Namık Kemal yağ değişimi: bakım 1.000, 3.000 ya da 8.000 kilometre gecikirse motorda ne olur, dolu filtrenin etkisi ve geciktiyseniz izlenecek adımlar.',
    excerpt: '“Haftaya bakarım” kaç kilometreye kadar sorun olmaz? Gecikmenin aşamaları ve telafi planı.',
    publishedAt: '2026-12-29',
  }),
  post('namik-kemal', 'sifir-lastik', {
    title: 'Namık Kemal Sıfır Lastik: Yeni Lastik Kaç Kilometre Gider, Ömrü Nasıl Uzar?',
    seoTitle: 'Namık Kemal Sıfır Lastik | Lastik Ömrünü Uzatma',
    seoDescription:
      'Namık Kemal sıfır lastik satışı: yeni lastik kaç kilometre gider, kendi lastiğinizin ömrünü hesaplama, basınç, yer değişimi ve şehir içi kullanım önerileri.',
    excerpt: 'Aynı lastik birinde 30, diğerinde 60 bin kilometre gider. Farkı yaratan dört alışkanlık ve ömür hesabı.',
    publishedAt: '2026-12-29',
  }),
  post('namik-kemal', 'ikinci-el-lastik', {
    title: 'Namık Kemal İkinci El Lastik: Takıldıktan Sonra Uğultu ve Titreme Neden Olur?',
    seoTitle: 'Namık Kemal İkinci El Lastik | Ses ve Titreme',
    seoDescription:
      'Namık Kemal ikinci el lastik takıldıktan sonra uğultu, titreme ya da çekme varsa olası nedenler, ilk iki haftanın kontrol planı ve yapılması gerekenler.',
    excerpt: 'Taktırdınız ve ses başladı. Hangisi beklenebilir, hangisi hemen sökülmeli? Belirti tablosu ve takip planı.',
    publishedAt: '2026-12-29',
  }),
];

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

/** "2026-12-27" → "27 Aralık 2026" */
export function formatDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
