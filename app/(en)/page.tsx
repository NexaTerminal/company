import HomeView from '@/components/pages/HomeView';
import { getDictionary } from '@/lib/dictionary';
import { buildMetadata } from '@/lib/seo';

const locale = 'en' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/',
  title: 'Legal Guides for Companies in North Macedonia (2026)',
  description:
    'Free guides for companies in North Macedonia: founding a DOO, company changes, corporate decisions, tax and VAT, compliance, GDPR and regulation.',
  keywords: [
    'company law North Macedonia', 'business guides Macedonia', 'company compliance Macedonia',
    'company registration North Macedonia', 'company changes Macedonia', 'corporate tax Macedonia',
    'VAT North Macedonia', 'GDPR Macedonia', 'DOO DOOEL', 'Central Registry',
  ],
});

export default function Page() {
  return <HomeView locale={locale} />;
}
