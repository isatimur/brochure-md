// Engine tests: validation, layout, rendering, images, notes parsing, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, REQUIRED, MAX_SECTIONS } from '../skills/brochure-md/scripts/lib/validate.mjs';
import { renderBrochure, renderPreview } from '../skills/brochure-md/scripts/lib/render.mjs';
import { notesToHtml, textDir, langDir, esc, linesToHtml } from '../skills/brochure-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS, FORMAT_IDS, FOLD_IDS } from '../skills/brochure-md/scripts/lib/papers.mjs';
import { plan, insideWidths, spread, FOLD_ALLOWANCE } from '../skills/brochure-md/scripts/lib/layout.mjs';
import { ART_IDS, art, sketchMap } from '../skills/brochure-md/scripts/lib/art.mjs';
import { resolveImage, imageDataUri } from '../skills/brochure-md/scripts/lib/images.mjs';
import { THEMES, THEME_IDS } from '../skills/brochure-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examplesDir = path.join(root, 'examples');
const examples = fs.readdirSync(examplesDir).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(examplesDir, f), 'utf8'));
const section = (n) => ({ title: `Section ${n}`, body: `Body ${n}.` });
const base = {
  name: 'Gull Quay',
  cover: { title: 'A room above the harbour' },
  sections: [section(1), section(2), section(3), section(4)],
};

test('there are at least five examples, and every one is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f), { baseDir: examplesDir }).errors, [], f);
});

test('the examples cover every theme, both formats and both papers', () => {
  const docs = examples.map(load);
  assert.deepEqual(new Set(docs.map((d) => d.theme)), new Set(THEME_IDS));
  assert.deepEqual(new Set(docs.map((d) => d.format || 'trifold')), new Set(FORMAT_IDS));
  assert.deepEqual(new Set(docs.map((d) => d.paper || 'a4')), new Set(PAPER_IDS));
  assert.deepEqual(new Set(docs.filter((d) => d.format !== 'bifold').map((d) => d.fold || 'letter')), new Set(FOLD_IDS));
});

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base).errors, []);
  assert.match(validate({ ...base, name: undefined }).errors.join(), /"name" is required/);
  assert.match(validate({ name: 'x', sections: base.sections }).errors.join(), /"cover" is required/);
  assert.match(validate({ name: 'x', cover: base.cover }).errors.join(), /"sections" is required/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, name: 'x'.repeat(61) }).errors.join(), /61 characters; the limit is 60/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a3' }).errors.join(), /"paper" is "a3"/);
  assert.match(validate({ ...base, format: 'gatefold' }).errors.join(), /"format"/);
  assert.match(validate({ ...base, fold: 'z' }).errors.join(), /"fold"/);
  assert.match(validate({ ...base, lang: 'english!' }).errors.join(), /"lang"/);
  assert.match(validate({ ...base, marks: 'yes' }).errors.join(), /"marks" must be true or false/);
  assert.match(validate({ ...base, cover: { title: 5 } }).errors.join(), /"cover.title" must be text/);
  assert.match(validate({ ...base, cover: { title: 'x', extra: 1 } }).errors.join(), /unknown field "cover.extra"/);
  assert.match(validate({ ...base, cover: { title: 'x', art: 'castle' } }).errors.join(), /"cover.art" is "castle"/);
  assert.match(validate({ ...base, sections: [{ title: 'x' }, ...base.sections.slice(1)] }).errors.join(), /"sections\[0\].body" is required/);
  assert.match(validate({ ...base, sections: 'no' }).errors.join(), /"sections" must be a list/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  assert.match(validate(null).errors.join(), /one JSON object/);
  assert.equal(validate(base).warnings.filter((w) => /contact/.test(w)).length, 1);
});

test('validate: sections must fit the fold, and every inside panel needs content', () => {
  assert.match(validate({ ...base, format: 'bifold' }).errors.join(), /a bifold has room for 2 sections/);
  assert.match(validate({ ...base, sections: [...base.sections, section(5)] }).errors.join(), /room for 4 sections/);
  const few = validate({ ...base, sections: [section(1), section(2)] }).errors.join();
  assert.match(few, /a trifold has 4 inside panels; 2 sections fill 2\. Add 2 more sections/);
  assert.deepEqual(validate({ ...base, sections: [section(1), section(2)], cta: { title: 'Book' }, address: { lines: ['1 Quay'] } }).errors, []);
  assert.deepEqual(validate({ ...base, format: 'bifold', sections: [section(1)], cta: { title: 'Book' } }).errors, []);
  assert.equal(MAX_SECTIONS.trifold, 4);
});

test('validate: cta, contact and address', () => {
  assert.match(validate({ ...base, cta: { text: 'x' } }).errors.join(), /"cta.title" is required/);
  assert.match(validate({ ...base, contact: { heading: 'Hello' } }).errors.join(), /at least one of: phone, email, web, hours/);
  assert.match(validate({ ...base, address: { lines: [] } }).errors.join(), /1 to 4 lines/);
  assert.match(validate({ ...base, address: { lines: ['a', ''] } }).errors.join(), /"address.lines\[1\]" must be non-empty/);
  assert.match(validate({ ...base, address: { heading: 'x' } }).errors.join(), /1 to 4 lines/);
  assert.match(validate({ ...base, address: 'x' }).errors.join(), /"address" must be an object/);
  assert.equal(validate({ ...base, format: 'bifold', fold: 'roll', sections: [section(1), section(2)] }).warnings.some((w) => /bi-fold/.test(w)), true);
});

test('limits count characters, not UTF-16 units', () => {
  assert.deepEqual(validate({ ...base, cover: { title: 'x', kicker: '🌱'.repeat(40) } }).errors, []);
  assert.equal(validate({ ...base, cover: { title: 'x', kicker: '🌱'.repeat(41) } }).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/brochure-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/brochure-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/brochure-md.schema.json to skills/brochure-md/schema.json');
  const s = JSON.parse(a);
  const p = s.properties;
  assert.deepEqual(p.theme.enum, THEME_IDS);
  assert.deepEqual(p.paper.enum, PAPER_IDS);
  assert.deepEqual(p.format.enum, FORMAT_IDS);
  assert.deepEqual(p.fold.enum, FOLD_IDS);
  assert.deepEqual(s.$defs.art.enum, [...ART_IDS, 'none']);
  assert.deepEqual(s.required, REQUIRED);
  assert.equal(p.name.maxLength, LIMITS.name);
  for (const [k, max] of Object.entries(LIMITS.cover)) assert.equal(p.cover.properties[k].maxLength, max, `cover.${k}`);
  for (const [k, max] of Object.entries(LIMITS.section)) assert.equal(p.sections.items.properties[k].maxLength, max, `section.${k}`);
  for (const [k, max] of Object.entries(LIMITS.cta)) assert.equal(p.cta.properties[k].maxLength, max, `cta.${k}`);
  for (const [k, max] of Object.entries(LIMITS.contact)) assert.equal(p.contact.properties[k].maxLength, max, `contact.${k}`);
  assert.equal(p.address.properties.heading.maxLength, LIMITS.address.heading);
  assert.equal(p.address.properties.directions.maxLength, LIMITS.address.directions);
  assert.equal(p.address.properties.lines.items.maxLength, LIMITS.address.line);
  assert.equal(p.sections.maxItems, MAX_SECTIONS.trifold);
});

test('layout: letter fold makes the folded-in panel 2 mm narrower, on both papers', () => {
  for (const id of PAPER_IDS) {
    const w = PAPERS[id].w;
    const [p1, p2, p3] = insideWidths('trifold', 'letter', w);
    assert.ok(Math.abs(p1 + p2 + p3 - w) < 1e-9);
    assert.equal(p1, p2);
    assert.ok(Math.abs(p2 - p3 - FOLD_ALLOWANCE) < 1e-9, `${id}: ${p2} - ${p3}`);
  }
  assert.equal(FOLD_ALLOWANCE, 2);
});

test('layout: roll fold steps each panel down by 2 mm; a bi-fold splits in half', () => {
  const [p1, p2, p3] = insideWidths('trifold', 'roll', 297);
  assert.ok(Math.abs(p1 + p2 + p3 - 297) < 1e-9);
  assert.ok(Math.abs(p1 - p2 - 2) < 1e-9 && Math.abs(p2 - p3 - 2) < 1e-9);
  assert.deepEqual(insideWidths('bifold', 'letter', 297), [148.5, 148.5]);
});

test('layout: the outside page is the mirror of the inside page', () => {
  const l = plan({ format: 'trifold', fold: 'letter', paper: 'a4' });
  assert.deepEqual(l.sheets.map((s) => s.side), ['outside', 'inside']);
  assert.deepEqual(l.sheets[0].keys, ['flap', 'back', 'front']);
  assert.deepEqual(l.sheets[1].keys, ['p1', 'p2', 'p3']);
  assert.deepEqual(l.reading, ['front', 'flap', 'p1', 'p2', 'p3', 'back']);
  // The flap is the back of P3, the back cover is the back of P2, the front cover is the back of P1.
  assert.equal(l.widths.flap, l.widths.p3);
  assert.equal(l.widths.back, l.widths.p2);
  assert.equal(l.widths.front, l.widths.p1);
  // The folds on the outside page sit at the same distance from the edges as the inside folds.
  const [i1, i2] = l.sheets[1].folds;
  const [o1, o2] = l.sheets[0].folds;
  assert.ok(Math.abs(o1 - (297 - i2)) < 0.01 && Math.abs(o2 - (297 - i1)) < 0.01, `${o1} ${o2} vs ${i1} ${i2}`);
  assert.deepEqual(l.sheets[1].folds.length, 2);
  const bi = plan({ format: 'bifold', fold: 'letter', paper: 'letter' });
  assert.deepEqual(bi.sheets.map((s) => s.keys), [['back', 'front'], ['p1', 'p2']]);
  assert.deepEqual(bi.reading, ['front', 'p1', 'p2', 'back']);
  assert.deepEqual(bi.sheets[0].folds, [139.7]);
});

test('layout: a right-to-left brochure mirrors both pages', () => {
  const l = plan({ format: 'trifold', fold: 'letter', paper: 'a4', rtl: true });
  assert.deepEqual(l.sheets[0].keys, ['front', 'back', 'flap']);
  assert.deepEqual(l.sheets[1].keys, ['p3', 'p2', 'p1']);
  assert.ok(Math.abs(l.sheets[1].folds[0] - l.widths.p3) < 0.01);
});

test('spread: sections first, then the call to action, then the address, then the back', () => {
  const doc = { ...base, cta: { title: 'Book' }, address: { lines: ['1 Quay'] } };
  const four = spread(doc, 'trifold');
  assert.deepEqual(Object.keys(four.placed), ['flap', 'p1', 'p2', 'p3']);
  assert.deepEqual(four.onBack, ['cta', 'address']);
  const three = spread({ ...doc, sections: doc.sections.slice(0, 3) }, 'trifold');
  assert.equal(three.placed.p3.kind, 'cta');
  assert.deepEqual(three.onBack, ['address']);
  const two = spread({ ...doc, sections: doc.sections.slice(0, 2) }, 'trifold');
  assert.deepEqual([two.placed.p2.kind, two.placed.p3.kind, two.onBack], ['cta', 'address', []]);
  assert.deepEqual(spread({ ...base, sections: [section(1)] }, 'bifold').empty, ['p2']);
});

test('notes: paragraphs, lists and line breaks', () => {
  const html = notesToHtml('First line\nsecond line\n\n- one\n- two\n\nLast.');
  assert.equal(html, '<p dir="auto">First line<br>second line</p>\n<ul><li dir="auto">one</li><li dir="auto">two</li></ul>\n<p dir="auto">Last.</p>');
  assert.equal(notesToHtml('a\r\n\r\nb'), '<p dir="auto">a</p>\n<p dir="auto">b</p>');
  assert.equal(notesToHtml(''), '');
  assert.equal(linesToHtml('Mon to Fri\r\n\n9:00 <b>'), 'Mon to Fri<br>9:00 &lt;b&gt;');
});

test('render: two pages, the right page size, six panels on screen and in print', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderBrochure(base, { theme, paper, webfonts: false });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      assert.equal((html.match(/<section class="sheet"/g) || []).length, 2);
      assert.equal((html.match(/<div class="panel /g) || []).length, 12, 'six panels in reading order plus six on the pages');
      assert.match(html, new RegExp(`class="bro theme-${theme}"`));
      assert.match(html, /data-fit="pending"/);
      assert.match(html, /<title>Gull Quay · A room above the harbour<\/title>/);
    }
  }
  const bi = renderBrochure({ ...base, format: 'bifold', sections: [section(1), section(2)] }, { webfonts: false });
  assert.equal((bi.match(/<div class="panel /g) || []).length, 8);
});

test('render: options override the document; unknown values throw', () => {
  assert.match(renderBrochure({ ...base, theme: 'studio' }), /class="bro theme-studio"/);
  assert.match(renderBrochure({ ...base, theme: 'studio' }, { theme: 'grove' }), /class="bro theme-grove"/);
  assert.match(renderBrochure(base, { paper: 'letter' }), /@page\{size:279.4mm 215.9mm/);
  assert.match(renderBrochure({ ...base, sections: [section(1), section(2)], cta: { title: 'x' }, address: { lines: ['1 Quay'] } }, { format: 'bifold', paper: 'letter' }), /width:139.700mm/);
  assert.throws(() => renderBrochure(base, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderBrochure(base, { paper: 'a3' }), /unknown paper/);
  assert.throws(() => renderBrochure(base, { format: 'z' }), /unknown format/);
  assert.throws(() => renderBrochure(base, { fold: 'z' }), /unknown fold/);
  assert.doesNotMatch(renderBrochure(base, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderBrochure(base), /fonts\.googleapis/);
});

test('render: panel widths follow the fold, and fold marks are optional', () => {
  const html = renderBrochure(base, { paper: 'a4', fold: 'letter', webfonts: false });
  assert.equal((html.match(/width:99\.667mm/g) || []).length, 8, 'p1, p2, front and back, on screen and in print');
  assert.equal((html.match(/width:97\.667mm/g) || []).length, 4, 'p3 and the flap, on screen and in print');
  assert.doesNotMatch(html, /<i class="fold"/);
  const marked = renderBrochure({ ...base, marks: true }, { webfonts: false });
  assert.equal((marked.match(/<i class="fold"/g) || []).length, 4, 'two folds on each page');
  assert.doesNotMatch(renderBrochure({ ...base, marks: true }, { marks: false, webfonts: false }), /<i class="fold"/);
  assert.match(renderBrochure(base, { marks: true, webfonts: false }), /<i class="fold" style="left:99.667mm">/);
});

test('render: the cta and address fill free panels or go on the back', () => {
  const rich = { ...base, sections: base.sections.slice(0, 3), cta: { title: 'Book now', button: 'Reserve' }, address: { lines: ['4 Chandler Row'], directions: 'By the quay.' }, contact: { phone: '07700 900314' } };
  const html = renderBrochure(rich, { webfonts: false });
  assert.match(html, /class="panel k-cta"/);
  assert.match(html, /class="blk blk-address"/);
  assert.doesNotMatch(html, /class="blk blk-cta"/);
  assert.match(html, /class="ct-phone"/);
  const full = renderBrochure({ ...rich, sections: base.sections }, { webfonts: false });
  assert.match(full, /class="blk blk-cta"/);
  assert.doesNotMatch(full, /class="panel k-cta"/);
});

test('preview: three themes by default, starting with the document theme', () => {
  const html = renderPreview({ ...base, theme: 'studio' }, { webfonts: false });
  assert.equal((html.match(/<figure class="pv">/g) || []).length, 3);
  assert.match(html, /studio <span>· Studio/);
  assert.match(html, /festival <span>/);
  assert.match(html, /grove <span>/);
  assert.equal((renderPreview(base, { themes: ['calm'], webfonts: false }).match(/<figure class="pv"/g) || []).length, 1);
  assert.equal((renderPreview(base, { themes: THEME_IDS, webfonts: false }).match(/<figure class="pv"/g) || []).length, 5);
});

test('right-to-left and non-Latin text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(textDir('שלום'), 'rtl');
  assert.equal(textDir('123 hello'), 'ltr');
  assert.equal(textDir('123'), 'auto');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('fa-IR'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const doc = {
    name: 'مزرعة البلوط',
    lang: 'ar',
    cover: { title: 'استراحة هادئة في الغابة' },
    sections: [{ title: 'الأيام', body: 'نستيقظ مع الضوء.\n\n- حصيرة\n- ماء' }, section(2), section(3), section(4)],
  };
  assert.deepEqual(validate(doc).errors, []);
  const html = renderBrochure(doc, { webfonts: false });
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h1 class="cv-title" dir="auto">استراحة هادئة في الغابة<\/h1>/);
  assert.match(html, /<div class="panel k-cover" data-key="front"[^>]* dir="rtl"/);
  const outside = html.match(/<section class="sheet" data-side="outside"[\s\S]*?<\/section>/)[0];
  assert.ok(outside.indexOf('data-key="front"') < outside.indexOf('data-key="flap"'), 'the outside page is mirrored');
  const jp = renderBrochure({ ...base, name: '種の交換会', cover: { title: '土曜日の十時から' } }, { webfonts: false });
  assert.match(jp, /種の交換会/);
  assert.match(jp, /<html lang="en" dir="ltr"/);
  assert.match(renderBrochure({ ...base, name: 'Café Ñandú', cover: { title: 'Привет, мир' } }), /Привет, мир/);
});

test('every theme has an id, label, mood, art, fonts and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    for (const k of ['art', 'ctaArt', 'backArt']) assert.ok(ART_IDS.includes(t[k]), `${id}.${k}`);
    assert.ok(t.sectionArts.length >= 3 && t.sectionArts.every((a) => ART_IDS.includes(a)));
    assert.ok(Array.isArray(t.fonts) && t.fonts.length >= 2);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});

test('art: every piece is a self-contained SVG, the same every time', () => {
  for (const id of ART_IDS) {
    const svg = art(id, 'seed');
    assert.match(svg, /^<svg class="art" viewBox="0 0 100 100"/);
    assert.doesNotMatch(svg, /<script|on[a-z]+=|href/i);
    assert.equal(art(id, 'seed'), svg, `${id} is deterministic`);
    assert.notEqual(art(id, 'other'), svg, `${id} changes with the seed`);
  }
  assert.throws(() => art('castle'), /unknown art "castle"/);
  assert.match(sketchMap('a'), /class="m-pin"/);
  assert.equal(sketchMap('a'), sketchMap('a'));
  assert.notEqual(sketchMap('a'), sketchMap('b'));
});

test('images: local files embed as data URIs; paths cannot leave the folder', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'brochure-md-img-'));
  fs.mkdirSync(path.join(dir, 'pics'));
  fs.writeFileSync(path.join(dir, 'pics', 'room.svg'), '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
  fs.writeFileSync(path.join(dir, 'big.png'), Buffer.alloc(3 * 1024 * 1024 + 1));
  fs.writeFileSync(path.join(dir, 'notes.txt'), 'x');
  assert.match(imageDataUri('pics/room.svg', dir), /^data:image\/svg\+xml;base64,/);
  assert.throws(() => resolveImage('../secret.png', dir), /folder of the JSON file/);
  assert.throws(() => resolveImage('/etc/passwd.png', dir), /relative to the JSON file/);
  assert.throws(() => resolveImage('https://example.com/a.png', dir), /relative to the JSON file/);
  assert.throws(() => resolveImage('notes.txt', dir), /use one of/);
  assert.throws(() => resolveImage('missing.png', dir), /no such file/);
  assert.throws(() => resolveImage('big.png', dir), /the limit is 3 MB/);
  const doc = { ...base, cover: { title: 'T', image: 'pics/room.svg' } };
  assert.deepEqual(validate(doc, { baseDir: dir }).errors, []);
  assert.match(validate({ ...doc, cover: { title: 'T', image: 'nope.png' } }, { baseDir: dir }).errors.join(), /"cover.image": image "nope.png": no such file/);
  assert.match(validate({ ...doc, cover: { title: 'T', image: 'pics/room.svg', art: 'waves' } }, { baseDir: dir }).warnings.join(), /the image wins/);
  const html = renderBrochure(doc, { baseDir: dir, webfonts: false });
  assert.match(html, /<img src="data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+" alt="">/);
  assert.equal((html.match(/<script\b/gi) || []).length, 1, 'the SVG file is data, not markup');
});

test('a section can opt out of art', () => {
  const html = renderBrochure({ ...base, sections: [{ ...section(1), art: 'none' }, ...base.sections.slice(1)] }, { webfonts: false });
  assert.equal((html.match(/class="media s-media"/g) || []).length, 6, 'three sections with art, on screen and in print');
});

test('esc handles every special character', () => {
  assert.equal(esc(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  assert.equal(esc(null), '');
});
