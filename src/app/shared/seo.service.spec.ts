import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from '../app';
import { routes } from '../app.routes';

const attr = (selector: string, name = 'content') =>
  document.head.querySelector(selector)?.getAttribute(name) ?? null;

describe('SeoService (rota bilgileri)', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
    TestBed.createComponent(App); // SEO'yu her gezinmede App uygular
    harness = await RouterTestingHarness.create();
  });

  it('canonical sorgu parametresi içermez', async () => {
    await harness.navigateByUrl('/iletisim?utm_source=x');
    expect(attr('link[rel="canonical"]', 'href')).toBe('https://canotolastikci.com/iletisim');
    expect(attr('meta[name="robots"]')).toBe('index, follow');
  });

  it('marka sayfası bilgisini marka verisinden alır', async () => {
    await harness.navigateByUrl('/lastikler/matador');
    expect(document.title).toBe('Matador Lastik Fiyatları | Çanakkale Can Oto Lastik');
    expect(attr('meta[property="og:image"]')).toBe('https://canotolastikci.com/og-lastik-matador.jpg');
  });

  it('blog yazısı kendi bilgisini ve yapısal verisini yazar, sonraki sayfada kaldırır', async () => {
    await harness.navigateByUrl('/blog/kepez-lastik-tamiri');
    expect(document.title).toBe('Kepez Lastik Tamiri | Çivi Batan Lastik Tamir Olur mu?');
    expect(attr('link[rel="canonical"]', 'href')).toBe('https://canotolastikci.com/blog/kepez-lastik-tamiri');
    expect(document.getElementById('schema-blog-post')?.textContent).toContain('BlogPosting');
    await harness.navigateByUrl('/iletisim');
    expect(document.getElementById('schema-blog-post')).toBeNull();
  });

  for (const url of ['/olmayan-sayfa', '/lastikler/olmayan-marka', '/blog/olmayan-yazi']) {
    it(`${url}: adres değişmeden 404 içeriği, noindex, canonical yok`, async () => {
      await harness.navigateByUrl('/iletisim');
      await harness.navigateByUrl(url);
      expect(harness.routeNativeElement?.textContent).toContain('Aradığınız sayfa bulunamadı');
      expect(attr('meta[name="robots"]')).toBe('noindex, follow');
      expect(attr('link[rel="canonical"]', 'href')).toBeNull();
      expect(attr('meta[property="og:url"]')).toBeNull();
    });
  }

  it('eski ana sayfa adresi "/" olur', async () => {
    await harness.navigateByUrl('/anasayfa');
    expect(attr('link[rel="canonical"]', 'href')).toBe('https://canotolastikci.com/');
  });
});
