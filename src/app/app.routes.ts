import { Route, Routes, UrlSegment } from '@angular/router';
import { WheelsComponent } from './component/wheels-component/wheels-component';
import { RoadassistanceComponent } from './component/roadassistance-component/roadassistance-component';
import { ContactComponent } from './component/contact-component/contact-component';
import { MainmenuComponent } from './component/mainmenu-component/mainmenu-component';
import { NotFoundComponent } from './component/not-found-component/not-found-component';
import { SITE } from './shared/site.data';
import { findTyreBrand } from './shared/tyre.data';

/** Sayfanın arama / paylaşım bilgisi. Etiketleri shared/seo.service.ts yazar. */
export interface RouteSeo {
  readonly title?: string;
  readonly description?: string;
  /** Boşsa "index, follow" */
  readonly robots?: string;
  /** og:image / twitter:image; site köküne göre yol (ör. `/og-yol-yardim.jpg`) */
  readonly image?: string;
  /** `image`'ın piksel boyutu; bilinmiyorsa boş bırakılır, etiket yazılmaz */
  readonly imageWidth?: number;
  readonly imageHeight?: number;
  /** Bilgiler `:categoryName` ile eşleşen markadan (shared/tyre.data.ts) alınır */
  readonly tyreBrand?: boolean;
}

/** Bilinmeyen marka bu rotaya eşleşmez, "**" ile 404 gösterilir. */
const tyreBrandExists = (_route: Route, segments: UrlSegment[]): boolean =>
  !!findTyreBrand(segments[1]?.path);

const NOT_FOUND_SEO = {
  title: 'Sayfa Bulunamadı | Can Oto Lastik',
  robots: 'noindex, follow',
} satisfies RouteSeo;

export const routes: Routes = [
  {
    path: '',
    component: MainmenuComponent,
    pathMatch: 'full',
    data: { seo: { ...SITE.seo } satisfies RouteSeo },
  },
  {
    path: 'lastikler',
    component: WheelsComponent,
    data: {
      seo: {
        title: 'Çanakkale Sıfır Lastik Satışı | Can Oto Lastik',
        description:
          'Çanakkale\'de Lassa, Continental, Laufenn, Matador ve GoodYear sıfır lastik seçenekleri. Aracınıza uygun ebat ve fiyat için bizi arayın.',
      } satisfies RouteSeo,
    },
  },
  {
    path: 'lastikler/:categoryName',
    component: WheelsComponent,
    canMatch: [tyreBrandExists],
    data: { seo: { tyreBrand: true } satisfies RouteSeo },
  },
  {
    path: 'yol-yardim',
    component: RoadassistanceComponent,
    data: {
      seo: {
        title: 'Çanakkale Yol Yardım | Can Oto Lastik',
        description: `Çanakkale içinde lastik arızasında yol yardım. Konumunuzu bildirin, size ulaşalım. Hemen arayın: ${SITE.phoneDisplay}`,
        image: '/og-yol-yardim.jpg',
        imageWidth: 1200,
        imageHeight: 630,
      } satisfies RouteSeo,
    },
  },
  {
    path: 'iletisim',
    component: ContactComponent,
    data: {
      seo: {
        title: 'İletişim | Can Oto Lastik Çanakkale',
        description: `Can Oto Lastik adres, telefon ve çalışma saatleri. Barbaros Sanayi Sitesi, Çanakkale. Hemen arayın: ${SITE.phoneDisplay}`,
      } satisfies RouteSeo,
    },
  },

  // Eski adresler: paylaşılmış / indekslenmiş linkler kırılmasın (sunucuda .htaccess 301 ile yönlendirir).
  { path: 'anasayfa', redirectTo: '', pathMatch: 'full' },
  { path: 'yolyardım', redirectTo: 'yol-yardim' },
  { path: 'wheels/categories/:categoryName', redirectTo: 'lastikler/:categoryName' },

  // 404: sunucu bilinmeyen her adreste /page-404 sayfasını 404 koduyla döndürür; adres değişmez.
  { path: 'page-404', component: NotFoundComponent, data: { seo: NOT_FOUND_SEO } },
  { path: '**', component: NotFoundComponent, data: { seo: NOT_FOUND_SEO } },
];
