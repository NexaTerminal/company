// Live SEO/GEO checks for the admin article editor. Rules follow content/blog-plan.md
// ("House rules"): meta title 50–60, description 150–160, direct answer first,
// question headings, FAQ, internal links, both languages, never claim lawyer review.

export type SeoCheck = { level: 'error' | 'warn' | 'ok'; msg: string };

export interface SeoFields {
  title: string;
  introduction: string;
  sections: { heading: string; paragraphs: string[] }[];
  conclusion: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  faq: { question: string; answer: string }[];
}

const strip = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const words = (text: string) => (text ? text.split(' ').filter(Boolean).length : 0);

export function runSeoChecks(f: SeoFields, opts: { otherLocaleEmpty: boolean; relatedCount: number }): SeoCheck[] {
  const out: SeoCheck[] = [];
  const add = (level: SeoCheck['level'], msg: string) => out.push({ level, msg });

  // Meta title
  const mt = f.metaTitle.trim();
  if (!mt) add('warn', 'No SEO meta title — Google will use the long article title and cut it off.');
  else if (mt.length < 45) add('warn', `Meta title is short (${mt.length}). Aim for 50–60 characters.`);
  else if (mt.length > 60) add('warn', `Meta title is ${mt.length} characters — Google cuts it after ~60.`);
  else add('ok', `Meta title length ${mt.length}.`);

  // Meta description
  const md = f.metaDescription.trim();
  if (!md) add('error', 'Meta description is missing.');
  else if (md.length < 140) add('warn', `Meta description is short (${md.length}). Aim for 150–160 characters.`);
  else if (md.length > 160) add('warn', `Meta description is ${md.length} characters — Google cuts it after ~160.`);
  else add('ok', `Meta description length ${md.length}.`);

  // Primary keyword in the title
  const kws = f.keywords.split(',').map((k) => k.trim()).filter(Boolean);
  if (kws.length < 3) add('warn', 'Add at least 3 keywords (the first one is the main search phrase).');
  else {
    const main = kws[0].toLowerCase();
    const inTitle = (mt || f.title).toLowerCase();
    const mainWords = main.split(' ').filter((w) => w.length > 3);
    const hit = mainWords.filter((w) => inTitle.includes(w)).length;
    if (mainWords.length && hit / mainWords.length < 0.5) add('warn', `The main keyword "${kws[0]}" is not in the title.`);
  }

  // Direct answer first (AI engines quote the first clear sentence)
  const introWords = words(strip(f.introduction));
  if (introWords < 35) add('warn', 'Introduction is thin. Start with a 2–3 sentence direct answer that includes the key number.');
  if (!/\d/.test(strip(f.introduction))) add('warn', 'Introduction has no number (amount, %, days, article). Concrete figures get quoted.');

  // Structure and length
  if (f.sections.length < 3) add('warn', `Only ${f.sections.length} section(s). Aim for 4–6, each heading a question people search.`);
  const questionHeadings = f.sections.filter((s) => /\?\s*$/.test(s.heading.trim())).length;
  if (f.sections.length >= 3 && questionHeadings === 0) add('warn', 'No section heading is phrased as a question.');
  const body = [f.introduction, ...f.sections.flatMap((s) => s.paragraphs), f.conclusion].map(strip).join(' ');
  const bodyWords = words(body);
  if (bodyWords < 800) add('warn', `Body is ${bodyWords} words. Guides that rank here are usually 1,000+.`);
  else add('ok', `Body ${bodyWords} words.`);

  // FAQ
  const faq = f.faq.filter((q) => q.question.trim() && q.answer.trim());
  if (faq.length < 3) add('warn', `${faq.length} FAQ item(s). Add 4–6 real search questions with short answers.`);

  // Links
  const html = [f.introduction, ...f.sections.flatMap((s) => s.paragraphs), f.conclusion].join(' ');
  const internal = (html.match(/href="\/(mk\/)?blog\//g) || []).length;
  if (internal < 2) add('warn', `${internal} link(s) to other articles in the text. Link 2–3 related guides.`);
  if (opts.relatedCount < 2) add('warn', 'Pick at least 2 related articles.');

  // Both languages
  if (opts.otherLocaleEmpty) add('warn', 'The other language version is empty — publish EN and MK together.');

  // Compliance: Nexa is not a law firm
  const all = `${f.title} ${body} ${faq.map((q) => `${q.question} ${q.answer}`).join(' ')}`.toLowerCase();
  if (/reviewed by (a )?(licensed )?(lawyer|attorney|professional)|checked by a lawyer|прегледано од (адвокат|лиценцирани)|проверено од адвокат/.test(all)) {
    add('error', 'Remove any "reviewed/checked by a lawyer" claim — Nexa is not a law firm.');
  }
  return out;
}
