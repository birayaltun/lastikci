import { SITE } from '../site.data';
import { BLOG_POSTS, BlogPostSummary } from './blog.index';
import { BlogContent, allTexts } from './blog.types';
import { plainText } from './rich-text.pipe';

export interface BlogPostPage {
  readonly post: BlogPostSummary;
  readonly content: BlogContent;
  /** Dakika; Türkçe okuma hızı ~180 kelime/dk */
  readonly readingMinutes: number;
  /** Aynı bölgenin diğer hizmet yazılarından üçü */
  readonly related: readonly BlogPostSummary[];
  /** Ortadaki iletişim kartı kaçıncı bölümden sonra gelir */
  readonly contactAfter: number;
  readonly jsonLd: unknown;
}

/** Bölge → yazı gövdeleri. Her bölge ayrı pakettir, yalnızca yazısı açılınca iner. */
const CONTENT: Record<string, () => Promise<Record<string, BlogContent>>> = {
  guzelyali: () => import('./posts/guzelyali').then((m) => m.GUZELYALI),
  kepez: () => import('./posts/kepez').then((m) => m.KEPEZ),
  dardanos: () => import('./posts/dardanos').then((m) => m.DARDANOS),
  barbaros: () => import('./posts/barbaros').then((m) => m.BARBAROS),
  cevatpasa: () => import('./posts/cevatpasa').then((m) => m.CEVATPASA),
  esenler: () => import('./posts/esenler').then((m) => m.ESENLER),
  ismetpasa: () => import('./posts/ismetpasa').then((m) => m.ISMETPASA),
  kemalpasa: () => import('./posts/kemalpasa').then((m) => m.KEMALPASA),
  fevzipasa: () => import('./posts/fevzipasa').then((m) => m.FEVZIPASA),
  'namik-kemal': () => import('./posts/namik-kemal').then((m) => m.NAMIK_KEMAL),
};

export const wordCount = (content: BlogContent): number =>
  allTexts(content).map(plainText).join(' ').split(/\s+/).filter(Boolean).length;

export async function loadBlogPost(slug: string | null | undefined): Promise<BlogPostPage | undefined> {
  const post = BLOG_POSTS.find((candidate) => candidate.slug === slug);
  if (!post) return undefined;
  const content = (await CONTENT[post.area.slug]?.())?.[post.service.slug];
  if (!content) return undefined;

  // Listede kendisinden sonra gelen üç yazı: bağlantılar hep aynı yazılara yığılmaz.
  const siblings = BLOG_POSTS.filter((candidate) => candidate.area === post.area);
  const index = siblings.indexOf(post);
  const related = [...siblings.slice(index + 1), ...siblings.slice(0, index)].slice(0, 3);

  return {
    post,
    content,
    readingMinutes: Math.max(1, Math.round(wordCount(content) / 180)),
    related,
    contactAfter: Math.floor(content.sections.length / 2),
    jsonLd: buildJsonLd(post, content),
  };
}

function buildJsonLd(post: BlogPostSummary, content: BlogContent) {
  const url = `${SITE.origin}/blog/${post.slug}`;
  const business = { '@type': 'Organization', '@id': `${SITE.origin}/#business`, name: SITE.name, url: `${SITE.origin}/` };
  const crumb = (position: number, name: string, item: string) => ({ '@type': 'ListItem', position, name, item });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.seoDescription,
        image: SITE.origin + post.ogImage,
        datePublished: post.publishedAt,
        inLanguage: 'tr-TR',
        mainEntityOfPage: url,
        wordCount: wordCount(content),
        author: business,
        publisher: business,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          crumb(1, 'Anasayfa', `${SITE.origin}/`),
          crumb(2, 'Blog', `${SITE.origin}/blog`),
          crumb(3, post.title, url),
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: plainText(a) },
        })),
      },
    ],
  };
}
