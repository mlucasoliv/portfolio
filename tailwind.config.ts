import type { Config } from "tailwindcss";

// Paleta e tipografia do design "Portfólio MarceloDev" (tokens do CredKode).
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        title: ["var(--font-title)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        tomate: {
          DEFAULT: "#e0352b",
          escuro: "#b3241c",
          fundo: "#8e1b15",
          claro: "#fdecea",
          secao: "#d32f27",
        },
        milho: { DEFAULT: "#ffc233", claro: "#fff4d6" },
        carvao: "#1f1a17",
        farinha: "#f7f3ef",
        areia: "#f3eadf",
        creme: "#fffaf4",
        bege: "#e6d5c1",
        linha: "#efe8e1",
        borda: "#e3dad2",
        chip: "#e2d3c1",
        traco: "#e9dccd",
        suave: "#5e5650",
        pedra: "#d9d1ca",
        marinho: { DEFAULT: "#13213c", medio: "#22365c", claro: "#33507f" },
        dourado: "#c9a35a",
        offwhite: "#f4f1ea",
      },
      borderRadius: {
        card: "28px",
        grande: "40px",
      },
      boxShadow: {
        botao: "0 10px 24px rgba(224,53,43,0.28)",
        "botao-escuro": "0 10px 24px rgba(31,26,23,0.22)",
        levanta: "0 18px 40px rgba(31,26,23,0.12)",
        flutua: "0 18px 40px rgba(31,26,23,0.14)",
        mock: "0 26px 50px rgba(31,26,23,0.14)",
      },
      maxWidth: {
        site: "1200px",
        largo: "1248px",
      },
    },
  },
  plugins: [],
};

export default config;
