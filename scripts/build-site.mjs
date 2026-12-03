// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html  every example in every theme
//   site/examples/images/                 the picture files the examples use
//   site/shots/<theme>-cover.jpg          the front cover of each theme's own example
//   site/shots/<theme>-inside.jpg         the inside page of that example
//   site/shots/<theme>-outside.jpg        the outside page of that example
//   site/shots/reading.jpg                the flat reading-order preview of the first example
//   site/sitemap.xml                      the home page plus every example page
// Run: npm run site            (shots need Playwright; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderBrochure } from '../skills/brochure-md/scripts/lib/render.mjs';
import { validate } from '../skills/brochure-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/brochure-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/brochure-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const examplesDir = path.join(root, 'examples');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });
// Examples on the site sit next to their picture files, so the rendered pages stay self-contained.
cpSync(path.join(examplesDir, 'images'), path.join(exDir, 'images'), { recursive: true });

const examples = readdirSync(examplesDir).filter((f) => f.endsWith('.json')).sort();
const pages = [];
for (const file of examples) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(examplesDir, file), 'utf8'));
  const { errors } = validate(doc, { baseDir: examplesDir });
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const theme of THEME_IDS) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderBrochure(doc, { theme, baseDir: examplesDir }));
    pages.push({ out, name, theme, own: doc.theme === theme });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`]
  .concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openDoc } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1250, height: 1000 }, deviceScaleFactor: 1.4 });
  const jpeg = { type: 'jpeg', quality: 82 };
  for (const p of pages.filter((x) => x.own)) {
    await openDoc(page, p.out);
    // Shoot at full size: the page zooms the previews to fit a narrow window.
    await page.addStyleTag({ content: '.sheets,.reading{zoom:1!important}' });
    const fit = await page.evaluate(() => document.documentElement.dataset.fit);
    if (fit !== 'ok') throw new Error(`${p.out}: the text does not fit its panel`);
    await (await page.$('.sheet[data-side="outside"] [data-key="front"]')).screenshot({ path: path.join(shotDir, `${p.theme}-cover.jpg`), ...jpeg });
    await (await page.$('.sheet[data-side="inside"]')).screenshot({ path: path.join(shotDir, `${p.theme}-inside.jpg`), ...jpeg });
    await (await page.$('.sheet[data-side="outside"]')).screenshot({ path: path.join(shotDir, `${p.theme}-outside.jpg`), ...jpeg });
    console.log(`shot site/shots/${p.theme}-{cover,inside,outside}.jpg`);
  }
  // The flat preview in reading order, for the guesthouse, on a wide page so all panels sit in one row.
  const first = pages.find((x) => x.name === 'gull-quay-guesthouse' && x.own);
  await page.setViewportSize({ width: 2560, height: 1000 });
  await openDoc(page, first.out);
  await page.addStyleTag({ content: '.sheets,.reading{zoom:1!important}' });
  await (await page.$('.reading')).screenshot({ path: path.join(shotDir, 'reading.jpg'), ...jpeg });
  console.log('shot site/shots/reading.jpg');
  await browser.close();
}
