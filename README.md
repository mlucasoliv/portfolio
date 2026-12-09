# marcelodev.tech

Portfólio de **Marcelo Lucas** — desenvolvedor full-stack em Maceió (AL).
Sites, sistemas e automações com IA sob medida.

🔗 **[marcelodev.tech](https://marcelodev.tech)**

## Stack

- **[Next.js 15](https://nextjs.org)** — App Router, todas as rotas pré-renderizadas estáticas
- **React 18** + **TypeScript**
- **[Tailwind CSS](https://tailwindcss.com)** — estilização, com a paleta do design em `tailwind.config.ts`
- Animações em CSS puro (`app/globals.css`), disparadas ao rolar por um
  `IntersectionObserver` (`components/useReveal.ts`); respeitam "reduzir movimento"

Site bilíngue (pt-BR / en) com troca de idioma no rodapé, no client, sem rotas duplicadas.
Fontes: Bricolage Grotesque (títulos), Nunito Sans (texto), Playfair Display e JetBrains Mono.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [localhost:3000](http://localhost:3000).

## Estrutura

Uma página só (`/`), com as seções: topo, projetos, serviços, como funciona,
sobre + sob medida e contato. Os textos dos dois idiomas, o WhatsApp e os links
ficam em [`lib/data.ts`](lib/data.ts); cada seção é um componente em `components/home/`.

As rotas antigas redirecionam (308) para a seção equivalente da home:
`/about` e `/experience` → `#sobre`, `/skills` → `#servicos`, `/contact` → `#contato`.

Não há variáveis de ambiente obrigatórias: o site é inteiramente estático.

## Scripts

| Comando | Ação |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Serve o build de produção |
| `npm run lint` | ESLint |

## Deploy

Hospedado na [Vercel](https://vercel.com). Cada push na `main` dispara um deploy automático.

Metadata, `sitemap.xml`, `robots.txt` e a imagem de Open Graph são gerados a partir de
`siteUrl` em [`lib/data.ts`](lib/data.ts) — trocar o domínio ali propaga para todos.
