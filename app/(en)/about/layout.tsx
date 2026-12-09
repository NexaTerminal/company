import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About company.nexa.mk — Nexa Guides for Companies',
  description:
    'About company.nexa.mk and its operator NEKSA AMD DOOEL: the Nexa guide for companies in North Macedonia, from founding to compliance, tax and regulation.',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
