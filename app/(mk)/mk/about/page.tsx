import AboutView from '@/components/pages/AboutView';
import { buildMetadata } from '@/lib/seo';

const locale = 'mk' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/about',
  title: 'За company.nexa.mk — водичот на Nexa за фирми',
  description: 'За company.nexa.mk и операторот НЕКСА АМД ДООЕЛ Скопје: водичот на Nexa за фирмите во Северна Македонија, од основање до даноци, усогласеност и регулатива.',
});

export default function Page() {
  return <AboutView locale={locale} />;
}
