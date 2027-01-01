# Content & SEO plan: company.nexa.mk

Living document. Add ideas under "Your ideas".
When you ask `/nexa_blogs` "what should we write for company.nexa?", ideas come from here.
After each publish, tick the item and add a row to "Published (log)".

Site: Next.js, content in JSON. English at the root (`content/<category>.json`), Macedonian under `/mk`
(`content/mk/<category>.json`). Every article exists in both languages, same `slug` and `id`.
Free Nexa tool links for Macedonian articles: add the slug to `lib/nexaTools.ts` (MK pages only).

## Positioning (decided 09.12.2026)

company.nexa.mk is **the Nexa site for companies**. samodaprasham.mk is for individuals.
Founding a company is one topic, not the identity. Scope: everything a company in North Macedonia
deals with: founding and legal forms, Central Registry changes, owner/manager decisions and
corporate governance, tax and VAT, accounting and annual accounts, compliance (UBO, AML, licences),
personal data protection, employer duties (from the company's side), contracts and sector regulation.
Reader: owner, manager, office/HR/admin person, accountant, foreign investor.
A topic that concerns a person as a private individual belongs on samodaprasham.mk; link across instead.
New topics with no category yet go under "Corporate & Regulatory" (`other`) until there are 3+ articles,
then get their own category (likely next: "Employer duties", "Contracts").

## Goals (baseline: Search Console, 08.09–07.12.2026)

| Metric | Now (3 months) | Target by 31.03.2027 | Target by 30.09.2027 |
|---|---|---|---|
| Clicks from Google | 96 (~1/day) | 600 (~7/day) | 3,000 (~30/day) |
| Impressions | 5,005 (~110/day now) | 20,000 | 80,000 |
| Average CTR | 1.9% | 4% | 4.5% |
| Articles (per language) | 17 | 35 | 70 |
| External backlinks (not Nexa sites) | 0 | 10 | 40 |

**What the data says**
1. **Snippets don't get clicked.** Average position is ~8, but CTR is 1.9%. VAT article: 662 impressions, 3 clicks. Legal-forms article: 314 impressions, 0 clicks.
2. **Russian and Ukrainian demand with no content.** ~250 impressions for „регистрация компании в македонии“, „открыть компанию в македонии“, „реєстрація фірми в македонії“, at position 20–60. Ukraine is the #3 country by impressions. German (~66, „handelsregister nordmazedonien“) and Polish („rejestracja spółki w macedonii“) show the same.
3. **People look up companies, not only register them.** „macedonia business registry“, „company register search“, „handelsregisterauszug“, „vat number macedonia“ (64).
4. **"What does X mean" queries.** „dooel meaning“, „dooel“, „doo“, „d.o.o. company meaning“, „пдоо“, „удел“, „влог“: ~130 impressions, position 6–7.
5. **Specific Macedonian procedures win.** Share transfer (MK) is at position 3.5 with 7.4% CTR; manager change and liquidation get ~4%. Write "how do I do X" procedures, not broad overviews.
6. **No external backlinks.** All 337 linking pages are Nexa's own sites. Authority is the long-term ceiling.

## Phase 1: technical + CTR (December 2026)

- [x] `<html lang="mk">` server-side on Macedonian pages
- [x] Search pages out of the sitemap; hreflang only where both languages exist
- [x] Remove the `LegalService` schema (Nexa is not a law firm)
- [x] `llms.txt`: remove "reviewed by licensed professionals"
- [x] Empty "Other" category → noindex until it has articles
- [x] New titles and descriptions for the 8 pages with the most impressions
- [x] VAT article: section on the Macedonian VAT number format and how to check it
- [x] IndexNow key + `npm run indexnow` (run after each deploy)
- [ ] Add the site to Bing Webmaster Tools (owner, manual sign-in) — import from Google Search Console
- [ ] Request indexing in Search Console for the 4 "discovered – not indexed" pages

## Refresh existing articles (priority 1)

Same URL and slug; add `updatedDate`. New title/description plus direct answers to the queries below.

- [x] **vat-north-macedonia** (EN): 662 impressions, CTR 0.45%, position 6.2.
  - Queries: „vat number macedonia“ (64), „vat macedonia“, „macedonia vat“, „vat in north macedonia“, „vat calculator“, „vat liable“.
  - Add: VAT number format (MK + 13-digit ЕДБ), how to check a VAT number, threshold, rates table, invoices for foreign clients.
- [ ] **register-company-north-macedonia** (EN): 1,030 impressions, CTR 2.3%, position 5.7.
  - Queries: „macedonia business registry“, „company registration in macedonia“, „company formation macedonia“, „open company in macedonia“ (position 39).
  - Add: a fact box at the top (capital, days, cost range, who can register); more on online registration.
- [ ] **company-legal-forms-north-macedonia** (EN): 314 impressions, 0 clicks, position 4.8.
  - Queries: „dooel meaning“, „dooel“, „doo“, „d.o.o. company meaning“, „pdoo“, „legal form of company“.
  - Add: a one-line definition of each form in the first paragraph, a "DOOEL meaning" heading.
- [ ] **company-taxes-north-macedonia** (EN): 256 impressions, CTR 0.4%.
  - Queries: „north macedonia corporate tax rate“, „current business tax rate“, „how about taxes“.
- [ ] **gdpr-for-businesses-north-macedonia** (EN): 164 impressions, CTR 1.2%.
- [ ] **company-compliance-checklist-north-macedonia** (EN): 121 impressions, position 22.7 — needs depth and internal links.
- [ ] **data-protection-officer-north-macedonia** (EN): „do i need a dpo“ at position 24.
- [ ] **Homepage**: 738 impressions, position 21, mostly the brand mix-up „nexa group skopje“. Make the title clearly about company registration and business guides.

## New articles (backlog)

Format: `- [ ] Topic | main keyword | category | demand evidence | Nexa tool`

### Priority 1: clear demand in Search Console
- [ ] How to look up a company in the Central Register and get a company extract (тековна состојба) | „macedonia company register search“, „handelsregisterauszug nordmazedonien“ | Registration | 27 + 6 + 3 + 60 (DE) impressions | —
- [ ] Glossary: DOOEL, DOO, PDOO, TP, АД, удел, влог, ЕМБС, ЕДБ, тековна состојба, КВС, управител — one short page per term (EN + MK), linked from articles | „dooel meaning“, „пдоо“, „удел“, „влог“ | Other | ~130 impressions, position 6–7 | —
- [ ] Bookkeeping and accounting obligations for companies | „bookkeeping north macedonia“ | Tax | 37 impressions, position 60, no page | —
- [ ] Hiring employees in North Macedonia as a foreign company (contracts, contributions, EOR) | „employer of record in north macedonia“ | Compliance | position 96, no page | Договор за вработување, калкулатор нето плата
- [ ] What it really costs to register a company: fee-by-fee table | „колку чини регистрација на фирма“, „what are the costs“ | Registration | 4 + MK long tail | Документи за основање

### Priority 2: Russian / Ukrainian section (`/ru`, `/uk` — needs a code change first)
Not machine translation: written for people relocating (residence through your own company, bank account, 100% ownership).
- [ ] RU + UK: register a company in North Macedonia (pillar)
- [ ] RU + UK: company as a foreigner + residence permit
- [ ] RU + UK: legal forms (ДООЕЛ explained)
- [ ] RU + UK: taxes for companies
- [ ] Later: DE (Handelsregister, GmbH-Äquivalent DOOEL) and PL (spółka w Macedonii)

### Priority 3: Macedonian procedure series (the share-transfer format, 1 per week)
Each links to the matching Nexa document via `lib/nexaTools.ts`.
- [ ] Промена на седиште на фирма | „промена на седиште“ | Company changes | Промени во фирма
- [ ] Промена на дејност и шифра на дејност (НКД) | „промена на дејност“, „шифра на дејност“ | Company changes | Промени во фирма
- [ ] Внесување нов содружник во ДОО | „нов содружник“ | Company changes | Промени во фирма
- [x] Зголемување на основната главнина | „зголемување на главнина“ | Company changes | Промени во фирма
- [x] Намалување на основната главнина | „намалување на главнина“ | Company changes | Намалување на основна главнина
- [ ] Отворање подружница | „подружница на фирма“ | Company changes | Промени во фирма
- [ ] Мирување и бришење по скратена постапка | „скратена постапка бришење фирма“ | Company changes | —
- [ ] Исплата на дивиденда во ДООЕЛ: одлука, данок, рокови | „исплата на дивиденда“ | Tax | Одлука за исплата на дивиденда
- [ ] Годишна сметка: рокови и одлука за усвојување | „годишна сметка рок“ | Compliance | Одлука за усвојување на годишната сметка

### Priority 4: bigger bets
- [ ] **"How to open a [business type] in North Macedonia"** series, 20–30 pages (EN + MK): café, IT company, beauty salon, cleaning, transport, construction, online shop, accounting office, dental practice, restaurant, taxi. Each: activity code (НКД), licences, setup cost, taxes, first-year checklist. Evidence: „how to register a cleaning company“. Use the `open-a-business-guide` research method. Nexa tool: business test, Документи за основање.
- [ ] **English calculators on company.nexa.mk** (nexa.mk tools are MK-only): gross–net salary + employer cost, company registration cost estimator, VAT number format checker. Link magnets.
- [ ] **Monthly data report:** "New companies in North Macedonia — [month]" from Central Register statistics, with a chart and one quotable sentence. Pitch to media and chambers. Main backlink engine.
- [ ] **Tax & compliance calendar 2027** (EN + MK), downloadable to phone/Outlook calendars. Republish every December.
- [ ] **Comparison:** company formation and taxes — North Macedonia vs Serbia vs Bulgaria vs Albania. Foreign-founder intent, linkable.
- [ ] **Albanian version** (sq) of the registration pillar — later.

### Your ideas
<!-- Add here: topic, keyword, source/link if you have one -->

## House rules for company.nexa.mk articles

- **Both languages always** (EN in `content/<cat>.json`, MK in `content/mk/<cat>.json`), same `id`, `slug`, `category_id`, `image`, `relatedArticles`.
- Fields: `id, slug, category_id, title, excerpt, author, publishedDate, updatedDate?, readingTime, image, content{introduction, sections[{heading, level, paragraphs[]}], conclusion}, seo{metaTitle, metaDescription, keywords[]}, faq[], relatedArticles[]`.
- Categories: 1 registration · 2 company-changes · 3 tax · 4 compliance · 5 data-protection · 6 other.
- `seo.metaTitle` 50–60 characters, lead with the number or answer the searcher wants. `metaDescription` 150–160.
- First paragraph = the direct answer with the key number (AI engines quote it). Section headings = questions people type.
- Cite the law and article for every concrete claim; only current statute texts. Never invent facts. Never claim "reviewed by a lawyer"; Nexa is not a law firm.
- Every article shows a one-sentence "not legal advice" disclaimer linking to the Именик на адвокати (mba.org.mk). It is rendered by `components/pages/ArticleView.tsx`; don't repeat it in article content.
- Add a "last checked" date when figures can change (rates, thresholds, fees).
- Macedonian articles for companies: add an entry in `lib/nexaTools.ts` with the matching free Nexa tool (check the path returns the right page on nexa.mk). English pages get no Nexa tool links.
- Each new article links to 2–3 older ones, and one older article gets a link to the new one.
- After adding content: `npm run build` (regenerates `llms-full.txt`), push to `main` (Vercel deploys), then `npm run indexnow -- <new/changed URLs>` once live.

## Published (log)

| Date | Article | Type |
|---|---|---|
| 2026-12-09 | 8 top pages + homepage | new meta titles/descriptions (CTR) |
| 2026-12-09 | vat-north-macedonia (EN+MK) | refresh: VAT number section + FAQ |
| 2026-12-10 | reduce-share-capital-company-north-macedonia (EN+MK) | new: capital reduction, ЗТД чл. 261–264; MK → nexa.mk capital-reduction document; backlink from vlog-vs-udel |
| 2026-12-10 | increase-share-capital-company-north-macedonia (EN+MK) | new: capital increase, ЗТД чл. 254–260; MK → nexa.mk promeni-vo-firma (no dedicated capital-increase document on nexa.mk yet); backlink from reduce-share-capital |
| 2026-12-10 | company-manager-liability-dismissal-resignation (EN+MK) | new: manager duty of care, liability, dismissal, resignation (ЗТД чл. 241–242); MK → promeni-vo-firma; backlink from change-company-manager |
| 2026-12-10 | all articles (EN+MK) | per-article "not legal advice" disclaimer + Именик на адвокати link (ArticleView template) |
| 2026-12-25 | company-name-rules-north-macedonia (EN+MK) | new: company name rules, check and 15-day reservation (150 den.), permits, similar names, fines (ЗТД чл. 44–59, 169, 252–253, 271, 599); MK → osnovanje-na-firma + promeni-vo-firma; links to iplaw trademark guide; backlink from how-to-register-company |
| 2026-12-28 | employee-expense-allowances-tax-north-macedonia (EN+MK) | new: employee allowances, income-tax vs profit-tax limits (ЗДЛД чл. 12, 15, 16; ЗДД чл. 9; ОКД чл. 35); MK → profit-tax calculator + regres decision; link to samodaprasham К-15 guide; backlink from corporate-profit-tax. **Amounts expire 21.01.2027** (base 49,186): update per diem, separation allowance, regres, and the meal limit once the 2026 average wage is out |
| 2026-12-31 | how-to-register-company-north-macedonia (EN+MK) | refresh: official 2027 fees (CRM tariff 26.06.2026, items 47/57/103), cost section first, notary/seal/PDOO/4-hour corrections, 6 FAQs, new titles. Update the fee every 1 January (1,200 den. in 2028, 2,742 from 2029) |
| 2026-12-31 | company-name-rules-north-macedonia (EN+MK) | fix: name reservation fee 150 → 175 den. |
| 2026-12-31 | register-company-north-macedonia (EN+MK) | rewrite: 2027 fee, legal-form table, numbered steps, Central Registry / company lookup section, after-registration duties, sources |
| 2026-12-31 | 24 article pages | meta titles/descriptions shortened to ≤60 / ≤160 |
| 2026-12-31 | company-compliance-checklist-north-macedonia (EN+MK) | fix: beneficial owner deadline 8 → 15 days, late fees added |
| 2026-12-31 | company-legal-forms-north-macedonia (EN+MK) | rewrite: DOOEL meaning first, comparison table, DOO vs DOOEL, PDOO conditions corrected (ЗТД чл. 172-а), TP vs DOOEL with tax example, AD, branch; 6 FAQs, sources (ЗТД, УЈП) |
