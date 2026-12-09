import { ImageResponse } from "next/og";
import { dictionaries, profile, siteUrl } from "@/lib/data";

const hero = dictionaries.pt.hero;
const headline = `${hero.titleWords.join(" ")} ${hero.titleHighlight}`;

export const alt = `${profile.name} — ${headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Baixa só os caracteres usados da Bricolage Grotesque (a fonte dos títulos)
// na hora do build. Se o Google não responder, a imagem sai com a fonte padrão.
async function titleFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@96,800&text=${encodeURIComponent(text)}`
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const domain = siteUrl.replace("https://", "");
  const byline = `${profile.name} · ${profile.jobTitle} · ${profile.location.city}, ${profile.location.region}`;
  // todos os textos da imagem, para o recorte da fonte não deixar letra de fora
  const font = await titleFont(`MarceloDev${headline}${byline}${domain}`);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3eadf",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#1f1a17",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              background: "#e0352b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m8 7-5 5 5 5" />
              <path d="m16 7 5 5-5 5" />
            </svg>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Bricolage",
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            Marcelo<span style={{ color: "#e0352b" }}>Dev</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Bricolage",
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            maxWidth: 980,
          }}
        >
          {headline}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#5e5650" }}>
            {byline}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              height: 56,
              padding: "0 26px",
              borderRadius: 999,
              background: "#ffc233",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {domain}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Bricolage", data: font, weight: 800, style: "normal" }] : undefined,
    }
  );
}
