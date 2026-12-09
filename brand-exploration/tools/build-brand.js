// ARÁ: gera o sistema de marca oficial (símbolo Portal) em public/brand
// Uso: NODE_PATH=<node_modules com opentype.js, sharp, @fontsource/*> node build-brand.js <raiz-do-projeto>
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');
const sharp = require('sharp');

const ROOT = process.argv[2];
const OUT = path.join(ROOT, 'public/brand');
const pkg = (name) => path.dirname(require.resolve(name));
const font = (fam, file) => opentype.parse(fs.readFileSync(path.join(pkg(`@fontsource/${fam}`), 'files', file)).buffer);

// Nome da marca, prefixo dos arquivos e espaçamento entre as letras do nome (fração do corpo)
const NAME = 'ARÁ';
const PREFIX = 'ara';
const NAME_TRACKING = +(process.env.NAME_TRACKING || 0.32);

const C = { forest: '#192A25', linen: '#EDE9DF', sand: '#D8C9AF', clay: '#A58A68', foliage: '#657C70' };
const n = (v) => +(+v).toFixed(2);

// ——— Tipografia vetorizada ———
function textPath(f, str, size, tracking) {
  let x = 0; const parts = [];
  const glyphs = f.stringToGlyphs(str);
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(x, 0, size));
    x += (g.advanceWidth / f.unitsPerEm) * size + (i < glyphs.length - 1 ? tracking * size : 0);
  });
  const ser = (p) => p.commands.map((c) => c.type === 'M' || c.type === 'L' ? `${c.type}${n(c.x)} ${n(c.y)}`
    : c.type === 'Q' ? `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`
    : c.type === 'C' ? `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}` : 'Z').join('');
  const bb = parts.reduce((a, p) => {
    if (!p.commands.length) return a; const b = p.getBoundingBox();
    return { x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1), x2: Math.max(a.x2, b.x2), y2: Math.max(a.y2, b.y2) };
  }, { x1: 1e9, y1: 1e9, x2: -1e9, y2: -1e9 });
  return { d: parts.map(ser).join(''), x: bb.x1, y: bb.y1, w: bb.x2 - bb.x1, h: bb.y2 - bb.y1 };
}
// Um bloco de texto posicionado: devolve <path> já transladado para (x, y) no canto superior esquerdo e escala s
const place = (t, c, x, y, s = 1) => `<path fill="${c}" d="${t.d}" transform="translate(${n(x - t.x * s)} ${n(y - t.y * s)})${s !== 1 ? ` scale(${n(s * 1000) / 1000})` : ''}"/>`;

const WORD = textPath(font('cormorant-garamond', 'cormorant-garamond-latin-400-normal.woff'), NAME, 100, NAME_TRACKING);
const TAG = textPath(font('manrope', 'manrope-latin-500-normal.woff'), 'EXCLUSIVE BOUTIQUE HOTEL', 100, 0.32);
const SLOGAN = textPath(font('cormorant-garamond', 'cormorant-garamond-latin-400-italic.woff'), 'Um lugar fora do tempo.', 100, 0.02);

// ——— Símbolo Portal ———
// Mestre: desenhado em grade de 100, recortado em viewBox 72 × 78 (as pontas da base tocam as bordas)
const SYM = { x: 14, y: 17, w: 72, h: 78 };
const symbolBody = (c, sw = 1.8) => `<g fill="none" stroke="${c}" stroke-width="${sw}"><path d="M24 94V44a26 26 0 0 1 52 0v50"/><path d="M14 94h72M24 68h52M36 78h28"/></g><path fill="${c}" d="M38 68a12 12 0 0 1 24 0z"/>`;
// Reduzido: grade de 32 px, traço de 2 px alinhado ao pixel, sem o reflexo (uso de 16 a 48 px)
const smallBody = (c) => `<g fill="none" stroke="${c}" stroke-width="2"><path d="M8 28V12a8 8 0 0 1 16 0v16"/><path d="M4 28h24M8 20h16"/></g><path fill="${c}" d="M11 20a5 5 0 0 1 10 0z"/>`;
// Selo: símbolo reduzido sobre placa Forest (favicon .ico, ícones de app)
const tileBody = (bg, fg, r) => `<rect width="32" height="32" rx="${r}" fill="${bg}"/><g fill="none" stroke="${fg}" stroke-width="1.6"><path d="M10.5 25V13.5a5.5 5.5 0 0 1 11 0V25"/><path d="M7.5 25h17M10.5 19.5h11"/></g><path fill="${fg}" d="M12.5 19.5a3.5 3.5 0 0 1 7 0z"/>`;

const svg = (vb, w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${n(w)}" height="${n(h)}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;
const symAt = (c, x, y, height) => { const s = height / SYM.h; return `<g transform="translate(${n(x - SYM.x * s)} ${n(y - SYM.y * s)}) scale(${n(s * 1000) / 1000})">${symbolBody(c)}</g>`; };

// ——— Composições ———
// Bloco nome + descritor (descritor com 86% da largura do nome, 0,3 × altura do nome abaixo dele)
function nameBlock(c, withTag) {
  const tagS = (WORD.w * 0.86) / TAG.w; const gap = WORD.h * 0.42;
  let body = place(WORD, c, 0, 0); let h = WORD.h;
  if (withTag) { body += place(TAG, c, (WORD.w - TAG.w * tagS) / 2, WORD.h + gap, tagS); h = WORD.h + gap + TAG.h * tagS; }
  return { body, w: WORD.w, h };
}
const L = {
  wordmark: (c) => { const b = nameBlock(c, false); return [b.w, b.h, b.body]; },
  'wordmark-tagline': (c) => { const b = nameBlock(c, true); return [b.w, b.h, b.body]; },
  horizontal: (c) => {
    const b = nameBlock(c, true); const sh = b.h * 1.18; const sw = sh * SYM.w / SYM.h; const gap = sw * 0.55;
    return [sw + gap + b.w, sh, symAt(c, 0, 0, sh) + `<g transform="translate(${n(sw + gap)} ${n((sh - b.h) / 2)})">${b.body}</g>`];
  },
  vertical: (c) => {
    const b = nameBlock(c, true); const sh = WORD.h * 1.75; const sw = sh * SYM.w / SYM.h; const gap = WORD.h * 0.62;
    return [b.w, sh + gap + b.h, symAt(c, (b.w - sw) / 2, 0, sh) + `<g transform="translate(0 ${n(sh + gap)})">${b.body}</g>`];
  },
  institutional: (c) => {
    const [w, h, body] = L.vertical(c); const rule = WORD.h * 0.55; const rw = WORD.w * 0.12;
    const sS = (WORD.w * 0.62) / SLOGAN.w; const y1 = h + rule; const y2 = y1 + rule;
    return [w, y2 + SLOGAN.h * sS, body + `<path stroke="${c}" stroke-width="1.2" d="M${n((w - rw) / 2)} ${n(y1)}h${n(rw)}"/>` + place(SLOGAN, c, (w - SLOGAN.w * sS) / 2, y2, sS)];
  },
};

const write = (rel, data) => { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); return p; };
const TITLE = `${NAME} — Exclusive Boutique Hotel`;

(async () => {
  // Logotipos
  for (const [name, fn] of Object.entries(L)) {
    for (const tone of ['forest', 'linen']) {
      const [w, h, body] = fn(C[tone]);
      const s = svg(`0 0 ${n(w)} ${n(h)}`, w, h, body, name.startsWith('wordmark') ? NAME : TITLE);
      write(`logos/${PREFIX}-${name}-${tone}.svg`, s);
      if (['horizontal', 'vertical', 'institutional'].includes(name))
        write(`logos/png/${PREFIX}-${name}-${tone}@2x.png`, await sharp(Buffer.from(s), { density: 300 }).resize({ width: name === 'horizontal' ? 1600 : 1000 }).png().toBuffer());
    }
  }
  // Símbolos
  for (const tone of ['forest', 'linen', 'clay', 'sand']) {
    write(`symbols/${PREFIX}-symbol-${tone}.svg`, svg(`${SYM.x} ${SYM.y} ${SYM.w} ${SYM.h}`, SYM.w * 2, SYM.h * 2, symbolBody(C[tone]), `${NAME} — símbolo`));
  }
  for (const tone of ['forest', 'linen']) write(`symbols/${PREFIX}-symbol-small-${tone}.svg`, svg('0 0 32 32', 32, 32, smallBody(C[tone]), `${NAME} — símbolo reduzido`));
  write(`symbols/${PREFIX}-symbol-tile.svg`, svg('0 0 32 32', 32, 32, tileBody(C.forest, C.linen, 7), NAME));

  // Favicons e ícones de app
  const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>.s{color:${C.forest}}@media (prefers-color-scheme: dark){.s{color:${C.linen}}}</style><g class="s">${smallBody('currentColor')}</g></svg>\n`;
  write('favicon/favicon.svg', fav);
  const tile = (r) => Buffer.from(svg('0 0 32 32', 32, 32, tileBody(C.forest, C.linen, r), NAME));
  const png = (buf, size) => sharp(buf, { density: 1200 }).resize(size, size).png().toBuffer();
  const icoSizes = [16, 32, 48]; const icoPngs = await Promise.all(icoSizes.map((s) => png(tile(7), s)));
  const head = Buffer.alloc(6 + 16 * icoSizes.length); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(icoSizes.length, 4);
  let off = head.length;
  icoSizes.forEach((s, i) => { const e = 6 + i * 16; head[e] = s; head[e + 1] = s; head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6); head.writeUInt32LE(icoPngs[i].length, e + 8); head.writeUInt32LE(off, e + 12); off += icoPngs[i].length; });
  write('favicon/favicon.ico', Buffer.concat([head, ...icoPngs]));
  // Ícones cheios: placa Forest de borda a borda, símbolo mestre em Linen (iOS e Android arredondam sozinhos)
  const full = (pct, rx = 0) => { const sh = 100 * pct; const sw = sh * SYM.w / SYM.h; return Buffer.from(svg('0 0 100 100', 100, 100, `<rect width="100" height="100" rx="${rx}" fill="${C.forest}"/>` + symAt(C.linen, (100 - sw) / 2, (100 - sh) / 2, sh), NAME)); };
  write('favicon/apple-touch-icon.png', await png(full(0.56), 180));
  write('favicon/icon-192.png', await png(full(0.56, 22), 192));
  write('favicon/icon-512.png', await png(full(0.56, 22), 512));
  write('favicon/icon-maskable-512.png', await png(full(0.46), 512));
  console.log('ok');
})();
