import { Component, ElementRef, OnDestroy, OnInit, ViewChild, afterNextRender } from '@angular/core';
import { SITE } from '../../shared/site.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { CtaComponent } from '../cta-component/cta-component';
import { FaqComponent } from '../faq-component/faq-component';
import { SeoService } from '../../shared/seo.service';
import { buildFaqSchema } from '../../shared/faq.schema';

const FAQ_ID = 'schema-faq';

@Component({
  selector: 'app-mainmenu-component',
  standalone: true,
  imports: [RevealDirective, CtaComponent, FaqComponent],
  templateUrl: './mainmenu-component.html',
  styleUrls: ['./mainmenu-component.css'],
})
export class MainmenuComponent implements OnInit, OnDestroy {
  @ViewChild('bgVideo') bgVideo?: ElementRef<HTMLVideoElement>;

  readonly site = SITE;

  constructor(private readonly seo: SeoService) {
    // Yalnızca tarayıcıda çalışır; prerender sırasında video oynatılmaz.
    afterNextRender(() => this.playBgVideo());
  }

  ngOnInit(): void {
    this.seo.setJsonLd(FAQ_ID, buildFaqSchema(SITE.faq));
  }

  ngOnDestroy(): void {
    this.seo.removeJsonLd(FAQ_ID);
  }

  /** Görseli yüklenemeyen hizmetler — ikonlu marka paneline düşer */
  failedImages = new Set<string>();

  onServiceImageError(slug: string): void {
    this.failedImages = new Set(this.failedImages).add(slug);
  }

  /** Hero fotoğrafı yüklenemezse koyu degrade zemin tek başına kalır */
  heroPhotoFailed = false;

  onHeroPhotoError(): void {
    this.heroPhotoFailed = true;
  }

  /** 1 → "01" */
  pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  readonly reasons = [
    {
      icon: 'fa-solid fa-bolt',
      title: 'Hızlı Hizmet',
      text: 'Kısa bekleme, pratik işlem. Zamanınıza değer veriyoruz.',
    },
    {
      icon: 'fa-solid fa-user-gear',
      title: 'Profesyonel Çalışma',
      text: 'İşin başında alanında deneyimli usta, doğru ve güvenli müdahale.',
    },
    {
      icon: 'fa-solid fa-shield-halved',
      title: 'Güvenilir Servis',
      text: 'Şeffaf bilgilendirme, sürpriz ücret yok. Kararı birlikte veririz.',
    },
    {
      icon: 'fa-solid fa-location-dot',
      title: "Çanakkale'de Yerinde",
      text: 'Barbaros Sanayi Sitesi’ndeki servisimizde ve yolda yanınızdayız.',
    },
    {
      icon: 'fa-solid fa-headset',
      title: 'Yol Yardım',
      text: 'Lastiğiniz yolda patladıysa tek telefon yeterli.',
    },
  ];

  private playBgVideo(): void {
    const vid = this.bgVideo?.nativeElement;
    if (!vid) return;

    vid.muted = true;

    const tryPlay = () => vid.play().catch(() => {});

    if (vid.readyState >= 2) {
      tryPlay();
    } else {
      vid.addEventListener('loadeddata', tryPlay, { once: true });
    }
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
