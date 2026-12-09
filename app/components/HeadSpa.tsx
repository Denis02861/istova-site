"use client";

import BlurFade from "./magicui/BlurFade";

const items: { src: string; title: string; tagline: string; tags: string[]; href?: string }[] = [
  {
    src: "/gallery/2026-11/duga-arka-v.webp",
    title: "Аква-медитация",
    tagline: "Расслабление глубже классического массажа",
    tags: ["японская школа", "нефритовые скребки", "тёплая вода"],
  },
  {
    src: "/gallery/2026-11/grebni-v.webp",
    title: "Массаж головы",
    // 09.12.2026: карточка стала ссылкой — главная не давала /massazh-golovy/ ни одной ссылки из блока.
    href: "/massazh-golovy/",
    tagline: "Точки, микроциркуляция, живые корни волос",
    // Было «снимает мигрень»: лечебное обещание, а мы не медицина (13.11.2026).
    tags: ["деревянные скребки", "лёгкость в голове"],
  },
  {
    src: "/gallery/2026-11/kriosfery.webp",
    title: "Массаж лица",
    tagline: "Тонус и свежесть, мягкие техники",
    tags: ["тонус кожи", "снятие отёков", "шейно-воротниковая зона"],
  },
];

export default function HeadSpa() {
  return (
    <section id="head-spa" className="py-16 md:py-32 bg-sand-soft relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-6">
          <span className="inline-block px-3 py-1 rounded-full border border-brand/20 text-[10px] uppercase tracking-[0.2em] text-brand/70 font-medium">Наша визитка</span>
        </div>
        <BlurFade delay={0.05} yOffset={16}>
          <h2 className="font-display text-4xl md:text-5xl text-brand mb-4 text-center tracking-tight">Спа для головы</h2>
        </BlurFade>
        <BlurFade delay={0.15} yOffset={16}>
          <p className="text-center text-brand-dark/70 mb-16 max-w-2xl mx-auto leading-relaxed">
            Восточная техника ухода за головой и лицом, её ещё называют head spa. То, за чем возвращаются к нам чаще всего.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {items.map((it, i) => (
            <BlurFade key={i} delay={0.05 + i * 0.1} yOffset={30}>
              <div className="relative aspect-[3/4] soft-edge shadow-[0_25px_70px_-25px_rgba(116,68,54,0.4)] group" style={{ backgroundImage: `url(${it.src})` }}>
                <div className="soft-sharp absolute inset-0">
                  <img
                    src={it.src}
                    alt={it.title}
                    width={720}
                    height={1280}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover animate-ken-burns will-change-transform"
                    style={{ animationDelay: `${i * -4}s` }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 text-sand">
                  <h3 className="font-display text-2xl md:text-3xl mb-2 tracking-tight">
                    {it.href ? (
                      <a href={it.href} className="after:absolute after:inset-0 after:content-[''] underline-offset-4 decoration-sand/40 group-hover:underline">
                        {it.title}
                      </a>
                    ) : (
                      it.title
                    )}
                  </h3>
                  <p className="text-sm md:text-base text-sand/95 mb-3 leading-snug italic">{it.tagline}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] uppercase tracking-widest text-sand/70">
                    {it.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
