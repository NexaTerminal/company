import HomeView from '@/components/pages/HomeView';
import { getDictionary } from '@/lib/dictionary';
import { buildMetadata } from '@/lib/seo';

const locale = 'mk' as const;

export const metadata = buildMetadata({
  locale,
  basePath: '/',
  title: 'Правни водичи за фирми во Северна Македонија (2026)',
  description:
    'Бесплатни водичи за фирми во Северна Македонија: основање ДОО, промени во фирма, корпоративни одлуки, даноци и ДДВ, усогласеност, ГДПР и регулатива.',
  keywords: [
    'водичи за фирми', 'право за фирми Македонија', 'обврски на фирма', 'усогласеност на фирма',
    'регистрација на фирма Македонија', 'промени во фирма', 'данок на добивка', 'ДДВ',
    'заштита на лични податоци фирма', 'Централен регистар',
  ],
});

export default function Page() {
  return <HomeView locale={locale} />;
}
