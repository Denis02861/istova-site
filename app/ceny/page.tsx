import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Reviews from "../components/Reviews";
import LandingHero from "../components/LandingHero";
import TrackedLink from "../components/TrackedLink";
import { FaqBlock, ShortAnswer } from "../components/LandingBlocks";
import { programs } from "../lib/programs-data";
import { practices, GROUPS, MASSAGE, MASSAGE_LANDING, type PracticeGroup } from "../lib/practices-data";
import { RATING } from "../lib/rating";

/**
 * Цены одной страницей.
 *
 * Зачем (29.12.2026, срез SEO+GEO): на «сколько стоит» нейросети и Алиса цитируют цену текстом
 * с сайта компании, а у нас цены были разнесены по ~30 страницам ритуалов и практик. По запросу
 * «массаж головы СПб цена» ни Perplexity, ни ChatGPT Истову не назвали. Здесь всё одной таблицей.
 * Цифры берутся из programs-data и practices-data, руками ничего не вписывать.
 */

const SITE_URL = "https://istova.ru";
const URL = `${SITE_URL}/ceny/`;

const num = (s: string) => Number(s.replace(/\D/g, ""));
const rub = (n: number) => `${n.toLocaleString("ru-RU").replace(/ /g, " ")} ₽`;

const RITUALS = programs.filter((p) => p.slug !== "kedr-lada");
const PAIR = programs.filter((p) => p.pair_price || p.slug === "kedr-lada");
const RIT_MIN = Math.min(...RITUALS.map((p) => num(p.price)));
const RIT_MAX = Math.max(...RITUALS.map((p) => num(p.price)));
const PAIR_PRICES = PAIR.map((p) => num(p.pair_price || p.price));
const PAIR_MIN = Math.min(...PAIR_PRICES);
const PAIR_MAX = Math.max(...PAIR_PRICES);
const ALL_PRACTICE_PRICES = practices.flatMap((p) => p.variants.map((v) => num(v.price)));
const PRACTICE_MIN = Math.min(...ALL_PRACTICE_PRICES);
const HEAD = practices.find((p) => p.slug === "tishina");
const HEAD_FROM = HEAD ? HEAD.variants[0] : null;
const MASSAGE_PRICES = MASSAGE.priceLine.split(" · ");

const TITLE = `Цены на спа и массаж в СПб: ритуалы от ${rub(RIT_MIN)} | Истова`;
const DESCRIPTION =
  `Все цены Истовы на одной странице: спа-ритуалы ${rub(RIT_MIN)}–${rub(RIT_MAX)}, для двоих от ${rub(PAIR_MIN)}, массаж 60 минут ${MASSAGE_PRICES[0].split(" — ")[1]}, массаж головы от ${HEAD_FROM ? HEAD_FROM.price : ""}. Васильевский остров, м. Приморская.`;

const SHORT =
  `Спа-ритуалы в Истове длятся от 70 до 150 минут и стоят от ${rub(RIT_MIN)} до ${rub(RIT_MAX)} за одного гостя. ` +
  `Ритуалы для двоих, когда у каждого свой мастер и оба проходят программу одновременно, стоят от ${rub(PAIR_MIN)} до ${rub(PAIR_MAX)} за пару. ` +
  `Расслабляющий массаж тела: ${MASSAGE_PRICES.map((x) => x.replace(" мин — ", " минут за ")).join(", ")}. ` +
  (HEAD_FROM ? `Массаж головы отдельно от ${HEAD_FROM.price} за ${HEAD_FROM.dur}, ` : "") +
  `отдельные практики от ${rub(PRACTICE_MIN)}. Подарочный сертификат на любую сумму от 5 000 ₽. ` +
  `Истова находится в Санкт-Петербурге на улице Беринга, 23 к. 2, это Васильевский остров и десять минут пешком от метро Приморская. Работаем каждый день с 10 до 22.`;

const FAQ = [
  {
    q: "Сколько стоит спа-ритуал?",
    a: `От ${rub(RIT_MIN)} до ${rub(RIT_MAX)} за одного гостя, в зависимости от длительности: самые короткие ритуалы идут 70–75 минут, самые длинные 150 минут. Состав каждого ритуала расписан на его странице.`,
  },
  {
    q: "Сколько стоит спа для двоих?",
    a: `От ${rub(PAIR_MIN)} до ${rub(PAIR_MAX)} за пару, цена в колонке для двоих указана сразу за двух гостей. Каждый гость со своим мастером, ритуалы проходят одновременно в двух соседних кабинетах.`,
  },
  {
    q: "Сколько стоит массаж головы?",
    a: HEAD_FROM
      ? `Отдельно массаж головы стоит от ${HEAD_FROM.price} за ${HEAD_FROM.dur}. Массаж головы с тёплой водой на золотой дуге входит в спа-ритуалы для головы, подробнее на странице массажа головы.`
      : "Массаж головы с тёплой водой на золотой дуге входит в спа-ритуалы для головы, подробнее на странице массажа головы.",
  },
  {
    q: "Цена в таблице указана за одного или за двоих?",
    a: "В колонке с ценой указана стоимость для одного гостя, в колонке для двоих сразу за пару. КЕДР + ЛАДА парная программа, поэтому её цена тоже за двоих.",
  },
  {
    q: "Сколько стоит подарочный сертификат?",
    a: "Сертификат можно оформить на любую сумму от 5 000 ₽ или на конкретный ритуал по его цене. Он действует 6 месяцев с даты покупки, время визита получатель выбирает сам.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: ["спа цены спб", "цены спа салон", "сколько стоит спа", "массаж головы цена спб", "спа для двоих цена", "цены на массаж спб", "Истова"],
  authors: [{ name: "Истова", url: SITE_URL }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", url: URL, siteName: "Истова", title: TITLE, description: DESCRIPTION, locale: "ru_RU",
    images: [{ url: `${SITE_URL}/og-image.webp`, width: 1200, height: 630, alt: "Цены Истовы" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/og-image.webp`] },
};

function Table({ head, rows }: { head: string[]; rows: (string | { text: string; href: string })[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-brand/10 bg-sand-soft">
      <table className="w-full text-left text-sm md:text-base">
        <thead>
          <tr className="text-xs uppercase tracking-[0.15em] text-brand/55">
            {head.map((h) => <th key={h} className="px-4 py-3 font-normal">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-brand/10 text-brand-dark/85">
              {r.map((c, k) => (
                <td key={k} className={`px-4 py-3 ${k === 0 ? "font-display text-brand" : "whitespace-nowrap"}`}>
                  {typeof c === "string" ? c : <Link href={c.href} className="underline underline-offset-4 hover:text-brand">{c.text}</Link>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-10 md:py-12">
      <h2 className="font-display text-3xl md:text-4xl text-brand mb-6 leading-snug">{title}</h2>
      {children}
    </section>
  );
}

const GROUP_ORDER: PracticeGroup[] = ["touch", "body", "small"];

export default function PricesPage() {
  const OFFERS = [
    ...RITUALS.map((p) => ({ name: p.name, price: num(p.price), url: `${SITE_URL}/programs/${p.slug}/` })),
    ...PAIR.map((p) => ({ name: `${p.name} для двоих`, price: num(p.pair_price || p.price), url: `${SITE_URL}/programs/${p.slug}/` })),
    ...practices.flatMap((p) => p.variants.map((v) => ({ name: `${p.name}, ${v.dur}`, price: num(v.price), url: `${SITE_URL}/praktiki/${p.slug}/` }))),
  ];
  const CATALOG_JSONLD = {
    "@context": "https://schema.org", "@type": "OfferCatalog", "@id": `${URL}#catalog`, name: "Цены Истовы", url: URL,
    itemListElement: OFFERS.map((o) => ({
      "@type": "Offer", priceCurrency: "RUB", price: o.price, url: o.url,
      itemOffered: { "@type": "Service", name: o.name, provider: { "@id": `${SITE_URL}/#organization` } },
    })),
  };
  const FAQ_JSONLD = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const BREADCRUMB_JSONLD = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Цены", item: URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CATALOG_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }} />
      <Header />

      <main className="bg-sand">
        <LandingHero
          eyebrow="Санкт-Петербург · Васильевский остров"
          title="Цены на спа-ритуалы и массаж"
          lead="Цены на все ритуалы и практики Истовы собраны на одной странице. В колонке для двоих цена сразу за пару."
          ctaFrom="ceny_hero"
          priceHint={`ритуалы от ${rub(RIT_MIN)} · практики от ${rub(PRACTICE_MIN)} · ${RATING.value},0 на Картах`}
        />

        <div className="container mx-auto px-6 max-w-5xl">
          <nav className="text-xs uppercase tracking-widest text-brand/50 pt-8">
            <Link href="/" className="hover:text-brand">Главная</Link>
            <span className="mx-2">·</span>
            <span className="text-brand">Цены</span>
          </nav>

          <ShortAnswer title="Сколько стоит" text={SHORT} />

          <Section id="rituals" title="Спа-ритуалы">
            <Table
              head={["Ритуал", "Длительность", "Цена", "Для двоих"]}
              rows={RITUALS.map((p) => [{ text: p.name, href: `/programs/${p.slug}/` }, p.dur, p.price, p.pair_price || "только для одного"])}
            />
            <p className="text-sm text-brand-dark/70 mt-4">
              Что входит в каждый ритуал, расписано на его странице. Все программы с описанием: <Link href="/programs/" className="underline underline-offset-4 hover:text-brand">спа-программы</Link>.
            </p>
          </Section>

          <Section id="pair" title="Спа для двоих">
            <Table
              head={["Программа", "Длительность", "Цена за двоих"]}
              rows={PAIR.map((p) => [{ text: p.name, href: `/programs/${p.slug}/` }, p.dur, p.pair_price || p.price])}
            />
            <p className="text-sm text-brand-dark/70 mt-4">
              Каждый гость со своим мастером, ритуалы идут одновременно в двух соседних кабинетах. Подробнее: <Link href="/spa-dlya-dvoih/" className="underline underline-offset-4 hover:text-brand">спа для двоих в СПб</Link>.
            </p>
          </Section>

          <Section id="massage" title="Массаж">
            <Table
              head={["Массаж", "Длительность и цена"]}
              rows={[
                [{ text: MASSAGE.name, href: MASSAGE_LANDING }, MASSAGE.priceLine],
                ...practices.filter((p) => p.group === "touch").map((p) => [
                  { text: p.name, href: `/praktiki/${p.slug}/` },
                  p.variants.map((v) => `${v.dur.replace(" минут", " мин")} — ${v.price}`).join(" · "),
                ]),
              ]}
            />
            <p className="text-sm text-brand-dark/70 mt-4">
              Массаж головы с тёплой водой на золотой дуге входит в ритуалы для головы: <Link href="/massazh-golovy/" className="underline underline-offset-4 hover:text-brand">массаж головы в СПб</Link>.
            </p>
          </Section>

          {GROUP_ORDER.filter((g) => g !== "touch").map((g) => (
            <Section key={g} id={`praktiki-${g}`} title={GROUPS[g].title}>
              <p className="text-sm text-brand-dark/70 mb-4">{GROUPS[g].subtitle}</p>
              <Table
                head={["Практика", "Длительность", "Цена"]}
                rows={practices.filter((p) => p.group === g).flatMap((p) => p.variants.map((v) => [{ text: p.name, href: `/praktiki/${p.slug}/` }, v.dur, v.price]))}
              />
            </Section>
          ))}

          <Section id="certificate" title="Подарочный сертификат">
            <p className="text-base text-brand-dark/85 leading-relaxed max-w-3xl">
              На любую сумму от 5 000 ₽ или на конкретный ритуал по его цене. Действует 6 месяцев, электронный приходит на почту
              в течение дня, бумажный в конверте забирают в салоне. Подробнее и оформить: <Link href="/podarochnyy-sertifikat/" className="underline underline-offset-4 hover:text-brand">подарочный сертификат в спа</Link>.
            </p>
          </Section>

          <section className="py-8">
            <div className="rounded-[28px] bg-sand-soft border border-brand/10 p-8 md:p-10 text-center">
              <p className="font-display text-2xl md:text-3xl text-brand mb-5">Выбрали ритуал?</p>
              <TrackedLink goal="BOOKING_CLICK" goalParams={{ from: "ceny_bottom" }} href="/go/zapis/?from=page_ceny" rel="nofollow" className="inline-block rounded-full bg-brand text-sand px-8 py-4 text-sm uppercase tracking-[0.15em] hover:bg-brand-dark transition">
                Записаться онлайн
              </TrackedLink>
            </div>
          </section>

          <Reviews />
          <FaqBlock items={FAQ} />
        </div>
      </main>

      <Footer />
    </>
  );
}
