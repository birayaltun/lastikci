import { NgTemplateOutlet, ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';
import { formatDate } from '../../shared/blog/blog.index';
import type { BlogPostPage } from '../../shared/blog/blog.loader';
import { RichTextPipe } from '../../shared/blog/rich-text.pipe';
import { SITE } from '../../shared/site.data';
import { AreaPickerComponent } from '../area-picker-component/area-picker-component';
import { BlogCardComponent } from '../blog-card-component/blog-card-component';
import { ContactCardComponent } from '../contact-card-component/contact-card-component';
import { CtaComponent } from '../cta-component/cta-component';

/** Blog yazısı (/blog/:slug). Yazı rotanın çözümleyicisinden gelir (`data.post`, app.routes.ts). */
@Component({
  selector: 'app-blog-post-component',
  imports: [NgTemplateOutlet, RouterLink, RichTextPipe, AreaPickerComponent, BlogCardComponent, ContactCardComponent, CtaComponent],
  templateUrl: './blog-post-component.html',
  styleUrl: './blog-post-component.css',
})
export class BlogPostComponent {
  readonly site = SITE;
  readonly formatDate = formatDate;

  // Yazıdan yazıya geçişte bileşen yeniden kullanılır; kayıt bu yüzden sinyal olarak izlenir.
  readonly page = toSignal(
    inject(ActivatedRoute).data.pipe(map((data) => data['post'] as BlogPostPage | undefined)),
  );

  constructor() {
    // Router, #bölüm kaydırmasında CSS scroll-margin'i hesaba katmaz: başlık sabit header'ın altında kalmasın.
    inject(ViewportScroller).setOffset([0, 120]);
  }
}
