"use client";

import { Icon } from "../Icon";
import { useLanguage } from "../LanguageProvider";

export function Brand({ className = "text-2xl" }: { className?: string }) {
  return (
    <span className={`font-title font-extrabold tracking-[-0.03em] text-carvao ${className}`}>
      Marcelo<span className="text-tomate">Dev</span>
    </span>
  );
}

export function Header() {
  const { t } = useLanguage();
  const links = [
    { href: "#projetos", label: t.nav.projects },
    { href: "#servicos", label: t.nav.services },
    { href: "#processo", label: t.nav.process },
    { href: "#sob-medida", label: t.nav.custom },
  ];

  return (
    <header data-sec="nav" className="sec wrap flex flex-wrap items-center justify-between gap-3 py-[22px] sm:gap-4">
      <a className="rv down d1 inline-flex items-center gap-2 no-underline sm:gap-2.5" href="#topo">
        <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[11px] bg-tomate sm:h-[38px] sm:w-[38px] sm:rounded-xl">
          <Icon name="code" size={20} stroke="#ffffff" strokeWidth={2.6} />
        </span>
        <Brand className="text-[19px] sm:text-2xl" />
      </a>
      <nav className="rv down d3 flex flex-wrap items-center gap-7" aria-label={t.nav.label}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden text-base font-bold text-carvao no-underline transition-colors hover:text-tomate-escuro lg:inline"
          >
            {l.label}
          </a>
        ))}
        <a
          className="btn shine pill h-10 gap-2 bg-tomate px-3.5 text-sm text-white shadow-botao sm:h-12 sm:px-[22px] sm:text-base"
          href="#contato"
        >
          {t.nav.cta}
        </a>
      </nav>
    </header>
  );
}
