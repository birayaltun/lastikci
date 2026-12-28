import { Component, computed, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG_AREAS, BLOG_POSTS, BLOG_SERVICES } from '../../shared/blog/blog.index';

/**
 * Hizmet + bölge seçici: hizmet düğmesi bölge bağlantılarını değiştirir, bölge o hizmetin yazısını açar.
 * Tüm hizmetlerin bağlantıları HTML'de bulunur (seçili olmayanlar gizli), arama motoru hepsine ulaşır.
 */
@Component({
  selector: 'app-area-picker-component',
  imports: [RouterLink],
  templateUrl: './area-picker-component.html',
  styleUrl: './area-picker-component.css',
})
export class AreaPickerComponent {
  /** Açılışta seçili hizmet */
  readonly service = input<string>(BLOG_SERVICES[0].slug);
  /** Açık olan yazı; listede "buradasınız" olarak işaretlenir */
  readonly currentPost = input<string>();

  /** Kullanıcının seçimi; başka yazıya geçilince o yazının hizmetine döner */
  readonly selected = linkedSignal(() => this.service());
  readonly selectedTitle = computed(() => BLOG_SERVICES.find((s) => s.slug === this.selected())?.title ?? '');

  readonly panels = BLOG_SERVICES.map((service) => ({
    service,
    links: BLOG_AREAS.flatMap((area) => {
      const post = BLOG_POSTS.find((candidate) => candidate.area === area && candidate.service === service);
      return post ? [{ slug: post.slug, name: area.name }] : [];
    }),
  }));
}
