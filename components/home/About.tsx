"use client";

import { Icon, type IconName } from "../Icon";
import { useLanguage } from "../LanguageProvider";

const perkIcons: IconName[] = ["chat", "eye", "phone", "bot"];
const customIcons: IconName[] = ["chat", "search", "code"];

export function About() {
  const { t } = useLanguage();
  const a = t.about;
  const c = t.custom;

  return (
    <section id="sobre" data-sec="sobre" className="sec wrap pb-[72px] md:pb-[104px]">
      <div className="flex flex-wrap items-start gap-14 border-t border-chip pt-14 md:pt-[72px]">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
          <span className="rv from-l d1 eyebrow">{a.eyebrow}</span>
          <h2 className="rv blur d2 m-0 text-balance font-title text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
            {a.title}
          </h2>
          {a.paragraphs.map((para, i) => (
            <p key={i} className={`rv d${3 + i} m-0 max-w-[560px] text-lg leading-[1.6] text-suave`}>
              {para}
            </p>
          ))}
          <div className="mt-1.5 flex flex-wrap gap-2.5">
            <span className="rv pop d5 inline-flex h-9 items-center gap-2 rounded-full bg-creme px-3.5 text-sm font-bold">
              <Icon name="code" size={16} stroke="#e0352b" strokeWidth={2} />
              {a.work}
            </span>
            <span className="rv pop d6 inline-flex h-9 items-center gap-2 rounded-full bg-creme px-3.5 text-sm font-bold">
              <Icon name="mapPin" size={16} stroke="#e0352b" strokeWidth={2} />
              {a.location}
            </span>
          </div>

          <ul className="m-0 mt-3.5 flex list-none flex-col gap-3 p-0">
            {a.perks.map((perk, i) => (
              <li
                key={i}
                className={`rv from-l d${5 + i} flex items-center gap-4 rounded-[20px] bg-creme px-[22px] py-5`}
              >
                <span className="ico-tile h-12 w-12">
                  <Icon name={perkIcons[i]} size={22} stroke="#e0352b" strokeWidth={2} />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[17px] font-extrabold">{perk.title}</span>
                  <span className="text-[15px] leading-[1.45] text-suave">{perk.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* serviço sob medida */}
        <div
          id="sob-medida"
          className="rv from-r d3 relative flex min-w-0 flex-[1_1_460px] scroll-mt-6 flex-col gap-[22px] overflow-hidden rounded-grande bg-milho p-[clamp(28px,4vw,48px)] text-carvao"
        >
          <Icon
            name="code"
            className="draw d6 absolute right-[-80px] top-[-70px]"
            size={300}
            stroke="rgba(31,26,23,0.1)"
            strokeWidth={1.4}
          />
          <span className="rv d5 relative inline-flex h-8 items-center self-start rounded-full bg-carvao px-3.5 text-[13px] font-extrabold tracking-[0.08em] text-milho">
            {c.badge}
          </span>
          <h3 className="rv blur d6 relative m-0 text-balance font-title text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            {c.title}
          </h3>
          <p className="rv d7 relative m-0 max-w-[500px] text-[17px] leading-[1.55]">{c.text}</p>
          <div className="relative">
            <span
              className="line d8 absolute bottom-[30px] left-[21px] top-[30px] w-0.5 bg-[rgba(31,26,23,0.3)]"
              aria-hidden="true"
            />
            <ol className="relative m-0 flex list-none flex-col gap-3.5 p-0">
              {c.steps.map((step, i) => {
                const last = i === c.steps.length - 1;
                return (
                  <li key={i} className={`rv from-l d${8 + i * 2} flex items-center gap-4`}>
                    <span
                      className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-full ${
                        last ? "bg-tomate" : "bg-carvao"
                      }`}
                    >
                      <Icon
                        name={customIcons[i]}
                        size={20}
                        stroke={last ? "#ffffff" : "#ffc233"}
                        strokeWidth={last ? 2.6 : 2}
                      />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[17px] font-extrabold">{step.title}</span>
                      <span className="text-[15px] leading-[1.45]">{step.text}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="relative flex flex-col gap-2.5">
            <span className="rv d12 text-xs font-extrabold tracking-[0.08em]">{c.examplesLabel}</span>
            <div className="flex flex-wrap gap-2">
              {c.examples.map((ex, i) => (
                <span
                  key={ex}
                  className={`rv pop d${[12, 13, 13, 14, 14][i] ?? 14} inline-flex h-[34px] items-center rounded-full bg-white px-3.5 text-sm font-bold`}
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>
          <div className="rv d14 relative mt-1 flex flex-wrap gap-3">
            <a className="btn shine pill h-14 bg-carvao px-[26px] text-[17px] text-white" href="#contato">
              {c.cta}
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
