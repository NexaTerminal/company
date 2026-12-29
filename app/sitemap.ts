import type { MetadataRoute } from 'next';
import { canonicalUrl, LOCALE_LIST } from '@/lib/i18n';
import { getAllArticles, getAllArticleSlugs, getArticleBySlug, getArticlesByCategory, type BlogArticle } from '@/lib/blogData';
import { getAllCategorySlugs } from '@/lib/categories';

// Portal routes exist in every locale (EN at "/", MK at "/mk").
// hreflang alternates are emitted per-page via the Metadata API (alternates.languages).

// High-value commercial articles (P1 keywords) crawled/indexed first.
const PRIORITY_SLUGS = new Set([
  'register-company-north-macedonia',
  'company-legal-forms-north-macedonia',
  'how-to-register-company-north-macedonia',
  'register-company-as-foreigner',
  'company-taxes-north-macedonia',
  'vat-north-macedonia',
  'change-company-manager-north-macedonia',
  'transfer-sale-company-share-north-macedonia',
  'company-liquidation-north-macedonia',
]);

// lastmod must be a real change date. Google ignores it for the whole site when
// it doesn't match reality (e.g. "now" on every build). Update these by hand.
const STATIC_LASTMOD: Record<string, string> = {
  '/about': '2026-12-29',
  '/privacy': '2026-12-29',
  '/terms': '2026-12-29',
};

const changedOn = (a: BlogArticle) => a.updatedDate ?? a.publishedDate;

/** Date of the most recently changed article in a list. */
const newest = (articles: BlogArticle[]) => articles.map(changedOn).sort().pop();

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALE_LIST) {
    const add = (
      path: string,
      lastModified: string | undefined,
      changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
      priority: number,
    ) => entries.push({
      url: canonicalUrl(locale, path),
      ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
      changeFrequency,
      priority,
    });

    add('/', newest(getAllArticles(locale)), 'weekly', 1.0);

    // Empty categories are noindex, so they stay out of the sitemap.
    for (const slug of getAllCategorySlugs()) {
      const articles = getArticlesByCategory(slug, locale);
      if (articles.length > 0) add(`/category/${slug}`, newest(articles), 'weekly', 0.8);
    }

    for (const slug of getAllArticleSlugs()) {
      const article = getArticleBySlug(slug, locale);
      if (article) add(`/blog/${slug}`, changedOn(article), 'monthly', PRIORITY_SLUGS.has(slug) ? 0.9 : 0.7);
    }

    add('/contact', undefined, 'yearly', 0.6);
    for (const [path, date] of Object.entries(STATIC_LASTMOD)) add(path, date, 'yearly', 0.3);
  }

  return entries;
}
