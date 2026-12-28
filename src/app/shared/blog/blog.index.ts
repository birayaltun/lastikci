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
];

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

/** "2026-12-27" → "27 Aralık 2026" */
export function formatDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
