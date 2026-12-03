import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { canonicalUrl } from '@/lib/i18n';

/** Macedonian-only tool pages: no English alternate. */
export function toolMetadata(basePath: string, title: string, description: string, extra: Partial<Metadata> = {}): Metadata {
  const m = buildMetadata({ locale: 'mk', basePath, title, description });
  const url = canonicalUrl('mk', basePath);
  return { ...m, alternates: { canonical: url, languages: { mk: url } }, ...extra };
}
