import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import TrackedLink from "../components/TrackedLink";
import Footer from "../components/Footer";
import Reviews from "../components/Reviews";
import LandingHero from "../components/LandingHero";
import CertificateOrder from "../components/CertificateOrder";
import { SplitBlock, PhotoStrip, ProgramCards, FeatureRow, FaqBlock, ShortAnswer } from "../components/LandingBlocks";
import { programs } from "../lib/programs-data";

/**
 * Посадочная под подарочные сертификаты.
 *
 * Зачем: запрос «подарочный сертификат спа» не отрабатывала ни одна страница —
 * на главной есть блок и позиция в фиде, отдельной страницы не было.
 * В Директе за 22 дня августа запросы про сертификаты съели 2438 ₽ при 2 заявках,
 * причём «купить сертификат на спа» 75 ₽ и «купить подарочный сертификат в спа
 * салон в спб» 68 ₽ уходили на главную. Тема сезонная, к декабрю растёт кратно.
 */

const SITE_URL = "https://istova.ru";
const URL = `${SITE_URL}/podarochnyy-sertifikat/`;
// 03.12.2026: «купить» в начале title. По «подарочный сертификат спа спб» Истовы нет в топ-20 Яндекса,
// а у 6 из первых 12 результатов (Flowwow, Emprana, BonThai, Carelica, Маркет…) слово «купить» в заголовке.
// В описание добавлен Новый год: в декабре это главный повод, запросы с ним растут кратно.
const TITLE = "Купить подарочный сертификат в спа и на массаж в СПб от 5000 ₽ · Истова";
const DESCRIPTION =
    "Подарочный сертификат в спа-салон и на массаж в Санкт-Петербурге: на сумму или на ритуал, от 5000 ₽. К Новому году, женщине, паре или себе. Электронный за час, действует полгода.";
// 03.12.2026: блок «Коротко», как на четырёх соседних посадочных (26.11), чтобы у Алисы и быстрых ответов был цельный ответ.
const SHORT =
  "Подарочный сертификат в Истову можно купить на сумму от 5000 ₽ или на конкретный ритуал: на одного или для двоих, от 12 000 ₽ за пару. Электронный приходит на почту в день оформления, обычно в течение часа, бумажный в конверте забирают в салоне на Беринга, 23 корпус 2. Сертификат действует полгода с даты покупки, время визита человек выбирает сам. Оформить можно, не приезжая в салон: написать администратору в Telegram @Istova_spa или позвонить.";

const SLUGS = ["yav", "zarya-volosy", "sumerki-telo", "kedr", "lada", "kedr-lada", "opora"];
const GIFT_PROGRAMS = programs.filter((p) => SLUGS.includes(p.slug));

const PHOTOS: Record<string, string> = {
  "yav": "/gallery/2026-11/poyushchaya-chasha.webp",
  "zarya-volosy": "/gallery/2026-11/kamennaya-maska.webp",
  "sumerki-telo": "/gallery/2026-11/meshochki-ruki-h.webp",
  "kedr": "/gallery/2026-11/kamni-h.webp",
  "lada": "/gallery/2026-11/guasha-h.webp",
  "kedr-lada": "/gallery/2026-09/sauna-dvoe.webp",
};

const FAQ = [
  {
    q: "Сколько стоит подарочный сертификат в спа?",
    a: "Сертификат оформляется на любую сумму от 5000 рублей. Сертификат на парный ритуал для двоих начинается от 12 000 рублей, на большие программы с сауной и уходом за волосами от 21 000 рублей.",
  },
  {
    q: "Сертификат на сумму или на конкретную программу?",
    a: "Можно и так, и так. На сумму удобнее, когда вы не знаете, что человеку ближе: он сам выберет ритуал и при желании доплатит разницу. На конкретную программу лучше, когда вы уверены в выборе и хотите, чтобы подарок читался сразу.",
  },
  {
    q: "Сколько действует сертификат?",
    a: "Шесть месяцев с даты покупки. Этого хватает, чтобы спокойно выбрать время и не бежать записываться в последнюю неделю.",
  },
  {
    q: "Бумажный или электронный?",
    a: "На ваш выбор. Электронный приходит на почту и его можно переслать в мессенджере, это удобно, когда подарок нужен сегодня. Бумажный забираете в салоне на Беринга, 23 корпус 2, он в плотном конверте и выглядит как подарок, а не как чек.",
  },
  {
    q: "Как быстро оформить сертификат?",
    a: "Электронный делаем в течение дня, часто за час. Достаточно написать или позвонить, выбрать сумму или программу и оплатить. За бумажным приезжайте в салон, он будет готов к вашему приходу.",
  },
  {
    q: "Что если человеку не подойдёт время или программа?",
    a: "Время он выбирает сам при записи, никаких привязок к дате в сертификате нет. Если захочет другой ритуал вместо указанного, администратор пересчитает: разницу можно доплатить на месте.",
  },
  {
    q: "Это сертификат на спа или на массаж?",
    a: "И на то, и на другое: массаж входит в ритуалы как часть программы. В ЯВИ это работа со спиной, плечами и руками, в СУМЕРКАХ массаж тела 45 минут, в КЕДРЕ массаж тёплыми камнями. Отдельно есть короткие практики: расслабляющий массаж 60 и 90 минут, массаж кистей и стоп. Сертификатом на сумму можно оплатить любой вариант.",
  },
  {
    q: "Что подарить женщине, если не знаешь, что ей ближе?",
    a: "Берите сертификат на сумму, а не на конкретный ритуал. Она сама выберет: кому-то ближе работа с головой и волосами, кому-то массаж тела и сауна. Если хочется, чтобы подарок читался сразу, возьмите ЯВЬ за 6800: это ритуал знакомства, где собраны все ключевые практики понемногу.",
  },
  {
    q: "Можно купить сертификат онлайн, не приезжая в салон?",
    a: "Да. Напишите в мессенджер или позвоните, выберите сумму или программу и оплатите. Электронный сертификат придёт на почту, его можно сразу переслать тому, кому он предназначен. В салон ехать нужно только за бумажным вариантом в конверте.",
  },
  {
    q: "Успею купить сертификат к Новому году?",
    a: "Да. Электронный сертификат приходит на почту в день оформления, обычно в течение часа: его можно распечатать или переслать прямо к празднику. Бумажный в конверте будет готов к вашему приезду в салон. Сертификат, купленный в декабре, действует до июня, так что визит не нужно втискивать в январские праздники.",
  },
  {
    q: "Можно подарить сертификат на двоих?",
    a: "Да, парные ритуалы проходят в смежных кабинетах, двое гостей рядом. Такой сертификат чаще берут на годовщину или на день рождения паре.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: [
    "подарочный сертификат спа",
    "сертификат на массаж спб",
    "сертификат в спа салон спб",
    "подарочный сертификат спа спб женщине",
    "спа в подарок спб",
    "купить сертификат в спа салон",
    "сертификат на массаж в подарок женщине",
    "подарочный сертификат на массаж головы",
    "спа для двоих подарочный сертификат спб",
    "купить подарочный сертификат в спа спб",
    "сертификат в спа на новый год спб",
    "подарок на новый год женщине спа",
    "Истова",
  ],
  authors: [{ name: "Истова", url: SITE_URL }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", url: URL, siteName: "Истова", title: TITLE, description: DESCRIPTION, locale: "ru_RU",
    images: [{ url: `${SITE_URL}/og-image.webp`, width: 1200, height: 630, alt: "Подарочный сертификат в спа Истова" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/og-image.webp`] },
};

export default function SertifikatPage() {
  const PRODUCT_JSONLD = {
    "@context": "https://schema.org", "@type": "Product", "@id": `${URL}#product`,
    name: "Подарочный сертификат в спа Истова",
    description: DESCRIPTION,
    category: "Подарочный сертификат",
    brand: { "@type": "Brand", name: "Истова" },
    image: [`${SITE_URL}/certificates/blank.webp`],
    url: URL,
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "5000", highPrice: "21000", priceCurrency: "RUB",
      offerCount: GIFT_PROGRAMS.length,
      availability: "https://schema.org/InStock",
      url: URL,
      seller: { "@id": `${SITE_URL}/#organization` },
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
      { "@type": "ListItem", position: 2, name: "Подарочный сертификат", item: URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }} />
      <Header />

      <main className="bg-sand">
        <LandingHero
          eyebrow="Санкт-Петербург · Васильевский остров"
                    title="Подарочный сертификат в спа и на массаж"
          lead="На сумму или на конкретный ритуал. Бумажный в конверте или электронный на почту. Действует полгода, время человек выбирает сам."
          ctaFrom="sertifikat_hero"
          ctaLabel="Заказать сертификат"
          ctaHref="#zakaz-sertifikata"
          priceHint="от 5000 ₽ · оформляем за день"
        />

        <div className="container mx-auto px-6 max-w-5xl">
          <nav className="text-xs uppercase tracking-widest text-brand/50 pt-8">
            <Link href="/" className="hover:text-brand">Главная</Link>
            <span className="mx-2">·</span>
            <span className="text-brand">Подарочный сертификат</span>
          </nav>

          <ShortAnswer text={SHORT} />

          <SplitBlock
            title="Что именно вы дарите"
            paragraphs={[
              "Сертификат на ритуал отличается от подарка вещью тем, что его нельзя отложить в шкаф. Человек приходит, ложится, и два часа за него всё решают другие: какая температура воды, когда подадут чай, сколько длится тишина.",
                            "Чаще всего его берут тем, кто сам до спа не дойдёт. Не потому что не хочет, а потому что в списке дел это всегда последняя строчка. Сертификат эту строчку двигает наверх.",
              "Одним сертификатом закрываются оба запроса. Если ищете сертификат на массаж, он подойдёт: массаж входит в каждый ритуал, а есть и отдельные практики на 60 и 90 минут. Если ищете подарочный сертификат в спа салон, это тоже про нас, только спа у нас камерное, без бассейна и очередей.",
              "Спа в подарок обычно берут женщине на день рождения или просто так, реже паре на годовщину и совсем редко себе, хотя последнее мы только одобряем.",
            ]}
            photo="/gallery/2026-09/sertifikat-v-rukah.webp"
            photoAlt="Подарочный сертификат Истовы в конверте"
          />

          <FeatureRow
            items={[
              { title: "На сумму или на программу", text: "На сумму человек выберет ритуал сам. На конкретную программу подарок читается сразу, когда вы уверены в выборе." },
              { title: "Полгода на визит", text: "Шесть месяцев с даты покупки. Никакой привязки к дате, время выбирает сам гость при записи." },
              { title: "Бумажный или электронный", text: "Электронный приходит на почту за час, его можно переслать. Бумажный в плотном конверте, забираете в салоне." },
            ]}
          />

          {/* 03.12.2026: сезонный блок к Новому году. Фото Кати: настоящий бумажный сертификат у ёлки в салоне.
              После праздников заменить на нейтральный блок (14 февраля, 8 марта) или убрать. */}
          <SplitBlock
            title="Сертификат в спа к Новому году"
            flip
            paragraphs={[
              "Под Новый год сертификат берут чаще всего: его не нужно угадывать по размеру, цвету и вкусу. Человек сам выберет ритуал и время, а вы просто дарите два часа, когда за него всё решают другие.",
              "Электронный приходит на почту в день оформления, обычно в течение часа, поэтому успеть можно даже в последний момент. Бумажный в плотном конверте забираете в салоне на Беринга, 23 корпус 2, он выглядит как подарок под ёлку, а не как распечатка.",
              "Сертификат, купленный в декабре, действует полгода, до июня. Визит не нужно втискивать в январские праздники: можно прийти в обычный будний вечер, когда хочется тишины больше всего.",
            ]}
            photo="/gallery/2026-12/sertifikat-yolka.webp"
            photoAlt="Бумажный подарочный сертификат Истовы у новогодней ёлки в салоне"
          />

          <PhotoStrip
            photo="/certificates/blank.webp"
            alt="Бланк подарочного сертификата Истовы"
            caption="Подарочный сертификат в спа салон выглядит как подарок, а не как чек"
          />

          <ProgramCards title="На какие ритуалы берут сертификат" programs={GIFT_PROGRAMS} photos={PHOTOS} />

          <SplitBlock
            title="Как оформить"
            flip
            paragraphs={[
              "Напишите или позвоните администратору, скажите сумму или название программы. Электронный сертификат уходит на указанную почту в тот же день, обычно в течение часа. Бумажный готовим к вашему приезду на Беринга, 23 корпус 2.",
              "Если дарите паре, скажите об этом сразу: парные ритуалы проходят в смежных кабинетах, и на них лучше бронировать время заранее, особенно на выходные и под праздники.",
            ]}
            photo="/gallery/2026-09/sertifikat-svet.webp"
            photoAlt="Подарочный сертификат Истовы в интерьере салона"
          />

          <section className="pb-4">
            <div className="rounded-[28px] bg-sand-soft border border-brand/10 p-8 md:p-10">
              <div className="text-[11px] uppercase tracking-[0.18em] text-brand/55 mb-4">Ещё по теме</div>
              <div className="grid sm:grid-cols-3 gap-5">
                {[
                  { href: "/spa-dlya-dvoih/", t: "Спа для двоих", d: "Парные ритуалы в смежных кабинетах" },
                  { href: "/massazh-golovy/", t: "Массаж головы в СПб", d: "Азиатская техника с водной дугой" },
                  { href: "/programs/", t: "Все ритуалы", d: "Девять программ с ценами и длительностью" },
                  { href: "/kak-prohodit/", t: "Как проходит визит", d: "От двери до чая, по шагам" },
                  { href: "/blog/chto-takoe-head-spa/", t: "Что такое head spa", d: "Откуда пришла техника и как проходит" },
                  { href: "/spa-vasileostrovskiy/", t: "Спа на Васильевском", d: "10 минут от метро Приморская" },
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
            <h2 className="font-display text-3xl md:text-4xl mb-5">Заказать сертификат</h2>
            <p className="text-base text-sand/80 leading-relaxed mb-9">
              Скажите сумму или название ритуала, остальное сделаем сами.
              Электронный отправим на почту в течение дня, бумажный подготовим к вашему приезду.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <TrackedLink
                goal="CERT_ORDER_CLICK" goalParams={{ from: "sertifikat_cta" }} href="#zakaz-sertifikata"
                className="inline-flex items-center justify-center px-9 py-3.5 bg-sand text-brand rounded-full font-medium hover:bg-white active:scale-[0.98] transition-[transform,background-color] duration-[220ms]"
              >
                Заказать онлайн
              </TrackedLink>
              <TrackedLink
                goal="PHONE_CLICK" goalParams={{ from: "sertifikat_cta" }} href="tel:+79013201050"
                className="inline-flex items-center justify-center px-9 py-3.5 border border-sand/40 text-sand rounded-full hover:bg-sand hover:text-brand active:scale-[0.98] transition-[transform,background-color,color] duration-[220ms]"
              >
                +7 (901) 320-10-50
              </TrackedLink>
              <TrackedLink
                goal="TG_CLICK" goalParams={{ from: "sertifikat_cta" }} href="https://t.me/Istova_spa"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-9 py-3.5 border border-sand/40 text-sand rounded-full hover:bg-sand hover:text-brand active:scale-[0.98] transition-[transform,background-color,color] duration-[220ms]"
              >
                Написать администратору
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>
      <CertificateOrder />
      <Footer />
    </>
  );
}
