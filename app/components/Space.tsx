"use client";

import BlurFade from "./magicui/BlurFade";
import Reveal from "./Reveal";

type Zone = { title: string; desc: string; img: string };

const zones: Zone[] = [
  { title: "Спа для головы",   desc: "Азиатская техника, аква-медитация с водной дугой",           img: "/gallery/2026-11/pennyy-massazh.webp" },
  { title: "Финская сауна",    desc: "70-90°C — расслабление мышц, дополняет уходы за телом",     img: "/gallery/2026-11/sauna-t.webp" },
  { title: "Ритуалы для тела", desc: "Скрабирование натуральными скрабами, тёплые обёртывания",  img: "/gallery/2026-11/travyanoy-meshochek.webp" },
  { title: "Массаж",           desc: "Мастера владеют техниками расслабляющего массажа",           img: "/gallery/2026-11/kamni.webp" },
  { title: "Настройка",        desc: "Первые минуты — плавное переключение из внешней суеты",      img: "/gallery/2026-11/poyushchaya-chasha-t.webp" },
  { title: "Спа-зона",         desc: "Приватные кабинеты, чайная комната, зона тишины",           img: "/gallery/2026-11/interer.webp" },
];

export default function Space() {
  return (
    <section id="space" className="py-16 md:py-24 bg-sand-soft fade-top-sand relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-6">
          <span className="inline-block px-3 py-1 rounded-full border border-brand/20 text-[10px] uppercase tracking-[0.2em] text-brand/70 font-medium">Пространство</span>
        </div>
        <BlurFade delay={0.05} yOffset={16}>
          <h2 className="font-display text-4xl md:text-5xl text-brand mb-4 text-center tracking-tight">256 м² — из чего сложены ритуалы</h2>
        </BlurFade>
        <BlurFade delay={0.15} yOffset={16}>
          {/* Контекстные ссылки на посадочные страницы с точными анкорами.
              Раньше на них вели только меню и подвал, поэтому по своим запросам
              Яндекс показывал главную вместо этих страниц (Топвизор, 18.09.2026:
              «расслабляющий спа массаж» 14 место, «спа массаж головы» 1, но кликов нет). */}
          <p className="text-center text-brand-dark/70 mb-10 md:mb-16 max-w-2xl mx-auto leading-relaxed">
            Каждая зона работает вместе с другими. Плавные переходы между теплом и прохладой.
            Отсюда складываются{" "}
            <a href="/massazh-golovy/" className="underline underline-offset-2 decoration-brand/30 hover:decoration-brand">
              массаж головы в СПб
            </a>
            ,{" "}
            <a href="/rasslablyayushchiy-massazh/" className="underline underline-offset-2 decoration-brand/30 hover:decoration-brand">
              расслабляющий массаж
            </a>{" "}
            и{" "}
            <a href="/antistress/" className="underline underline-offset-2 decoration-brand/30 hover:decoration-brand">
              антистресс-ритуалы
            </a>
            .
          </p>
        </BlurFade>
        {/* С 19.12.2026 на телефоне лента с прокруткой вбок: шесть кадров 9:16 в столбик
            занимали пять экранов. С планшета и компьютера сетка как была. */}
        <Reveal stagger={140} className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-6 px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 md:grid-cols-3 sm:gap-5 md:gap-7 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0">
          {zones.map((z, i) => (
            <div
              key={i}
              className="group relative aspect-[9/16] overflow-hidden soft-edge cursor-default shrink-0 w-[62%] snap-center sm:w-auto"
              style={{ backgroundImage: `url(${z.img})` }}
            >
              {/* Изображение — плавный zoom при hover, без наклона */}
              <div className="soft-sharp absolute inset-0">
                <img
                  src={z.img}
                  alt={z.title}
                  width={720}
                  height={1280}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.08]"
                />
              </div>
            </div>
          ))}
        </Reveal>
        <p className="sm:hidden text-center text-xs text-brand/50 mt-4 tracking-wide">листайте вбок →</p>
      </div>
    </section>
  );
}
