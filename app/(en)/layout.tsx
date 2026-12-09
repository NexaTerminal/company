import type { Metadata } from 'next';
import RootShell, { rootMetadata } from '@/components/RootShell';

export const metadata: Metadata = rootMetadata;

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
