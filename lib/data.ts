export type Locale = "pt" | "en";

export const siteUrl = "https://marcelodev.tech";

export const profile = {
  name: "Marcelo Lucas",
  jobTitle: "Desenvolvedor Full-Stack",
  location: { city: "Maceió", region: "AL", regionName: "Alagoas", country: "BR" },
  whatsapp: { number: "5582920056492", display: "(82) 92005-6492" },
  links: {
    email: "marcelolucasdeoliveiraa@gmail.com",
    linkedin: "https://www.linkedin.com/in/mlucasoliv/",
    linkedinLabel: "/in/mlucasoliv",
    github: "https://github.com/mlucasoliv",
  },
  // Só para os dados estruturados (JSON-LD); não aparecem na página.
  worksFor: ["Kode.Lab", "SECTI Alagoas — Programa OxeTech"],
  knowsAbout: [
    "TypeScript",
    "JavaScript",
    "Python",
    "SQL",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "Docker",
    "Automação com IA",
  ],
};

export const whatsappUrl = `https://wa.me/${profile.whatsapp.number}`;

// Projeto em destaque: o site do cliente aparece igual nos dois idiomas.
export const featuredProject = {
  name: "Jefferson Santos Advocacia",
  url: "https://jeffersonsantos.adv.br",
  urlLabel: "jeffersonsantos.adv.br",
};

type Item = { title: string; text: string };

export type Dictionary = {
  nav: { label: string; projects: string; services: string; process: string; custom: string; cta: string };
  hero: {
    badge: string;
    eyebrow: string;
    titleWords: string[];
    titleHighlight: string;
    lead: string;
    ctaProjects: string;
    ctaWhatsapp: string;
    madeWith: string;
    chips: [string, string, string];
    mock: {
      url: string;
      initials: string;
      name: string;
      company: string;
      field: string;
      headline: [string, string];
      brand: string;
      service: string;
    };
    seal: string;
    sealLabel: string;
    ready: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    featured: {
      tags: string[];
      description: string;
      meta: { label: string; value: string }[];
      cta: string;
      palette: string;
    };
    next: { kicker: string; title: string; text: string; cta: string };
  };
  services: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    intro: string;
    items: [Item, Item, Item, Item];
  };
  process: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    intro: string;
    steps: [Item, Item, Item, Item];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    work: string;
    location: string;
    perks: [Item, Item, Item, Item];
  };
  custom: {
    badge: string;
    title: string;
    text: string;
    steps: [Item, Item, Item];
    examplesLabel: string;
    examples: string[];
    cta: string;
  };
  contact: {
    eyebrow: string;
    titleWords: string[];
    titleHighlight: string;
    text: string;
    cta: string;
  };
  footer: { language: string };
};

export const dictionaries: Record<Locale, Dictionary> = {
  pt: {
    nav: {
      label: "Principal",
      projects: "Projetos",
      services: "Serviços",
      process: "Como funciona",
      custom: "Sob medida",
      cta: "Pedir orçamento",
    },
    hero: {
      badge: "Aberto a novos projetos freelance",
      eyebrow: "DESENVOLVEDOR FULL-STACK · MACEIÓ, AL",
      titleWords: ["Sites", "que", "fazem", "seu", "cliente", "parar", "e"],
      titleHighlight: "chamar você.",
      lead:
        "Sou o Marcelo. Crio sites, sistemas e automações com IA sob medida para escritórios, clínicas e negócios, do primeiro layout ao código no ar.",
      ctaProjects: "Ver projetos",
      ctaWhatsapp: "Chamar no WhatsApp",
      madeWith: "Feito com o seu",
      chips: ["Seu nome", "Sua empresa", "Seu ramo"],
      mock: {
        url: "seunome.com.br",
        initials: "SN",
        name: "Seu Nome",
        company: "SUA EMPRESA",
        field: "SEU RAMO",
        headline: ["Sua empresa", "aqui"],
        brand: "sua marca",
        service: "Seu serviço aqui",
      },
      seal: "FEITO SOB MEDIDA",
      sealLabel: "Feito sob medida: veja como funciona",
      ready: "Pronto para o seu negócio",
    },
    projects: {
      eyebrow: "PROJETO EM DESTAQUE",
      title: "Feito para chamar atenção. E chamar cliente.",
      intro:
        "Cada site começa do zero, a partir da marca e do público de quem me contrata. Nada de modelo pronto com outro nome.",
      featured: {
        tags: ["Site institucional", "Marca", "Manual de marca"],
        description:
          "Site e identidade visual para um advogado de direito imobiliário. O azul-marinho e o dourado que ele já usava viraram marca, manual e site.",
        meta: [
          { label: "SEGMENTO", value: "Advocacia imobiliária" },
          { label: "ENTREGA", value: "Site + marca" },
          { label: "ANO", value: "2026" },
        ],
        cta: "Visitar o site",
        palette: "PALETA",
      },
      next: {
        kicker: "02 · PRÓXIMO PROJETO",
        title: "O próximo pode ser o seu.",
        text: "Clínica, escritório, loja ou serviço: me conta o que você faz e eu te mostro como o seu site pode ficar.",
        cta: "Pedir orçamento",
      },
    },
    services: {
      eyebrow: "O QUE EU FAÇO",
      title: "Do primeiro rascunho ao",
      titleHighlight: "site no ar.",
      intro:
        "Você fala com quem desenha e com quem programa ao mesmo tempo: eu. Sem intermediário, sem telefone sem fio.",
      items: [
        {
          title: "Sites e landing pages",
          text: "Sites institucionais e páginas de venda rápidos, bonitos no celular e com o botão de contato sempre à mão.",
        },
        {
          title: "Identidade visual",
          text: "Marca, paleta e manual de marca para o seu negócio ter a mesma cara no site, no Instagram e no cartão.",
        },
        {
          title: "Sistemas sob medida",
          text: "Painéis, áreas de cliente e apps web, do banco de dados ao último detalhe da interface.",
        },
        {
          title: "Automações com IA",
          text: "Agentes de IA que respondem, organizam e tiram do seu caminho as tarefas repetitivas do dia a dia.",
        },
      ],
    },
    process: {
      eyebrow: "COMO FUNCIONA",
      title: "Quatro passos,",
      titleHighlight: "sem complicação.",
      intro:
        "Do primeiro oi no WhatsApp ao site no ar, você acompanha cada etapa e sabe sempre o que vem depois.",
      steps: [
        {
          title: "Conversa",
          text: "Você me chama no WhatsApp e conta o que precisa. Eu faço as perguntas certas.",
        },
        {
          title: "Prévia do layout",
          text: "Antes de programar, você vê o site com a sua marca e aprova ou pede ajustes.",
        },
        {
          title: "Desenvolvimento",
          text: "Construo com código próprio, rápido e pronto para o celular, e te mostro cada etapa.",
        },
        {
          title: "No ar",
          text: "Publico, configuro o domínio e deixo tudo pronto para você começar a receber contatos.",
        },
      ],
    },
    about: {
      eyebrow: "SOBRE MIM",
      title: "Cuido da camada que ninguém vê, mas todo mundo sente.",
      paragraphs: [
        "Sou o Marcelo, desenvolvedor de Maceió. Comecei a programar por curiosidade e descobri que o que mais me move é transformar problemas reais em software que as pessoas de fato usam.",
        "Acredito que a diferença entre um site \"ok\" e um que dá gosto de usar mora nas coisas pequenas: uma animação no tempo certo, uma resposta rápida, um fluxo que faz sentido.",
      ],
      work: "Desenvolvedor Fullstack no Kode.Lab",
      location: "Maceió, Alagoas",
      perks: [
        { title: "Direto comigo", text: "Você fala com quem desenha e programa, sem intermediário." },
        { title: "Prévia antes do código", text: "Você aprova o layout com a sua marca antes de eu programar." },
        { title: "Pensado pro celular", text: "Rápido e bonito na tela onde o seu cliente está." },
        { title: "IA onde faz sentido", text: "Automações que tiram do seu caminho as tarefas repetitivas." },
      ],
    },
    custom: {
      badge: "SERVIÇO SOB MEDIDA",
      title: "Tem uma ideia? Me manda que eu faço pra você.",
      text:
        "Não precisa chegar com tudo pronto. Você me conta o que quer, eu analiso o que o seu negócio precisa e construo um produto pensado só para isso.",
      steps: [
        { title: "Você me manda a ideia", text: "Do seu jeito: texto, áudio, print ou rascunho no papel." },
        {
          title: "Eu analiso o que você precisa",
          text: "Entendo o problema, quem vai usar e o que deve sair do papel primeiro.",
        },
        {
          title: "Você recebe um produto feito para isso",
          text: "Site, sistema ou automação desenhado para o seu caso, não adaptado de outro.",
        },
      ],
      examplesLabel: "POR EXEMPLO",
      examples: [
        "Sistema de agendamento",
        "Painel de gestão",
        "Catálogo online",
        "Atendimento automático no WhatsApp",
        "Área do cliente",
      ],
      cta: "Mandar minha ideia",
    },
    contact: {
      eyebrow: "VAMOS CONVERSAR",
      titleWords: ["Tem", "um", "projeto", "em", "mente?"],
      titleHighlight: "Me chama.",
      text: "Respondo pessoalmente. Me conta sobre o seu negócio e o que você quer alcançar.",
      cta: "Chamar no WhatsApp",
    },
    footer: { language: "Idioma" },
  },
  en: {
    nav: {
      label: "Main",
      projects: "Projects",
      services: "Services",
      process: "How it works",
      custom: "Made to measure",
      cta: "Get a quote",
    },
    hero: {
      badge: "Open to new freelance projects",
      eyebrow: "FULL-STACK DEVELOPER · MACEIÓ, BRAZIL",
      titleWords: ["Websites", "that", "make", "your", "customers", "stop", "and"],
      titleHighlight: "call you.",
      lead:
        "I'm Marcelo. I build websites, systems and AI automations tailored to law firms, clinics and businesses, from the first layout to live code.",
      ctaProjects: "See projects",
      ctaWhatsapp: "Message me on WhatsApp",
      madeWith: "Built around",
      chips: ["Your name", "Your company", "Your industry"],
      mock: {
        url: "yourname.com",
        initials: "YN",
        name: "Your Name",
        company: "YOUR COMPANY",
        field: "YOUR INDUSTRY",
        headline: ["Your company", "here"],
        brand: "your brand",
        service: "Your service here",
      },
      seal: "MADE TO MEASURE",
      sealLabel: "Made to measure: see how it works",
      ready: "Ready for your business",
    },
    projects: {
      eyebrow: "FEATURED PROJECT",
      title: "Built to catch the eye. And bring in clients.",
      intro:
        "Every site starts from scratch, from the brand and audience of whoever hires me. No ready-made template with someone else's name on it.",
      featured: {
        tags: ["Business website", "Brand", "Brand guidelines"],
        description:
          "Website and visual identity for a real estate lawyer. The navy and gold he already used became a brand, brand guidelines and a website.",
        meta: [
          { label: "INDUSTRY", value: "Real estate law" },
          { label: "DELIVERED", value: "Website + brand" },
          { label: "YEAR", value: "2026" },
        ],
        cta: "Visit the site",
        palette: "PALETTE",
      },
      next: {
        kicker: "02 · NEXT PROJECT",
        title: "The next one could be yours.",
        text: "Clinic, office, shop or service: tell me what you do and I'll show you how your website could look.",
        cta: "Get a quote",
      },
    },
    services: {
      eyebrow: "WHAT I DO",
      title: "From the first sketch to",
      titleHighlight: "a live site.",
      intro:
        "You talk to the person who designs and the person who codes at the same time: me. No middleman, nothing lost in translation.",
      items: [
        {
          title: "Websites and landing pages",
          text: "Business websites and sales pages that are fast, look great on mobile and keep the contact button always within reach.",
        },
        {
          title: "Visual identity",
          text: "Logo, palette and brand guidelines so your business looks the same on the site, on Instagram and on your business card.",
        },
        {
          title: "Custom systems",
          text: "Dashboards, client portals and web apps, from the database to the last detail of the interface.",
        },
        {
          title: "AI automations",
          text: "AI agents that answer, organize and take the repetitive day-to-day tasks off your plate.",
        },
      ],
    },
    process: {
      eyebrow: "HOW IT WORKS",
      title: "Four steps,",
      titleHighlight: "no hassle.",
      intro:
        "From the first hello on WhatsApp to the site going live, you follow every stage and always know what comes next.",
      steps: [
        {
          title: "Conversation",
          text: "You message me on WhatsApp and tell me what you need. I ask the right questions.",
        },
        {
          title: "Layout preview",
          text: "Before any code, you see the site with your brand and approve it or ask for changes.",
        },
        {
          title: "Development",
          text: "I build it with my own code, fast and mobile-ready, and show you every step.",
        },
        {
          title: "Live",
          text: "I publish it, set up the domain and leave everything ready for you to start getting leads.",
        },
      ],
    },
    about: {
      eyebrow: "ABOUT ME",
      title: "I take care of the layer no one sees, but everyone feels.",
      paragraphs: [
        "I'm Marcelo, a developer from Maceió, Brazil. I started coding out of curiosity and found that what drives me most is turning real problems into software people actually use.",
        "I believe the difference between an \"okay\" site and one that's a joy to use lives in the small things: an animation timed just right, a fast response, a flow that makes sense.",
      ],
      work: "Full-stack Developer at Kode.Lab",
      location: "Maceió, Alagoas",
      perks: [
        { title: "Straight to me", text: "You talk to the person who designs and codes, with no middleman." },
        { title: "Preview before code", text: "You approve the layout with your brand before I start coding." },
        { title: "Built for mobile", text: "Fast and good-looking on the screen where your customers are." },
        { title: "AI where it makes sense", text: "Automations that take repetitive tasks off your plate." },
      ],
    },
    custom: {
      badge: "MADE-TO-MEASURE SERVICE",
      title: "Got an idea? Send it over and I'll build it for you.",
      text:
        "You don't need to have it all figured out. Tell me what you want, I'll work out what your business needs and build a product designed just for that.",
      steps: [
        { title: "You send me the idea", text: "Your way: text, voice note, screenshot or a sketch on paper." },
        {
          title: "I work out what you need",
          text: "I understand the problem, who will use it and what should come first.",
        },
        {
          title: "You get a product built for it",
          text: "A site, system or automation designed for your case, not adapted from someone else's.",
        },
      ],
      examplesLabel: "FOR EXAMPLE",
      examples: [
        "Booking system",
        "Management dashboard",
        "Online catalog",
        "Automated WhatsApp support",
        "Client portal",
      ],
      cta: "Send my idea",
    },
    contact: {
      eyebrow: "LET'S TALK",
      titleWords: ["Got", "a", "project", "in", "mind?"],
      titleHighlight: "Message me.",
      text: "I reply personally. Tell me about your business and what you want to achieve.",
      cta: "Message me on WhatsApp",
    },
    footer: { language: "Language" },
  },
};
