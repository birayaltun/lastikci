import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderComponent } from './component/header-component/header-component';
import { FooterComponent } from './component/footer-component/footer-component';
import { buildLocalBusinessSchema, buildWebSiteSchema } from './shared/local-business.schema';
import { SeoService } from './shared/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  constructor() {
    // Site ve işletme bilgisi her sayfada bulunur; içerik site.data.ts'ten gelir.
    this.seo.setJsonLd('schema-website', buildWebSiteSchema());
    this.seo.setJsonLd('schema-local-business', buildLocalBusinessSchema());

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => this.seo.apply(this.deepestSnapshot(), e.urlAfterRedirects));
  }

  private deepestSnapshot(): ActivatedRouteSnapshot {
    let snapshot = this.router.routerState.snapshot.root;
    while (snapshot.firstChild) {
      snapshot = snapshot.firstChild;
    }
    return snapshot;
  }
}
