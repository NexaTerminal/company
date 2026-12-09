import type { Metadata } from 'next';
import CategoryView from '@/components/pages/CategoryView';
import { getAllCategorySlugs, getCategoryBySlug } from '@/lib/categories';
import { buildMetadata } from '@/lib/seo';
import { getArticlesByCategory } from '@/lib/blogData';

const locale = 'en' as const;

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCategoryBySlug(params.slug, locale);
  if (!c) return {};
  const meta = buildMetadata({
    locale,
    basePath: `/category/${c.slug}`,
    title: `${c.name} in North Macedonia (Macedonia) | Nexa`,
    description: c.description,
  });
  // Empty category = thin page: keep it out of the index until it has articles.
  if (getArticlesByCategory(c.slug, locale).length === 0) meta.robots = { index: false, follow: true };
  return meta;
}

export default function Page({ params }: { params: { slug: string } }) {
  return <CategoryView locale={locale} slug={params.slug} />;
}
