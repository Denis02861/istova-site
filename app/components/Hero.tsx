"use client";

import { track } from "../lib/track";
import NumberTicker from "./magicui/NumberTicker";
import Aurora from "./magicui/Aurora";
import BlurFade from "./magicui/BlurFade";
import { RATING } from "../lib/rating";

// 1 отзыв, 2 отзыва, 5 отзывов
const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export default function Hero() {
  return (
    <section id="hero" className="min-h-[100dvh] flex items-center justify-center bg-sand relative pt-20 overflow-hidden">
      <Aurora />
      <div className="container mx-auto px-6 text-center relative z-10">
        <BlurFade instant delay={0} yOffset={20}>
          <img
            src="/logo/istova-wordmark.webp"
            alt="ИСТŌВА"
            fetchPriority="high" decoding="async" className="h-20 md:h-28 w-auto mx-auto mb-6" width={728} height={218} />
        </BlurFade>

        <BlurFade instant delay={0.05} yOffset={18}>
          <p className="font-display italic text-2xl md:text-4xl text-brand mb-6 max-w-2xl mx-auto leading-snug">
            Не нужен особый день,<br/>чтобы почувствовать себя особенной
          </p>
        </BlurFade>

        <BlurFade instant delay={0.1} yOffset={14}>
          {/* Видимый H1: тот же вид, что был у служебной строки, но заголовок
              теперь читают и гость, и поисковик. Раньше он стоял скрытым (sr-only). */}
          <h1 className="text-xs md:text-sm tracking-widest uppercase text-brand/60 mb-5 font-normal">
            Head spa и спа для головы в Санкт-Петербурге · <span className="tabular-nums">256</span> м² · Васильевский
          </h1>
        </BlurFade>

        {/* С 19.12.2026: цена и рейтинг в первом экране. До этого цену видели только на
            7-м экране телефона, рейтинг на 23-м, а кто дошёл до ритуалов, записывается
            в 2-3 раза чаще (Метрика 19.11-18.12). */}
        <BlurFade instant delay={0.12} yOffset={12}>
          <p className="text-sm md:text-base text-brand-dark/80 mb-10 flex flex-col sm:flex-row items-center justify-center gap-x-3 gap-y-1">
            <a href="#programs" className="underline-offset-4 hover:underline">9 ритуалов от 6 500 ₽</a>
            <span aria-hidden className="hidden sm:inline text-brand/30">·</span>
            <a href="#reviews" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
              <span aria-hidden className="text-[#c9a25e]">★</span>
              <span className="tabular-nums">5,0</span> · {RATING.count} {plural(RATING.count, "отзыв", "отзыва", "отзывов")} на Яндекс Картах
            </a>
          </p>
        </BlurFade>

        <BlurFade instant delay={0.15} yOffset={14}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <a
              href="#booking"
              onClick={() => track("BOOKING_CLICK", { from: "hero" })}
              className="inline-flex items-center justify-center px-9 py-3.5 bg-brand text-sand rounded-full font-medium shadow-[0_12px_40px_-10px_rgba(116,68,54,0.55)] hover:bg-brand-dark hover:shadow-[0_18px_55px_-10px_rgba(116,68,54,0.7)] active:scale-[0.98] transition-[transform,background-color,color,box-shadow] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              Записаться
            </a>
            <a
              href="#concept"
              className="inline-flex items-center justify-center gap-2 px-9 py-3.5 border border-brand text-brand rounded-full hover:bg-brand hover:text-sand active:scale-[0.98] transition-[transform,background-color,color] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              О пространстве
            </a>
          </div>
        </BlurFade>

        <BlurFade instant delay={0.2} yOffset={12}>
          <p className="text-sm text-brand/60 tracking-wide mt-8 pt-8 border-t border-brand/10">ул. Беринга, 23 к. 2 · <a href="/spa-vasileostrovskiy/" className="underline-offset-4 hover:underline hover:text-brand">спа на Васильевском острове</a></p>
        </BlurFade>
      </div>
    </section>
  );
}
