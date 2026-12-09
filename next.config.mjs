/** @type {import('next').NextConfig} */
const nextConfig = {
  // As páginas antigas viraram seções da home; quem tiver o link salvo
  // (ou o Google) cai no lugar certo.
  async redirects() {
    return [
      { source: "/about", destination: "/#sobre", permanent: true },
      { source: "/experience", destination: "/#sobre", permanent: true },
      { source: "/skills", destination: "/#servicos", permanent: true },
      { source: "/contact", destination: "/#contato", permanent: true },
    ];
  },
};

export default nextConfig;
