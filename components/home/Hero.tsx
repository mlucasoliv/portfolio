"use client";

import { whatsappUrl } from "@/lib/data";
import { Icon } from "../Icon";
import { useLanguage } from "../LanguageProvider";
import { HeroCollage } from "./HeroCollage";

// Título que entra palavra por palavra, com a última parte marcada por baixo.
export function WordTitle({
  words,
  highlight,
  first,
  barColor,
  barDelay,
}: {
  words: string[];
  highlight: string;
  first: number;
  barColor: string;
  barDelay: number;
}) {
  // O espaço entre as palavras é texto de verdade (e não margem), para o
  // título ser lido como frase por leitores de tela e pelo Google.
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className={`w rv d${Math.min(first + i, 14)}`}>{w}</span>{" "}
        </span>
      ))}
      <span
        className={`w rv d${Math.min(first + words.length, 14)} relative whitespace-nowrap`}
      >
        <span
          className={`hl-bar d${barDelay} absolute -z-10`}
          aria-hidden="true"
          style={{
            left: "-0.08em",
            right: "-0.08em",
            bottom: "0.04em",
            height: "0.36em",
            borderRadius: "0.08em",
            background: barColor,
          }}
        />
        {highlight}
      </span>
    </>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const chipDots = ["#e0352b", "#ffc233", "#1f1a17"];

  return (
    <section
      id="topo"
      data-sec="hero"
      className="sec wrap flex flex-wrap items-center gap-14 pb-[72px] pt-6 md:pb-24 md:pt-12"
    >
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
        <span className="rv pop d1 inline-flex h-9 items-center gap-2.5 self-start rounded-full bg-milho-claro px-4 text-sm font-extrabold text-carvao">
          <span
            className="dot-ping h-[9px] w-[9px] rounded-full bg-tomate"
            style={{ boxShadow: "0 0 0 4px rgba(224,53,43,0.18)" }}
          />
          {t.hero.badge}
        </span>
        {/* quebra só depois do "·", nunca dentro de "FULL-STACK" */}
        <span className="rv from-l d2 eyebrow">
          {t.hero.eyebrow.split(" · ").map((part, i, all) =>
            i < all.length - 1 ? (
              <span key={i}>
                <span className="whitespace-nowrap">{part} ·</span>{" "}
              </span>
            ) : (
              <span key={i} className="whitespace-nowrap">
                {part}
              </span>
            )
          )}
        </span>
        <h1 className="isolate m-0 text-balance font-title text-[clamp(44px,5.6vw,78px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-carvao">
          <WordTitle
            words={t.hero.titleWords}
            highlight={t.hero.titleHighlight}
            first={2}
            barColor="#ffc233"
            barDelay={12}
          />
        </h1>
        <p className="rv d10 m-0 max-w-[540px] text-[21px] leading-normal text-suave">{t.hero.lead}</p>
        <div className="rv d11 mt-1 flex flex-wrap gap-3">
          <a
            className="btn shine pill h-[58px] bg-tomate px-7 text-[17.6px] text-white shadow-botao"
            href="#projetos"
          >
            {t.hero.ctaProjects}
            <Icon name="arrowDown" size={20} />
          </a>
          <a
            className="btn pill h-[58px] bg-milho-claro px-7 text-[17.6px] text-carvao"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="chat" size={20} />
            {t.hero.ctaWhatsapp}
          </a>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <span className="rv d11 mr-1 text-sm font-bold text-suave">{t.hero.madeWith}</span>
          {t.hero.chips.map((chip, i) => (
            <span
              key={i}
              className={`rv pop d${12 + i} inline-flex h-8 items-center gap-2 rounded-full border border-chip bg-creme px-3.5 text-sm font-bold`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: chipDots[i] }} />
              {chip}
            </span>
          ))}
        </div>
      </div>

      <HeroCollage />
    </section>
  );
}
