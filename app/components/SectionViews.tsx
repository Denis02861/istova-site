"use client";

import { useEffect } from "react";

const YM_ID = 109992381;

// Замер «до какого блока долистывают» на главной (с 19.12.2026).
// Каждый блок main > section[id], впервые поднявшийся в верхние 60% экрана, пишется в параметры
// визита Метрики: section_view → «05_programs». Номер — место блока на странице, чтобы
// отчёт сортировался сверху вниз. Один раз на блок за визит; целей не тратит.
export default function SectionViews() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id], main section[id]"))
      .filter((el, i, arr) => arr.indexOf(el) === i && el.id);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const order = new Map(sections.map((el, i) => [el, `${String(i + 1).padStart(2, "0")}_${el.id}`]));
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const key = order.get(e.target as HTMLElement);
          if (!key || seen.has(key)) continue;
          seen.add(key);
          io.unobserve(e.target);
          try {
            window.ym?.(YM_ID, "params", { section_view: { [key]: 1 } });
          } catch {
            // no-op
          }
        }
      },
      // Блок засчитан, когда его край поднялся выше 60% высоты экрана: так срабатывают и высокие блоки
      { threshold: 0, rootMargin: "0px 0px -40% 0px" }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
