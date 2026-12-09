import { ArrowUpRight, Wrench } from 'lucide-react';
import { nexaUrl, type ArticleTools } from '@/lib/nexaTools';

/**
 * "Направете го сами" — the do-it-yourself next step inside a Macedonian
 * article, linking to the free tool on nexa.mk that does the task just
 * described. Styled as part of the article, not as an ad.
 */
export function NexaToolBox({ tools, slug }: { tools: ArticleTools; slug: string }) {
  const { primary, more } = tools;
  return (
    <aside className="my-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6" aria-label="Направете го сами">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#1E4DB7]">
        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
        Направете го сами · бесплатно
      </p>
      <p className="mt-2 text-lg font-bold leading-snug text-gray-900">{primary.title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-gray-600 sm:text-base">{primary.text}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={nexaUrl(primary.path, slug, 'article_box')}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E4DB7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
        >
          Отворете ја алатката
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <span className="text-xs text-gray-500">на nexa.mk · без картичка</span>
      </div>
      {more.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-slate-200 pt-4 text-sm">
          {more.map((t) => (
            <li key={t.path}>
              <a href={nexaUrl(t.path, slug, 'article_box_more')} className="text-[#1E4DB7] hover:underline">
                {t.label} →
              </a>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

/** Compact sidebar card (desktop) with the article's primary tool. */
export function NexaToolSidebar({ tools, slug }: { tools: ArticleTools; slug: string }) {
  const { primary } = tools;
  return (
    <div className="hidden lg:block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#1E4DB7]">Бесплатна алатка</p>
      <p className="mt-2 font-bold leading-snug text-gray-900">{primary.label}</p>
      <a
        href={nexaUrl(primary.path, slug, 'sidebar')}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4DB7] hover:underline"
      >
        Отворете на nexa.mk
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
