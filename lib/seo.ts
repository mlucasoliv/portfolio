import { profile, siteUrl } from "./data";

const { city, region, country } = profile.location;

// Título e descrição da home: é o que aparece no Google ao buscar o nome
// ou "desenvolvedor em Maceió". Até ~60 e ~155 caracteres, respectivamente.
export const homeTitle = `${profile.name} — ${profile.jobTitle} em ${city}, ${region}`;
export const homeDescription =
  `${profile.jobTitle} em ${city} (${region}). Crio sites, sistemas e automações ` +
  "com IA sob medida para escritórios, clínicas e negócios.";

export const baseOpenGraph = {
  type: "website" as const,
  locale: "pt_BR",
  alternateLocale: ["en_US"],
  siteName: profile.name,
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      url: siteUrl,
      jobTitle: profile.jobTitle,
      description: homeDescription,
      email: `mailto:${profile.links.email}`,
      telephone: `+${profile.whatsapp.number}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressRegion: region,
        addressCountry: country,
      },
      worksFor: profile.worksFor.map((name) => ({ "@type": "Organization", name })),
      knowsAbout: profile.knowsAbout,
      sameAs: [profile.links.linkedin, profile.links.github],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: profile.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};
