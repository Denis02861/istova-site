import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { programs } from "../../lib/programs-data";
import { articles } from "../../lib/blog-data";
import Header from "../../components/Header";
import TrackedLink from "../../components/TrackedLink";
import Footer from "../../components/Footer";
import ProgramTracker from "../../components/ProgramTracker";

const SITE_URL = "https://istova.ru";

const SHORT_DESC: Record<string, string> = {
  "zarya-telo":
    "Утренний ритуал через тело: финская сауна, пилинг с гималайской солью, тонизирующий массаж 45 мин, уход за лицом.",
  "zarya-volosy":
    "Утреннее спа для головы: массаж с криосферами, «Золотая дуга», уход Davines, пенный массаж головы.",
  "sumerki-telo":
    "Вечерний ритуал: сауна с лавандой, кремовый пилинг, обёртывание, спа-массаж 45 мин, согревание кистей и стоп.",
  "sumerki-volosy":
    "Вечернее спа для головы: расслабляющий массаж лица, травяной ритуал, «Золотая дуга», уход Davines.",
  "kedr-lada":
    "Спа для двоих: ей ЛАДА, ему КЕДР — одновременно, каждый со своим мастером. Цена за двоих.",
  "yav":
    "Знакомство с Истовой: массаж спины и плеч, массаж головы, уход за лицом, «Золотая дуга», Davines.",
  "kedr":
    "Мужской ритуал силы: хвойная сауна, кедровый пилинг, бамбук, массаж тёплыми камнями 60 мин, спа для головы.",
  "lada":
    "Женский спа-ритуал: финская сауна, турецкий пилинг кесе, массаж тела 45 мин, гуаша для лица, спа для головы.",
  "rodnik":
    "Бережный ритуал без нагрузки: массаж лица, спа для головы с «Золотой дугой», уход Davines, ритуал лёгкости для ног.",
  "opora":
    "СПА для ног: скраб для стоп, массаж стоп и голеней 30 мин руками, роликами и гуаша, питательный парафин, массаж головы.",
};

const SHORT_TITLE_ACCENT: Record<string, string> = {
  "zarya-volosy": "УТРО · Пробуждение кожи головы",
  "sumerki-volosy": "ВЕЧЕР · Расслабление кожи головы",
};

// Начало title: то, что человек набирает в поиске. До 26.09.2026 title начинался
// с внутреннего названия ритуала («ЗАРЯ | ВОЛОСЫ — head spa...»), и первые два слова
// сниппета не говорили ищущему ничего. У конкурентов в тех же выдачах впереди стоит
// услуга, город и цена. Название ритуала остаётся, но уходит во вторую часть.
const SEO_LEAD: Record<string, string> = {
  "zarya-telo": "Спа для тела в СПб",
  // 16.11.2026: было «Спа для волос и head spa в СПб» — спорило со /spa-dlya-volos/ (Топвизор:
  // Яндекс прыгал между тремя страницами, «спа для волос спб» 2 → 5). Запрос отдан посадочной.
  "zarya-volosy": "Утренний ритуал для волос в СПб",
  "sumerki-telo": "Вечернее спа для тела в СПб",
  "sumerki-volosy": "Вечернее head spa в СПб",
  // 09.12.2026: было «Спа для двоих в СПб» — спорило с посадочной /spa-dlya-dvoih/.
  "kedr-lada": "Парный ритуал с сауной в СПб",
  "yav": "Спа-ритуал в СПб",
  "kedr": "Мужское спа в СПб",
  "lada": "Женское спа в СПб",
  "rodnik": "Бережное спа для головы в СПб",
  "opora": "Спа для ног в СПб",
};

// SEO-суффикс для title: услуга + гео под поисковый спрос (H1/дизайн не затрагивает)
const SEO_SUFFIX: Record<string, string> = {
  "zarya-telo": "спа для тела в СПб, Васильевский",
  "zarya-volosy": "head spa и спа для волос в СПб, Васильевский",
  "sumerki-telo": "спа для тела в СПб, Васильевский",
  "sumerki-volosy": "head spa и спа для волос в СПб",
  "kedr-lada": "парный спа-ритуал в СПб, Васильевский",
  "yav": "спа-ритуал в СПб, Васильевский",
  "kedr": "спа-ритуал для тела в СПб, Васильевский",
  "lada": "женский спа в СПб, Васильевский",
  "rodnik": "женский спа в СПб, Васильевский",
  "opora": "спа для ног и массаж стоп в СПб, Васильевский",
};

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return {};
  const titleAccent = SHORT_TITLE_ACCENT[slug] ?? program.accent ?? "";
  const seoSuffix = SEO_SUFFIX[slug] ?? titleAccent;
  // Вертикальную черту из названия убираем: в title уже есть разделитель, три палки
  // подряд в выдаче читаются как мусор. «ЗАРЯ | ВОЛОСЫ» становится «ЗАРЯ ВОЛОСЫ».
  const nameFlat = program.name.replace(/\s*\|\s*/g, " ");
  const lead = SEO_LEAD[slug];
  const title = lead
    ? `${lead} — ${nameFlat}, ${program.price} · Истова`
    : `${program.name} — ${seoSuffix} | Истова`;
  const rawDesc = SHORT_DESC[slug] ?? program.accent ?? "";
  const description = `${rawDesc} ${program.dur}, ${program.price}.`.replace(/\s+/g, " ").trim();
  const url = `${SITE_URL}/programs/${slug}/`;
  return {
    title,
    description,
    keywords: [
      program.name,
      "спа-ритуал Санкт-Петербург",
      "спа Васильевский остров",
      "Истова",
      `${program.dur} спа`,
    ],
    authors: [{ name: "Истова", url: SITE_URL }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: "Истова",
      title,
      description,
      locale: "ru_RU",
      publishedTime: "2026-06-09T00:00:00+03:00",
      modifiedTime: "2026-07-03T00:00:00+03:00",
      authors: ["Истова"],
      // Своё превью на каждый ритуал: public/og/<slug>.jpg, собирает scripts/build-og.sh.
      // Раньше все девять страниц делили одну картинку и в ленте выглядели одинаково.
      images: [{ url: `${SITE_URL}/og/${program.slug}.jpg`, width: 1200, height: 630, alt: program.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og/${program.slug}.jpg`],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();

  const rawDesc = SHORT_DESC[slug] ?? program.accent ?? "";
  const description = `${rawDesc} ${program.dur}, ${program.price}.`.replace(/\s+/g, " ").trim();
  const url = `${SITE_URL}/programs/${slug}/`;

  // Страница ритуала это карточка конкретного предложения с ценой, поэтому размечаем
  // её как Product, а не Service. Для Service поисковики цену в сниппете не рисуют,
  // для Product с Offer рисуют — у конкурентов в выдаче цена стоит отдельной строкой,
  // а у нас её не было. Сам салон по-прежнему описан в layout.tsx как организация,
  // сюда он входит продавцом.
  const PRODUCT_JSONLD = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: program.name,
    description,
    image: [`${SITE_URL}/og/${program.slug}.jpg`],
    brand: { "@type": "Brand", name: "Истова" },
    category: "Спа-ритуалы",
    url,
    offers: {
      "@type": "Offer",
      price: program.price.replace(/[^\d]/g, ""),
      priceCurrency: "RUB",
      availability: "https://schema.org/InStock",
      url,
      validFrom: "2026-06-09",
      // Без срока Google считает цену протухшей и может не показать её в сниппете.
      priceValidUntil: "2027-12-31",
      seller: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "City", name: "Санкт-Петербург" },
    },
    isRelatedTo: {
      "@type": "Service",
      name: program.name,
      serviceType: program.name,
      provider: { "@id": `${SITE_URL}/#organization` },
    },
  };

  const FAQ_JSONLD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Сколько длится ритуал \"${program.name}\"?`,
        acceptedAnswer: { "@type": "Answer", text: `Продолжительность — примерно ${program.dur}. Точное время зависит от вашего темпа отдыха между этапами.` },
      },
      {
        "@type": "Question",
        name: `Сколько стоит ритуал \"${program.name}\"?`,
        // ОПОРА (с 22.11.2026) только одиночная: у неё нет pair_price, и обещать «вдвоём» нельзя.
        acceptedAnswer: { "@type": "Answer", text: !program.pair_price && program.slug !== "kedr-lada"
          ? `Стоимость — ${program.price}. Это одиночный ритуал, парного варианта нет.`
          : `Стоимость одиночного визита — ${program.price}. Ритуал можно провести вдвоём в двух смежных кабинетах, цена за двоих — ${program.pair_price ?? "уточните у администратора"}.` },
      },
      {
        "@type": "Question",
        name: "Что взять с собой?",
        acceptedAnswer: { "@type": "Answer", text: "Ничего специального. Полотенца, халат, тапочки и уходовая косметика включены. За 1,5-2 часа до визита не рекомендуем плотно есть." },
      },
      {
        "@type": "Question",
        name: "Как записаться?",
        acceptedAnswer: { "@type": "Answer", text: "Через форму на сайте, по телефону +7 (901) 320-10-50 или в Telegram @Istova_spa. Администратор свяжется в течение часа." },
      },
    ],
  };

  const BREADCRUMB_JSONLD = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Программы",
        item: `${SITE_URL}/programs/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: program.name,
        item: url,
      },
    ],
  };

  const related = programs.filter((p) => p.slug !== slug).slice(0, 4);

  // Статьи, которые сами указывают на этот ритуал через programSlug.
  // Если таких нет, ничего не подставляем: случайная статья тут только мешает.
  const relatedArticles = articles.filter((a) => a.programSlug === slug).slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
      <ProgramTracker slug={slug} />
      <Header />
      <main className="bg-sand py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Хлебные крошки */}
          <nav className="text-xs uppercase tracking-widest text-brand/60 mb-12">
            <Link href="/" className="hover:text-brand">Главная</Link>
            <span className="mx-2">·</span>
            <Link href="/programs/" className="hover:text-brand">Программы</Link>
            <span className="mx-2">·</span>
            <span className="text-brand">{program.name}</span>
          </nav>

          {/* Заголовок */}
          <header className="mb-12 pb-12 border-b border-brand/10">
            <h1 className="font-display text-4xl md:text-6xl text-brand mb-4 uppercase tracking-wider">
              {program.name}
            </h1>
            {program.accent && (
              <p className="text-sm md:text-base uppercase tracking-widest text-brand/70">
                {program.accent}
              </p>
            )}
            {program.note && (
              <p className="text-sm text-brand/70 italic mt-6">{program.note}</p>
            )}
            <p className="text-base text-brand-dark/85 leading-relaxed mt-8 max-w-2xl">
              {description}
            </p>
          </header>

          {/* Программа */}
          <section className="mb-12">
            <h2 className="text-xs uppercase tracking-widest text-brand/60 mb-6 font-normal">
              Этапы ритуала
            </h2>
            <ul className="space-y-4 text-base text-brand-dark/85 leading-relaxed">
              {program.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-brand/50 shrink-0">/</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            {program.after && (
              <div className="mt-8 pt-6 border-t border-brand/10 text-sm text-brand-dark/85">
                <h2 className="text-xs uppercase tracking-widest text-brand/60 mb-2 font-normal">
                  После
                </h2>
                {program.after}
              </div>
            )}
          </section>

          {program.cosmetics && program.cosmetics.length > 0 && (
            <section className="mb-12 p-8 bg-sand-soft border border-brand/10">
              <h2 className="text-xs uppercase tracking-widest text-brand/60 mb-6 font-normal">
                Косметика и материалы
              </h2>
              <ul className="space-y-3 text-base text-brand-dark/85 leading-relaxed">
                {program.cosmetics.map((c, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-brand/50 shrink-0">·</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Цена и запись */}
          <section className="mb-20 flex flex-wrap items-end justify-between gap-8 pt-8 border-t border-brand/10">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-brand/60 mb-1 font-normal">
                Длительность
              </h3>
              <div className="text-2xl text-brand-dark">~ {program.dur}</div>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-widest text-brand/60 mb-1 font-normal">
                Одному
              </h3>
              <div className="font-display text-3xl md:text-4xl text-brand">{program.price}</div>
            </div>
            {program.pair_price && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-brand/60 mb-1 font-normal">
                  Вдвоём · выгоднее
                </h3>
                <div className="font-display text-3xl md:text-4xl text-brand">{program.pair_price}</div>
                <div className="text-xs text-brand/60 mt-1">
                  в двух смежных кабинетах ·{" "}
                  {/* Осмысленная ссылка на раздел для двоих с точным анкором.
                      До этого на /spa-dlya-dvoih/ вели только шапка и подвал, поэтому
                      по запросу «спа для двоих» Яндекс показывал главную, а страница
                      висела на 96 месте (Топвизор, 18.09.2026). */}
                  <Link href="/spa-dlya-dvoih/" className="underline underline-offset-2 decoration-brand/30 hover:decoration-brand">
                    спа для двоих в СПб
                  </Link>
                </div>
              </div>
            )}
            <TrackedLink
              goal="BOOKING_CLICK"
              goalParams={{from:"program_page", slug: program.slug}}
              href={`/go/zapis/?from=page_program_${program.slug.replace(/-/g, "_")}`} rel="nofollow"
              className="text-sm uppercase tracking-widest px-8 py-4 border border-brand text-brand hover:bg-brand hover:text-sand transition-colors"
            >
              Записаться на ритуал
            </TrackedLink>
          </section>

          {/* FAQ */}
          <section className="mb-16 border-t border-brand/10 pt-12">
            <h2 className="text-xs uppercase tracking-widest text-brand/60 mb-8 font-normal">Частые вопросы</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg text-brand mb-2">Сколько длится ритуал?</h3>
                <p className="text-sm text-brand-dark/80 leading-relaxed">Продолжительность — примерно {program.dur}. Точное время зависит от вашего темпа отдыха между этапами.</p>
              </div>
              <div>
                <h3 className="font-display text-lg text-brand mb-2">Сколько стоит ритуал?</h3>
                <p className="text-sm text-brand-dark/80 leading-relaxed">
                  {!program.pair_price && program.slug !== "kedr-lada" ? (
                    <>Стоимость — {program.price}. Это одиночный ритуал, парного варианта нет. Ритуалы вдвоём собраны в разделе{" "}</>
                  ) : (
                    <>Стоимость одиночного визита — {program.price}. Ритуал можно провести вдвоём
                  в двух смежных кабинетах{program.pair_price ? `, за двоих ${program.pair_price}` : ""}:
                  все парные варианты собраны в разделе{" "}</>
                  )}
                  <Link href="/spa-dlya-dvoih/" className="underline underline-offset-2 decoration-brand/30 hover:decoration-brand">
                    спа для двоих
                  </Link>.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg text-brand mb-2">Что взять с собой?</h3>
                <p className="text-sm text-brand-dark/80 leading-relaxed">Ничего специального. Полотенца, халат, тапочки и уходовая косметика включены. За 1,5-2 часа до визита не рекомендуем плотно есть.</p>
              </div>
              <div>
                <h3 className="font-display text-lg text-brand mb-2">Как записаться?</h3>
                <p className="text-sm text-brand-dark/80 leading-relaxed">Через форму на сайте, по телефону <TrackedLink goal="PHONE_CLICK" goalParams={{from:"program_page"}} href="tel:+79013201050" className="underline hover:text-brand">+7 (901) 320-10-50</TrackedLink> или в Telegram <TrackedLink goal="TG_CLICK" goalParams={{from:"program_page"}} href="https://t.me/Istova_spa" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand">@Istova_spa</TrackedLink>. Администратор свяжется в течение часа.</p>
              </div>
            </div>
          </section>

          {/* Другие программы */}
          <section className="border-t border-brand/10 pt-12">
            <h2 className="text-xs uppercase tracking-widest text-brand/60 mb-8 text-center font-normal">
              Другие ритуалы Истовы
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/programs/${p.slug}/`}
                  className="border border-brand/10 p-6 hover:border-brand/30 hover:-translate-y-0.5 transition-all bg-sand-soft"
                >
                  <div className="font-display text-2xl text-brand uppercase tracking-wider mb-2">
                    {p.name}
                  </div>
                  {p.accent && (
                    <div className="text-xs uppercase tracking-widest text-brand/60 mb-3">
                      {p.accent}
                    </div>
                  )}
                  <div className="text-sm text-brand-dark/70">
                    {p.dur} · {p.price}
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Обратная связь с блогом. Статьи давно ссылаются на ритуалы через
              programSlug, а со страниц ритуалов на блог не вело ни одной ссылки.
              Связь была односторонней, из-за чего вес статей никуда не возвращался. */}
          {relatedArticles.length > 0 && (
            <section className="mb-16 border-t border-brand/10 pt-12">
              <h2 className="text-xs uppercase tracking-widest text-brand/60 mb-8 text-center font-normal">
                Почитать по теме
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {relatedArticles.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/blog/${a.slug}/`}
                    className="group border border-brand/10 p-6 hover:border-brand/30 hover:-translate-y-0.5 transition-all bg-sand-soft"
                  >
                    <div className="font-display text-xl text-brand mb-2 leading-snug group-hover:text-brand-dark transition-colors">
                      {a.h1}
                    </div>
                    <div className="text-sm text-brand-dark/70 leading-relaxed">
                      {a.description.length > 120 ? a.description.slice(0, 120) + "..." : a.description}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
