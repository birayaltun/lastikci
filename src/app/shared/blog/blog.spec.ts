import { TYRE_BRANDS } from '../tyre.data';
import { BLOG_AREAS, BLOG_POSTS, BLOG_SERVICES } from './blog.index';
import { loadBlogPost, wordCount } from './blog.loader';
import { allTexts } from './blog.types';
import { parseRichText } from './rich-text.pipe';

const SITE_PATHS = new Set([
  '/',
  '/lastikler',
  '/yol-yardim',
  '/iletisim',
  '/blog',
  ...TYRE_BRANDS.map((brand) => `/lastikler/${brand.slug}`),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
]);

describe('blog yazıları', () => {
  it('her bölge ve hizmet için bir yazı vardır', () => {
    const slugs = BLOG_POSTS.map((post) => post.slug);
    const expected = BLOG_AREAS.flatMap((area) => BLOG_SERVICES.map((service) => `${area.slug}-${service.slug}`));
    expect([...slugs].sort()).toEqual(expected.sort());
  });

  it('SEO başlığı ve açıklaması benzersizdir, uzunlukları uygundur', () => {
    expect(new Set(BLOG_POSTS.map((post) => post.seoTitle)).size).toBe(BLOG_POSTS.length);
    expect(new Set(BLOG_POSTS.map((post) => post.seoDescription)).size).toBe(BLOG_POSTS.length);
    for (const post of BLOG_POSTS) {
      expect(post.seoTitle.length).withContext(post.slug).toBeLessThanOrEqual(60);
      expect(post.seoDescription.length).withContext(post.slug).toBeGreaterThanOrEqual(120);
      expect(post.seoDescription.length).withContext(post.slug).toBeLessThanOrEqual(160);
    }
  });

  for (const post of BLOG_POSTS) {
    it(`${post.slug}: içerik dolu, bölüm adresleri benzersiz, bağlantılar geçerli`, async () => {
      const page = await loadBlogPost(post.slug);
      if (!page) return fail('içerik bulunamadı');
      expect(wordCount(page.content)).toBeGreaterThan(450);

      const ids = [...page.content.sections.map((s) => s.id), 'sss', 'summary-title', 'toc-title', 'picker-title'];
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));

      const texts = allTexts(page.content);
      expect(texts.some((text) => text.includes(post.area.name))).toBeTrue();
      const hrefs = texts.flatMap((text) => parseRichText(text).flatMap((s) => (s.href ? [s.href] : [])));
      expect(hrefs.length).toBeGreaterThan(0);
      hrefs.forEach((href) => expect(SITE_PATHS.has(href)).withContext(href).toBeTrue());
      expect(hrefs).not.toContain(`/blog/${post.slug}`);

      for (const block of page.content.sections.flatMap((s) => s.blocks)) {
        if (block.type === 'table') {
          block.rows.forEach((row) => expect(row.length).withContext(block.caption).toBe(block.head.length));
        }
      }
    });
  }
});
