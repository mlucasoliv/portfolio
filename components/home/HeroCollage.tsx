"use client";

import type { CSSProperties } from "react";
import { Icon } from "../Icon";
import { useLanguage } from "../LanguageProvider";

// A colagem do topo foi desenhada com 528 × 560 px. Tudo dentro dela é medido
// em "pixels do design" (--u), então ela encolhe inteira no celular.
const u = (n: number) => `calc(${n} * var(--u))`;
const scale = { "--u": "calc(100cqw / 528)" } as CSSProperties;

export function HeroCollage() {
  const { t } = useLanguage();
  const m = t.hero.mock;

  return (
    <div className="cq relative mx-auto w-full min-w-0 max-w-[560px] flex-[1_1_480px]">
      <div className="relative" style={{ ...scale, height: u(560) }}>
        <div
          className="rv zoom d2 morph absolute right-0 bg-bege"
          aria-hidden="true"
          style={{ top: u(44), width: "82%", height: "84%", borderRadius: u(40) }}
        />

        {/* navegador com o site do cliente */}
        <div className="absolute z-[1]" style={{ top: u(88), left: "2%", width: "88%" }} aria-hidden="true">
          <div className="drift-slow">
            <div className="rv from-r d4">
              <div className="tilt tilt-a">
                <div
                  className="float-a overflow-hidden border border-linha bg-white"
                  style={{ borderRadius: u(20), boxShadow: "0 26px 50px rgba(31,26,23,0.18)" }}
                >
                  <div
                    className="flex items-center border-b border-linha bg-farinha"
                    style={{ height: u(34), gap: u(6), padding: `0 ${u(14)}` }}
                  >
                    <Dot color="#e0352b" />
                    <Dot color="#ffc233" />
                    <Dot color="#e3dad2" />
                    <span
                      className="flex-1 overflow-hidden whitespace-nowrap rounded-full border border-linha bg-white font-mono text-suave"
                      style={{
                        marginLeft: u(10),
                        height: u(20),
                        padding: `0 ${u(10)}`,
                        fontSize: u(10.5),
                        lineHeight: u(20),
                      }}
                    >
                      {m.url}
                    </span>
                  </div>
                  <div
                    className="flex flex-col overflow-hidden bg-marinho"
                    style={{ height: u(316), padding: `${u(20)} ${u(24)}`, gap: u(18) }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="rv d6 flex items-center" style={{ gap: u(10) }}>
                        <span
                          className="inline-flex items-center justify-center border-[1.5px] border-dourado font-serif font-semibold text-dourado"
                          style={{ width: u(30), height: u(30), borderRadius: u(6), fontSize: u(13) }}
                        >
                          {m.initials}
                        </span>
                        <span className="flex flex-col" style={{ gap: u(3) }}>
                          <span className="font-serif font-semibold leading-none text-white" style={{ fontSize: u(13) }}>
                            {m.name}
                          </span>
                          <span
                            className="font-extrabold leading-none tracking-[0.26em] text-dourado"
                            style={{ fontSize: u(7.5) }}
                          >
                            {m.company}
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center" style={{ gap: u(12) }}>
                        <MockBar className="d7" w={u(30)} h={u(4)} alpha={0.3} />
                        <MockBar className="d8" w={u(30)} h={u(4)} alpha={0.3} />
                        <MockBar className="d9" w={u(30)} h={u(4)} alpha={0.3} />
                        <span className="rv pop d10 rounded-full bg-dourado" style={{ width: u(60), height: u(22) }} />
                      </div>
                    </div>
                    <div className="flex min-h-0 flex-1" style={{ gap: u(20) }}>
                      <div className="flex flex-1 flex-col justify-center" style={{ gap: u(11) }}>
                        <span
                          className="rv d7 font-extrabold tracking-[0.26em] text-dourado"
                          style={{ fontSize: u(8) }}
                        >
                          {m.field}
                        </span>
                        <span
                          className="rv blur d8 font-serif font-semibold leading-[1.04] text-white"
                          style={{ fontSize: u(30) }}
                        >
                          {m.headline[0]}
                          <br />
                          {m.headline[1]}
                          <span className="caret" aria-hidden="true" />
                        </span>
                        <MockBar className="d9" w="88%" h={u(6)} alpha={0.22} />
                        <MockBar className="d10" w="62%" h={u(6)} alpha={0.22} />
                        <span
                          className="rv pop d11 glow rounded-full bg-dourado"
                          style={{ marginTop: u(6), width: u(112), height: u(28) }}
                        />
                      </div>
                      <Portrait
                        className="rv zoom d7 sheen"
                        width="36%"
                        radius={`${u(120)} ${u(120)} ${u(10)} ${u(10)}`}
                        head={{ top: "30%", size: u(46), half: u(23) }}
                        body={{ bottom: u(-30), w: u(120), h: u(110), halfW: u(60), r: u(60) }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* celular */}
        <div className="absolute bottom-0 z-[2]" style={{ right: "2%", width: u(176) }} aria-hidden="true">
          <div className="drift">
            <div className="rv d7">
              <div className="tilt tilt-b">
                <div
                  className="float-b bg-carvao"
                  style={{ borderRadius: u(30), padding: u(7), boxShadow: "0 26px 50px rgba(31,26,23,0.3)" }}
                >
                  <div
                    className="flex flex-col items-center overflow-hidden bg-[#f3ebe2]"
                    style={{ borderRadius: u(24), height: u(340), padding: `${u(20)} ${u(14)}`, gap: u(11) }}
                  >
                    <span
                      className="rv d9 font-serif font-medium italic leading-none text-[#3d2e27]"
                      style={{ fontSize: u(21) }}
                    >
                      {m.brand}
                    </span>
                    <div
                      className="rv zoom d10 sheen relative w-full overflow-hidden bg-[#dcc6b1]"
                      style={{ height: u(150), borderRadius: `${u(80)} ${u(80)} ${u(14)} ${u(14)}` }}
                    >
                      <span
                        className="absolute left-1/2 top-[26%] rounded-full bg-[#c9ad94]"
                        style={{ width: u(40), height: u(40), marginLeft: u(-20) }}
                      />
                      <span
                        className="absolute left-1/2 bg-[#c9ad94]"
                        style={{
                          bottom: u(-26),
                          width: u(100),
                          height: u(90),
                          marginLeft: u(-50),
                          borderRadius: `${u(50)} ${u(50)} 0 0`,
                        }}
                      />
                    </div>
                    <span
                      className="rv d11 text-center font-serif font-semibold leading-[1.15] text-[#3d2e27]"
                      style={{ fontSize: u(15) }}
                    >
                      {m.service}
                    </span>
                    <span
                      className="bar d11 rounded-[3px] bg-[rgba(61,46,39,0.18)]"
                      style={{ width: "80%", height: u(5) }}
                    />
                    <span
                      className="bar d12 rounded-[3px] bg-[rgba(61,46,39,0.18)]"
                      style={{ width: "60%", height: u(5) }}
                    />
                    <span
                      className="rv pop d13 rounded-full bg-[#3d2e27]"
                      style={{ marginTop: u(4), width: "82%", height: u(30) }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* selo "feito sob medida" */}
        <a
          className="seal absolute top-0 z-[4] block no-underline"
          href="#sob-medida"
          aria-label={t.hero.sealLabel}
          style={{ left: u(-6), width: u(140), height: u(140) }}
        >
          <span className="rv spin-in d9 relative block h-full w-full">
            <span
              className="seal-ring absolute inset-0 block rounded-full bg-milho"
              style={{ boxShadow: "0 14px 30px rgba(31,26,23,0.22)" }}
            >
              <svg width="100%" height="100%" viewBox="0 0 140 140" aria-hidden="true" className="block">
                <defs>
                  <path id="selo-caminho" d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0" />
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r="40"
                  fill="none"
                  stroke="#1f1a17"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                  strokeDasharray="2 4"
                />
                <text
                  fill="#1f1a17"
                  style={{
                    fontFamily: "var(--font-text), system-ui, sans-serif",
                    fontWeight: 800,
                    fontSize: 11.5,
                    letterSpacing: 2.4,
                  }}
                >
                  <textPath href="#selo-caminho" textLength="322" lengthAdjust="spacing">
                    {t.hero.seal} <tspan fill="#e0352b">•</tspan> {t.hero.seal} <tspan fill="#e0352b">•</tspan>{" "}
                  </textPath>
                </text>
              </svg>
            </span>
            <span
              className="seal-core absolute left-1/2 top-1/2 flex items-center justify-center rounded-full bg-tomate"
              style={{
                width: u(60),
                height: u(60),
                margin: `${u(-30)} 0 0 ${u(-30)}`,
                boxShadow: "0 6px 14px rgba(142,27,21,0.35)",
              }}
            >
              <Icon name="code" size={u(28)} stroke="#ffffff" strokeWidth={2.6} />
            </span>
          </span>
        </a>

        {/* "pronto para o seu negócio" */}
        <div className="float-c absolute z-[3]" style={{ left: "6%", bottom: u(28) }} aria-hidden="true">
          <div
            className="rv pop d12 inline-flex items-center whitespace-nowrap rounded-full bg-white font-extrabold text-carvao"
            style={{
              gap: u(10),
              height: u(48),
              padding: `0 ${u(18)} 0 ${u(8)}`,
              fontSize: u(14),
              boxShadow: "0 18px 40px rgba(31,26,23,0.14)",
            }}
          >
            <span
              className="inline-flex items-center justify-center rounded-full bg-tomate"
              style={{ width: u(32), height: u(32) }}
            >
              <Icon name="check" className="draw d13" size={u(16)} stroke="#ffffff" strokeWidth={3} />
            </span>
            {t.hero.ready}
          </div>
        </div>
      </div>
    </div>
  );
}

function Dot({ color }: { color: string }) {
  return <span className="rounded-full" style={{ width: u(10), height: u(10), background: color }} />;
}

export function MockBar({
  className,
  w,
  h,
  alpha,
}: {
  className: string;
  w: string;
  h: string;
  alpha: number;
}) {
  return (
    <span
      className={`bar ${className} rounded-[3px]`}
      style={{ width: w, height: h, background: `rgba(255,255,255,${alpha})` }}
    />
  );
}

// Silhueta de retrato em arco, usada nos mocks dos sites.
export function Portrait({
  className,
  width,
  radius,
  head,
  body,
}: {
  className: string;
  width: string;
  radius: string;
  head: { top: string; size: string; half: string };
  body: { bottom: string; w: string; h: string; halfW: string; r: string };
}) {
  return (
    <div
      className={`${className} relative overflow-hidden border-[1.5px] border-dourado bg-marinho-medio`}
      style={{ width, borderRadius: radius }}
    >
      <span
        className="absolute left-1/2 rounded-full bg-marinho-claro"
        style={{ top: head.top, width: head.size, height: head.size, marginLeft: `calc(-1 * ${head.half})` }}
      />
      <span
        className="absolute left-1/2 bg-marinho-claro"
        style={{
          bottom: body.bottom,
          width: body.w,
          height: body.h,
          marginLeft: `calc(-1 * ${body.halfW})`,
          borderRadius: `${body.r} ${body.r} 0 0`,
        }}
      />
    </div>
  );
}
