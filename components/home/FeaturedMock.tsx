"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "../LanguageProvider";
import { MockBar, Portrait } from "./HeroCollage";

// O mock do projeto em destaque foi desenhado com 582 px de largura; como na
// colagem do topo, as medidas são "pixels do design" (--u) e escalam juntas.
const u = (n: number) => `calc(${n} * var(--u))`;
const scale = { "--u": "calc(100cqw / 582)" } as CSSProperties;

export function FeaturedMock() {
  const { t } = useLanguage();

  return (
    <div className="rv from-r d4 cq min-w-0 flex-[1_1_520px]" aria-hidden="true">
      <div className="relative" style={{ ...scale, paddingBottom: u(28) }}>
        <div
          className="overflow-hidden border border-linha bg-white shadow-mock"
          style={{ borderRadius: u(20) }}
        >
          <div
            className="flex items-center border-b border-linha bg-white"
            style={{ height: u(34), gap: u(6), padding: `0 ${u(14)}` }}
          >
            {["#e0352b", "#ffc233", "#e3dad2"].map((c) => (
              <span key={c} className="rounded-full" style={{ width: u(10), height: u(10), background: c }} />
            ))}
          </div>
          <div
            className="mock flex flex-col overflow-hidden bg-marinho"
            style={{ height: u(360), padding: `${u(24)} ${u(28)}`, gap: u(22) }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center" style={{ gap: u(10) }}>
                <span
                  className="inline-flex items-center justify-center border-[1.5px] border-dourado font-serif font-semibold text-dourado"
                  style={{ width: u(34), height: u(34), borderRadius: u(7), fontSize: u(14) }}
                >
                  JS
                </span>
                <span className="flex flex-col" style={{ gap: u(3) }}>
                  <span className="font-serif font-semibold leading-none text-white" style={{ fontSize: u(14) }}>
                    Jefferson Santos
                  </span>
                  <span
                    className="font-extrabold leading-none tracking-[0.26em] text-dourado"
                    style={{ fontSize: u(8) }}
                  >
                    ADVOCACIA
                  </span>
                </span>
              </div>
              <div className="flex items-center" style={{ gap: u(14) }}>
                <MockBar className="d6" w={u(34)} h={u(4)} alpha={0.3} />
                <MockBar className="d7" w={u(34)} h={u(4)} alpha={0.3} />
                <MockBar className="d8" w={u(34)} h={u(4)} alpha={0.3} />
                <span className="rv pop d9 rounded-full bg-dourado" style={{ width: u(70), height: u(24) }} />
              </div>
            </div>
            <div className="flex min-h-0 flex-1" style={{ gap: u(24) }}>
              <div className="flex flex-1 flex-col justify-center" style={{ gap: u(12) }}>
                <span
                  className="rv d6 font-extrabold tracking-[0.26em] text-dourado"
                  style={{ fontSize: u(8.5) }}
                >
                  DIREITO IMOBILIÁRIO
                </span>
                <span
                  className="rv blur d7 font-serif font-semibold leading-[1.04] text-white"
                  style={{ fontSize: u(36) }}
                >
                  Advocacia
                  <br />
                  imobiliária
                </span>
                <MockBar className="d8" w="86%" h={u(6)} alpha={0.22} />
                <MockBar className="d9" w="60%" h={u(6)} alpha={0.22} />
                <span
                  className="rv pop d10 rounded-full bg-dourado"
                  style={{ marginTop: u(8), width: u(128), height: u(32) }}
                />
              </div>
              <Portrait
                className="rv zoom d7"
                width="36%"
                radius={`${u(140)} ${u(140)} ${u(12)} ${u(12)}`}
                head={{ top: "28%", size: u(54), half: u(27) }}
                body={{ bottom: u(-34), w: u(140), h: u(124), halfW: u(70), r: u(70) }}
              />
            </div>
          </div>
        </div>

        <div
          className="rv pop d10 absolute bottom-0 flex items-center bg-white shadow-flutua"
          style={{ left: u(-18), gap: u(10), padding: `${u(12)} ${u(16)}`, borderRadius: u(20) }}
        >
          <span
            className="font-extrabold tracking-[0.06em] text-suave"
            style={{ fontSize: u(12), marginRight: u(4) }}
          >
            {t.projects.featured.palette}
          </span>
          <Swatch className="d11" color="#13213c" />
          <Swatch className="d12" color="#c9a35a" />
          <Swatch className="d13" color="#f4f1ea" bordered />
          <span className="rv d14 font-serif font-semibold text-marinho" style={{ fontSize: u(22), marginLeft: u(6) }}>
            Aa
          </span>
        </div>
      </div>
    </div>
  );
}

function Swatch({ className, color, bordered }: { className: string; color: string; bordered?: boolean }) {
  return (
    <span
      className={`rv pop ${className} box-border ${bordered ? "border border-linha" : ""}`}
      style={{ width: u(28), height: u(28), borderRadius: u(8), background: color }}
    />
  );
}
