import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, ExternalLink } from 'lucide-react';
import PortalHeader from '@/components/PortalHeader';
import PortalFooter from '@/components/PortalFooter';
import AuthorBio from '@/components/AuthorBio';
import { getDictionary } from '@/lib/dictionary';
import { canonicalUrl, type Locale } from '@/lib/i18n';
import { nexaUrl } from '@/lib/nexaTools';

const copy = {
  en: {
    badge: 'Part of the Nexa ecosystem',
    title: 'About Nexa',
    whatTitle: 'What is Nexa',
    what: [
      'Nexa is the operational ecosystem for Macedonian business — a legal-tech SaaS terminal plus a network of guide sites that help individuals and companies navigate Macedonian law, taxes, and corporate formalities.',
      'The terminal automates document generation, contract analysis, AI-assisted legal research, and compliance health checks. The guide sites translate complex legal procedures into plain language so people can act with confidence — or get matched to a verified professional when they need help.',
    ],
    whyTitle: 'Why this site exists',
    why: 'company.nexa.mk is the Nexa guide for companies. samodaprasham.mk answers the legal questions of individuals; this site covers what a company needs: founding and legal forms, changes in the Central Registry, owner and manager decisions, corporate profit tax and VAT, annual accounts, UBO and AML duties, personal data protection, licences and other regulation. Every guide is based on current Macedonian law and cites it.',
    operatorTitle: 'Operator',
    operator: [
      'Legal entity: Company for Services NEKSA AMD DOOEL Skopje',
      'Address: Bulevar Partizanski Odredi 102/2-14, Skopje – Karposh',
      'Phone: +389 78 534 258',
      'Email: info@nexa.mk',
    ],
    sistersTitle: 'Other Nexa properties',
    sisters: [
      { name: 'nexa.mk', label: 'Terminal — the SaaS app for documents, AI, and compliance', url: 'https://nexa.mk' },
      { name: 'samodaprasham.mk', label: 'Everyday legal questions for individuals', url: 'https://samodaprasham.mk' },
      { name: 'immigration.mk', label: 'Immigration guide for North Macedonia', url: 'https://immigration.mk' },
      { name: 'macedoniancitizenship.mk', label: 'Macedonian citizenship application guide', url: 'https://macedoniancitizenship.mk' },
      { name: 'iplaw.nexa.mk', label: 'IP, trademark and patent guide', url: 'https://iplaw.nexa.mk' },
      { name: 'topics.nexa.mk', label: 'Expert-authored Q&A platform', url: 'https://topics.nexa.mk' },
    ],
  },
  mk: {
    badge: 'Дел од Nexa екосистемот',
    title: 'За Nexa',
    whatTitle: 'Што е Nexa',
    what: [
      'Nexa е оперативен екосистем за македонскиот бизнис — правно-технолошки SaaS терминал заедно со мрежа од водич-сајтови што им помагаат на поединци и компании да се ориентираат низ македонското право, даноците и корпоративните формалности.',
      'Терминалот автоматизира изработка на документи, анализа на договори, правно истражување потпомогнато од вештачка интелигенција и проверки на усогласеност. Водич-сајтовите ги преведуваат сложените правни постапки на јасен јазик за луѓето да дејствуваат со сигурност — или да се поврзат со верифициран професионалец кога им треба помош.',
    ],
    whyTitle: 'Зошто постои овој сајт',
    why: 'company.nexa.mk е водичот на Nexa за фирми. samodaprasham.mk одговара на правните прашања на граѓаните, а овој сајт го покрива она што ѝ треба на една фирма: основање и правни форми, промени во Централниот регистар, одлуки на содружниците и управителот, данок на добивка и ДДВ, годишна сметка, обврски за вистински сопственик и спречување перење пари, заштита на лични податоци, дозволи и друга регулатива. Секој водич се темели на актуелните македонски прописи и ги наведува.',
    operatorTitle: 'Оператор',
    operator: [
      'Правен субјект: Друштво за услуги НЕКСА АМД ДООЕЛ Скопје',
      'Адреса: Булевар Партизански Одреди 102/2-14, Скопје – Карпош',
      'Телефон: 078 534 258',
      'Е-пошта: info@nexa.mk',
    ],
    sistersTitle: 'Други страници на Nexa',
    sisters: [
      { name: 'nexa.mk', label: 'Терминал — SaaS апликација за документи, AI и усогласеност', url: 'https://nexa.mk' },
      { name: 'samodaprasham.mk', label: 'Секојдневни правни прашања за граѓаните', url: 'https://samodaprasham.mk' },
      { name: 'immigration.mk', label: 'Водич за имиграција во Северна Македонија', url: 'https://immigration.mk' },
      { name: 'macedoniancitizenship.mk', label: 'Водич за барање за македонско државјанство', url: 'https://macedoniancitizenship.mk' },
      { name: 'iplaw.nexa.mk', label: 'Водич за интелектуална сопственост, трговски марки и патенти', url: 'https://iplaw.nexa.mk' },
      { name: 'topics.nexa.mk', label: 'Платформа за прашања и одговори од експерти', url: 'https://topics.nexa.mk' },
    ],
    ctaTitle: 'Бесплатни алатки на Nexa',
    ctaText: 'Документи за основање и за промени во фирма, проверки на усогласеност и калкулатори за плата и данок на добивка. Основниот пакет на Nexa е бесплатен засекогаш.',
    ctaButton: 'Погледнете ги алатките',
  },
};

export default function AboutView({ locale }: { locale: Locale }) {
  const t = copy[locale];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: getDictionary(locale).common.backToHome, item: canonicalUrl(locale, '/') },
      { '@type': 'ListItem', position: 2, name: t.title, item: canonicalUrl(locale, '/about') },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-blue-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PortalHeader locale={locale} />

      <main id="main" className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <article>
          <header className="mb-12">
            <span className="inline-block bg-blue-50 text-[#1E4DB7] border border-blue-200 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              {t.badge}
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">{t.title}</h1>
          </header>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.whatTitle}</h2>
            {t.what.map((p, i) => (
              <p key={i} className="text-lg text-gray-700 leading-relaxed mb-4">{p}</p>
            ))}
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.whyTitle}</h2>
            <p className="text-lg text-gray-700 leading-relaxed">{t.why}</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.operatorTitle}</h2>
            <ul className="text-gray-700 space-y-2 bg-white rounded-xl p-6 border border-gray-200">
              {t.operator.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.sistersTitle}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {t.sisters.map((s) => (
                <a key={s.name} href={s.url} className="group">
                  <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-shadow h-full">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-base font-semibold text-[#1E4DB7] group-hover:underline">{s.name}</span>
                        <ExternalLink className="h-4 w-4 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{s.label}</p>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </section>

          <AuthorBio locale={locale} className="mb-12" />

          {locale === 'mk' && (
          <section>
            <Card className="bg-white border border-gray-200 shadow-md">
              <CardContent className="p-8 lg:p-10">
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">{copy.mk.ctaTitle}</h2>
                <p className="text-gray-700 mb-6 text-lg">{copy.mk.ctaText}</p>
                <a href={nexaUrl('/alatki', 'about', 'cta')}>
                  <Button size="lg" className="bg-[#1E4DB7] hover:bg-[#163d92] text-white px-8 py-6 rounded-xl shadow-lg">
                    {copy.mk.ctaButton}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </section>
          )}
        </article>
      </main>

      <PortalFooter locale={locale} />
    </div>
  );
}
