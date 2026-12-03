// Built-in artwork. Every piece is generated SVG, so a brochure needs no image files.
// The art reads its colours from CSS variables set by the theme:
//   --art-bg (sky), --a1 to --a4 (inks), --paper.
// The seed makes each brochure's art a little different, and the same every time.

import { hash, rng } from './text.mjs';

const f = (n) => Number(n.toFixed(2));

const ART = {
  // Layered sea with a low sun.
  waves(r) {
    let s = `<circle class="f3" cx="${f(60 + r() * 14)}" cy="${f(30 + r() * 6)}" r="${f(13 + r() * 4)}"/>`;
    for (let i = 0; i < 7; i++) {
      const y = 42 + i * 8.5;
      const amp = 1.2 + i * 0.55;
      const ph = r() * 6.28;
      const k = 0.1 + r() * 0.06;
      let d = `M0 100V${f(y)}`;
      for (let x = 0; x <= 100; x += 3) d += `L${x} ${f(y + Math.sin(x * k + ph) * amp)}`;
      s += `<path class="${i % 2 ? 'f2' : 'f1'}" fill-opacity="${f(0.28 + i * 0.12)}" d="${d}V100Z"/>`;
    }
    return s;
  },
  // Rolling hills under a sun or moon.
  hills(r) {
    let s = `<circle class="f3" cx="${f(26 + r() * 40)}" cy="${f(26 + r() * 8)}" r="${f(11 + r() * 4)}"/>`;
    for (let i = 0; i < 5; i++) {
      const y = 46 + i * 11;
      const p1 = r() * 6.28;
      const p2 = r() * 6.28;
      let d = `M0 100V${f(y)}`;
      for (let x = 0; x <= 100; x += 3) d += `L${x} ${f(y + Math.sin(x * 0.045 + p1) * 7 + Math.sin(x * 0.11 + p2) * 2.5)}`;
      s += `<path class="${i % 2 ? 'f2' : 'f1'}" fill-opacity="${f(0.4 + i * 0.15)}" d="${d}V100Z"/>`;
    }
    return s;
  },
  // Nested arches, like a doorway into a doorway.
  arches(r) {
    const cls = ['f1', 'f2', 'f3', 'f4', 'f1', 'f2'];
    const shift = Math.floor(r() * 3);
    let s = '';
    for (let i = 0; i < 6; i++) {
      const rad = 42 - i * 6.4;
      s += `<path class="${cls[(i + shift) % 6]}" d="M${f(50 - rad)} 104V${f(50)}A${f(rad)} ${f(rad)} 0 0 1 ${f(50 + rad)} 50V104Z"/>`;
    }
    return s + `<circle class="fp" cx="${f(44 + r() * 12)}" cy="${f(76 + r() * 8)}" r="${f(2.6 + r())}"/>`;
  },
  // An architect's elevation: modules, windows, a cantilever and dimension lines.
  facade(r) {
    const cols = 5;
    const rows = 7;
    const x0 = 22;
    const y0 = 16;
    const cw = 11.2;
    const ch = 9.6;
    let s = `<rect class="f1" x="${x0}" y="${y0}" width="${f(cols * cw)}" height="${f(rows * ch)}"/>`;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const lit = r() < 0.2;
        s += `<rect class="${lit ? 'f3' : 'fp'}" fill-opacity="${lit ? 1 : f(0.82 + r() * 0.14)}" x="${f(x0 + j * cw + 1.7)}" y="${f(y0 + i * ch + 1.8)}" width="${f(cw - 3.4)}" height="${f(ch - 3.6)}"/>`;
      }
    }
    s += `<rect class="f2" x="${x0 - 8}" y="${y0 + 2 * ch - 1}" width="${f(cols * cw + 16)}" height="2.2"/>`;
    s += `<path class="s1" stroke-width=".5" d="M10 ${y0}V${f(y0 + rows * ch)}M7 ${y0}h6M7 ${f(y0 + rows * ch)}h6M${x0} 88v6M${f(x0 + cols * cw)} 88v6M${x0} 91h${f(cols * cw)}"/>`;
    s += `<path class="s1" stroke-width="1.1" d="M4 ${f(y0 + rows * ch)}H96"/>`;
    for (let i = 0; i < 9; i++) s += `<path class="s1" stroke-width=".5" d="M${6 + i * 11} ${f(y0 + rows * ch + 1)}l-4 5"/>`;
    return s;
  },
  // A sunburst.
  rays(r) {
    const cx = 50;
    const cy = f(62 + r() * 6);
    const n = 24;
    let s = '';
    for (let i = 0; i < n; i += 2) {
      const a1 = (i / n) * Math.PI * 2;
      const a2 = ((i + 1) / n) * Math.PI * 2;
      s += `<path class="${i % 4 ? 'f2' : 'f1'}" d="M${cx} ${cy}L${f(cx + 160 * Math.cos(a1))} ${f(cy + 160 * Math.sin(a1))}L${f(cx + 160 * Math.cos(a2))} ${f(cy + 160 * Math.sin(a2))}Z"/>`;
    }
    return s + `<circle class="f3" cx="${cx}" cy="${cy}" r="20"/><circle class="fp" cx="${cx}" cy="${cy}" r="11"/><circle class="f4" cx="${cx}" cy="${cy}" r="5"/>`;
  },
  // A flower seen from above.
  bloom(r) {
    let s = '';
    const cx = 50;
    const cy = f(54 + r() * 4);
    for (let i = 0; i < 12; i++) s += `<ellipse class="f2" fill-opacity=".55" cx="0" cy="-24" rx="7.5" ry="24" transform="translate(${cx} ${cy}) rotate(${i * 30 + 15})"/>`;
    for (let i = 0; i < 8; i++) s += `<ellipse class="${i % 2 ? 'f1' : 'f3'}" fill-opacity=".85" cx="0" cy="-15" rx="8" ry="16" transform="translate(${cx} ${cy}) rotate(${i * 45})"/>`;
    s += `<circle class="f4" cx="${cx}" cy="${cy}" r="8"/><circle class="fp" cx="${cx}" cy="${cy}" r="3.4"/>`;
    for (let i = 0; i < 9; i++) s += `<circle class="${i % 2 ? 'f1' : 'f3'}" fill-opacity=".7" cx="${f(r() * 100)}" cy="${f(r() * 100)}" r="${f(0.8 + r() * 2.2)}"/>`;
    return s;
  },
  // Stacked stones and ripples.
  pebbles(r) {
    let s = `<circle class="f3" fill-opacity=".9" cx="${f(66 + r() * 10)}" cy="${f(26 + r() * 6)}" r="${f(9 + r() * 4)}"/>`;
    for (let i = 0; i < 4; i++) s += `<ellipse class="rg" stroke-width=".6" cx="50" cy="86" rx="${30 + i * 9}" ry="${f(5 + i * 2)}" stroke-opacity="${f(0.7 - i * 0.15)}"/>`;
    const cls = ['f1', 'f2', 'f4', 'f1', 'f3'];
    let y = 84;
    for (let i = 0; i < 5; i++) {
      const rx = 31 - i * 4.8 + r() * 3;
      const ry = 8.5 - i * 0.7;
      y -= ry * 1.55;
      s += `<ellipse class="${cls[i]}" fill-opacity="${f(0.78 + r() * 0.2)}" cx="${f(50 + (r() - 0.5) * 7)}" cy="${f(y + ry)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
    }
    return s;
  },
  // Two strings of flags and confetti.
  bunting(r) {
    const cls = ['f1', 'f2', 'f3', 'f4'];
    let s = '';
    const strings = [
      [-6, 14, 50, 44, 106, 18],
      [-6, 50, 50, 80, 106, 54],
    ];
    strings.forEach(([x0, y0, cx, cy, x1, y1], si) => {
      s += `<path class="s1" stroke-width=".7" d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}"/>`;
      for (let i = 1; i < 10; i++) {
        const t = i / 10;
        const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
        s += `<path class="${cls[(i + si * 2) % 4]}" d="M${f(bx - 5.2)} ${f(by - 0.4)}L${f(bx + 5.2)} ${f(by + 0.4)}L${f(bx)} ${f(by + 12)}Z"/>`;
      }
    });
    for (let i = 0; i < 26; i++) s += `<circle class="${cls[Math.floor(r() * 4)]}" cx="${f(r() * 100)}" cy="${f(r() * 100)}" r="${f(0.8 + r() * 1.6)}"/>`;
    return s;
  },
};

export const ART_IDS = Object.keys(ART);

/** One artwork as an inline SVG. The size comes from the CSS, the crop from "slice". */
export function art(id, seed = '') {
  const draw = ART[id];
  if (!draw) throw new Error(`unknown art "${id}"; use one of: ${ART_IDS.join(', ')}`);
  return `<svg class="art" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect class="bg" width="100" height="100"/>${draw(rng(hash(`${id}:${seed}`)))}</svg>`;
}

/** A sketch map: a river, a park, a street grid and a pin. It is a picture, not a real map. */
export function sketchMap(seed = '') {
  const r = rng(hash(`map:${seed}`));
  const jit = (n) => f((r() - 0.5) * n);
  let s = '<rect class="m-land" width="100" height="70"/>';
  const ry = 14 + r() * 40;
  s += `<path class="m-water" d="M-4 ${f(ry)}C20 ${f(ry + 16 + r() * 14)} 44 ${f(ry - 18)} 62 ${f(ry + 6)}S92 ${f(ry + 22)} 106 ${f(ry - 6)}V${f(ry + 9)}C92 ${f(ry + 32)} 66 ${f(ry + 20)} 60 ${f(ry + 18)}S18 ${f(ry + 20)} -4 ${f(ry + 12)}Z"/>`;
  s += `<rect class="m-park" x="${f(6 + r() * 14)}" y="${f(46 + r() * 8)}" width="${f(22 + r() * 10)}" height="${f(13 + r() * 5)}" rx="3"/>`;
  s += `<rect class="m-park" x="${f(70 + r() * 10)}" y="${f(3 + r() * 6)}" width="${f(16 + r() * 8)}" height="${f(9 + r() * 3)}" rx="3"/>`;
  let roads = '';
  for (let i = 0; i < 6; i++) {
    const y = 6 + i * 12;
    roads += `M-4 ${f(y + jit(5))}L104 ${f(y + jit(8))}`;
  }
  for (let i = 0; i < 7; i++) {
    const x = 6 + i * 14.5;
    roads += `M${f(x + jit(5))} -4L${f(x + jit(9))} 74`;
  }
  s += `<path class="m-road" d="${roads}"/>`;
  s += `<path class="m-main" d="M-4 ${f(40 + jit(8))}C30 ${f(32 + jit(6))} 60 ${f(46 + jit(6))} 104 ${f(34 + jit(8))}"/>`;
  const px = f(40 + r() * 24);
  const py = f(26 + r() * 14);
  s += `<circle class="m-ring" cx="${px}" cy="${py}" r="9"/><path class="m-pin" d="M${px} ${f(py + 6)}C${f(px - 9)} ${f(py - 3)} ${f(px - 5)} ${f(py - 12)} ${px} ${f(py - 12)}S${f(px + 9)} ${f(py + -3)} ${px} ${f(py + 6)}Z"/><circle class="m-dot" cx="${px}" cy="${f(py - 5)}" r="2.2"/>`;
  s += '<path class="m-north" d="M93 13l-3.4 9h6.8z"/><path class="m-north-l" d="M93 25v6"/>';
  return `<svg class="art map-art" viewBox="0 0 100 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${s}</svg>`;
}

const ICON_PATHS = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  web: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  hours: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};

/** A small line icon: phone, email, web or hours. */
export function icon(name) {
  return `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
}
