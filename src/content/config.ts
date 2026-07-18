import { defineCollection, z } from 'astro:content';
import { SILOS } from '../consts.js';

const siloSlugs = SILOS.map((s) => s.slug) as [string, ...string[]];

const tutoriais = defineCollection({
  type: 'content',
  schema: z.object({
    // SEO
    title: z.string().max(110), // título visível (H1) — pode ser mais descritivo
    metaTitle: z.string().max(60).optional(), // <title> SEO — se ausente usa title
    description: z.string().max(160), // meta description
    keyword: z.string(), // keyword principal alvo

    // Organização / silo. O slug da URL é gerado automaticamente pelo Astro a
    // partir do nome do arquivo (ex.: fibra-de-vidro.mdx → fibra-de-vidro).
    silo: z.enum(siloSlugs),

    // Datas (ISO) — para schema Article e sitemap
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    // Mídia
    heroImage: z.string().optional(), // caminho da imagem de capa
    heroAlt: z.string().optional(), // alt da capa (acessibilidade)

    // Conteúdo estruturado
    faq: z
      .array(
        z.object({
          pergunta: z.string(),
          resposta: z.string(),
        })
      )
      .optional(),

    // Controle editorial
    draft: z.boolean().default(false),
    autor: z.string().default('Equipe Guia da Nail Designer'),
  }),
});

// Collection "artigos": conteúdo de negócio/carreira/marketing com URL flat
// (sem prefixo de silo, ex.: /como-comecar-como-nail-designer/). O nome do
// arquivo vira a URL. Complementa `tutoriais` (técnica, roteada por silo).
const artigos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().max(110),
    metaTitle: z.string().max(60).optional(),
    description: z.string().max(160),
    keyword: z.string(),

    // Rótulo livre (não roteado) — usado para agrupar em /tecnicas/,
    // /materiais/, /precificacao/, /marketing/ e no /blog/.
    categoria: z.enum([
      'comece-do-zero',
      'precificacao',
      'marketing',
      'atendimento',
      'materiais',
      'tecnica',
      'profissionalizacao',
    ]),

    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),

    faq: z
      .array(
        z.object({
          pergunta: z.string(),
          resposta: z.string(),
        })
      )
      .optional(),

    draft: z.boolean().default(false),
    autor: z.string().default('Equipe Guia da Nail Designer'),
  }),
});

export const collections = { tutoriais, artigos };
