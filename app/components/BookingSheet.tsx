"use client";

import { useEffect, useState } from "react";
import TrackedLink from "./TrackedLink";
import { track } from "../lib/track";

// Окно «Как удобнее записаться?» на главной (с 19.12.2026).
// Раньше любая кнопка «Записаться» вела якорем #booking на 26-й экран телефона, к форме,
// и примерно треть нажавших дальше никуда не шла (Метрика 19.11-18.12: «Записаться» 13,5%
// визитов, онлайн-запись 8,2%, форма 1%, Telegram 2%). Теперь кнопки с #booking открывают
// это окно, а форма внизу страницы осталась как была: на неё ведёт последний пункт.
// Ссылку с data-no-sheet окно не перехватывает.
export default function BookingSheet() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || a.hasAttribute("data-no-sheet")) return;
      const href = a.getAttribute("href") || "";
      if (href !== "#booking" && href !== "/#booking") return;
      if (window.location.pathname !== "/") return;
      e.preventDefault();
      setOpen(true);
      track("BOOKING_SHEET_OPEN");
    };
    // В фазе захвата: раньше плавной прокрутки (SmoothScroll), которая иначе уведёт к форме
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [open]);

  const toForm = () => {
    setOpen(false);
    track("BOOKING_SHEET_FORM");
    setTimeout(() => {
      const el = document.getElementById("booking");
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
      if (el && lenis) lenis.scrollTo(el, { offset: -84, duration: 1.2 });
      else el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  if (!open) return null;

  const row =
    "flex items-center justify-between gap-3 w-full px-5 py-4 rounded-2xl border border-brand/15 bg-sand text-brand-dark text-left active:scale-[0.99] transition-transform";

  return (
    <div className="fixed inset-0 z-[90] flex items-end md:items-center justify-center" role="dialog" aria-modal="true" aria-label="Как удобнее записаться">
      <button type="button" aria-label="Закрыть" onClick={() => setOpen(false)} className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px]" />
      <div
        className="relative w-full md:max-w-md bg-sand-soft rounded-t-[1.75rem] md:rounded-[1.75rem] px-5 pt-5 pb-6 shadow-[0_-20px_60px_-20px_rgba(116,68,54,0.45)]"
        style={{ paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}
      >
        <div className="md:hidden mx-auto mb-4 h-1 w-10 rounded-full bg-brand/20" />
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="font-display text-2xl text-brand leading-tight">Как удобнее записаться?</p>
            <p className="text-sm text-brand-dark/65 mt-1">Ежедневно с 10:00 до 22:00, ул. Беринга, 23 к. 2</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Закрыть" className="shrink-0 h-9 w-9 rounded-full border border-brand/20 text-brand/70">
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <a href="/go/zapis/?from=sheet" className={`${row} !bg-brand !text-sand !border-brand`}>
            <span>
              <span className="block font-medium">Выбрать время онлайн</span>
              <span className="block text-xs text-sand/75 mt-0.5">ритуал, мастер и свободные окна</span>
            </span>
            <span aria-hidden>→</span>
          </a>
          <TrackedLink goal="TG_CLICK" goalParams={{ from: "sheet" }} href="https://t.me/Istova_spa" target="_blank" rel="noopener" className={row}>
            <span>
              <span className="block font-medium">Написать в Telegram</span>
              <span className="block text-xs text-brand-dark/55 mt-0.5">администратор подберёт ритуал и время</span>
            </span>
            <span aria-hidden>→</span>
          </TrackedLink>
          <TrackedLink
            goal="WA_CLICK"
            goalParams={{ from: "sheet" }}
            href="https://wa.me/79013201050?text=Здравствуйте!%20Пишу%20с%20сайта%20Истова"
            target="_blank"
            rel="noopener"
            className={row}
          >
            <span className="block font-medium">Написать в WhatsApp</span>
            <span aria-hidden>→</span>
          </TrackedLink>
          <TrackedLink goal="PHONE_CLICK" goalParams={{ from: "sheet" }} href="tel:+79013201050" className={row}>
            <span>
              <span className="block font-medium">Позвонить</span>
              <span className="block text-xs text-brand-dark/55 mt-0.5 tabular-nums">+7 (901) 320-10-50</span>
            </span>
            <span aria-hidden>→</span>
          </TrackedLink>
          <button type="button" onClick={toForm} className={`${row} !bg-transparent`}>
            <span>
              <span className="block font-medium">Оставить заявку</span>
              <span className="block text-xs text-brand-dark/55 mt-0.5">администратор перезвонит в течение часа</span>
            </span>
            <span aria-hidden>↓</span>
          </button>
        </div>
      </div>
    </div>
  );
}
