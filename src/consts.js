// Constantes globais do site — fonte única de verdade para SEO e branding.

export const SITE_URL = 'https://guiadanaildesigner.com.br';
export const SITE_NAME = 'Guia da Nail Designer';
export const SITE_TITLE = 'Guia da Nail Designer — Técnica, precificação e marketing para nail designer';
export const SITE_DESCRIPTION =
  'O portal para quem quer começar ou crescer como nail designer: técnica de alongamento e gel, quanto cobrar, como conseguir clientes e marketing no Instagram.';
export const SITE_LOCALE = 'pt_BR';
export const SITE_AUTHOR = 'Guia da Nail Designer';

// ID do Google Analytics 4 — substitua pelo seu ID real (formato G-XXXXXXXXXX).
export const GA4_ID = '<<GA4_ID>>';

// Imagem Open Graph padrão (usada quando um artigo não define a sua).
export const DEFAULT_OG_IMAGE = '/og-default.jpg';

// Definição dos silos (categorias). A ordem aqui é a ordem do menu.
export const SILOS = [
  {
    slug: 'alongamento',
    nome: 'Alongamento',
    titulo: 'Alongamento de Unhas',
    descricao:
      'Tutoriais técnicos passo a passo para nail designer: fibra de vidro, molde F1, tips e gel na tipsa.',
  },
  {
    slug: 'esmaltacao-gel',
    nome: 'Esmaltação em Gel',
    titulo: 'Esmaltação em Gel',
    descricao:
      'Como fazer, manter e remover esmaltação em gel com durabilidade profissional, sem danificar a unha da cliente.',
  },
  {
    slug: 'efeitos',
    nome: 'Nail Art',
    titulo: 'Efeitos e Nail Art',
    descricao:
      'Domine os efeitos mais pedidos pelas clientes: baby boomer, francesinha, encapsulada, blindada e cromado espelho.',
  },
  {
    slug: 'kits-iniciante',
    nome: 'Materiais',
    titulo: 'Materiais para Nail Designer',
    descricao:
      'Listas de compras completas: tudo o que você precisa para montar seu kit profissional sem desperdiçar dinheiro.',
  },
  {
    slug: 'cuidados',
    nome: 'Cuidados',
    titulo: 'Cutilagem e Biossegurança',
    descricao:
      'Preparo, cuticulagem, lixamento e prevenção de descolamento — a base de um atendimento seguro e profissional.',
  },
  {
    slug: 'comparativos',
    nome: 'Comparativos',
    titulo: 'Comparativos de Produtos',
    descricao:
      'Comparativos honestos para você escolher cabines, géis, brocas e bases com segurança e sem gastar errado.',
  },
];

// Categorias "editoriais" para os artigos de negócio (collection `artigos`,
// URLs flat). Usadas para agrupar em /tecnicas/, /materiais/, /precificacao/,
// /marketing/ e no índice /blog/. Não geram rota própria — apenas rótulo.
export const CATEGORIAS_ARTIGO = {
  'comece-do-zero': 'Comece do Zero',
  precificacao: 'Precificação e Lucro',
  marketing: 'Marketing e Instagram',
  atendimento: 'Atendimento e Agenda',
  materiais: 'Materiais e Equipamentos',
  tecnica: 'Técnica',
  profissionalizacao: 'MEI e Profissionalização',
};

export function getSilo(slug) {
  return SILOS.find((s) => s.slug === slug);
}
