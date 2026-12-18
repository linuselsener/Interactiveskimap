/*
 * Erzeugt images/skigebiete-schweiz.png aus data/resorts.js.
 * Benötigt: npm i swiss-maps topojson-client playwright   (Chromium für Playwright)
 * Aufruf:   node tools/build-overview-map.js
 */
const path = require('path');
const fs = require('fs');
const topojson = require('topojson-client');
const { chromium } = require('playwright');
const RESORTS = require('../data/resorts.js');

const swissDir = path.dirname(require.resolve('swiss-maps/package.json'));
const year = fs.readdirSync(swissDir).filter(d => /^\d{4}$/.test(d)).sort().pop();
const topo = JSON.parse(fs.readFileSync(path.join(swissDir, year, 'ch-combined.json')));

const W = 2400, H = 1600, PAD = 60, LEGEND_H = 150;
const [minLon, maxLon, minLat, maxLat] = [5.95, 10.5, 45.81, 47.82];
const kx = Math.cos((46.8 * Math.PI) / 180);
const scale = Math.min((W - 2 * PAD) / ((maxLon - minLon) * kx), (H - 2 * PAD - LEGEND_H) / (maxLat - minLat));
const offX = (W - (maxLon - minLon) * kx * scale) / 2;
const proj = ([lon, lat]) => [offX + (lon - minLon) * kx * scale, PAD + LEGEND_H + (maxLat - lat) * scale];

function toPath(geom) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  return polys.map(rings => rings.map(r => 'M' + r.map(p => proj(p).map(v => v.toFixed(1)).join(',')).join('L') + 'Z').join('')).join('');
}
const fc = name => topojson.feature(topo, topo.objects[name]).features;
const cantons = fc('cantons').map(f => `<path d="${toPath(f.geometry)}"/>`).join('');
const lakes = fc('lakes').map(f => `<path d="${toPath(f.geometry)}"/>`).join('');
const country = fc('country').map(f => `<path d="${toPath(f.geometry)}"/>`).join('');

const COLORS = { magic: '#e6007e', alps: '#0a5ca8', alpsbonus: '#5fa3e0', none: '#555' };
const kind = r => (r.passes.includes('magic') ? 'magic' : r.passes.includes('alps') ? 'alps' : r.passes.includes('alpsbonus') ? 'alpsbonus' : 'none');

// Labels mit einfacher Kollisionsvermeidung platzieren
const FONT = 17, R = 9;
const boxes = [];
const overlaps = b => boxes.some(o => b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y);
const pts = RESORTS.map(r => ({ r, xy: proj([r.lon, r.lat]) }));
pts.forEach(({ xy }) => boxes.push({ x: xy[0] - R, y: xy[1] - R, w: 2 * R, h: 2 * R }));
const labels = [];
// Gebiete in dichten Regionen zuerst platzieren
pts.sort((a, b) => a.xy[1] - b.xy[1]).forEach(({ r, xy }) => {
  const text = r.title.replace(/\s*\(.*\)/, '');
  const w = text.length * FONT * 0.56, h = FONT + 2;
  const cands = [];
  for (const d of [0, 14, 28, 44, 62]) {
    cands.push([xy[0] + R + 3 + d, xy[1] - h / 2], [xy[0] - R - 3 - w - d, xy[1] - h / 2],
      [xy[0] - w / 2, xy[1] - R - h - d], [xy[0] - w / 2, xy[1] + R + d],
      [xy[0] + R + d, xy[1] - R - h - d / 2], [xy[0] + R + d, xy[1] + R + d / 2],
      [xy[0] - R - w - d, xy[1] - R - h - d / 2], [xy[0] - R - w - d, xy[1] + R + d / 2]);
  }
  let pos = cands.find(([x, y]) => x > 5 && x + w < W - 5 && y > LEGEND_H + 10 && y + h < H - 5 && !overlaps({ x, y, w, h })) || cands[0];
  const b = { x: pos[0], y: pos[1], w, h };
  boxes.push(b);
  const lx = Math.max(xy[0] - R, Math.min(b.x + b.w / 2, xy[0] + R)), ly = b.y + h / 2;
  const far = Math.hypot(b.x + w / 2 - xy[0], b.y + h / 2 - xy[1]) > 40;
  labels.push(`${far ? `<line x1="${xy[0]}" y1="${xy[1]}" x2="${b.x < xy[0] ? b.x + w : b.x}" y2="${ly}" stroke="#888" stroke-width="1"/>` : ''}<text x="${b.x}" y="${b.y + h - 4}">${text}</text>`);
});
const dots = pts.map(({ r, xy }) => `<circle cx="${xy[0].toFixed(1)}" cy="${xy[1].toFixed(1)}" r="${R}" fill="${COLORS[kind(r)]}"/>`).join('');

const cnt = k => RESORTS.filter(r => kind(r) === k).length;
const legend = [['magic', 'Magic Pass'], ['alps', 'AlpsPass'], ['alpsbonus', 'AlpsPass: 3 Gratis-Skitage'], ['none', 'Ohne Verbundpass']]
  .map(([k, l], i) => `<g transform="translate(${PAD + i * 520},${118})"><circle r="12" cx="12" cy="-6" fill="${COLORS[k]}"/><text x="34" y="2" font-size="26">${l} (${cnt(k)})</text></g>`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Segoe UI, DejaVu Sans, sans-serif">
<rect width="100%" height="100%" fill="#f4f6fb"/>
<text x="${PAD}" y="70" font-size="46" font-weight="700" fill="#333">Interactive Skimaps – Skigebiete der Schweiz (${RESORTS.length})</text>
<text x="${W - PAD}" y="70" font-size="20" fill="#777" text-anchor="end">Stand Saison 2026/27, ohne Gewähr · Geodaten: swisstopo</text>
${legend}
<g fill="#fff" stroke="#c9cfdc" stroke-width="1.2">${cantons}</g>
<g fill="none" stroke="#7a86a8" stroke-width="2.5">${country}</g>
<defs><clipPath id="ch">${country}</clipPath></defs>
<g fill="#bcd6f2" stroke="#9cbfe6" stroke-width="1" clip-path="url(#ch)">${lakes}</g>
<g stroke="#fff" stroke-width="2.5">${dots}</g>
<g font-size="${FONT}" fill="#222" paint-order="stroke" stroke="#f4f6fb" stroke-width="4" stroke-linejoin="round">${labels.join('')}</g>
</svg>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  const out = path.join(__dirname, '..', 'images', 'skigebiete-schweiz.png');
  await page.screenshot({ path: out });
  await browser.close();
  console.log('geschrieben:', out);
})();
