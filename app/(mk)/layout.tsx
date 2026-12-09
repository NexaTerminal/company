import type { Metadata } from 'next';
import RootShell, { rootMetadata } from '@/components/RootShell';

export const metadata: Metadata = {
  ...rootMetadata,
  openGraph: { ...rootMetadata.openGraph, locale: 'mk_MK', alternateLocale: ['en_US'] },
};

export default function MkRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="mk">{children}</RootShell>;
}
