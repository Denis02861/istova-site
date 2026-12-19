"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "istova-cookie-consent-v1";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        // С 17.11.2026 показываем при первом действии гостя (прокрутка, касание, клавиша),
        // а не через 1,2 с после загрузки: по таймеру баннер ложился на первый экран
        // и на телефоне становился главным элементом страницы (LCP 2,5 с ждал его).
        const events = ["scroll", "pointerdown", "touchstart", "keydown", "wheel"] as const;
        let t: ReturnType<typeof setTimeout> | undefined;
        const onFirst = () => {
          events.forEach((e) => window.removeEventListener(e, onFirst));
          t = setTimeout(() => setShow(true), 400);
        };
        events.forEach((e) => window.addEventListener(e, onFirst, { passive: true, once: true }));
        return () => {
          events.forEach((e) => window.removeEventListener(e, onFirst));
          if (t) clearTimeout(t);
        };
      }
    } catch {
      // localStorage может быть недоступен — просто не показываем
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, at: new Date().toISOString() }));
    } catch {}
    setShow(false);
  };

  if (!show) return null;

  // С 19.12.2026 тонкая строка: прежняя карточка занимала треть экрана телефона снизу
  // на каждом экране, пока не нажмут «Хорошо», и закрывала нижнюю панель с кнопками.
  // На телефоне стоит над этой панелью (bottom-[76px]), на компьютере в углу.
  return (
    <div
      role="dialog"
      aria-label="Уведомление о файлах cookie"
      className="fixed left-3 right-3 bottom-[calc(76px+env(safe-area-inset-bottom))] md:left-6 md:bottom-6 md:right-auto md:max-w-md z-[75] bg-sand-soft/95 backdrop-blur-md border border-brand/20 shadow-[0_12px_40px_-18px_rgba(116,68,54,0.35)] px-4 py-2.5 md:px-5 md:py-3 flex items-center gap-3"
    >
      <p className="text-[11px] md:text-xs text-brand-dark/80 leading-snug flex-1">
        Используем cookie и Яндекс.Метрику. Продолжая, вы соглашаетесь с{" "}
        <a href="/politika-obrabotki-personalnyh-dannyh/" className="underline hover:text-brand">
          политикой обработки данных
        </a>
        .
      </p>
      <button
        type="button"
        onClick={accept}
        className="shrink-0 px-4 py-1.5 bg-brand text-sand text-xs uppercase tracking-widest hover:bg-brand-dark transition-colors"
      >
        Хорошо
      </button>
    </div>
  );
}
