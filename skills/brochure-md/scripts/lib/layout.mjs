// Imposition: which panel goes where on the two printed pages, and how wide each panel is.
//
// Tri-fold, inside page, left to right:  P1 | P2 | P3
// Tri-fold, outside page, left to right: flap | back | front
//   The front cover is the back of P1. The back cover is the back of P2.
//   The flap is the back of P3. P3 folds in first, so it is the narrow panel.
// Bi-fold, inside page: P1 | P2.  Outside page: back | front.
// Reading order: front, flap, P1, P2, P3, back (bi-fold: front, P1, P2, back).

import { PAPERS } from './papers.mjs';

/** The folded-in panel is this many millimetres narrower than the panel outside it. */
export const FOLD_ALLOWANCE = 2;

export const SLOTS = { trifold: ['flap', 'p1', 'p2', 'p3'], bifold: ['p1', 'p2'] };

export const PANEL_LABELS = {
  front: 'Front cover',
  flap: 'Inside flap',
  p1: 'Inside left',
  p2: 'Inside middle',
  p3: 'Inside right',
  back: 'Back cover',
};
export const BIFOLD_LABELS = { p1: 'Inside left', p2: 'Inside right' };

/** Widths of the inside panels, left to right, in millimetres. */
export function insideWidths(format, fold, sheetWidth) {
  const g = FOLD_ALLOWANCE;
  if (format === 'bifold') return [sheetWidth / 2, sheetWidth / 2];
  if (fold === 'roll') return [sheetWidth / 3 + g, sheetWidth / 3, sheetWidth / 3 - g];
  return [(sheetWidth + g) / 3, (sheetWidth + g) / 3, (sheetWidth - 2 * g) / 3];
}

/**
 * Spread the content over the panels.
 * Sections fill the inside slots in order. A call to action, then an address
 * block, fill any slot that is still free. What does not fit goes on the back.
 * Returns { placed: { slotKey: {kind, ...} }, onBack: ['cta', 'address'], empty: [slotKey] }.
 */
export function spread(doc, format) {
  const slots = SLOTS[format];
  const placed = {};
  const sections = doc.sections || [];
  sections.slice(0, slots.length).forEach((s, i) => {
    placed[slots[i]] = { kind: 'section', data: s, n: i + 1 };
  });
  const extras = [];
  if (doc.cta) extras.push(['cta', doc.cta]);
  if (doc.address) extras.push(['address', doc.address]);
  const onBack = [];
  for (const [kind, data] of extras) {
    const free = slots.find((k) => !placed[k]);
    if (free) placed[free] = { kind, data };
    else onBack.push(kind);
  }
  return { placed, onBack, empty: slots.filter((k) => !placed[k]) };
}

/**
 * Plan both pages. Options: format, fold, paper, rtl.
 * Returns { sheetW, sheetH, widths, reading, sheets: [{ side, keys, folds }] }.
 * Fold positions are millimetres from the left edge of the page.
 * A right-to-left brochure mirrors both pages.
 */
export function plan({ format, fold, paper, rtl = false }) {
  const { w: sheetW, h: sheetH } = PAPERS[paper];
  const inside = insideWidths(format, fold, sheetW);
  const tri = format === 'trifold';
  const widths = tri
    ? { p1: inside[0], p2: inside[1], p3: inside[2], front: inside[0], back: inside[1], flap: inside[2] }
    : { p1: inside[0], p2: inside[1], front: inside[0], back: inside[1] };
  let outsideKeys = tri ? ['flap', 'back', 'front'] : ['back', 'front'];
  let insideKeys = tri ? ['p1', 'p2', 'p3'] : ['p1', 'p2'];
  if (rtl) {
    outsideKeys = [...outsideKeys].reverse();
    insideKeys = [...insideKeys].reverse();
  }
  const sheet = (side, keys) => {
    let x = 0;
    const folds = [];
    keys.forEach((k, i) => {
      x += widths[k];
      if (i < keys.length - 1) folds.push(Number(x.toFixed(3)));
    });
    return { side, keys, folds };
  };
  return {
    sheetW,
    sheetH,
    widths,
    reading: tri ? ['front', 'flap', 'p1', 'p2', 'p3', 'back'] : ['front', 'p1', 'p2', 'back'],
    sheets: [sheet('outside', outsideKeys), sheet('inside', insideKeys)],
  };
}
