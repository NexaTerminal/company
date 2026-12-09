import { ImageResponse } from 'next/server';
import { getArticleBySlug, getArticleCategory } from '@/lib/blogData';
import type { Locale } from '@/lib/i18n';

export const OG_SIZE = { width: 1200, height: 630 };

/** Inter (with Cyrillic) from Google Fonts, subset to the characters we draw. Null if offline. */
async function loadFont(text: string, weight: 600 | 800): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** Share image for an article: category, title, site — in the brand colours. */
export async function articleOgImage(slug: string, locale: Locale) {
  const article = getArticleBySlug(slug, locale);
  const title = article?.title ?? 'Company · Nexa';
  const category = (article && getArticleCategory(article, locale)?.name) ?? '';
  const site = 'company.nexa.mk';
  const tagline = locale === 'mk' ? 'Водичи за фирми во Северна Македонија' : 'Business guides for North Macedonia';
  const titleSize = title.length > 70 ? 54 : title.length > 45 ? 62 : 70;

  const [bold, semi] = await Promise.all([
    loadFont(title, 800),
    loadFont(`${category}${site}${tagline}Nexa·`, 600),
  ]);
  const fonts = [
    ...(bold ? [{ name: 'Inter', data: bold, weight: 800 as const, style: 'normal' as const }] : []),
    ...(semi ? [{ name: 'Inter', data: semi, weight: 600 as const, style: 'normal' as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: '64px 72px', fontFamily: 'Inter',
          background: 'linear-gradient(135deg, #0B1F5C 0%, #1E4DB7 60%, #2BB3C0 100%)', color: 'white',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {category && (
            <div style={{ display: 'flex', padding: '10px 22px', borderRadius: 999, background: 'rgba(255,255,255,0.16)', fontSize: 28, fontWeight: 600 }}>
              {category}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1, maxWidth: 1040 }}>
          {title}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>
          <div style={{ display: 'flex' }}>{tagline}</div>
          <div style={{ display: 'flex' }}>{site} · Nexa</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
