'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localizedHref, stripLocale, type Locale } from '@/lib/i18n';

type Item = { slug: string; name: string };

const TOOLS: { path: string; mk: string; en: string }[] = [
  { path: '/test-biznis', mk: 'Бизнис тест', en: 'Business test' },
  { path: '/procenka-biznis', mk: 'Проценка на бизнис', en: 'Business valuation' },
];

export default function TopicsNav({
  locale,
  categories,
  label,
}: {
  locale: Locale;
  categories: Item[];
  label: string;
}) {
  const pathname = usePathname() || '/';
  const base = stripLocale(pathname);

  return (
    <nav aria-label={label} className="border-t border-slate-100 bg-white/85 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <ul className="flex items-center gap-1 overflow-x-auto whitespace-nowrap py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => {
            const active = base === `/category/${c.slug}`;
            return (
              <li key={c.slug}>
                <Link
                  href={localizedHref(locale, `/category/${c.slug}`)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#1E4DB7] text-white shadow-sm shadow-blue-500/20'
                      : 'text-gray-600 hover:text-[#1E4DB7] hover:bg-blue-50'
                  }`}
                >
                  {c.name}
                </Link>
              </li>
            );
          })}
          {/* Free tools — Macedonian only, so they always link to /mk */}
          <li aria-hidden="true" className="mx-1 h-5 w-px bg-slate-200 shrink-0" />
          {TOOLS.map((tool) => {
            const active = base === tool.path || base.startsWith(`${tool.path}/`);
            return (
              <li key={tool.path}>
                <Link
                  href={`/mk${tool.path}`}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#1E4DB7] text-white shadow-sm shadow-blue-500/20'
                      : 'text-[#1E4DB7] bg-blue-50/70 hover:bg-blue-100'
                  }`}
                >
                  {tool[locale]}
                  {locale !== 'mk' && <span className="text-[10px] font-semibold opacity-70">MK</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
