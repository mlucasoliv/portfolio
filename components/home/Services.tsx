"use client";

import type { CSSProperties } from "react";
import { Icon, type IconName } from "../Icon";
import { useLanguage } from "../LanguageProvider";

const serviceIcons: IconName[] = ["layout", "palette", "dashboard", "bot"];
const stepIcons: IconName[] = ["chat", "eye", "code", "rocket"];

export function Services() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section id="servicos" data-sec="serv" className="sec mx-auto max-w-largo px-6">
      <div className="rv zoom d1 flex flex-col gap-12 rounded-grande bg-carvao px-[clamp(24px,5vw,64px)] py-[clamp(40px,6vw,80px)] text-white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
            <span className="rv from-l d3 eyebrow !text-milho">{s.eyebrow}</span>
            <h2 className="rv blur d4 h-section text-white">
              {s.title} <span className="text-milho">{s.titleHighlight}</span>
            </h2>
          </div>
          <p className="rv d5 m-0 flex-[0_1_380px] text-[17px] leading-[1.55] text-pedra">{s.intro}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {s.items.map((item, i) => (
            <div key={i} className={`rv d${5 + i} flex`}>
              <div className="lift flex min-w-0 flex-auto flex-col gap-3.5 rounded-card bg-white p-7 text-carvao">
                <span className="ico ico-tile h-[52px] w-[52px]">
                  <Icon name={serviceIcons[i]} size={26} stroke="#e0352b" strokeWidth={1.9} />
                </span>
                <h3 className="h-card">{item.title}</h3>
                <p className="m-0 text-base leading-[1.55] text-suave">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="processo" data-sec="proc" className="sec wrap flex flex-col gap-10 py-[72px] md:py-[104px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
          <span className="rv from-l d1 eyebrow">{p.eyebrow}</span>
          <h2 className="rv blur d2 h-section">
            {p.title} <span className="text-tomate">{p.titleHighlight}</span>
          </h2>
        </div>
        <p className="rv d4 m-0 flex-[0_1_380px] text-[17px] leading-[1.55] text-suave">{p.intro}</p>
      </div>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-0">
        {p.steps.map((step, i) => {
          const last = i === p.steps.length - 1;
          return (
            <li
              key={i}
              data-sec={`p${i + 1}`}
              className={`step sec flex flex-col gap-4 rounded-card p-7 ${last ? "bg-milho" : "bg-creme"}`}
              style={{ "--d": `${i * 0.35}s` } as CSSProperties}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`num inline-block font-title text-[44px] font-extrabold leading-none tracking-[-0.03em] tabular-nums ${
                    last ? "text-carvao" : "text-tomate"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`step-ico ico-tile h-12 w-12 ${last ? "!bg-carvao" : ""}`}
                >
                  <Icon name={stepIcons[i]} size={24} stroke={last ? "#ffc233" : "#e0352b"} strokeWidth={2} />
                </span>
              </div>
              <span
                className={`step-rule block h-0.5 rounded-sm ${last ? "bg-[rgba(31,26,23,0.22)]" : "bg-traco"}`}
                aria-hidden="true"
              />
              <div className="step-txt flex flex-col gap-2.5">
                <h3 className="h-card">{step.title}</h3>
                <p className={`m-0 text-base leading-[1.55] ${last ? "text-carvao" : "text-suave"}`}>{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
