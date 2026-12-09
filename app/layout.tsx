import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Nunito_Sans, Playfair_Display } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { profile, siteUrl } from "@/lib/data";
import { baseOpenGraph, homeDescription, homeTitle, jsonLd } from "@/lib/seo";
import "./globals.css";

const title = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-title",
});
const text = Nunito_Sans({ subsets: ["latin"], variable: "--font-text" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: "500", variable: "--font-mono" });
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

// Liga as animações de entrada antes da primeira pintura, para o conteúdo
// não piscar. Se o JS da página não carregar em 2,5 s, desliga de novo e
// tudo aparece parado: nada fica escondido para sempre.
const motionScript = `(function(){try{var d=document.documentElement;if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("anim");setTimeout(function(){if(!window.__reveal)d.classList.remove("anim")},2500)}catch(e){}})()`;

export const viewport: Viewport = {
  themeColor: "#f3eadf",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: homeTitle,
  description: homeDescription,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    profile.name,
    "desenvolvedor Maceió",
    "programador Maceió",
    "criação de sites Maceió",
    "desenvolvedor full-stack",
    "desenvolvedor Alagoas",
    "landing page",
    "automação com IA",
    "React",
    "Next.js",
    "Node.js",
    "portfólio",
  ],
  alternates: {
    canonical: "/",
  },
  // Código do Google Search Console (verificação por tag HTML). Fica vazio até
  // a variável existir na Vercel; sem ela, nenhuma tag é gerada.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    ...baseOpenGraph,
    url: siteUrl,
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      // a classe .anim e o lang mudam no cliente antes da hidratação
      suppressHydrationWarning
      className={`${title.variable} ${text.variable} ${mono.variable} ${serif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
