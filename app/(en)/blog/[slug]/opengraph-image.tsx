import { articleOgImage, OG_SIZE } from '@/lib/ogImage';
import { getAllArticleSlugs } from '@/lib/blogData';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Company · Nexa';

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  return articleOgImage(params.slug, 'en');
}
