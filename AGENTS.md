<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Formily — site

## Stack
- Next.js 16 (App Router), React 19, TypeScript `strict`, alias `@/*` → `./src/*`
- Tailwind CSS v4, shadcn (estilo `base-nova`, sobre `@base-ui/react`), Lucide, Motion
- Node 24 (`.nvmrc`)

## Comandos
- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint` / `npm run typecheck`
- `npm test` — testes de `src/lib/*.test.ts` (`node --test`)
- `npm run check` — lint + typecheck + build (não inclui os testes)

## Estrutura
- `src/app/` — página inicial, páginas legais, `not-found.tsx`, `robots.ts`, `sitemap.ts`, `globals.css`
- `src/app/categoria/[slug]/`, `src/app/cuidados/` — páginas de categoria e de conteúdo
- `src/app/enviar-receita/` + `src/app/api/receita/` — formulário de receita e a rota que o recebe
- `src/components/formily/` — componentes do site; `src/components/ui/` — primitivos shadcn
- `src/config/site.ts` — dados do site; `contact` é a fonte única de contato
- `src/config/legal.tsx` — conteúdo das páginas legais
- `src/config/subgrupos.ts`, `src/config/jornada.ts` — textos da cliente, sem edição; leia as regras de publicação no topo de cada arquivo
- `src/lib/` — analytics, prescription (validação da receita), schema, seo, utils, whatsapp
- `docs/FORMILY_*.md` — setup, contato, design tokens, imagens e motion
