// ARUÁ (nome original, depois trocado por ARÁ) — gerador dos conceitos de logotipo (fase de exploração, mantido como registro)
// Uso: node build.js <pasta-de-saída>
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');

const OUT = process.argv[2];
const F = (w) => opentype.parse(fs.readFileSync(path.join(__dirname, `node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-${w}-normal.woff`)).buffer);
const M = (w) => opentype.parse(fs.readFileSync(path.join(__dirname, `node_modules/@fontsource/manrope/files/manrope-latin-${w}-normal.woff`)).buffer);

const C = { forest: '#192A25', linen: '#EDE9DF', sand: '#D8C9AF', clay: '#A58A68', foliage: '#657C70' };
const r = (n) => Math.round(n * 100) / 100;

// Texto -> path com tracking (em unidades em)
function textPath(font, str, size, tracking) {
  let x = 0; const parts = [];
  const glyphs = font.stringToGlyphs(str);
  glyphs.forEach((g, i) => {
    const p = g.getPath(x, 0, size);
    parts.push(p);
    x += (g.advanceWidth / font.unitsPerEm) * size + (i < glyphs.length - 1 ? tracking * size : 0);
  });
  const n = (v) => +v.toFixed(2);
  const ser = (p) => p.commands.map((c) => c.type === 'M' || c.type === 'L' ? c.type + n(c.x) + ' ' + n(c.y)
    : c.type === 'Q' ? 'Q' + n(c.x1) + ' ' + n(c.y1) + ' ' + n(c.x) + ' ' + n(c.y)
    : c.type === 'C' ? 'C' + n(c.x1) + ' ' + n(c.y1) + ' ' + n(c.x2) + ' ' + n(c.y2) + ' ' + n(c.x) + ' ' + n(c.y) : 'Z').join('');
  const d = parts.map(ser).join('');
  const bb = parts.reduce((a, p) => { if (!p.commands.length) return a; const b = p.getBoundingBox(); return { x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1), x2: Math.max(a.x2, b.x2), y2: Math.max(a.y2, b.y2) }; }, { x1: 1e9, y1: 1e9, x2: -1e9, y2: -1e9 });
  return { d, bb };
}

// ——— Símbolos (viewBox 0 0 100 100, traço fino, sem preenchimento salvo indicado) ———
const SW = 1.6;
const symbols = {
  // A — Horizonte: sol que se põe sobre a linha do mar, reflexos abaixo
  horizonte: (c) => `
    <circle cx="50" cy="50" r="44" fill="none" stroke="${c}" stroke-width="${SW}"/>
    <path d="M28 54 A22 22 0 0 1 72 54 Z" fill="${c}"/>
    <line x1="6" y1="54" x2="94" y2="54" stroke="${c}" stroke-width="${SW}"/>
    <line x1="30" y1="63" x2="70" y2="63" stroke="${c}" stroke-width="${SW}"/>
    <line x1="40" y1="71" x2="60" y2="71" stroke="${c}" stroke-width="${SW}"/>`,
  // B — Portal: arco da arquitetura orgânica que enquadra o horizonte (um lugar fora do tempo)
  portal: (c) => `
    <path d="M24 94 V44 A26 26 0 0 1 76 44 V94" fill="none" stroke="${c}" stroke-width="${SW}"/>
    <line x1="14" y1="94" x2="86" y2="94" stroke="${c}" stroke-width="${SW}"/>
    <path d="M38 68 A12 12 0 0 1 62 68 Z" fill="${c}"/>
    <line x1="24" y1="68" x2="76" y2="68" stroke="${c}" stroke-width="${SW}"/>
    <line x1="34" y1="78" x2="66" y2="78" stroke="${c}" stroke-width="${SW}"/>`,
  // C — Monograma Á: duas curvas de palha/folha formam o A; o horizonte é a barra; o acento é uma folha
  monograma: (c) => `
    <path d="M14 92 C30 70 42 40 50 16 C58 40 70 70 86 92" fill="none" stroke="${c}" stroke-width="${SW}"/>
    <line x1="6" y1="66" x2="94" y2="66" stroke="${c}" stroke-width="${SW}"/>
    <path d="M58 12 C62 6 68 3 74 2 C72 7 66 11 58 12 Z" fill="${c}"/>`,
};

function svg(w, h, body, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r(w)} ${r(h)}" width="${r(w)}" height="${r(h)}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;
}

const cg = F(400); const mr = M(500);
const word = textPath(cg, 'ARUÁ', 100, 0.22);
const sub = textPath(mr, 'EXCLUSIVE BOUTIQUE HOTEL', 100, 0.32);

function wordmark(c, withSub) {
  const wW = word.bb.x2 - word.bb.x1, wH = word.bb.y2 - word.bb.y1;
  let body = `<path fill="${c}" transform="translate(${r(-word.bb.x1)} ${r(-word.bb.y1)})" d="${word.d}"/>`;
  let h = wH;
  if (withSub) {
    const sW = sub.bb.x2 - sub.bb.x1; const s = (wW * 0.86) / sW; const sH = (sub.bb.y2 - sub.bb.y1) * s;
    const y = wH + 30;
    body += `<path fill="${c}" transform="translate(${r((wW - sW * s) / 2 - sub.bb.x1 * s)} ${r(y - sub.bb.y1 * s)}) scale(${r(s * 1000) / 1000})" d="${sub.d}"/>`;
    h = y + sH;
  }
  return { body, w: wW, h };
}

function horizontal(key, c) {
  const wm = wordmark(c, true); const S = 150; const gap = 60;
  const h = Math.max(S, wm.h); const yW = (h - wm.h) / 2;
  const body = `<g transform="translate(0 ${r((h - S) / 2)}) scale(1.5)">${symbols[key](c)}</g><g transform="translate(${S + gap} ${r(yW)})">${wm.body}</g>`;
  return svg(S + gap + wm.w, h, body, 'ARUÁ — Exclusive Boutique Hotel');
}
function vertical(key, c) {
  const wm = wordmark(c, true); const S = 160; const gap = 48;
  const w = Math.max(S, wm.w);
  const body = `<g transform="translate(${r((w - S) / 2)} 0) scale(1.6)">${symbols[key](c)}</g><g transform="translate(${r((w - wm.w) / 2)} ${S + gap})">${wm.body}</g>`;
  return svg(w, S + gap + wm.h, body, 'ARUÁ — Exclusive Boutique Hotel');
}

const write = (rel, s) => { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
for (const key of Object.keys(symbols)) {
  for (const [tone, col] of [['forest', C.forest], ['linen', C.linen]]) {
    write(`concepts/${key}/symbol-${tone}.svg`, svg(100, 100, symbols[key](col), 'ARUÁ — símbolo'));
    write(`concepts/${key}/horizontal-${tone}.svg`, horizontal(key, col));
    write(`concepts/${key}/vertical-${tone}.svg`, vertical(key, col));
  }
}
const wmF = wordmark(C.forest, false); write('concepts/wordmark-forest.svg', svg(wmF.w, wmF.h, wmF.body, 'ARUÁ'));
const wmL = wordmark(C.linen, false); write('concepts/wordmark-linen.svg', svg(wmL.w, wmL.h, wmL.body, 'ARUÁ'));
console.log('ok');
