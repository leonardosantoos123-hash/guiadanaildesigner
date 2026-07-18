# Decisão de Stack — guiadanaildesigner.com.br

## Recomendação: Astro + Cloudflare Pages

**Stack escolhida:** Astro 4.x (SSG) + Cloudflare Pages (hospedagem gratuita) + Markdown/MDX (conteúdo)

### Justificativa (5 pontos)

1. **Core Web Vitals quase perfeitos por padrão:** Astro emite zero JavaScript por padrão; LCP, CLS e INP ficam no verde sem configuração extra — vantagem direta de ranqueamento em relação a WordPress com plugins pesados.
2. **Custo zero:** Cloudflare Pages tem tier gratuito generoso (500 deploys/mês, banda ilimitada). WordPress em cPanel de qualidade custa R$30–80/mês + possíveis plugins premium.
3. **Blocos de afiliado reutilizáveis via componentes Astro:** a caixa de materiais, tabela comparativa e FAQ viram componentes `.astro` chamados com props — mais limpo e consistente do que shortcodes WordPress.
4. **Escalabilidade para 100+ artigos:** conteúdo em `.mdx` versionado no Git, build incremental, CDN global da Cloudflare. Zero gargalo de banco de dados.
5. **Segurança e manutenção:** sem PHP, sem banco de dados, sem plugins desatualizados. Superfície de ataque mínima.

### Trade-off honesto

| Critério | Astro | WordPress |
|---|---|---|
| Velocidade de publicação inicial | Requer conhecimento de MD/MDX | Editor visual (Gutenberg) |
| Core Web Vitals | ✅ Excelente (90–100) | ⚠️ Depende de plugins |
| Custo mensal | ✅ Grátis (CF Pages) | ⚠️ R$30–80/mês |
| Blocos de afiliado | ✅ Componentes reutilizáveis | ✅ Shortcodes/blocos |
| Plugins SEO prontos | ⚠️ Configuração manual | ✅ Rank Math |
| Curva de aprendizado | Markdown + CLI | Editor visual |

**Conclusão:** para um blog SEO-first onde performance é vantagem competitiva e o operador tem conforto mínimo com terminal, Astro + Cloudflare Pages é a escolha certa. A ausência de editor visual é compensada por templates MDX bem estruturados que tornam a publicação quase tão rápida.
