// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every field, theme and paper;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderBrochure, renderPreview } from '../skills/brochure-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/brochure-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/brochure-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '- <b onmouseover=alert(1)>list item</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** A full document that puts the same text in every field. */
function fill(text) {
  const section = (n) => ({ title: `${text}`, kicker: text, body: `${text}\n\n- ${text}\n- ${n}` });
  return {
    name: text,
    cover: { title: text, kicker: text, subtitle: text },
    sections: [section(1), section(2), section(3)],
    cta: { title: text, text, button: text, detail: text },
    contact: { heading: text, phone: text, email: text, web: text, hours: `${text}\n${text}` },
    address: { heading: text, lines: [text, text], directions: text },
  };
}

/** Where one field holds the attack and the rest is plain. */
const FIELDS = {
  name: (a) => ({ ...fill('x'), name: a }),
  'cover.title': (a) => ({ ...fill('x'), cover: { title: a } }),
  'cover.kicker': (a) => ({ ...fill('x'), cover: { title: 'x', kicker: a } }),
  'cover.subtitle': (a) => ({ ...fill('x'), cover: { title: 'x', subtitle: a } }),
  'section.title': (a) => ({ ...fill('x'), sections: [{ title: a, body: 'x' }, ...fill('x').sections.slice(1)] }),
  'section.kicker': (a) => ({ ...fill('x'), sections: [{ title: 'x', body: 'x', kicker: a }, ...fill('x').sections.slice(1)] }),
  'section.body': (a) => ({ ...fill('x'), sections: [{ title: 'x', body: a }, ...fill('x').sections.slice(1)] }),
  'cta.*': (a) => ({ ...fill('x'), cta: { title: a, text: a, button: a, detail: a } }),
  'contact.*': (a) => ({ ...fill('x'), contact: { heading: a, phone: a, email: a, web: a, hours: a } }),
  'address.*': (a) => ({ ...fill('x'), address: { heading: a, lines: [a, a], directions: a } }),
};

/** The only <script> in a page is the fit script; no tag carries an on* handler; every <svg> is ours. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  // Look at attribute names only: drop quoted values, which hold escaped text.
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
  }
  assert.doesNotMatch(html, /<(img|iframe|b|object|embed|a|form|input)\b/i, `${label}: injected tag`);
  for (const [tag] of html.matchAll(/<svg\b[^>]*>/gi)) {
    assert.match(tag, /^<svg class="(art|art map-art|ic)"/, `${label}: an <svg> that the engine did not write: ${tag.slice(0, 80)}`);
  }
  assert.doesNotMatch(html, /<[^>]*javascript:/i, `${label}: javascript: URL in a tag`);
}

test('attack strings in every field, theme and paper are escaped', () => {
  for (const attack of ATTACKS) {
    for (const [field, make] of Object.entries(FIELDS)) {
      const doc = make(attack);
      for (const theme of THEME_IDS) {
        for (const paper of PAPER_IDS) assertSafe(renderBrochure(doc, { theme, paper, webfonts: false }), `${field}/${theme}/${paper}: ${attack}`);
      }
    }
  }
});

test('the attack text shows as text', () => {
  const html = renderBrochure(fill('<script>alert(1)</script>'), { webfonts: false });
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderBrochure({ ...fill('x'), lang: 'en" onload="alert(1)' }, { webfonts: false });
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, 'lang');
});

test('preview escapes too', () => {
  assertSafe(renderPreview(fill(ATTACKS[0]), { themes: THEME_IDS, webfonts: false }), 'preview');
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', '\n\n', '- ', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0)];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261203;
  const CASES = 200;
  const r = rng(SEED);
  const text = (max) => Array.from({ length: 1 + Math.floor(r() * max) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  for (let i = 0; i < CASES; i++) {
    const doc = {
      name: text(8),
      cover: { title: text(12), kicker: text(6), subtitle: text(10) },
      sections: [1, 2, 3].map(() => ({ title: text(8), kicker: text(5), body: text(40) })),
      cta: { title: text(8), text: text(14), button: text(5), detail: text(6) },
      contact: { heading: text(5), phone: text(5), email: text(6), web: text(6), hours: text(12) },
      address: { heading: text(5), lines: [text(6), text(6)], directions: text(14) },
    };
    const theme = THEME_IDS[i % THEME_IDS.length];
    try {
      assertSafe(renderBrochure(doc, { theme, webfonts: false }), `case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i}, doc ${JSON.stringify(doc)})`;
      throw e;
    }
  }
});
