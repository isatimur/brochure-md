// Prove the print layout: render every example in every theme on every paper (and on both
// folds, for a tri-fold), print each to PDF in Chromium, and require:
//   - exactly two pages, both landscape at the sheet size;
//   - the panels on each page fill the sheet edge to edge;
//   - the text of every panel fits, at a readable size.
// Run: npm run print-check [-- outDir]   (needs Playwright, see load-playwright.mjs)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, openDoc, countPdfPages } from './load-playwright.mjs';
import { renderBrochure } from '../skills/brochure-md/scripts/lib/render.mjs';
import { validate } from '../skills/brochure-md/scripts/lib/validate.mjs';
import { PAPERS, PAPER_IDS } from '../skills/brochure-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/brochure-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examplesDir = path.join(root, 'examples');
const outDir = process.argv[2] || path.join(root, '.cache', 'print-check');
mkdirSync(outDir, { recursive: true });

// A brochure prints on two pages: the outside, then the inside.
const EXPECTED_PAGES = 2;
// Below this the fit script has shrunk the text too far to read.
const MIN_SCALE = 0.8;
const PT_PER_MM = 72 / 25.4;

const examples = readdirSync(examplesDir).filter((f) => f.endsWith('.json')).sort();
if (!examples.length) throw new Error('no examples/*.json to check');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
let failures = 0;
let total = 0;
for (const file of examples) {
  const doc = JSON.parse(readFileSync(path.join(examplesDir, file), 'utf8'));
  const { errors } = validate(doc, { baseDir: examplesDir });
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  const folds = (doc.format || 'trifold') === 'trifold' ? ['letter', 'roll'] : [undefined];
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      for (const fold of folds) {
        const name = [path.basename(file, '.json'), theme, paper, fold].filter(Boolean).join('-');
        const html = path.join(outDir, `${name}.html`);
        writeFileSync(html, renderBrochure(doc, { theme, paper, fold, baseDir: examplesDir }));
        await openDoc(page, html);
        await page.emulateMedia({ media: 'print' });
        const fit = await page.evaluate(() => ({
          fit: document.documentElement.dataset.fit,
          min: Number(document.documentElement.dataset.min || 0),
          sheets: [...document.querySelectorAll('.sheet')].map((s) => ({
            w: s.getBoundingClientRect().width,
            h: s.getBoundingClientRect().height,
            panels: [...s.querySelectorAll('.panel')].reduce((sum, p) => sum + p.getBoundingClientRect().width, 0),
          })),
        }));
        const pdf = await page.pdf({ path: path.join(outDir, `${name}.pdf`), preferCSSPageSize: true, printBackground: true });
        await page.emulateMedia({ media: 'screen' });
        const pages = countPdfPages(pdf);
        const box = pdf.toString('latin1').match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/);
        const want = PAPERS[paper];
        const sizeOk = box && Math.abs(Number(box[1]) - want.w * PT_PER_MM) < 2 && Math.abs(Number(box[2]) - want.h * PT_PER_MM) < 2;
        const fills = fit.sheets.length === 2 && fit.sheets.every((s) => Math.abs(s.panels - s.w) < 0.6);
        const ok = pages === EXPECTED_PAGES && sizeOk && fills && fit.fit === 'ok' && fit.min >= MIN_SCALE;
        total++;
        if (!ok) failures++;
        console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${pages} pages, ${box ? `${box[1]}x${box[2]}pt` : 'no MediaBox'}, panels fill=${fills}, fit=${fit.fit}, smallest scale=${fit.min}`);
      }
    }
  }
}
await browser.close();
console.log(failures ? `${failures} of ${total} layouts failed` : `all ${total} layouts print on ${EXPECTED_PAGES} landscape pages at a readable size (PDFs in ${path.relative(root, outDir) || outDir})`);
process.exit(failures ? 1 : 0);
