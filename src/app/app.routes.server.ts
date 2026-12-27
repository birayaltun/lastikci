import { RenderMode, ServerRoute } from '@angular/ssr';
import { TYRE_BRANDS } from './shared/tyre.data';

// Site tamamen statik: her rota build sırasında kendi index.html'ine çevrilir.
export const serverRoutes: ServerRoute[] = [
  {
    // Marka sayfaları: liste tyre.data.ts'ten gelir, yeni marka eklenince sayfası kendiliğinden oluşur.
    path: 'lastikler/:categoryName',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => TYRE_BRANDS.map(({ slug }) => ({ categoryName: slug })),
  },
  // Eski adres: .htaccess 301 ile /lastikler/:categoryName'e yönlendirir, dosya gerekmez.
  { path: 'wheels/categories/:categoryName', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
