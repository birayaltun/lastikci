import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogPostSummary } from '../../shared/blog/blog.index';
import { SITE } from '../../shared/site.data';

/** Blog yazısındaki iletişim kartı (yan sütun, yazı ortası, yazı sonu). Metin yazının hizmetinden gelir. */
@Component({
  selector: 'app-contact-card-component',
  imports: [RouterLink],
  templateUrl: './contact-card-component.html',
  styleUrl: './contact-card-component.css',
})
export class ContactCardComponent {
  readonly post = input.required<BlogPostSummary>();
  readonly site = SITE;

  /** WhatsApp, bölge ve hizmet yazılı hazır mesajla açılır */
  readonly whatsappHref = computed(() => {
    const { area, service } = this.post();
    const message = `Merhaba, ${area.name} bölgesinden yazıyorum. ${service.title} hakkında bilgi almak istiyorum.`;
    return `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`;
  });
}
