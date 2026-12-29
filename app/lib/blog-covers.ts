/**
 * Обложки статей блога. Ключ — slug статьи, значение — путь к фото в /public.
 * Важно: сюда идут только чистые кадры без текста, иначе надписи наложатся на заголовок.
 * С 17.11.2026 все обложки со съёмки 16.11 (/gallery/2026-11/), у каждой статьи своя,
 * врезка внутри статьи отличается от обложки.
 */
export const BLOG_COVERS: Record<string, string> = {
  // кожа головы и волосы
  "zhirnaya-kozha-golovy": "/gallery/2026-11/pennyy-massazh-2.webp",
  "zud-i-shelushenie-kozhi-golovy": "/gallery/2026-11/grebni.webp",
  "piling-kozhi-golovy": "/gallery/2026-11/kamennaya-maska.webp",
  "vypadenie-volos-i-massazh-golovy": "/gallery/2026-11/massazh-golovy.webp",
  "massazh-golovy-i-volosy": "/gallery/2026-11/duga.webp",

  // сон, стресс, состояние
  "kak-bystro-usnut": "/gallery/2026-11/kamennaya-maska-2.webp",
  "kak-snizit-kortizol": "/gallery/2026-11/sauna.webp",
  "head-spa-i-son": "/gallery/2026-11/duga-greben.webp",
  "massazh-golovy-i-stress": "/gallery/2026-11/massazh-litsa-2.webp",
  "vygoranie": "/gallery/2026-11/travyanoy-meshochek-h.webp",
  "chto-snimaet-stress": "/gallery/2026-11/meshochki-ruki-h.webp",
  "kak-rasslabitsya": "/gallery/2026-11/kamni-h.webp",

  // тело и форматы
  "rasslablyayushchiy-massazh": "/gallery/2026-11/skrab-telo.webp",
  "sheya-posle-raboty": "/gallery/2026-11/massazh-litsa.webp",
  "poyushchie-chashi": "/gallery/2026-11/poyushchaya-chasha.webp",
  "chto-takoe-head-spa": "/gallery/2026-11/mytie-golovy.webp",
  // 26.12.2026: домашний массаж головы — кадр массажа головы на дуге без текста
  "kak-sdelat-massazh-golovy-doma": "/gallery/2026-11/pennyy-massazh.webp",

  // подарки
  // 14.12.2026 (Денис): пара в сауне вместо мытья головы — под «подарок вдвоём»
  "podarok-na-novyy-god": "/gallery/2026-09/sauna-dvoe.webp",
  // 29.12.2026: статьи под запросы, где нейросети Истову не называли (срез SEO+GEO)
  "spa-svidanie-v-peterburge": "/gallery/2026-09/dvoe-parallelno.webp",
  "spa-dlya-muzhchin-podarok": "/gallery/2026-09/g-muzhchina.webp",
  "skolko-stoit-sertifikat-v-spa": "/gallery/2026-11/interer.webp",
};

/** Фото-врезка в середине длинной статьи. Запасной вариант, если для slug не задано. */
export const BLOG_INLINE: Record<string, string> = {
  "kak-sdelat-massazh-golovy-doma": "/gallery/2026-11/massazh-golovy.webp",
  // горизонтальный кадр с карточкой по центру: вертикальный в полосе врезки показывал угол конверта (14.12.2026)
  "podarok-na-novyy-god": "/gallery/2026-12/sertifikat-yolka-wide.webp",
  "spa-svidanie-v-peterburge": "/gallery/2026-11/chay.webp",
  "spa-dlya-muzhchin-podarok": "/gallery/2026-11/sauna.webp",
  "skolko-stoit-sertifikat-v-spa": "/gallery/2026-09/sertifikat-v-rukah.webp",
  "zhirnaya-kozha-golovy": "/gallery/2026-11/mytie-golovy.webp",
  "zud-i-shelushenie-kozhi-golovy": "/gallery/2026-11/kamennaya-maska.webp",
  "piling-kozhi-golovy": "/gallery/2026-11/duga.webp",
  "vypadenie-volos-i-massazh-golovy": "/gallery/2026-11/grebni.webp",
  "kak-bystro-usnut": "/gallery/2026-11/massazh-golovy.webp",
  "kak-snizit-kortizol": "/gallery/2026-11/mytie-golovy.webp",
  "vygoranie": "/gallery/2026-11/sauna.webp",
  "chto-snimaet-stress": "/gallery/2026-11/poyushchaya-chasha.webp",
  "kak-rasslabitsya": "/gallery/2026-11/sauna.webp",
  "rasslablyayushchiy-massazh": "/gallery/2026-11/kamni-h.webp",
  "sheya-posle-raboty": "/gallery/2026-11/massazh-golovy.webp",
  "poyushchie-chashi": "/gallery/2026-11/massazh-golovy.webp",
};

export function coverFor(slug: string): string {
  return BLOG_COVERS[slug] || "/gallery/2026-11/sauna.webp";
}

export function inlineFor(slug: string): string | null {
  return BLOG_INLINE[slug] || null;
}
