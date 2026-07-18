// Gera imagens placeholder para desenvolvimento/preview.
// Substitua por imagens reais (WebP de preferência) antes do lançamento.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const ROSA = { r: 248, g: 187, b: 208, alpha: 1 };
const ROSA_ESCURO = { r: 194, g: 24, b: 91, alpha: 1 };

function svgRect(w, h, texto, bg = '#f8bbd0', fg = '#8c0e42') {
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <rect width="100%" height="100%" fill="${bg}"/>
      <text x="50%" y="50%" font-family="sans-serif" font-size="${Math.max(14, Math.floor(w / 18))}"
            fill="${fg}" text-anchor="middle" dominant-baseline="middle">${texto}</text>
    </svg>`);
}

const alvos = [
  ['public/img/kit-iniciante-alongamento.jpg', 760, 428, 'Kit Iniciante'],
  ['public/img/alongamento-fibra-de-vidro.jpg', 760, 428, 'Fibra de Vidro'],
  ['public/img/cabine-led-ou-uv.jpg', 760, 428, 'Cabine LED ou UV'],
  ['public/img/produtos/cabine-led-uv.jpg', 200, 200, 'Cabine'],
  ['public/img/produtos/cabine-led.jpg', 200, 200, 'Cabine LED'],
  ['public/img/produtos/gel-construtor.jpg', 200, 200, 'Gel'],
  ['public/img/produtos/fibra-de-vidro.jpg', 200, 200, 'Fibra'],
  ['public/img/produtos/tips.jpg', 200, 200, 'Tips'],
  ['public/img/produtos/primer.jpg', 200, 200, 'Primer'],
  ['public/img/produtos/top-coat.jpg', 200, 200, 'Top Coat'],
  ['public/img/produtos/lixas.jpg', 200, 200, 'Lixas'],
  ['public/img/produtos/pinceis.jpg', 200, 200, 'Pinceis'],
  ['public/img/produtos/alcool.jpg', 200, 200, 'Alcool'],
  ['public/img/produtos/moldes.jpg', 200, 200, 'Moldes'],
  // Backlog P0 — heros
  ['public/img/material-fazer-unhas.jpg', 760, 428, 'Material Completo'],
  ['public/img/quanto-custa-unhas.jpg', 760, 428, 'Quanto Custa'],
  ['public/img/melhor-cabine-led.jpg', 760, 428, 'Melhor Cabine LED'],
  ['public/img/broca-eletrica.jpg', 760, 428, 'Broca Eletrica'],
  ['public/img/melhor-gel.jpg', 760, 428, 'Melhor Gel'],
  // Backlog P0 — produtos
  ['public/img/produtos/empurrador.jpg', 200, 200, 'Empurrador'],
  ['public/img/produtos/alicate.jpg', 200, 200, 'Alicate'],
  ['public/img/produtos/base-top.jpg', 200, 200, 'Base+Top'],
  ['public/img/produtos/esmalte-gel.jpg', 200, 200, 'Esmalte Gel'],
  ['public/img/produtos/cabine-potente.jpg', 200, 200, 'Cabine Pro'],
  ['public/img/produtos/lixadeira.jpg', 200, 200, 'Lixadeira'],
  ['public/img/produtos/brocas.jpg', 200, 200, 'Brocas'],
  ['public/img/produtos/lixadeira-pro.jpg', 200, 200, 'Lixadeira Pro'],
  // Backlog P1 — heros
  ['public/img/esmaltacao-gel-passo-a-passo.jpg', 760, 428, 'Esmaltacao em Gel'],
  ['public/img/remover-esmaltacao-gel.jpg', 760, 428, 'Remover Gel'],
  ['public/img/preparacao-unha-gel.jpg', 760, 428, 'Preparacao'],
  ['public/img/baby-boomer.jpg', 760, 428, 'Baby Boomer'],
  ['public/img/unhas-encapsuladas.jpg', 760, 428, 'Encapsuladas'],
  ['public/img/francesinha.jpg', 760, 428, 'Francesinha'],
  ['public/img/efeito-cromado.jpg', 760, 428, 'Cromado Espelho'],
  ['public/img/molde-f1.jpg', 760, 428, 'Molde F1'],
  ['public/img/tips-posticas.jpg', 760, 428, 'Tips Posticas'],
  ['public/img/preparar-unha-alongamento.jpg', 760, 428, 'Preparo Unha'],
  ['public/img/cuticulagem.jpg', 760, 428, 'Cuticulagem'],
  // Backlog P1 — produtos
  ['public/img/produtos/removedor.jpg', 200, 200, 'Removedor'],
  ['public/img/produtos/algodao.jpg', 200, 200, 'Algodao'],
  ['public/img/produtos/foil.jpg', 200, 200, 'Foil'],
  ['public/img/produtos/oleo-cuticula.jpg', 200, 200, 'Oleo Cuticula'],
  ['public/img/produtos/decoracao.jpg', 200, 200, 'Decoracao'],
  ['public/img/produtos/pincel-fino.jpg', 200, 200, 'Pincel Fino'],
  ['public/img/produtos/moldes-frances.jpg', 200, 200, 'Moldes Frances'],
  ['public/img/produtos/po-cromado.jpg', 200, 200, 'Po Cromado'],
  ['public/img/produtos/aplicador.jpg', 200, 200, 'Aplicador'],
  ['public/img/produtos/molde-f1.jpg', 200, 200, 'Molde F1'],
  ['public/img/produtos/cola.jpg', 200, 200, 'Cola'],
  ['public/img/produtos/cortador-tips.jpg', 200, 200, 'Cortador'],
  ['public/img/produtos/amolecedor.jpg', 200, 200, 'Amolecedor'],
  ['public/og-default.jpg', 1200, 630, 'Guia da Nail Designer'],
  ['public/logo.png', 512, 512, 'GND'],
  ['public/apple-touch-icon.png', 180, 180, 'GND'],
];

for (const [caminho, w, h, texto] of alvos) {
  await mkdir(dirname(caminho), { recursive: true });
  const img = sharp(svgRect(w, h, texto));
  if (caminho.endsWith('.png')) await img.png().toFile(caminho);
  else await img.jpeg({ quality: 80 }).toFile(caminho);
  console.log('gerado:', caminho);
}
console.log('OK — placeholders gerados.');
