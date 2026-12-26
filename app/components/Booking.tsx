"use client";

import { useState, useEffect, useRef, useCallback, FormEvent } from "react";
import BlurFade from "./magicui/BlurFade";
import { track } from "../lib/track";
import { leadSource } from "../lib/leadSource";
import TrackedLink from "./TrackedLink";
import ContactLinks from "./ContactLinks";

type Status = "idle" | "sending" | "sent" | "error";

const BOOKING_WEBHOOK = "https://n8nautoma.site/webhook/istova-booking";


function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
  if (!digits) return "";
  const p1 = digits.slice(1, 4);
  const p2 = digits.slice(4, 7);
  const p3 = digits.slice(7, 9);
  const p4 = digits.slice(9, 11);
  let out = "+7";
  if (p1) out += ` (${p1}`;
  if (p1.length === 3) out += ")";
  if (p2) out += ` ${p2}`;
  if (p3) out += `-${p3}`;
  if (p4) out += `-${p4}`;
  return out;
}
function isPhoneValid(v: string): boolean {
  return v.replace(/\D/g, "").length === 11;
}

const CHANNELS = [
  { value: "Позвонить", label: "Позвонить" },
  { value: "WhatsApp", label: "WhatsApp" },
  { value: "Telegram", label: "Telegram" },
  { value: "Не важно", label: "Не важно" },
];

export default function Booking() {
  const nameRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState("Не важно");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [consent, setConsent] = useState(true);
  const [hp, setHp] = useState("");
  const startRef = useRef(Date.now());
  const hpRef = useRef("");
  const [errorMsg, setErrorMsg] = useState("");

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewedRef = useRef(false);
  const submittedRef = useRef(false);
  const partialSentRef = useRef(false);
  const dataRef = useRef({ name: "", phone: "", comment: "" });

  useEffect(() => {
    if (!sectionRef.current || viewedRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !viewedRef.current) {
            viewedRef.current = true;
            track("BOOKING_FORM_VIEW");
            obs.disconnect();
            // auto-focus на первое поле после появления секции — но только на desktop (на mobile выскакивает клава)
            if (typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches) {
              setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 300);
            }
          }
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const sendPartial = useCallback(() => {
    if (submittedRef.current || partialSentRef.current) return;
    const d = dataRef.current;
    if (d.phone.replace(/\D/g, "").length !== 11) return;
    partialSentRef.current = true;
    try {
      fetch(BOOKING_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: d.name, phone: d.phone, comment: d.comment, partial: true, src: leadSource(), website: hpRef.current }),
        keepalive: true,
        cache: "no-store",
      }).catch(() => {});
    } catch {}
  }, []);

  useEffect(() => {
    dataRef.current = { name, phone, comment };
    hpRef.current = hp;
  }, [name, phone, comment, hp]);

  // Недозаявка при уходе со страницы (свернул/закрыл/переключил вкладку)
  useEffect(() => {
    const onVis = () => { if (document.visibilityState === "hidden") sendPartial(); };
    window.addEventListener("pagehide", sendPartial);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("pagehide", sendPartial);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [sendPartial]);

  // Недозаявка по бездействию: 60 сек после ввода полного телефона без активности
  useEffect(() => {
    if (phone.replace(/\D/g, "").length !== 11) return;
    if (submittedRef.current || partialSentRef.current) return;
    const t = setTimeout(sendPartial, 25000);
    return () => clearTimeout(t);
  }, [phone, name, comment, sendPartial]);

  const applyPreselect = (name?: string, forDuo?: boolean) => {
    if (!name) return;
    setComment((prev) => {
      const suffix = forDuo ? " (вдвоём)" : "";
      const line = `Программа: ${name}${suffix}`;
      // очистить предыдущую строку «Программа: ...»
      const rest = prev
        .split(/\n/)
        .filter((l) => !l.startsWith("Программа:"))
        .join("\n")
        .trim();
      return rest ? `${line}\n${rest}` : line;
    });
  };

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("istova-preselect");
      if (raw) {
        const p = JSON.parse(raw);
        applyPreselect(p?.name, p?.forDuo);
      }
    } catch {}
    const onEv = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      applyPreselect(detail?.name, detail?.forDuo);
    };
    window.addEventListener("istova:preselect-program", onEv);
    return () => window.removeEventListener("istova:preselect-program", onEv);
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    if (!name.trim() || !phone.trim()) {
      setStatus("error");
      setErrorMsg("Заполните имя и телефон");
      track("BOOKING_VALIDATION_ERROR");
      return;
    }
    if (!consent) {
      setStatus("error");
      setErrorMsg("Требуется согласие на обработку персональных данных");
      track("BOOKING_CONSENT_MISSING");
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    track("BOOKING_SUBMIT", { channel });
    try {
      const res = await fetch(BOOKING_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({ name, phone, channel, comment, src: leadSource(), website: hp, t: Date.now() - startRef.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) {
        throw new Error(data.error || "Ошибка отправки");
      }
      submittedRef.current = true;
      setStatus("sent");
      track("BOOKING_SUCCESS", { channel });
      try { sessionStorage.removeItem("istova-preselect"); } catch {}
      setName("");
      setPhone("");
      setChannel("");
      setComment("");
    } catch (err) {
      setStatus("error");
      setErrorMsg("Не удалось отправить автоматически. Напишите напрямую кнопками ниже, ответим быстро.");
      track("BOOKING_ERROR");
    }
  }

  const sending = status === "sending";

  return (
    <section
      ref={sectionRef}
      id="booking"
      data-build="2026-07-29-form-resilient"
      className="py-16 md:py-24 bg-brand text-sand relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/textures/marble-dark.webp')", mixBlendMode: "overlay" }}
      />
      <div className="container mx-auto px-6 max-w-3xl text-center relative z-10">
        <BlurFade delay={0.05} yOffset={16}><h2 className="font-display text-4xl md:text-5xl mb-6 tracking-tight">Записаться на ритуал</h2></BlurFade>
        <p className="mb-12 text-sand/80 max-w-xl mx-auto leading-relaxed">Оставьте заявку — администратор свяжется с вами в течение часа и подтвердит запись.</p>
        <div className="bg-sand-soft text-brand p-12 max-w-xl mx-auto">
          {status === "sent" ? (
            <div className="py-8 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center mb-5 animate-check-bounce">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="font-display text-2xl mb-3">Заявка отправлена</p>
              <p className="text-brand/70 mb-6">Администратор свяжется с вами в течение часа.</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-sm text-brand/60 underline hover:text-brand"
              >
                Отправить ещё одну
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4 text-left">
          {/* ловушка для ботов: человек это поле не видит и не заполняет */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            value={hp} onChange={(e) => setHp(e.target.value)}
            style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
              <input
                ref={nameRef}
                type="text"
                aria-label="Имя"
                autoComplete="name"
                placeholder="Имя *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={sending}
                required
                maxLength={100}
                className="w-full px-4 py-3 bg-sand border border-brand/20 focus:border-brand outline-none disabled:opacity-60"
              />
              <div>
                <input
                  type="tel"
                  aria-label="Телефон"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  disabled={sending}
                  required
                  maxLength={18}
                  className={`w-full px-4 py-3 bg-sand border outline-none disabled:opacity-60 transition-colors ${
                    phone.replace(/\D/g, "").length > 5 && !isPhoneValid(phone)
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-brand/20 focus:border-brand"
                  }`}
                />
                {phone.replace(/\D/g, "").length > 5 && !isPhoneValid(phone) && (
                  <p className="text-xs text-red-500/80 mt-1">Введите номер полностью — 11 цифр</p>
                )}
              </div>
              <label htmlFor="booking-channel" className="sr-only">Как с вами связаться</label>
              <select
                id="booking-channel"
                aria-label="Как с вами связаться"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                disabled={sending}
                className={`w-full px-4 py-3 bg-sand border border-brand/20 focus:border-brand outline-none disabled:opacity-60 ${channel ? "" : "text-brand/50"}`}
              >
                {CHANNELS.map((c) => (
                  <option key={c.value} value={c.value} className="text-brand">{c.label}</option>
                ))}
              </select>
              <textarea
                aria-label="Комментарий"
                placeholder="Комментарий (опционально)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                disabled={sending}
                maxLength={500}
                rows={3}
                className="w-full px-4 py-3 bg-sand border border-brand/20 focus:border-brand outline-none disabled:opacity-60"
              />
              {status === "error" && errorMsg && (
                <p className="text-sm text-red-700">{errorMsg}</p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 bg-brand text-sand hover:bg-brand-dark transition-colors disabled:opacity-60"
              >
                {sending ? "Отправляем…" : "Отправить заявку"}
              </button>
              <label className="flex items-start gap-3 pt-2 text-xs text-brand/60 leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-brand shrink-0"
                />
                <span>
                  Я даю согласие на обработку персональных данных в соответствии с{" "}
                  <a
                    href="/politika-obrabotki-personalnyh-dannyh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-brand"
                  >
                    Политикой обработки ПДн
                  </a>
                  .
                </span>
              </label>
            </form>
          )}
          <div className="mt-8 pt-6 border-t border-brand/15 text-left">
            <p className="text-sm text-brand/70 mb-3">Или свяжитесь удобным способом — ответим быстрее</p>
            <ContactLinks from="booking" tone="brand" />
          </div>
        </div>
      </div>
    </section>
  );
}
