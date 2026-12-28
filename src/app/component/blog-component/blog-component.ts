import { Component, computed, signal } from '@angular/core';
import { BLOG_AREAS, BLOG_POSTS } from '../../shared/blog/blog.index';
import { AreaPickerComponent } from '../area-picker-component/area-picker-component';
import { BlogCardComponent } from '../blog-card-component/blog-card-component';
import { CtaComponent } from '../cta-component/cta-component';

/** Blog listesi (/blog). Tüm kartlar prerender HTML'inde bulunur; bölge düğmeleri yalnızca tarayıcıda süzer. */
@Component({
  selector: 'app-blog-component',
  imports: [AreaPickerComponent, BlogCardComponent, CtaComponent],
  templateUrl: './blog-component.html',
  styleUrl: './blog-component.css',
})
export class BlogComponent {
  readonly areas = BLOG_AREAS;
  /** Seçili bölge; null = tümü */
  readonly area = signal<string | null>(null);
  readonly posts = computed(() => BLOG_POSTS.filter((post) => !this.area() || post.area.slug === this.area()));
}
