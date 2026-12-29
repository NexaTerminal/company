import LegalView from '@/components/pages/LegalView';
import { copy, LAST_UPDATED } from '@/content/legal/terms';
import { buildMetadata } from '@/lib/seo';

const locale = 'en' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/terms',
  title: 'Terms of Use · Company.Nexa.mk',
  description: 'Terms of use for company.nexa.mk, the guide for companies in North Macedonia: general information, not legal advice, and how requests reach independent experts.',
});

export default function Page() {
  return <LegalView locale={locale} copy={copy} updated={LAST_UPDATED} />;
}
