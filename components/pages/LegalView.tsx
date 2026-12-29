import PortalHeader from '@/components/PortalHeader';
import PortalFooter from '@/components/PortalFooter';
import type { Locale } from '@/lib/i18n';

export type LegalCopy = {
  title: string;
  lastUpdated: string;
  sections: { h: string; body: string[] }[];
};

/** Privacy policy and terms of use: server-rendered in the language of the URL. */
export default function LegalView({
  locale,
  copy,
  updated,
}: {
  locale: Locale;
  copy: Record<Locale, LegalCopy>;
  updated: string;
}) {
  const t = copy[locale];
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <PortalHeader locale={locale} />
      <main id="main" className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{t.title}</h1>
          <p className="text-sm text-gray-500 mb-10">
            {t.lastUpdated}: {updated}
          </p>
          {t.sections.map((s, i) => (
            <section key={i} className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-3">{s.h}</h2>
              {s.body.map((p, j) => (
                <p key={j} className="text-gray-700 leading-relaxed mb-3">{p}</p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <PortalFooter locale={locale} />
    </div>
  );
}
