# Arquitetura do Site — guiadanaildesigner.com.br

## Princípio: Silos Temáticos com Interlinkagem Vertical

Cada silo tem **uma página-pilar** (categoria) que linka para todos os tutoriais filhos, e cada tutorial filho linka de volta para o pilar e horizontalmente para irmãos relevantes. Isso concentra autoridade temática e ajuda o Google a entender a relação entre páginas.

```
guiadanaildesigner.com.br/
│
├── /                              → Home (hub de silos + últimos artigos)
│
├── /alongamento/                  → PILAR: Alongamento de unhas
│   ├── /alongamento/fibra-de-vidro/
│   ├── /alongamento/molde-f1/
│   ├── /alongamento/tips-posticas/
│   └── /alongamento/gel-na-tipsa/
│
├── /esmaltacao-gel/               → PILAR: Esmaltação em gel
│   ├── /esmaltacao-gel/como-fazer/
│   ├── /esmaltacao-gel/remocao/
│   └── /esmaltacao-gel/preparacao/
│
├── /efeitos/                      → PILAR: Efeitos e nail art
│   ├── /efeitos/baby-boomer/
│   ├── /efeitos/francesinha/
│   ├── /efeitos/encapsulada/
│   ├── /efeitos/blindada/
│   └── /efeitos/cromado-espelho/
│
├── /kits-iniciante/               → PILAR: Kits e listas de compras ⭐
│   ├── /kits-iniciante/kit-completo-iniciante/
│   ├── /kits-iniciante/material-completo/
│   └── /kits-iniciante/quanto-custa/
│
├── /cuidados/                     → PILAR: Cuidados e saúde da unha
│   ├── /cuidados/preparo-da-unha/
│   ├── /cuidados/cuticulagem/
│   └── /cuidados/descolamento/
│
├── /comparativos/                 → PILAR: Comparativos de produtos
│   ├── /comparativos/cabine-led-ou-uv/
│   ├── /comparativos/melhor-gel/
│   └── /comparativos/broca-eletrica/
│
└── Páginas institucionais (E-E-A-T + compliance)
    ├── /sobre/
    ├── /contato/
    ├── /politica-de-privacidade/
    ├── /aviso-de-afiliados/
    └── /politica-de-cookies/
```

---

## Padrão de URLs

**Regras:**
- Sempre minúsculas, separadas por hífen, sem acentos.
- Sem stop words desnecessárias (`de`, `da`, `o`, `a`) quando não agregam clareza — exceto quando fazem parte do termo de busca natural (ex.: `fibra-de-vidro` mantém pois é o termo exato).
- Profundidade máxima de 2 níveis: `/silo/artigo/`.
- Trailing slash consistente (configurado no Astro como `trailingSlash: 'always'`).

| Bom ✅ | Ruim ❌ |
|---|---|
| `/alongamento/fibra-de-vidro/` | `/blog/2026/03/como-fazer-alongamento-de-fibra-de-vidro-passo-a-passo/` |
| `/comparativos/cabine-led-ou-uv/` | `/comparativos/qual-a-melhor-cabine-led-ou-uv-para-voce/` |
| `/kits-iniciante/kit-completo-iniciante/` | `/p?id=123` |

---

## Mapa de Interlinks (autoridade de silo)

### Os 3 artigos-pilar de lançamento e suas conexões

```
┌─────────────────────────────────────────────────────────────┐
│  KIT COMPLETO INICIANTE  (/kits-iniciante/kit-completo-...)   │
│  → linka para: Fibra de Vidro (como usar o material)         │
│  → linka para: Cabine LED ou UV (qual cabine comprar)        │
└─────────────────────────────────────────────────────────────┘
              ↕                              ↕
┌──────────────────────────┐   ┌──────────────────────────────┐
│  FIBRA DE VIDRO          │   │  CABINE LED OU UV            │
│  (/alongamento/fibra-...)│   │  (/comparativos/cabine-...)  │
│  → Kit Completo (compras)│   │  → Kit Completo (kit todo)   │
│  → Cabine LED ou UV      │   │  → Fibra de Vidro (uso)      │
│    (curar o gel)         │   │                              │
└──────────────────────────┘   └──────────────────────────────┘
```

### Regra geral de interlinkagem

1. **Tutorial → Pilar do silo:** todo tutorial linka para a página-pilar da sua categoria ("Veja todos os tutoriais de Alongamento").
2. **Tutorial → Kit:** todo tutorial que usa materiais linka para o artigo de kit relevante (funil de conversão).
3. **Comparativo → Tutorial:** todo comparativo linka para o tutorial que ensina a usar o produto.
4. **Pilar → todos os filhos:** a página de categoria lista todos os tutoriais do silo.
5. **Âncoras descritivas:** usar texto-âncora com a keyword do destino, nunca "clique aqui".

---

## Páginas Institucionais (E-E-A-T + Compliance)

| Página | Função | Por que é obrigatória |
|---|---|---|
| **/sobre/** | Quem escreve, experiência real com nail design | E-E-A-T (Experience/Expertise) — Google valoriza autor identificável |
| **/contato/** | Formulário/e-mail | Sinal de confiança + exigência de programas de afiliados |
| **/aviso-de-afiliados/** | Disclosure de monetização | **Obrigatório** por Amazon Associados + transparência LGPD/CDC |
| **/politica-de-privacidade/** | Tratamento de dados, cookies, GA4 | **Obrigatório por LGPD** |
| **/politica-de-cookies/** | Detalhe de cookies + consentimento | LGPD (consentimento) |

---

## Menu e Taxonomia

**Menu principal (header):** Início · Alongamento · Esmaltação em Gel · Efeitos · Kits · Comparativos · Cuidados

**Taxonomia:**
- **Categorias = silos** (1 categoria por artigo). São as únicas taxonomias indexáveis.
- **SEM tags genéricas.** Tags como "unhas", "dicas", "gel" geram páginas de arquivo com thin content e canibalização. Evitar completamente.
- Se precisar agrupar transversalmente (ex.: "tutoriais para iniciante"), usar coleções/listas editoriais manuais, não taxonomia automática indexável.

**Rodapé (footer):** links institucionais (Sobre, Contato, Políticas, Aviso de Afiliados) + repetição dos silos.

---

## Decisões Técnicas de Roteamento (Astro)

- Conteúdo em **Content Collections** (`src/content/tutoriais/`), cada `.mdx` com frontmatter incluindo `silo`.
- Rota dinâmica `src/pages/[silo]/[slug].astro` gera as páginas de tutorial.
- Rota `src/pages/[silo]/index.astro` gera as páginas-pilar de cada silo.
- `trailingSlash: 'always'` + `build.format: 'directory'` para URLs com barra final.
