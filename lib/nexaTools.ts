/**
 * Free Nexa tools linked from articles — Macedonian pages only (the tools and
 * the Terminal are Macedonian-only). Each article points to the tool that does
 * the task the article explains. Links go to the public preview on nexa.mk/alatki
 * (try first, sign up only to download), tagged with UTM so GA4 shows which
 * article brought the visit.
 */

export const NEXA_ORIGIN = 'https://nexa.mk';

export type NexaTool = {
  path: string;
  title: string;
  text: string;
  /** Short label for the secondary-link list and the sidebar. */
  label: string;
};

const TOOLS = {
  osnovanje: {
    path: '/alatki/dokumenti/osnovanje-na-firma',
    label: 'Документи за основање на фирма',
    title: 'Подгответе ги документите за основање',
    text: 'Изјава или договор за основање, изјавите по закон, полномошно и ЗП образецот — пополнети со Вашите податоци. Прегледот го гледате веднаш, а Word документите ги преземате по бесплатна регистрација.',
  },
  promeni: {
    path: '/alatki/dokumenti/promeni-vo-firma',
    label: 'Документи за промени во фирма',
    title: 'Подгответе ги документите за промената',
    text: 'Изберете што менувате — управител, содружник, удел, седиште или назив — и се составуваат потребните одлуки, изјави и полномошно со податоците на Вашата фирма.',
  },
  namaluvanjeGlavnina: {
    path: '/alatki/dokumenti/namaluvanje-na-osnovna-glavnina',
    label: 'Документи за намалување на основна главнина',
    title: 'Подгответе ги документите за намалувањето',
    text: 'Двете фази на постапката: одлука за намерата и полномошно, па одлука за намалување, изјава на управителот за доверителите и книга на удели — пополнети со податоците на Вашата фирма.',
  },
  kursUdel: {
    path: '/alatki/kursevi/udel-vo-trgovsko-drushtvo',
    label: 'Курс: удел во трговско друштво',
    title: 'Краток бесплатен курс за уделот',
    text: 'Што е удел, како се пренесува, право на првенство и што се запишува во Централниот регистар — објаснето лекција по лекција.',
  },
  testBiznis: {
    path: '/test-biznis',
    label: 'Тест: каков бизнис Ви одговара?',
    title: 'Каков бизнис Ви одговара?',
    text: 'Кратка самопроценка за идни основачи — без регистрација, одговорите не се чуваат.',
  },
  proverka: {
    path: '/proverka',
    label: 'Бесплатна проверка на усогласеност',
    title: 'Проверете што Ви недостасува',
    text: 'Петнаесет прашања за вработување, лични податоци, безбедност при работа и даноци — и извештај со приоритети за тоа што прво да средите.',
  },
  usoglasenost: {
    path: '/alatki/usoglasenost',
    label: 'Сите проверки на усогласеност',
    title: 'Проверки на усогласеност',
    text: 'Детални проверки по области — работни односи, лични податоци, архива, безбедност при работа, даноци.',
  },
  bzr: {
    path: '/alatki/usoglasenost/bezbednost-i-zdravje-pri-rabota',
    label: 'Проверка: безбедност и здравје при работа',
    title: 'Проверете ја безбедноста при работа',
    text: 'Изјава за безбедност, проценка на ризик, стручно лице, обуки, прва помош — одговорете на прашањата и добијте листа со тоа што недостасува.',
  },
  arhiva: {
    path: '/alatki/usoglasenost/arhivsko-rabotenje',
    label: 'Проверка: архивско работење',
    title: 'Проверете го архивското работење',
    text: 'План за чување, листа на документи, деловодник, рокови и уништување — проверка која покажува каде сте и што недостасува.',
  },
  lichniPodatoci: {
    path: '/alatki/usoglasenost/lichni-podatoci',
    label: 'Проверка: заштита на лични податоци',
    title: 'Проверете ја заштитата на личните податоци',
    text: 'Евиденција на обработките, правни основи, права на субјектите, безбедност, видеонадзор — проверката покажува колку сте усогласени со ЗЗЛП и што прво да средите.',
  },
  politikaLp: {
    path: '/alatki/dokumenti/politika-za-zashtita-na-lichni-podatoci',
    label: 'Политика за заштита на лични податоци',
    title: 'Подгответе политика за заштита на лични податоци',
    text: 'Политиката е првиот документ што го бара Агенцијата. Пополнете го образецот, гледајте го прегледот веднаш и преземете го во Word по бесплатна регистрација.',
  },
  soglasnost: {
    path: '/alatki/dokumenti/soglasnost-za-obrabotka-na-lichni-podatoci',
    label: 'Согласност за обработка на лични податоци',
    title: 'Согласност за обработка на лични податоци',
    text: 'Образец за согласност пополнет со податоците на Вашата фирма.',
  },
  netoPlata: {
    path: '/alatki/neto-plata',
    label: 'Калкулатор: бруто – нето плата',
    title: 'Пресметајте бруто и нето плата',
    text: 'Сите придонеси, персоналниот данок и личното ослободување, чекор по чекор со членовите од законот. Целиот резултат е бесплатен и без регистрација.',
  },
  danokDobivka: {
    path: '/alatki/danok-na-dobivka',
    label: 'Калкулатор: данок на добивка',
    title: 'Пресметајте го данокот на добивка',
    text: 'Од приходите и расходите до даночната основа: непризнаени расходи, намалувања, аконтации и рокови — со членовите од законот. Без регистрација.',
  },
  regres: {
    path: '/alatki/dokumenti/odluka-za-isplata-na-regres-za-godishen-odmor',
    label: 'Одлука за исплата на регрес (К-15)',
    title: 'Подгответе одлука за исплата на регрес',
    text: 'Образец на одлука за исплата на регрес за годишен одмор, пополнет со податоците на Вашата фирма.',
  },
  usoglDobivka: {
    path: '/alatki/usoglasenost/danok-na-dobivka',
    label: 'Проверка: данок на добивка',
    title: 'Проверка: данок на добивка',
    text: 'Аконтации, пријава, непризнаени расходи — проверете дали сè е уредно.',
  },
  ddv: {
    path: '/alatki/usoglasenost/ddv',
    label: 'Проверка: ДДВ',
    title: 'Проверете дали ДДВ го водите уредно',
    text: 'Регистрација, фактури, пријави, одбивање на влезен ДДВ — одговорете на прашањата и добијте листа со тоа што треба да се поправи.',
  },
  plati: {
    path: '/alatki/usoglasenost/plati-i-pridonesi',
    label: 'Проверка: плати и придонеси',
    title: 'Проверка: плати и придонеси',
    text: 'МПИН, придонеси, персонален данок — проверете ја пресметката на платите.',
  },
} satisfies Record<string, NexaTool>;

type ToolKey = keyof typeof TOOLS;

/**
 * Per article: the primary tool, optional secondary tools, and the index of the
 * section after which the box appears (where the article describes the task).
 */
const ARTICLE_TOOLS: Record<string, { primary: ToolKey; more?: ToolKey[]; after: number }> = {
  // Registration
  'register-company-north-macedonia': { primary: 'osnovanje', more: ['testBiznis'], after: 1 },
  'company-legal-forms-north-macedonia': { primary: 'osnovanje', more: ['testBiznis'], after: 1 },
  'how-to-register-company-north-macedonia': { primary: 'osnovanje', more: ['testBiznis'], after: 1 },
  'register-company-as-foreigner': { primary: 'osnovanje', more: ['proverka'], after: 2 },
  'company-name-rules-north-macedonia': { primary: 'osnovanje', more: ['promeni'], after: 4 },
  // Company changes
  'change-company-manager-north-macedonia': { primary: 'promeni', after: 1 },
  'transfer-sale-company-share-north-macedonia': { primary: 'promeni', more: ['kursUdel'], after: 2 },
  'company-manager-liability-dismissal-resignation': { primary: 'promeni', after: 5 },
  'increase-share-capital-company-north-macedonia': { primary: 'promeni', more: ['kursUdel'], after: 1 },
  'reduce-share-capital-company-north-macedonia': { primary: 'namaluvanjeGlavnina', more: ['kursUdel'], after: 3 },
  'vlog-vs-udel-north-macedonia': { primary: 'kursUdel', more: ['osnovanje', 'promeni'], after: 1 },
  // Compliance
  'company-compliance-checklist-north-macedonia': { primary: 'proverka', more: ['usoglasenost'], after: 2 },
  'occupational-health-safety-north-macedonia': { primary: 'bzr', more: ['proverka'], after: 0 },
  'business-records-archiving-north-macedonia': { primary: 'arhiva', more: ['proverka'], after: 1 },
  // Data protection
  'gdpr-for-businesses-north-macedonia': { primary: 'politikaLp', more: ['lichniPodatoci', 'soglasnost'], after: 1 },
  'data-protection-officer-north-macedonia': { primary: 'lichniPodatoci', more: ['politikaLp'], after: 1 },
  'video-surveillance-rules-north-macedonia': { primary: 'lichniPodatoci', more: ['politikaLp'], after: 1 },
  // Tax
  'company-taxes-north-macedonia': { primary: 'danokDobivka', more: ['netoPlata', 'plati'], after: 0 },
  'corporate-profit-tax-north-macedonia': { primary: 'danokDobivka', more: ['usoglDobivka'], after: 1 },
  'employee-expense-allowances-tax-north-macedonia': { primary: 'danokDobivka', more: ['regres', 'usoglDobivka'], after: 4 },
  'vat-north-macedonia': { primary: 'ddv', more: ['danokDobivka'], after: 1 },
};

export function nexaUrl(path: string, campaign: string, content: string): string {
  const qs = new URLSearchParams({
    utm_source: 'company.nexa.mk',
    utm_medium: 'referral',
    utm_campaign: campaign,
    utm_content: content,
  });
  return `${NEXA_ORIGIN}${path}?${qs.toString()}`;
}

export type ArticleTools = { primary: NexaTool; more: NexaTool[]; after: number };

/** Tools for an article, or null (English pages, or no fitting tool). */
export function getArticleTools(slug: string, locale: string, sectionCount: number): ArticleTools | null {
  if (locale !== 'mk') return null;
  const entry = ARTICLE_TOOLS[slug];
  if (!entry) return null;
  return {
    primary: TOOLS[entry.primary],
    more: (entry.more ?? []).map((k) => TOOLS[k]),
    after: Math.min(entry.after, Math.max(sectionCount - 1, 0)),
  };
}
