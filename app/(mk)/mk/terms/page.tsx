import LegalView from '@/components/pages/LegalView';
import { copy, LAST_UPDATED } from '@/content/legal/terms';
import { buildMetadata } from '@/lib/seo';

const locale = 'mk' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/terms',
  title: 'Услови за користење · Company.Nexa.mk',
  description: 'Услови за користење на company.nexa.mk, водичот за фирми: општи информации, а не правен совет, и како барањата стигнуваат до независни експерти.',
});

export default function Page() {
  return <LegalView locale={locale} copy={copy} updated={LAST_UPDATED} />;
}
