/**
 * Lastik kataloğu — markalar ve modeller.
 * Lastikler sayfası ve prerender marka listesi (app.routes.server.ts) buradan okur.
 */

export interface Tyre {
  title: string;
  img: string;
  desc: string;
}

export interface TyreBrand {
  /** Adres: /lastikler/<slug> */
  slug: string;
  label: string;
  seoTitle: string;
  seoDescription: string;
  /** Paylaşım görseli, 1200×630 JPG (webp bazı uygulamalarda görünmez) */
  ogImage: string;
}

export const TYRE_BRANDS: readonly TyreBrand[] = [
  {
    slug: 'lassa',
    label: 'Lassa',
    seoTitle: 'Lassa Lastik Fiyatları | Çanakkale Can Oto Lastik',
    seoDescription:
      'Çanakkale\'de Lassa lastik modelleri ve satışı. Ebat ve fiyat için Can Oto Lastik\'i arayın.',
    ogImage: '/og-lastik-lassa.jpg',
  },
  {
    slug: 'continental',
    label: 'Continental',
    seoTitle: 'Continental Lastik Fiyatları | Çanakkale Can Oto Lastik',
    seoDescription:
      'Çanakkale\'de Continental lastik modelleri ve satışı. Ebat ve fiyat için Can Oto Lastik\'i arayın.',
    ogImage: '/og-lastik-continental.jpg',
  },
  {
    slug: 'laufenn',
    label: 'Laufenn',
    seoTitle: 'Laufenn Lastik Fiyatları | Çanakkale Can Oto Lastik',
    seoDescription:
      'Çanakkale\'de Laufenn lastik modelleri ve satışı. Ebat ve fiyat için Can Oto Lastik\'i arayın.',
    ogImage: '/og-lastik-laufenn.jpg',
  },
  {
    slug: 'matador',
    label: 'Matador',
    seoTitle: 'Matador Lastik Fiyatları | Çanakkale Can Oto Lastik',
    seoDescription:
      'Çanakkale\'de Matador lastik modelleri ve satışı. Ebat ve fiyat için Can Oto Lastik\'i arayın.',
    ogImage: '/og-lastik-matador.jpg',
  },
  {
    slug: 'goodyear',
    label: 'GoodYear',
    seoTitle: 'GoodYear Lastik Fiyatları | Çanakkale Can Oto Lastik',
    seoDescription:
      'Çanakkale\'de GoodYear lastik modelleri ve satışı. Ebat ve fiyat için Can Oto Lastik\'i arayın.',
    ogImage: '/og-lastik-goodyear.jpg',
  },
];

export function findTyreBrand(slug: string | null | undefined): TyreBrand | undefined {
  return TYRE_BRANDS.find((brand) => brand.slug === slug);
}

export const TYRES_BY_BRAND: Record<string, Tyre[]> = {
  lassa: [
    { title: 'Snoways 4', img: '/lassasnoways4.webp', desc: 'Kış lastiği' },
    { title: 'Revola', img: '/revola.webp', desc: 'Yaz lastiği' },
    { title: 'Greenways', img: '/greenways.webp', desc: 'Yaz lastiği' },
    { title: 'Iceways 2', img: '/iceways2.webp', desc: 'Kış lastiği' },
    { title: 'Multiways 2', img: '/multiways.webp', desc: 'Dört mevsim' },
  ],
  continental: [
    { title: 'WinterContact', img: '/wintercontact.webp', desc: 'Kış lastiği' },
    { title: 'UltraContact', img: '/ultracontact.webp', desc: 'Yaz lastiği' },
    { title: 'EcoContact 6', img: '/ecocontact6.webp', desc: 'Yaz lastiği' },
    { title: 'SportContact 7', img: '/sportcontact7.webp', desc: 'Performans' },
  ],
  laufenn: [
    { title: 'S Fit EQ', img: '/laufenn-s-fit-eq.webp', desc: 'Yaz lastiği' },
    { title: 'G Fit EQ', img: '/laufenn-g-fit-eq.webp', desc: 'Yaz lastiği' },
    { title: 'I Fit+', img: '/laufenn-i-fit-plus.webp', desc: 'Kış lastiği' },
    { title: 'G Fit 4S', img: '/laufenn-g-fit-4s.webp', desc: 'Dört mevsim' },
  ],
  matador: [
    { title: 'MP47 Hectorra 3', img: '/matador-mp47-hectorra-3.webp', desc: 'Yaz lastiği' },
    { title: 'MP92 Sibir Snow', img: '/matador-mp92-sibir-snow.webp', desc: 'Kış lastiği' },
    { title: 'MP62 All Weather Evo', img: '/matador-mp62-all-weather-evo.webp', desc: 'Dört mevsim' },
  ],
  goodyear: [
    { title: 'EfficientGrip Performance', img: '/goodyear-efficientgrip-performance.png', desc: 'Yaz lastiği' },
    { title: 'UltraGrip Performance+', img: '/goodyear-ultragrip-performance-plus.webp', desc: 'Kış lastiği' },
    { title: 'Vector 4Seasons', img: '/goodyear-vector-4seasons.png', desc: 'Dört mevsim' },
  ],
};
