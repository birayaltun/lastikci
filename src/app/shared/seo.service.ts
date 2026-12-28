import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot } from '@angular/router';
import type { RouteSeo } from '../app.routes';
import type { BlogPostPage } from './blog/blog.loader';
import { SITE } from './site.data';
import { findTyreBrand } from './tyre.data';

/**
 * title, description, robots, canonical ve Open Graph / Twitter etiketlerini aktif rotanın
 * `data.seo` bilgisine göre yazar (app.ts her gezinmede çağırır). Prerender sırasında da
 * çalışır, sonuç her sayfanın HTML dosyasına gömülür.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(snapshot: ActivatedRouteSnapshot, url: string): void {
    const seo = this.resolve(snapshot);
    const title = seo.title ?? SITE.seo.title;
    const description = seo.description ?? SITE.seo.description;
    const robots = seo.robots ?? 'index, follow';
    const { image, imageWidth, imageHeight } = seo.image ? seo : SITE.seo;
    const imageUrl = SITE.origin + image;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: robots });

    this.meta.updateTag({ property: 'og:type', content: seo.blogPost ? 'article' : 'website' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'og:image:alt', content: title });
    // Yanlış boyut görselin hatalı kırpılmasına yol açar: bilinmiyorsa etiket yazılmaz.
    this.setOrRemove('og:image:width', imageWidth);
    this.setOrRemove('og:image:height', imageHeight);

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:image:alt', content: title });

    // Yazının yapısal verisi (BlogPosting, BreadcrumbList, FAQPage); başka sayfaya geçince kaldırılır.
    const post = snapshot.data['post'] as BlogPostPage | undefined;
    if (post) {
      this.setJsonLd('schema-blog-post', post.jsonLd);
    } else {
      this.removeJsonLd('schema-blog-post');
    }

    // noindex sayfanın asıl adresi olmaz: 404 bilinmeyen her adreste gösterilir.
    if (robots.includes('noindex')) {
      this.meta.removeTag('property="og:url"');
      this.setCanonical(null);
    } else {
      const canonical = SITE.origin + (url.split(/[?#]/)[0] || '/');
      this.meta.updateTag({ property: 'og:url', content: canonical });
      this.setCanonical(canonical);
    }
  }

  private resolve(snapshot: ActivatedRouteSnapshot): RouteSeo {
    const seo = (snapshot.data['seo'] as RouteSeo | undefined) ?? {};
    if (seo.blogPost) {
      const post = (snapshot.data['post'] as BlogPostPage | undefined)?.post;
      if (!post) return { robots: 'noindex, follow' };
      return {
        blogPost: true,
        title: post.seoTitle,
        description: post.seoDescription,
        image: post.ogImage,
        imageWidth: 1200,
        imageHeight: 630,
      };
    }
    if (!seo.tyreBrand) return seo;

    const brand = findTyreBrand(snapshot.paramMap.get('categoryName'));
    if (!brand) return { robots: 'noindex, follow' };
    return {
      title: brand.seoTitle,
      description: brand.seoDescription,
      image: brand.ogImage,
      imageWidth: 1200,
      imageHeight: 630,
    };
  }

  private setOrRemove(property: string, value: number | undefined): void {
    if (value === undefined) {
      this.meta.removeTag(`property="${property}"`);
    } else {
      this.meta.updateTag({ property, content: String(value) });
    }
  }

  private setCanonical(url: string | null): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (url === null) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /** Sayfaya bir JSON-LD <script> ekler; aynı id ile çağrılırsa öncekini değiştirir */
  setJsonLd(id: string, data: unknown): void {
    this.removeJsonLd(id);
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(data);
    this.document.head.appendChild(script);
  }

  removeJsonLd(id: string): void {
    this.document.getElementById(id)?.remove();
  }
}
