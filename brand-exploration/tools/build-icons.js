// ARÁ: conjunto de ícones da marca
// Uso: NODE_PATH=<node_modules com sharp> node build-icons.js <raiz-do-projeto>
//
// Grade 24 × 24, área útil de 3 a 21, traço de 1,25 com pontas e cantos arredondados.
// Cor em currentColor: o ícone herda a cor do texto (Forest, Linen ou Clay via CSS).
// Formas da marca onde o assunto permite: arco do Portal, linha do horizonte, meio sol.
const fs = require('fs');
const path = require('path');
const sharp = require.main === module ? require('sharp') : null;

const ROOT = process.argv[2];
const OUT = path.join(ROOT, 'public/icons');
const C = { forest: '#192A25', linen: '#EDE9DF', clay: '#A58A68', sand: '#D9CDB8' };
const STROKE = 1.25;

const p = (d) => `<path d="${d}"/>`;
const dot = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;
const circle = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const rect = (x, y, w, h, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''}/>`;
const solid = (d) => `<path d="${d}" fill="currentColor" stroke="none"/>`;

// nome: [grupo, rótulo em português, desenho]
const icons = {
  // ——— Interface ———
  menu: ['Interface', 'Menu', p('M4 9h16M4 15h16')],
  close: ['Interface', 'Fechar', p('M6 6l12 12M18 6L6 18')],
  'arrow-left': ['Interface', 'Voltar', p('M20 12H4M10 6l-6 6 6 6')],
  'arrow-right': ['Interface', 'Avançar', p('M4 12h16M14 6l6 6-6 6')],
  'chevron-down': ['Interface', 'Abrir', p('M6 9l6 6 6-6')],
  plus: ['Interface', 'Mais', p('M12 5v14M5 12h14')],
  minus: ['Interface', 'Menos', p('M5 12h14')],
  check: ['Interface', 'Confirmado', p('M5 12.5l4.5 4.5L19 7.5')],
  play: ['Interface', 'Reproduzir', p('M8 5v14l11-7z')],
  pause: ['Interface', 'Pausar', p('M9 5v14M15 5v14')],

  // ——— Contato e reserva ———
  location: ['Contato', 'Localização', p('M12 21s-6.5-6.2-6.5-11.5a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z') + circle(12, 9.5, 2.25)],
  phone: ['Contato', 'Telefone', rect(7, 3, 10, 18, 2) + p('M11 18h2')],
  mail: ['Contato', 'E-mail', rect(3, 5.5, 18, 13, 1) + p('M3.5 6.5l8.5 7 8.5-7')],
  message: ['Contato', 'Mensagem', p('M4 5h16v11H9l-5 4z') + p('M8 9.5h8M8 12.5h5')],
  calendar: ['Contato', 'Datas', rect(3.5, 5, 17, 15.5, 1) + p('M3.5 10h17M8 3v4M16 3v4')],
  clock: ['Contato', 'Horário', circle(12, 12, 8.5) + p('M12 7.5V12l3 2')],
  key: ['Contato', 'Check-in', circle(8, 12, 4) + p('M12 12h9v3M17 12v2.5')],

  // ——— Hospedagem ———
  bed: ['Hospedagem', 'Cama', p('M3 6v13M21 19v-7a2 2 0 0 0-2-2h-8v5M3 15h18') + rect(5, 10.5, 4, 2.5, 1.25)],
  guests: ['Hospedagem', 'Hóspedes', circle(9, 8.5, 3) + p('M3 19.5a6 6 0 0 1 12 0') + circle(16.5, 9.5, 2.5) + p('M16.5 15a4.5 4.5 0 0 1 4.5 4.5')],
  area: ['Hospedagem', 'Área', rect(4, 4, 16, 16) + p('M8 16l8-8M11 8h5v5M8 11v5h5')],
  'sea-view': ['Hospedagem', 'Vista para o mar', p('M5 21V11a7 7 0 0 1 14 0v10M3 21h18M5 15h14M9.5 18h5') + solid('M9.5 15a2.5 2.5 0 0 1 5 0z')],
  bathtub: ['Hospedagem', 'Banheira', p('M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM7 19l-1 2M17 19l1 2M6 12V6a2 2 0 0 1 3.6-1.2')],
  'air-conditioning': ['Hospedagem', 'Ar-condicionado', [0, 60, 120, 180, 240, 300].map((a) => `<path transform="rotate(${a} 12 12)" d="M12 12V3M10.25 4.75L12 6.5l1.75-1.75"/>`).join('')],
  wifi: ['Hospedagem', 'Wi-Fi', p('M9.88 15.88a3 3 0 0 1 4.24 0M7.4 13.4a6.5 6.5 0 0 1 9.2 0M4.93 10.93a10 10 0 0 1 14.14 0') + dot(12, 18.5, 1)],

  // ——— Comodidades ———
  pool: ['Comodidades', 'Piscina', p('M7 16V6a2 2 0 0 1 2-2M13 16V6a2 2 0 0 1 2-2M7 8h6M7 12h6M3 19.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1')],
  breakfast: ['Comodidades', 'Café da manhã', p('M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 11h1.5a2.5 2.5 0 0 1 0 5H16M4 21h13M9 4.5V7M12 4.5V7')],
  restaurant: ['Comodidades', 'Restaurante', p('M7 3v5a2 2 0 0 0 4 0V3M9 3v18M17 21V3c-2 1-3 3.5-3 7v3h3')],
  bar: ['Comodidades', 'Bar', p('M5 5h14l-7 8zM12 13v7M8.5 20.5h7')],
  spa: ['Comodidades', 'Spa', p('M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l9-9')],
  parking: ['Comodidades', 'Estacionamento', p('M5 21V11a7 7 0 0 1 14 0v10M10 17V9h2.5a2.25 2.25 0 0 1 0 4.5H10')],
  transfer: ['Comodidades', 'Transfer', p('M3.5 16.5v-4l2.2-5.5h12.6l2.2 5.5v4zM3.5 12.5h17M6 16.5V19h3v-2.5M15 16.5V19h3v-2.5')],
  'pet-friendly': ['Comodidades', 'Pet friendly', p('M12 13.5c-3 0-5.5 3-5.5 5 0 1.4 1.2 2 2.5 2 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.3 0 2.5-.6 2.5-2 0-2-2.5-5-5.5-5z') + circle(6, 10.5, 1.75) + circle(9.5, 6.5, 2) + circle(14.5, 6.5, 2) + circle(18, 10.5, 1.75)],
  accessibility: ['Comodidades', 'Acessibilidade', circle(12, 12, 9) + circle(12, 7, 1.25) + p('M7.5 10l4.5 1 4.5-1M12 11v3.5M12 14.5L9.5 19M12 14.5l2.5 4.5')],

  // ——— Experiências ———
  sunset: ['Experiências', 'Pôr do sol', p('M3 16h18M7 20h10M7 16a5 5 0 0 1 10 0M12 5v2.5M5.5 9.5L7 11M18.5 9.5L17 11')],
  boat: ['Experiências', 'Passeio de jangada', p('M12 3v14M12 4.5l7 10.5h-7M4 17h16l-2 3H6z')],
};

const iconSvg = (label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}"><title>${label}</title>${body}</svg>\n`;

module.exports = { icons, STROKE };
if (require.main === module) (async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const [name, [, label, body]] of Object.entries(icons)) fs.writeFileSync(path.join(OUT, `ara-icon-${name}.svg`), iconSvg(label, body));

  // Sprite: um arquivo só, cada ícone como <symbol id="ara-icon-…">, para <use href="/icons/sprite.svg#ara-icon-bed"/>
  const symbols = Object.entries(icons).map(([name, [, label, body]]) =>
    `<symbol id="ara-icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round"><title>${label}</title>${body}</symbol>`).join('\n');
  fs.writeFileSync(path.join(OUT, 'sprite.svg'), `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols}\n</svg>\n`);

  // Prévia: grade por grupo, em 48 px (Forest sobre Linen) e 24 px (Linen sobre Forest)
  const groups = {};
  for (const [name, [g, label, body]] of Object.entries(icons)) (groups[g] ||= []).push({ name, label, body });
  const cols = 10, cell = 96, pad = 40;
  let y = pad, out = '';
  for (const [g, list] of Object.entries(groups)) {
    out += `<text x="${pad}" y="${y + 14}" font-family="Arial" font-size="13" letter-spacing="2" fill="${C.clay}">${g.toUpperCase()}</text>`;
    y += 30;
    list.forEach((ic, i) => {
      const x = pad + (i % cols) * cell, yy = y + Math.floor(i / cols) * (cell + 24);
      out += `<g transform="translate(${x + 24} ${yy + 8}) scale(2)" fill="none" stroke="${C.forest}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round" color="${C.forest}">${ic.body}</g>`;
      out += `<text x="${x + 48}" y="${yy + 84}" font-family="Arial" font-size="10" text-anchor="middle" fill="${C.forest}">${ic.name}</text>`;
    });
    y += Math.ceil(list.length / cols) * (cell + 24) + 16;
  }
  const W = pad * 2 + cols * cell;
  // Faixa escura com todos em 24 px, para conferir tamanho real e fundo escuro
  const all = Object.values(icons);
  const stripH = 40 + Math.ceil(all.length / 20) * 44;
  let strip = `<rect x="0" y="${y}" width="${W}" height="${stripH + 20}" fill="${C.forest}"/>`;
  all.forEach(([, , body], i) => {
    const x = pad + (i % 20) * 48, yy = y + 28 + Math.floor(i / 20) * 44;
    strip += `<g transform="translate(${x} ${yy})" fill="none" stroke="${C.linen}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round" color="${C.linen}">${body}</g>`;
  });
  const H = y + stripH + 20;
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="${C.linen}"/>${out}${strip}</svg>`;
  fs.mkdirSync(path.join(ROOT, 'brand-exploration/previews'), { recursive: true });
  await sharp(Buffer.from(sheet), { density: 144 }).png().toFile(path.join(ROOT, 'brand-exploration/previews/icons-preview.png'));
  console.log(`ok: ${Object.keys(icons).length} ícones`);
})();
