# Guia da Nail Designer

Blog de tutoriais gratuitos de nail design monetizado por afiliados, construído com **Astro** (SSG) e pensado para SEO desde o primeiro commit.

🔗 **Domínio:** guiadanaildesigner.com.br
🗣️ **Idioma:** pt-BR
🎯 **Modelo:** conteúdo educativo gratuito + afiliados (Amazon, Mercado Livre, Shopee, AliExpress) + cursos (Hotmart/Eduzz)

---

## Stack

- [Astro 4](https://astro.build/) — geração de site estático, zero JS por padrão
- MDX para o conteúdo dos tutoriais
- `@astrojs/sitemap` — sitemap automático
- Deploy recomendado: **Cloudflare Pages** (tier gratuito)

---

## Como rodar localmente

```bash
npm install      # instala dependências
npm run dev      # servidor de desenvolvimento em http://localhost:4321
npm run build    # gera o site em /dist
npm run preview  # serve o /dist localmente para conferência
```

Requer Node.js 18+ (testado com Node 22).

---

## Estrutura do projeto

```
.
├── astro.config.mjs          # config (site, trailingSlash, integrações)
├── src/
│   ├── consts.js             # ⭐ constantes globais: URL, nome, GA4_ID, SILOS
│   ├── content/
│   │   ├── config.ts         # schema (frontmatter) dos tutoriais
│   │   └── tutoriais/        # ⭐ os artigos, em .mdx
│   ├── components/           # blocos reutilizáveis (ver abaixo)
│   ├── layouts/
│   │   ├── BaseLayout.astro      # casca + SEO + schema global
│   │   └── TutorialLayout.astro  # layout de artigo + schema Article/FAQ/Breadcrumb
│   ├── pages/
│   │   ├── index.astro                 # home
│   │   ├── [silo]/index.astro          # página-pilar de cada silo
│   │   ├── [silo]/[slug].astro         # roteamento dos tutoriais
│   │   ├── sobre / contato / ...       # páginas institucionais
│   │   └── 404.astro
│   └── styles/global.css
└── public/                   # robots.txt, favicon, imagens estáticas
```

### Componentes reutilizáveis

| Componente | Função |
|---|---|
| `CaixaMateriais.astro` | Caixa de materiais com links de afiliado (o bloco que mais converte) |
| `TabelaComparativa.astro` | Tabela comparativa responsiva |
| `FAQ.astro` | Accordion de perguntas frequentes (alimenta o FAQPage schema) |
| `Aviso.astro` / `Dica.astro` | Blocos de destaque |
| `CTA.astro` | Chamada final para kit/curso |
| `AvisoAfiliadoContextual.astro` | Disclosure curto no topo do artigo |
| `IndiceConteudo.astro` | Índice (TOC) automático a partir dos H2 |

---

## Como publicar um novo artigo

1. Crie um arquivo `.mdx` em `src/content/tutoriais/`. **O nome do arquivo vira o slug da URL** (ex.: `baby-boomer.mdx` → `/efeitos/baby-boomer/`).
2. Preencha o frontmatter (veja um artigo existente como modelo). Campos obrigatórios: `title`, `description`, `keyword`, `silo`, `pubDate`. O `silo` deve ser um dos slugs definidos em `src/consts.js`.
3. Escreva o conteúdo usando os componentes (`import` no topo do MDX).
4. Adicione o `faq:` no frontmatter para gerar rich snippet automaticamente.
5. `npm run build` para validar.

> **Atenção (MDX):** para escrever literalmente `<<placeholder>>` em texto corrido, use `{'<<placeholder>>'}` — caso contrário o MDX interpreta `<<` como tag.

---

## Imagens necessárias (placeholders)

Coloque em `public/` e `public/img/`. Recomendado: **WebP**, com dimensões fixas para evitar CLS.

| Arquivo | Uso | Dimensão sugerida |
|---|---|---|
| `public/og-default.jpg` | OG padrão (compartilhamento) | 1200×630 |
| `public/logo.png` | Logo (usado no schema Organization) | 512×512 |
| `public/apple-touch-icon.png` | Ícone iOS | 180×180 |
| `public/img/<artigo>.jpg` | Capa de cada tutorial | 760×428 (16:9) |
| `public/img/produtos/<produto>.jpg` | Fotos da caixa de materiais | 88×88 (ou maior, quadrada) |

`favicon.svg` já está incluído.

---

## Configuração antes do lançamento

Edite `src/consts.js`:

- `GA4_ID` — troque `<<GA4_ID>>` pelo seu ID do Google Analytics 4 (`G-XXXXXXXXXX`). Enquanto for `<<...>>`, o script do GA **não** é carregado.

Substitua os placeholders `<<LINK_AFILIADO_...>>` nos arquivos `.mdx` pelos seus links reais de afiliado.

Veja o checklist completo em [`docs/launch-checklist.md`](docs/launch-checklist.md).

---

## Deploy no Cloudflare Pages

1. Suba o repositório para o GitHub.
2. No Cloudflare Pages: **Create project → Connect to Git**.
3. Configuração de build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Framework preset:** Astro
4. Após o deploy, aponte o domínio `guiadanaildesigner.com.br` em **Custom domains** (a Cloudflare cuida do HTTPS automaticamente).

### Nota sobre CSP / GA4 (se hospedar em Apache/WordPress)

Este projeto é estático e não usa `.htaccess`. **Mas** se você migrar para um host Apache e adicionar Content-Security-Policy, lembre-se de liberar o GA4 para ele não ser bloqueado:

```
Content-Security-Policy: script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com;
```

---

## Documentação do projeto

- [`docs/stack-decision.md`](docs/stack-decision.md) — por que Astro
- [`docs/keyword-research.md`](docs/keyword-research.md) — 48 keywords em 6 silos
- [`docs/site-architecture.md`](docs/site-architecture.md) — silos, URLs, interlinks
- [`docs/launch-checklist.md`](docs/launch-checklist.md) — checklist + backlog de 27 artigos
