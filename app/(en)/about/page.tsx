import AboutView from '@/components/pages/AboutView';
import { buildMetadata } from '@/lib/seo';

const locale = 'en' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/about',
  title: 'About company.nexa.mk — Nexa Guides for Companies',
  description: 'About company.nexa.mk and its operator NEKSA AMD DOOEL: the Nexa guide for companies in North Macedonia, from founding to compliance, tax and regulation.',
});

export default function Page() {
  return <AboutView locale={locale} />;
}
