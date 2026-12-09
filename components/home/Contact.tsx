"use client";

import { profile, whatsappUrl, type Locale } from "@/lib/data";
import { Icon } from "../Icon";
import { useLanguage } from "../LanguageProvider";
import { Brand } from "./Header";
import { WordTitle } from "./Hero";

export function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const cards = [
    {
      href: whatsappUrl,
      icon: "chat" as const,
      label: "WHATSAPP",
      value: profile.whatsapp.display,
      delay: "d5",
    },
    {
      href: profile.links.linkedin,
      icon: "linkedin" as const,
      label: "LINKEDIN",
      value: profile.links.linkedinLabel,
      delay: "d7",
    },
  ];

  return (
    <section id="contato" data-sec="cont" className="sec mx-auto max-w-largo px-6 pb-[72px]">
      <div className="rv zoom d1 relative flex flex-wrap items-center gap-12 overflow-hidden rounded-grande bg-tomate-secao px-[clamp(24px,5vw,72px)] py-[clamp(40px,6vw,88px)] text-white">
        <Icon
          name="code"
          className="draw d4 absolute right-[-120px] top-[-110px]"
          size={520}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth={1.4}
        />
        <div className="relative flex min-w-0 flex-[1_1_520px] flex-col gap-5">
          <span className="rv from-l d3 eyebrow !text-white">{c.eyebrow}</span>
          <h2 className="isolate m-0 text-balance font-title text-[clamp(40px,5vw,68px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white">
            <WordTitle
              words={c.titleWords}
              highlight={c.titleHighlight}
              first={3}
              barColor="#1f1a17"
              barDelay={11}
            />
          </h2>
          <p className="rv d9 m-0 max-w-[520px] text-[21px] leading-normal text-white">{c.text}</p>
          <div className="rv d10 mt-1 flex flex-wrap gap-3">
            <a
              className="btn shine pill h-[58px] bg-milho px-7 text-[17.6px] text-carvao shadow-botao-escuro"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="chat" size={20} />
              {c.cta}
            </a>
          </div>
        </div>
        <div className="relative flex min-w-0 flex-[1_1_340px] flex-col gap-2.5">
          {cards.map((card) => (
            <a
              key={card.label}
              className={`rv from-r ${card.delay} flex items-center gap-3.5 rounded-[20px] bg-white px-5 py-4 text-carvao no-underline`}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ico-tile h-11 w-11">
                <Icon name={card.icon} size={22} stroke="#e0352b" strokeWidth={2} />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-xs font-extrabold tracking-[0.06em] text-suave">{card.label}</span>
                <span className="text-base font-bold">{card.value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const locales: Locale[] = ["pt", "en"];

export function Footer() {
  const { t, locale, setLocale } = useLanguage();

  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-4 pb-10 pt-2">
      <Brand className="text-xl" />
      <span className="font-mono text-[13px] font-medium text-suave">© 2026 · marcelodev.tech</span>
      <div role="group" aria-label={t.footer.language} className="inline-flex items-center gap-3 font-mono text-[13px] font-medium">
        {locales.map((l) => {
          const active = l === locale;
          return (
            <button
              key={l}
              type="button"
              aria-pressed={active}
              onClick={() => setLocale(l)}
              className={`border-b-2 pb-0.5 uppercase transition-colors ${
                active ? "border-tomate text-carvao" : "border-transparent text-suave hover:text-carvao"
              }`}
            >
              {l}
            </button>
          );
        })}
      </div>
    </footer>
  );
}
