import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import TrackedLink from "../components/TrackedLink";
import Footer from "../components/Footer";
import Reviews from "../components/Reviews";
import LandingHero from "../components/LandingHero";
import { SplitBlock, PhotoStrip, ProgramCards, FeatureRow, FaqBlock, ShortAnswer, PriceCards } from "../components/LandingBlocks";
import { programs } from "../lib/programs-data";
import { practices, MASSAGE, priceLine, MASSAGE_LANDING } from "../lib/practices-data";
import { RATING } from "../lib/rating";

/**
 * Гео-посадочная под Васильевский остров.
 *
 * Зачем: по запросам «спа на васильевском острове» (16 место), «массаж на
 * васильевском острове» (24) и «салон красоты на васильевском» (40) Яндекс
 * показывал главную, отдельной страницы под район не было вовсе.
 * Проверено Топвизором 18.09.2026.
 */

const SITE_URL = "https://istova.ru";
const URL = `${SITE_URL}/spa-vasileostrovskiy/`;
const TITLE = "Спа на Васильевском острове: ритуалы у м. Приморская | Истова";
// 09.12.2026: на первый экран и в description — массаж от 4 300 ₽ (раньше стояло только «от 6500»
// за ритуал, а по «массажу на Васильевском» соседи показывают цену массажа).
const MASSAGE_PRICE = (MASSAGE.priceLine.match(/\d[\d\s\u00a0]*₽/) || [""])[0];
const DESCRIPTION =
  `Спа на Васильевском острове, 256 м², 10 минут пешком от м. Приморская. Массаж от ${MASSAGE_PRICE}, спа-ритуалы от 6 500 ₽, финская сауна. ${RATING.value},0 на Яндекс Картах, ул. Беринга, 23 к. 2.`;
const YANDEX_ORG = "https://yandex.ru/maps/org/istova/63939829435/";

// 26.11.2026: блок «Коротко» и раздел про массаж. «Массаж на васильевском острове» мы держим
// на 5-м месте главной страницей, а здесь про массаж не было ни слова. Цены из practices-data.
const WARM = practices.find((p) => p.slug === "teplyy-massazh-tela");
const STONE = practices.find((p) => p.slug === "energiya-kamnya");
const MASSAGE_FROM = (MASSAGE.priceLine.match(/\d[\d\s\u00a0]*₽/) || [""])[0];
const SHORT =
  `Истова — спа-пространство на Васильевском острове площадью 256 м², на улице Беринга, 23 к. 2, в десяти минутах пешком от метро Приморская. Здесь делают спа для головы с тёплой водой на «золотой дуге» и расслабляющий массаж тела, есть финская сауна и чайная. Отдельный массаж на 60 или 90 минут стоит от ${MASSAGE_FROM}, спа-ритуалы от 6 500 до 11 900 ₽, для двоих от 12 000 ₽ за пару. Работаем каждый день с 10 до 22, рядом бесплатная парковка. Район жилой и тихий, рядом залив, поэтому сюда приезжают и с Петроградской, и из центра.`;

const SLUGS = ["yav", "rodnik", "zarya-volosy", "sumerki-telo", "kedr", "lada"];
const LOCAL_PROGRAMS = programs.filter((p) => SLUGS.includes(p.slug));

const PHOTOS: Record<string, string> = {
  "yav": "/gallery/2026-11/poyushchaya-chasha.webp",
  "rodnik": "/gallery/2026-11/pennyy-massazh-2.webp",
  "zarya-volosy": "/gallery/2026-11/kamennaya-maska.webp",
  "sumerki-telo": "/gallery/2026-11/meshochki-ruki-h.webp",
  "kedr": "/gallery/2026-11/kamni-h.webp",
  "lada": "/gallery/2026-11/guasha-h.webp",
};

const FAQ = [
  {
    q: "Где именно находится спа на Васильевском острове?",
    a: "Санкт-Петербург, улица Беринга, 23 корпус 2. Это север Васильевского острова, десять минут пешком от станции метро Приморская. Вход со стороны двора, ориентир — вывеска Истова.",
  },
  {
    q: "Как добраться от метро Приморская?",
    a: "От выхода из метро идти по Наличной улице в сторону улицы Беринга, дальше налево. Пешком выходит около десяти минут спокойным шагом. Для гостей на автомобиле есть бесплатная парковка рядом.",
  },
  {
    q: "Чем спа на Васильевском отличается от салонов в центре?",
    a: "Тише. В центре спа-салоны часто стоят в проходных местах, с окнами на оживлённую улицу. Здесь жилой район у залива, и тишина начинается ещё до входа. Плюс 256 м² на несколько кабинетов, поэтому гости не пересекаются.",
  },
  {
    q: "Можно ли приехать с Петроградской или из центра?",
    a: "Да, от Петроградской и центра дорога занимает 20-30 минут. Многие гости приезжают именно ради того, чтобы выйти из плотного города и провести пару часов в тишине.",
  },
  {
    q: "Сколько стоит спа на Васильевском острове?",
    a: `Расслабляющий массаж — от ${MASSAGE_PRICE.replace(" ₽", " рублей")} за 60 минут. Спа-ритуалы начинаются от 6 500 рублей за 70 минут, парные — от 12 000 рублей за двоих. Точную цену под выбранную программу подскажет администратор при записи.`,
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: [
    "спа на васильевском острове",
    "массаж на васильевском острове",
    "спа васильевский остров",
    "салон красоты на васильевском",
    "спа у метро приморская",
    "Истова",
  ],
  authors: [{ name: "Истова", url: SITE_URL }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", url: URL, siteName: "Истова", title: TITLE, description: DESCRIPTION, locale: "ru_RU",
    images: [{ url: `${SITE_URL}/og-image.webp`, width: 1200, height: 630, alt: "Спа на Васильевском острове" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/og-image.webp`] },
};

export default function VasileostrovskiyPage() {
  const SERVICE_JSONLD = {
    "@context": "https://schema.org", "@type": "Service", "@id": `${URL}#service`,
    serviceType: "Спа-ритуалы", name: "Спа на Васильевском острове", description: DESCRIPTION,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "Place", name: "Васильевский остров" },
      { "@type": "City", name: "Санкт-Петербург" },
    ],
    url: URL,
    offers: { "@type": "AggregateOffer", lowPrice: MASSAGE_PRICE.replace(/\D/g, ""), priceCurrency: "RUB", availability: "https://schema.org/InStock", url: URL },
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
      { "@type": "ListItem", position: 2, name: "Спа на Васильевском острове", item: URL },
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
          eyebrow="Санкт-Петербург · 10 минут от м. Приморская"
          title="Спа на Васильевском острове"
          lead="256 м² тишины на севере Васильевского. Спа для головы, массаж, финская сауна и чай в лаунже, без соседства с проходной улицей."
          ctaFrom="vasileostrovskiy_hero"
          priceHint={`массаж от ${MASSAGE_PRICE} · ритуалы от 6 500 ₽`}
        />

        <div className="container mx-auto px-6 max-w-5xl">
          <nav className="text-xs uppercase tracking-widest text-brand/50 pt-8">
            <Link href="/" className="hover:text-brand">Главная</Link>
            <span className="mx-2">·</span>
            <span className="text-brand">Спа на Васильевском острове</span>
          </nav>

          <ShortAnswer text={SHORT} />

          <SplitBlock
            title="Почему именно здесь"
            paragraphs={[
              "Истова стоит на улице Беринга, это север Васильевского острова, десять минут пешком от метро Приморская. Район жилой и спокойный: рядом залив, вечером здесь тихо даже на улице.",
              "Для спа это важнее, чем кажется. Расслабление начинается не в кабинете, а по дороге. Когда до двери идёшь через плотный поток центра, первые двадцать минут ритуала уходят на то, чтобы просто перестать спешить.",
            ]}
            photo="/gallery/2026-11/duga-greben.webp"
            photoAlt="Спа-зона Истовы на Васильевском острове"
          />

          <FeatureRow
            items={[
              { title: "10 минут от метро", text: "От Приморской по Наличной улице до Беринга. Пешком, без пересадок и маршруток." },
              { title: "256 м² на несколько кабинетов", text: "Гости не пересекаются в коридорах. Для спа это ощутимо: никто не ждёт своей очереди на виду у других." },
              { title: "Есть где оставить машину", text: "Бесплатная парковка рядом с пространством. Из других районов доезжают за 20-30 минут." },
            ]}
          />

          <PhotoStrip
            photo="/gallery/2026-11/vstrecha-resepshn.webp"
            alt="Стойка Истовы на Васильевском острове"
            caption="Тишина начинается ещё до входа"
          />

          <ProgramCards title="Ритуалы, которые здесь проходят" programs={LOCAL_PROGRAMS} photos={PHOTOS} />

          <PriceCards
            title="Массаж на Васильевском острове"
            items={[
              { name: MASSAGE.name, text: "Если нужен просто массаж, без большого ритуала: час или полтора медленных глубоких техник.", prices: MASSAGE.priceLine, href: MASSAGE_LANDING },
              ...(WARM ? [{ name: WARM.name, text: WARM.desc, prices: priceLine(WARM), href: `/praktiki/${WARM.slug}/` }] : []),
              ...(STONE ? [{ name: STONE.name, text: STONE.desc, prices: priceLine(STONE), href: `/praktiki/${STONE.slug}/` }] : []),
            ]}
          />
          <p className="text-sm text-brand-dark/75 leading-relaxed -mt-6 mb-6 max-w-3xl">
            Массаж головы у нас с тёплой водой на «золотой дуге», с работой с шеей и плечами. Он входит в спа-ритуалы
            для головы от 6 800 ₽: <Link href="/massazh-golovy/" className="underline underline-offset-4 hover:text-brand">массаж головы</Link>,{" "}
            <Link href="/praktiki/" className="underline underline-offset-4 hover:text-brand">все практики</Link>,{" "}
            <Link href="/spa-dlya-dvoih/" className="underline underline-offset-4 hover:text-brand">спа для двоих</Link>.
          </p>

          <SplitBlock
            title="Что рядом на острове"
            flip
            paragraphs={[
              // 09.12.2026: убран «парк 300-летия» — он в Приморском районе, не на острове.
              "Гости часто совмещают визит с прогулкой: от нас недалеко до набережной. После ритуала это работает лучше, чем сразу нырять обратно в дела.",
              "Если вы живёте на Васильевском, дорога занимает считанные минуты, и спа перестаёт быть событием, ради которого надо выкраивать полдня. Многие приходят раз в две-три недели просто потому, что близко.",
            ]}
            photo="/gallery/2026-11/chay.webp"
            photoAlt="Чай в лаунж-зоне после ритуала"
          />

          <section className="pb-4">
            <div className="rounded-[28px] bg-sand-soft border border-brand/10 p-8 md:p-10">
              <div className="text-[11px] uppercase tracking-[0.18em] text-brand/55 mb-4">Ещё по теме</div>
              <div className="grid sm:grid-cols-3 gap-5">
                {[
                  { href: "/massazh-golovy/", t: "Массаж головы в СПб", d: "Азиатская техника с водной дугой" },
                  { href: "/spa-dlya-dvoih/", t: "Спа для двоих", d: "Парные ритуалы в смежных кабинетах" },
                  { href: "/rasslablyayushchiy-massazh/", t: "Расслабляющий массаж", d: "Когда напряжение копилось неделями" },
                  { href: "/blog/chto-takoe-head-spa/", t: "Что такое head spa", d: "Откуда пришла техника и как проходит" },
                  { href: "/blog/kak-rasslabitsya/", t: "Как расслабиться", d: "Что работает, а что кажется отдыхом" },
                  { href: "/blog/sheya-posle-raboty/", t: "Шея после работы", d: "Почему затекает и что с этим делать" },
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
            <h2 className="font-display text-3xl md:text-4xl mb-5">Записаться на Васильевском</h2>
            <p className="text-base text-sand/80 leading-relaxed mb-9">
              Санкт-Петербург, ул. Беринга, 23 к. 2. Десять минут пешком от метро Приморская.
              Администратор поможет выбрать ритуал и время.{" "}
              <a href={YANDEX_ORG} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-sand/40 hover:decoration-sand">
                Истова на Яндекс Картах
              </a>
              : маршрут и отзывы.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <TrackedLink
                goal="BOOKING_CLICK" goalParams={{ from: "vasileostrovskiy_cta" }} href="/go/zapis/?from=page_vasileostrovskiy" rel="nofollow"
                className="inline-flex items-center justify-center px-9 py-3.5 bg-sand text-brand rounded-full font-medium hover:bg-white active:scale-[0.98] transition-[transform,background-color] duration-[220ms]"
              >
                Записаться онлайн
              </TrackedLink>
              <TrackedLink
                goal="PHONE_CLICK" goalParams={{ from: "vasileostrovskiy_cta" }} href="tel:+79013201050"
                className="inline-flex items-center justify-center px-9 py-3.5 border border-sand/40 text-sand rounded-full hover:bg-sand hover:text-brand active:scale-[0.98] transition-[transform,background-color,color] duration-[220ms]"
              >
                +7 (901) 320-10-50
              </TrackedLink>
              <TrackedLink
                goal="TG_CLICK" goalParams={{ from: "vasileostrovskiy_cta" }} href="https://t.me/Istova_spa"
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
