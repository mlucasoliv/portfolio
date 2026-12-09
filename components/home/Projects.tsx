"use client";

import { featuredProject } from "@/lib/data";
import { Icon } from "../Icon";
import { useLanguage } from "../LanguageProvider";
import { FeaturedMock } from "./FeaturedMock";

export function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section id="projetos" className="wrap flex flex-col gap-10 pb-[72px] pt-10 md:pb-[104px]">
      <div data-sec="projHead" className="sec flex flex-wrap items-end justify-between gap-6">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
          <span className="rv from-l d1 eyebrow">{p.eyebrow}</span>
          <h2 className="rv blur d2 h-section">{p.title}</h2>
        </div>
        <p className="rv d4 m-0 flex-[0_1_380px] text-[17px] leading-[1.55] text-suave">{p.intro}</p>
      </div>

      {/* projeto em destaque */}
      <div data-sec="feat" className="sec">
        <div className="rv zoom d1">
          <article className="lift flex flex-wrap items-center gap-8 rounded-card bg-creme p-6 sm:p-10 md:gap-12">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
              <div className="rv d3 flex flex-wrap items-center gap-2">
                <span className="mr-1.5 font-mono text-[13px] font-medium text-suave">01</span>
                {p.featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex h-[30px] items-center rounded-full border border-linha bg-white px-3 text-[13px] font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="rv blur d4 m-0 text-balance font-title text-[clamp(32px,3.4vw,46px)] font-extrabold leading-[1.04] tracking-[-0.03em]">
                {featuredProject.name}
              </h3>
              <p className="rv d5 m-0 max-w-[460px] text-lg leading-[1.55] text-suave">{p.featured.description}</p>
              <dl className="rv d6 m-0 grid grid-cols-3 gap-4 border-y border-borda py-[18px]">
                {p.featured.meta.map((m) => (
                  <div key={m.label} className="flex flex-col gap-1">
                    <dt className="text-xs font-extrabold tracking-[0.06em] text-suave">{m.label}</dt>
                    <dd className="m-0 text-[15px] font-bold tabular-nums">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="rv d7 flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <a
                  className="btn shine pill h-[52px] bg-carvao px-6 text-base text-white"
                  href={featuredProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.featured.cta}
                  <Icon name="arrowUpRight" size={18} />
                </a>
                <span className="font-mono text-[13px] font-medium text-suave">{featuredProject.urlLabel}</span>
              </div>
            </div>
            <FeaturedMock />
          </article>
        </div>
      </div>

      {/* chamada para o próximo projeto */}
      <div data-sec="cards" className="sec">
        <div className="rv zoom d2">
          <article className="lift relative flex flex-wrap items-center justify-between gap-x-12 gap-y-6 overflow-hidden rounded-card bg-tomate-secao p-[clamp(32px,4vw,48px)] text-white">
            <Icon
              name="code"
              className="draw d6 absolute bottom-[-120px] right-[18%]"
              size={300}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth={1.6}
            />
            <div className="relative flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
              <span className="rv from-l d3 font-mono text-[13px] font-medium text-white">{p.next.kicker}</span>
              <h3 className="rv blur d4 m-0 text-balance font-title text-[clamp(32px,3.4vw,46px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                {p.next.title}
              </h3>
              <p className="rv d5 m-0 max-w-[560px] text-[17px] leading-[1.55] text-white">{p.next.text}</p>
            </div>
            <a
              className="btn shine rv pop d6 pill relative h-[52px] flex-none bg-white px-6 text-base text-tomate-fundo"
              href="#contato"
            >
              {p.next.cta}
              <Icon name="arrowRight" size={18} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
