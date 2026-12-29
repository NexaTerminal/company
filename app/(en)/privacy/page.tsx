import LegalView from '@/components/pages/LegalView';
import { copy, LAST_UPDATED } from '@/content/legal/privacy';
import { buildMetadata } from '@/lib/seo';

const locale = 'en' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/privacy',
  title: 'Privacy Policy · Company.Nexa.mk',
  description: 'Privacy policy for company.nexa.mk: what data we collect through forms and analytics, why, who receives it, how long we keep it and how to use your rights.',
});

export default function Page() {
  return <LegalView locale={locale} copy={copy} updated={LAST_UPDATED} />;
}
