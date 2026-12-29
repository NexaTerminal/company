import LegalView from '@/components/pages/LegalView';
import { copy, LAST_UPDATED } from '@/content/legal/privacy';
import { buildMetadata } from '@/lib/seo';

const locale = 'mk' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/privacy',
  title: 'Политика за приватност · Company.Nexa.mk',
  description: 'Политика за приватност на company.nexa.mk: кои податоци ги собираме преку форми и аналитика, зошто, кој ги добива, колку се чуваат и кои се Вашите права.',
});

export default function Page() {
  return <LegalView locale={locale} copy={copy} updated={LAST_UPDATED} />;
}
