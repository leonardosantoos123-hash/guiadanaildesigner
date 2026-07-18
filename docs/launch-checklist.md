# Checklist de Lançamento e Backlog — guiadanaildesigner.com.br

---

## 1. Checklist Pré-lançamento

### Técnico / Infraestrutura
- [ ] Domínio `guiadanaildesigner.com.br` registrado e DNS apontado para o Cloudflare Pages
- [ ] HTTPS ativo (automático no Cloudflare) e redirecionamento http → https
- [ ] Redirecionamento `www` → raiz (ou vice-versa) definido — escolher **um** domínio canônico
- [ ] Build de produção passando (`npm run build` sem erros)
- [ ] `sitemap-index.xml` gerado e acessível
- [ ] `robots.txt` no ar apontando para o sitemap
- [ ] Página 404 personalizada funcionando
- [ ] Teste de Core Web Vitals (PageSpeed Insights) — meta: verde em mobile

### Conteúdo / SEO
- [ ] 3 artigos-pilar publicados com links de afiliado reais (sem `<<placeholder>>`)
- [ ] Meta title (≤60) e description (≤155) revisados em cada página
- [ ] Imagens reais adicionadas (capa + produtos), em WebP, com `alt` descritivo
- [ ] `og-default.jpg`, `logo.png` e `apple-touch-icon.png` criados
- [ ] Interlinks entre os 3 pilares conferidos
- [ ] Todos os marcadores `<<verificar>>` resolvidos

### Legal / Compliance
- [ ] Página **Aviso de Afiliados** publicada e linkada no rodapé ✅ (já no projeto)
- [ ] **Política de Privacidade** publicada (revisar datas e dados) ✅
- [ ] **Política de Cookies** publicada ✅
- [ ] Banner de consentimento de cookies (LGPD) instalado — **pendente** (ver P1)
- [ ] Disclosure de afiliado visível junto aos produtos ✅ (componente já faz isso)
- [ ] E-mail e Instagram reais preenchidos na página de Contato

### Analytics / Search
- [ ] `GA4_ID` configurado em `src/consts.js`
- [ ] Propriedade GA4 criada e recebendo dados (teste em tempo real)
- [ ] Google Search Console: propriedade verificada (via DNS ou tag)
- [ ] Sitemap submetido no Search Console
- [ ] Bing Webmaster Tools (opcional, baixo esforço, tráfego extra)

---

## 2. Cadastro nos Programas de Afiliados

| Programa | Onde se cadastrar | Onde inserir o ID/tag |
|---|---|---|
| **Amazon Associados** | associados.amazon.com.br | Tag de afiliado vai na própria URL gerada → substituir `<<LINK_AFILIADO_AMAZON_*>>` |
| **Mercado Livre Afiliados** | Painel de afiliados do ML | URL de afiliado gerada → `<<LINK_AFILIADO_MERCADOLIVRE_*>>` |
| **Shopee Afiliados** | Shopee Affiliate Program | URL gerada → `<<LINK_AFILIADO_SHOPEE_*>>` |
| **AliExpress (Portals)** | portals.aliexpress.com | URL gerada → `<<LINK_AFILIADO_ALIEXPRESS_*>>` |
| **Hotmart / Eduzz** | hotmart.com / eduzz.com | Hotlink de afiliado → `<<LINK_AFILIADO_KIT_COMPLETO>>` e CTAs |

> **Importante:** a Amazon exige que o site já tenha conteúdo publicado e gere algumas vendas iniciais em prazo determinado para manter a conta ativa. Publique os pilares antes de aplicar.

---

## 3. Backlog Priorizado de Conteúdo (próximos 27 artigos)

Legenda: **P0** = publicar primeiro (alta conversão/baixa concorrência) · **P1** = consolidar silos · **P2** = expandir cobertura.

### P0 — Conversão imediata ✅ PUBLICADOS (faltam links de afiliado reais + imagens)
| # | Artigo | Silo | Keyword-alvo | Afiliado | Status |
|---|---|---|---|---|---|
| 1 | [Material para fazer unhas em casa: lista completa](/kits-iniciante/material-completo/) | kits-iniciante | material para fazer unhas em casa lista completa | **A** | ✅ escrito |
| 2 | [Quanto custa montar um kit para fazer unhas em casa 2026](/kits-iniciante/quanto-custa/) | kits-iniciante | quanto custa montar kit unhas em casa | **A** | ✅ escrito |
| 3 | [Melhor cabine LED para unhas iniciante 2026](/comparativos/melhor-cabine-led/) | comparativos | melhor cabine led para unhas iniciante | **A** | ✅ escrito |
| 4 | [Broca elétrica para unhas: qual comprar](/comparativos/broca-eletrica/) | comparativos | broca elétrica para unhas qual comprar | **A** | ✅ escrito |
| 5 | [Melhor gel para unhas em 2026](/comparativos/melhor-gel/) | comparativos | melhor gel para unhas 2026 | **A** | ✅ escrito |

> Os 5 artigos P0 acima já estão no projeto (build passando). Pendências por artigo: substituir `<<LINK_AFILIADO_*>>` reais, trocar imagens placeholder por fotos reais e resolver os `<<verificar>>`.

### P1 — Consolidação dos silos ✅ PUBLICADOS (faltam links de afiliado reais + imagens)
| # | Artigo | Silo | Keyword-alvo | Afiliado | Status |
|---|---|---|---|---|---|
| 6 | [Como fazer esmaltação em gel passo a passo](/esmaltacao-gel/como-fazer/) | esmaltacao-gel | como fazer esmaltação em gel passo a passo | A | ✅ |
| 7 | [Como remover esmaltação em gel sem danificar](/esmaltacao-gel/remocao/) | esmaltacao-gel | remover esmaltação em gel sem danificar | M | ✅ |
| 8 | [Preparação da unha para esmaltação em gel](/esmaltacao-gel/preparacao/) | esmaltacao-gel | preparação da unha para esmaltação em gel | A | ✅ |
| 9 | [Como fazer baby boomer nas unhas em casa](/efeitos/baby-boomer/) | efeitos | como fazer baby boomer em casa | A | ✅ |
| 10 | [Como fazer unhas encapsuladas passo a passo](/efeitos/encapsulada/) | efeitos | como fazer unhas encapsuladas passo a passo | A | ✅ |
| 11 | [Como fazer francesinha nas unhas passo a passo](/efeitos/francesinha/) | efeitos | como fazer francesinha passo a passo | M | ✅ |
| 12 | [Como fazer efeito cromado/espelho nas unhas](/efeitos/cromado-espelho/) | efeitos | efeito cromado espelho nas unhas | A | ✅ |
| 13 | [Como fazer alongamento com molde F1 passo a passo](/alongamento/molde-f1/) | alongamento | alongamento molde f1 passo a passo | A | ✅ |
| 14 | [Como aplicar tips postiças em casa](/alongamento/tips-posticas/) | alongamento | como aplicar tips postiças em casa | A | ✅ |
| 15 | [Como preparar a unha antes do alongamento](/cuidados/preparo-da-unha/) | cuidados | como preparar a unha antes do alongamento | M | ✅ |
| 16 | [Como fazer cuticulagem correta em casa](/cuidados/cuticulagem/) | cuidados | como fazer cuticulagem correta em casa | M | ✅ |

> Os 11 artigos P1 já estão no projeto (build com 32 páginas, sem links internos quebrados). Pendências por artigo: links de afiliado reais, imagens reais e `<<verificar>>`.

### P2 — Expansão e cauda longa (semanas 9+)
| # | Artigo | Silo | Keyword-alvo | Afiliado |
|---|---|---|---|---|
| 17 | Alongamento de fibra de vidro para iniciantes | alongamento | fibra de vidro para iniciantes | A |
| 18 | Gel na tipsa passo a passo para iniciante | alongamento | gel na tipsa passo a passo | A |
| 19 | Diferença entre molde F1 e fibra de vidro | alongamento | diferença molde f1 e fibra de vidro | M |
| 20 | Fibra de vidro vs acrílico: qual é melhor | comparativos | fibra de vidro vs acrílico | M |
| 21 | Lixadeira elétrica para unhas vale a pena | comparativos | lixadeira elétrica para unhas vale a pena | A |
| 22 | Melhor base para unhas de gel (durabilidade) | comparativos | melhor base para unhas de gel | A |
| 23 | Esmaltação em gel: quanto tempo dura | esmaltacao-gel | esmaltação em gel quanto tempo dura | B |
| 24 | Por que a unha de gel descola e como evitar | cuidados | por que unha de gel descola | M |
| 25 | Como lixar as unhas corretamente sem danificar | cuidados | como lixar unhas sem danificar | M |
| 26 | Como fazer unhas blindadas em casa | efeitos | como fazer unhas blindadas em casa | A |
| 27 | Como fortalecer unhas fracas antes de fazer gel | cuidados | como fortalecer unhas fracas | M |

---

## 4. Plano de Interlinkagem (à medida que cresce)

Regras a aplicar a cada novo artigo publicado:

1. **Linkar para o pilar do silo** ("veja todos os tutoriais de [silo]").
2. **Linkar para o artigo de kit** sempre que materiais forem citados (funil de conversão).
3. **Comparativos → tutoriais** que ensinam a usar o produto comparado.
4. **Tutoriais → comparativos** quando o leitor precisa escolher um produto.
5. **Atualizar artigos antigos** para apontar para os novos (links contextuais nas seções relevantes).
6. Usar **texto-âncora com a keyword** do destino, nunca "clique aqui".

### Matriz de interlink dos próximos artigos
- "Material para fazer unhas" ↔ "Kit completo iniciante" (canibalização controlada: diferenciar intenção — um é checklist, outro é lista de compra direta)
- "Esmaltação em gel passo a passo" → "Cabine LED ou UV" + "Kit iniciante"
- "Baby boomer" / "Encapsulada" → "Fibra de vidro" (base do alongamento) + "Kit"
- Todos os comparativos de produto → "Kit completo iniciante"

---

## 5. Compliance Contínuo

- [ ] **Disclosure de afiliado** sempre visível antes ou junto dos links (já implementado nos componentes).
- [ ] **LGPD — consentimento de cookies:** instalar banner (P1). Não disparar GA4 antes do consentimento, se optar por modelo opt-in estrito.
- [ ] **Política de Privacidade e de Cookies** revisadas por profissional antes do lançamento (os textos do projeto são modelos-base).
- [ ] **Sem dados fabricados:** nunca publicar avaliações, notas, preços ou depoimentos inventados (risco de penalização + CDC).
- [ ] **Atualização de preços:** se citar valores, revisar periodicamente e datar (ou evitar valores fixos).
- [ ] **Amazon:** respeitar regras de exibição de preço (não copiar preço manualmente — usar o link, pois o preço muda).

---

## 6. Pós-lançamento (primeiros 90 dias)

- [ ] Acompanhar indexação no Search Console (Cobertura/Páginas)
- [ ] Monitorar primeiras impressões e CTR; ajustar títulos com baixo CTR
- [ ] Publicar no ritmo do backlog (meta sugerida: 2–3 artigos/semana)
- [ ] Construir presença no Instagram/Pinterest (Pinterest converte muito em nicho de unhas)
- [ ] Revisar Core Web Vitals após adicionar imagens reais
- [ ] Identificar primeiros artigos com tração e reforçar interlinks para eles
