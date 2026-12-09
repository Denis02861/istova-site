import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import TrackedLink from "../components/TrackedLink";
import Footer from "../components/Footer";
import LandingHero from "../components/LandingHero";
import Reviews from "../components/Reviews";
import { SplitBlock, PhotoStrip, ProgramCards, FeatureRow, FaqBlock, ShortAnswer, PriceCards } from "../components/LandingBlocks";
import { programs } from "../lib/programs-data";
import { practices, priceLine } from "../lib/practices-data";
import { RATING } from "../lib/rating";

const SITE_URL = "https://istova.ru";
const URL = `${SITE_URL}/massazh-golovy/`;
// 26.11.2026: цена в title (по «массаж головы спб» мы 11-е, соседи в выдаче с ценой) и блок «Коротко».
// 09.12.2026: самый дешёвый вход — практика «Тишина» (20 мин, 2 500 ₽), раньше страница её прятала
// и писала «отдельно не продаётся»; Яндекс ставил эту фразу в сниппет. Цены берём из practices-data.
const TISHINA = practices.find((p) => p.slug === "tishina")!;
const GLUBINA = practices.find((p) => p.slug === "glubina")!;
const nb = (s: string) => s.replace(/ /g, "\u00a0"); // «4 200 ₽» не рвётся на две строки
const TITLE = `Массаж головы в СПб — от ${TISHINA.variants[0].price}, ${RATING.value},0 на Картах | Истова`;
const SHORT =
  `Массаж головы в Истове стоит от ${nb(TISHINA.variants[0].price)}: практика «Тишина» — 20 минут массажа кожи головы руками и гребнями. «Глубина» — 40 минут, лицо, шея и голова, ${nb(GLUBINA.variants[0].price)}. Спа-массаж головы с тёплой водой на «золотой дуге», уходом Davines и сушкой волос входит в ритуалы от 75 до 150 минут и от 6 800 ₽; ближе всего к классическому head spa ЯВЬ, ЗАРЯ и СУМЕРКИ для волос. Истова на Васильевском острове, ул. Беринга, 23 к. 2, десять минут от метро Приморская, каждый день с 10 до 22.`;
const DESCRIPTION =
  `Массаж головы в СПб: 20 минут руками и гребнями — ${TISHINA.variants[0].price}, спа-ритуалы с тёплой водой «золотой дуги» 75–150 минут — от 6 800 ₽. ${RATING.value},0 на Яндекс Картах, м. Приморская.`;

const SLUGS = ["zarya-volosy", "sumerki-volosy", "rodnik", "yav"];
const HEAD_PROGRAMS = programs.filter((p) => SLUGS.includes(p.slug));

const PHOTOS: Record<string, string> = {
  "zarya-volosy": "/gallery/2026-11/kamennaya-maska.webp",
  "sumerki-volosy": "/gallery/2026-11/duga.webp",
  "rodnik": "/gallery/2026-11/ochishchenie-litsa.webp",
  "yav": "/gallery/2026-11/poyushchaya-chasha.webp",
};

const FAQ = [
  {
    q: "Сколько стоит массаж головы в СПб?",
    a: `От ${TISHINA.variants[0].price.replace(" ₽", " рублей")}: практика «Тишина» — 20 минут массажа кожи головы руками и гребнями. «Глубина» — 40 минут, лицо, шея и голова, ${GLUBINA.variants[0].price.replace(" ₽", " рублей")}. Массаж головы с тёплой водой «золотой дуги», уходом Davines и сушкой волос входит в спа-ритуалы от 75 минут и от 6 800 рублей.`,
  },
  {
    q: "Что такое массаж головы водой?",
    a: "Это массаж, который мастер делает под тёплой проточной водой: голова лежит в специальной раковине, вода идёт мягким рассеянным потоком через изогнутую трубку. Вода убирает трение, поэтому движения мягче и глубже, чем при сухом массаже, а кожа головы прогревается равномерно. В Истове эта часть занимает около сорока минут и входит во все программы для головы.",
  },
  {
    q: "Чем спа-массаж головы отличается от обычного?",
    a: "Обычный массаж головы это короткая работа руками. Спа-массаж проходит дольше и спокойнее: к рукам добавляются тёплая вода, уход за волосами и работа с шеей и плечами, откуда напряжение часто и идёт.",
  },
  {
    q: "Массаж головы помогает при напряжении и усталости?",
    a: "Чаще всего после сеанса уходит тяжесть в голове и зажатость в шее, легче засыпается, мысли становятся тише. Это уход и отдых, а не лечение: если беспокоит здоровье, сначала стоит показаться врачу.",
  },
  {
    q: "Массаж головы влияет на волосы?",
    a: "Исследования показывают, что регулярный массаж может увеличивать толщину волоса и улучшать состояние кожи головы. Средством от облысения он не является. Подробный разбор есть в нашей статье про волосы.",
  },
  {
    q: "Как записаться на массаж головы?",
    a: "Через форму на сайте, по телефону +7 (901) 320-10-50 или в Telegram @Istova_spa. Администратор свяжется в течение часа и поможет выбрать ритуал.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: ["массаж головы спб", "спа массаж головы спб", "массаж головы в спб", "расслабляющий массаж головы спб", "массаж кожи головы", "массаж головы водой спб", "массаж головы водой", "Истова"],
  authors: [{ name: "Истова", url: SITE_URL }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", url: URL, siteName: "Истова", title: TITLE, description: DESCRIPTION, locale: "ru_RU",
    images: [{ url: `${SITE_URL}/og-image.webp`, width: 1200, height: 630, alt: "Массаж головы в Истове" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/og-image.webp`] },
};

export default function MassazhGolovyPage() {
  const SERVICE_JSONLD = {
    "@context": "https://schema.org", "@type": "Service", "@id": `${URL}#service`,
    serviceType: "Массаж головы", name: "Спа-массаж головы в Санкт-Петербурге", description: DESCRIPTION,
    provider: { "@id": `${SITE_URL}/#organization` }, areaServed: { "@type": "City", name: "Санкт-Петербург" }, url: URL,
    offers: {
      "@type": "AggregateOffer", lowPrice: TISHINA.variants[0].price.replace(/\D/g, ""), priceCurrency: "RUB",
      offerCount: 2 + HEAD_PROGRAMS.length, availability: "https://schema.org/InStock", url: URL,
    },
    inLanguage: "ru-RU",
  };
  const FAQ_JSONLD = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const BREADCRUMB_JSONLD = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Массаж головы в Санкт-Петербурге", item: URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }} />
      <Header />

      <main className="bg-sand">
        <LandingHero
          eyebrow="Санкт-Петербург · Васильевский остров"
          title="Массаж головы"
          lead="Спокойный спа-массаж для тех, кто много думает и к вечеру ощущает тяжесть в затылке и шее. Мягкие техники, тёплая вода, уход за волосами и тишина, в которой можно наконец ни о чём не думать."
          ctaFrom="massazh_golovy_hero"
          priceHint={`от ${TISHINA.variants[0].price} · 20–150 минут`}
        />

        <div className="container mx-auto px-6 max-w-5xl">
          <nav className="text-xs uppercase tracking-widest text-brand/50 pt-8">
            <Link href="/" className="hover:text-brand">Главная</Link>
            <span className="mx-2">·</span>
            <span className="text-brand">Массаж головы</span>
          </nav>

          <ShortAnswer text={SHORT} />

          <PriceCards
            title="Сколько стоит массаж головы"
            items={[
              { name: "Тишина", text: TISHINA.desc, prices: priceLine(TISHINA), href: `/praktiki/${TISHINA.slug}/` },
              { name: "Глубина", text: GLUBINA.desc, prices: priceLine(GLUBINA), href: `/praktiki/${GLUBINA.slug}/` },
              { name: "Спа-ритуал с водой", text: "Массаж головы под тёплой водой «золотой дуги», шея и плечи, уход Davines, сушка волос.", prices: "75–150 мин — от 6 800 ₽", href: "#programmy" },
            ]}
          />

          <SplitBlock
            title="Что это"
            paragraphs={[
              "Массаж головы в Истове это не быстрая процедура между делом, а часть спокойного спа-ритуала. Мастер работает с кожей головы, висками, затылком и зоной шеи и плеч, куда чаще всего уходит дневное напряжение.",
              "Мы не ставим задачу что-то исправить во внешности. Задача другая: помочь расслабиться и дать голове отдохнуть так, как это редко получается в обычном дне.",
            ]}
            photo="/gallery/2026-11/pennyy-massazh-2.webp"
            photoAlt="Пенный массаж кожи головы"
          />

          <SplitBlock
            title="Массаж головы водой: как это устроено"
            flip
            paragraphs={[
              "Вы лежите, голова на подголовнике специальной раковины, шея не висит и не напрягается. Сверху идёт тёплая вода: не струёй из душа, а мягким рассеянным потоком через изогнутую трубку, которую у нас называют золотой дугой. Вода тёплая, около температуры тела, и первые минуты уходят просто на то, чтобы к ней привыкнуть.",
              "Дальше мастер работает руками прямо под водой. Это и есть главное отличие от сухого массажа: вода снимает трение, движения становятся мягче и глубже, а кожа головы прогревается равномерно. Плюс постоянный тёплый шум над ушами, от которого мысли сами собой замедляются.",
              "Занимает эта часть около сорока минут и входит во все программы с головой. После неё волосы промывают, наносят уход Davines, а в финале есть время высушить их, так что выходить на улицу можно сразу.",
            ]}
            photo="/gallery/2026-11/mytie-golovy.webp"
            photoAlt="Массаж головы водой через золотую дугу"
          />

          <FeatureRow
            items={[
              { title: "Тёплая вода", text: "Авторский водный ритуал делает массаж мягче и глубже, чем работа только руками." },
              { title: "Шея и плечи", text: "Зона, откуда напряжение обычно и приходит в голову. Входит почти во все программы." },
              { title: "Уход Davines", text: "После массажа кожа головы и волосы получают уход Davines." },
            ]}
          />

          <PhotoStrip
            photo="/gallery/2026-11/duga-greben.webp"
            alt="Кабинет спа для головы с золотой дугой"
            caption="Уходит тяжесть в голове, ночью легче засыпается, мысли становятся тише"
          />

          <div id="programmy" className="scroll-mt-24">
            <ProgramCards title="Программы с массажем головы" programs={HEAD_PROGRAMS} photos={PHOTOS} />
          </div>

          <SplitBlock
            title="Как проходит"
            flip
            paragraphs={[
              "Сначала короткий разговор с мастером: как вы себя чувствуете, есть ли чувствительность кожи, какой аромат приятнее. Дальше начинается сам уход, с мягким массажем и тёплой водой, без спешки и лишних движений.",
              "Точную последовательность мастер выстраивает под вас на месте. Ближе к финалу есть время высушить волосы самостоятельно или со спа-мастером, а потом спокойно посидеть с чаем. Ничего активного сразу после планировать не стоит.",
            ]}
            photo="/gallery/2026-11/massazh-litsa-2.webp"
            photoAlt="Работа мастера с лицом и шеей"
          />

          <section className="pb-4">
            <div className="rounded-[28px] bg-sand-soft border border-brand/10 p-8 md:p-10">
              <div className="text-[11px] uppercase tracking-[0.18em] text-brand/55 mb-4">Разобраться подробнее</div>
              <div className="grid sm:grid-cols-3 gap-5">
                {[
                  { href: "/blog/chto-takoe-head-spa/", t: "Что такое head spa", d: "Формат простыми словами" },
                  { href: "/yaponskoe-spa-dlya-golovy/", t: "Японское спа для головы", d: "Head spa японского формата" },
                  { href: "/spa-dlya-volos/", t: "Спа для волос", d: "Когда важнее не расслабление, а уход" },
                  { href: "/blog/massazh-golovy-i-stress/", t: "Массаж головы и стресс", d: "Что показали исследования" },
                  { href: "/blog/vypadenie-volos-i-massazh-golovy/", t: "Массаж и волосы", d: "Честно про то, чего ждать не стоит" },
                  { href: "/blog/piling-kozhi-golovy/", t: "Пилинг кожи головы", d: "Зачем нужен и как часто его делать" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="group block">
                    <div className="font-display text-lg text-brand mb-1.5 leading-snug group-hover:text-brand-dark transition-colors">
                      {l.t}
                    </div>
                    <div className="text-sm text-brand-dark/65 leading-relaxed">{l.d}</div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <FaqBlock items={FAQ} />
        </div>

        <Reviews />

        <section className="bg-brand text-sand">
          <div className="container mx-auto px-6 max-w-3xl py-20 text-center">
            <h2 className="font-display text-3xl md:text-4xl mb-5">Записаться на массаж головы</h2>
            <p className="text-base text-sand/80 leading-relaxed mb-9">
              Истова — <Link href="/spa-vasileostrovskiy/" className="underline underline-offset-4 decoration-sand/40 hover:decoration-sand">спа на Васильевском острове</Link>, ул. Беринга, 23 к. 2, десять минут пешком от метро Приморская.
              Мастер поможет выбрать ритуал под ваше состояние.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <TrackedLink
                goal="BOOKING_CLICK" goalParams={{ from: "massazh_golovy_cta" }} href="/go/zapis/?from=page_massazh_golovy" rel="nofollow"
                className="inline-flex items-center justify-center px-9 py-3.5 bg-sand text-brand rounded-full font-medium hover:bg-white active:scale-[0.98] transition-[transform,background-color] duration-[220ms]"
              >
                Записаться онлайн
              </TrackedLink>
              <TrackedLink
                goal="PHONE_CLICK" goalParams={{ from: "massazh_golovy_cta" }} href="tel:+79013201050"
                className="inline-flex items-center justify-center px-9 py-3.5 border border-sand/40 text-sand rounded-full hover:bg-sand hover:text-brand active:scale-[0.98] transition-[transform,background-color,color] duration-[220ms]"
              >
                +7 (901) 320-10-50
              </TrackedLink>
              <TrackedLink
                goal="TG_CLICK" goalParams={{ from: "massazh_golovy_cta" }} href="https://t.me/Istova_spa"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-9 py-3.5 border border-sand/40 text-sand rounded-full hover:bg-sand hover:text-brand active:scale-[0.98] transition-[transform,background-color,color] duration-[220ms]"
              >
                Написать администратору
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
