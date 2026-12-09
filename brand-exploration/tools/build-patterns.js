// ARÁ: padrões e elementos gráficos derivados do símbolo Portal
// Uso: NODE_PATH=<node_modules com sharp> node build-patterns.js <raiz-do-projeto>
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = process.argv[2];
const OUT = path.join(ROOT, 'public/brand');
const C = { forest: '#192A25', linen: '#EDE9DF', clay: '#A58A68' };
const svg = (w, h, body, title, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${title ? ` role="img" aria-label="${title}"><title>${title}</title>` : ' aria-hidden="true">'}${extra}${body}</svg>\n`;
const write = (rel, s) => { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };

// ——— Padrões (módulos que se repetem sem emenda) ———
const patterns = {
  // Cobogó: a abertura do Portal repetida em fiadas desencontradas, como os blocos vazados da arquitetura nordestina
  cobogo: { w: 64, h: 80, body: (c) => {
    const arch = (x, y) => `M${x} ${y + 36}V${y + 16}a12 12 0 0 1 24 0V${y + 36}`;
    return `<path fill="none" stroke="${c}" stroke-width="1" d="${arch(4, 0)} ${arch(36, 0)} ${arch(-12, 40)} ${arch(20, 40)} ${arch(52, 40)}"/>`;
  } },
  // Arcada: colunata contínua, arcos lado a lado sobre uma linha de base
  arcada: { w: 40, h: 60, body: (c) => `<path fill="none" stroke="${c}" stroke-width="1" d="M6 52V22a14 14 0 0 1 28 0v30M0 52h40"/>` },
  // Horizonte: linhas do mar que se afastam, ritmo do reflexo do símbolo
  horizonte: { w: 40, h: 48, body: (c) => `<path fill="none" stroke="${c}" stroke-width="1" d="M0 2h40M0 6h40M0 12h40M0 21h40M0 34h40"/>` },
  // Sol: pequenos sóis pousados no horizonte, em grade desencontrada
  sol: { w: 72, h: 72, body: (c) => {
    const s = (x, y) => `<path fill="${c}" d="M${x - 5} ${y}a5 5 0 0 1 10 0z"/><path stroke="${c}" stroke-width="1" d="M${x - 10} ${y}h20"/>`;
    return s(18, 22) + s(54, 58);
  } },
};

// ——— Elementos ———
const elements = {
  // Divisória de seção: horizonte com o sol ao centro
  'divider-horizon': { w: 240, h: 16, body: (c) => `<path stroke="${c}" stroke-width="1" d="M0 15.5h240"/><path fill="${c}" d="M112 15.5a8 8 0 0 1 16 0z"/>` },
  // Ornamento compacto: sol, horizonte e reflexo
  'sun-mark': { w: 40, h: 24, body: (c) => `<path fill="${c}" d="M12 14a8 8 0 0 1 16 0z"/><path stroke="${c}" stroke-width="1.2" fill="none" d="M0 14h40M10 20h20"/>` },
  // Moldura em arco (contorno) para títulos e fotos
  'arch-outline': { w: 100, h: 140, body: (c) => `<path fill="none" stroke="${c}" stroke-width="1" d="M0.5 140V50a49.5 49.5 0 0 1 99 0v90"/>` },
  // Máscara em arco (preenchida) para recortar fotografias via CSS mask ou clip-path
  'arch-mask': { w: 100, h: 140, body: (c) => `<path fill="${c}" d="M0 140V50a50 50 0 0 1 100 0v90z"/>` },
};

(async () => {
  for (const [k, p] of Object.entries(patterns)) {
    for (const tone of ['forest', 'linen', 'clay']) write(`patterns/ara-pattern-${k}-${tone}.svg`, svg(p.w, p.h, p.body(C[tone])));
    // Prévia 480 × 480 sobre Linen, para conferir a emenda
    const tile = await sharp(Buffer.from(svg(p.w, p.h, p.body(C.forest))), { density: 144 }).png().toBuffer();
    const meta = await sharp(tile).metadata();
    const comps = []; for (let y = 0; y < 480; y += meta.height) for (let x = 0; x < 480; x += meta.width) comps.push({ input: tile, left: x, top: y });
    await sharp({ create: { width: 480 + meta.width, height: 480 + meta.height, channels: 3, background: C.linen } }).composite(comps).extract({ left: 0, top: 0, width: 480, height: 480 }).png().toFile(path.join(OUT, `patterns/preview-${k}.png`));
  }
  for (const [k, e] of Object.entries(elements)) {
    const tones = k === 'arch-mask' ? ['forest'] : ['forest', 'linen', 'clay'];
    for (const tone of tones) write(`elements/ara-${k}${k === 'arch-mask' ? '' : `-${tone}`}.svg`, svg(e.w, e.h, e.body(C[tone])));
  }
  console.log('ok');
})();
