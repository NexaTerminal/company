import HomeView from '@/components/pages/HomeView';
import { getDictionary } from '@/lib/dictionary';
import { buildMetadata } from '@/lib/seo';

const locale = 'en' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/',
  title: 'Company Registration in North Macedonia — Free Guides 2026',
  description:
    'Free guides to register and run a company in North Macedonia: DOO/DOOEL setup, costs, changes, taxes, VAT, compliance and GDPR — in English and Macedonian.',
  keywords: [
    'company registration Macedonia', 'company registration North Macedonia', 'register a company Macedonia',
    'company formation Macedonia', 'open a company in Macedonia', 'start a business Macedonia',
    'LLC registration Macedonia', 'DOO registration', 'company registration Skopje', 'Central Registry',
  ],
});

export default function Page() {
  return <HomeView locale={locale} />;
}
