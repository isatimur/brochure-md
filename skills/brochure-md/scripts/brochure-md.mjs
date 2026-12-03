#!/usr/bin/env node
// brochure-md engine. Zero runtime dependencies. Node 20 or newer.
// The engine lives inside the skill folder, so a skill installed on its own
// (skills.sh or the plugin) carries the whole CLI.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate } from './lib/validate.mjs';
import { renderBrochure, renderPreview } from './lib/render.mjs';
import { PAPERS, PAPER_IDS, DEFAULT_PAPER, FORMAT_IDS, FOLD_IDS } from './lib/papers.mjs';
import { ART_IDS } from './lib/art.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from './themes/index.mjs';

export const VERSION = '0.1.0';

const HELP = `brochure-md ${VERSION}: a short JSON file to a folded brochure that prints right

Usage:
  brochure-md validate <brochure.json>
  brochure-md render   <brochure.json> [--theme <id>] [--paper a4|letter] [--format trifold|bifold]
                       [--fold letter|roll] [--marks | --no-marks] [--out brochure.html]
  brochure-md preview  <brochure.json> [--themes a,b,c | all] [--out previews.html]
  brochure-md pdf      <brochure.html> [--out brochure.pdf]      (needs Playwright)
  brochure-md themes
  brochure-md help | --version

Themes: ${THEME_IDS.join(', ')} (default ${DEFAULT_THEME})
Paper:  ${PAPER_IDS.join(', ')} (default ${DEFAULT_PAPER}), landscape
Art:    ${ART_IDS.join(', ')}
Options:
  --marks         Print small fold marks at the top and bottom edge of the pages.
  --no-webfonts   Do not link Google Fonts; use local fonts only.

Image files named in the JSON are looked up next to the JSON file.
The output holds a flat reading-order preview on screen and two landscape pages in print.
Exit codes: 0 ok, 1 invalid input or failed command, 2 usage error.
`;

const FLAGS = new Set(['help', 'version', 'no-webfonts', 'json', 'marks', 'no-marks']);

export function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h') out.help = true;
    else if (a === '-v') out.version = true;
    else if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      const key = eq === -1 ? a.slice(2) : a.slice(2, eq);
      if (eq !== -1) out[key] = a.slice(eq + 1);
      else if (!FLAGS.has(key) && argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) out[key] = argv[++i];
      else out[key] = true;
    } else out._.push(a);
  }
  return out;
}

class UsageError extends Error {}

function readDoc(file) {
  if (!file) throw new UsageError('Missing the brochure JSON file.');
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (e) {
    throw new Error(`cannot read ${file}: ${e.code === 'ENOENT' ? 'no such file' : e.message}`);
  }
  try {
    return JSON.parse(text.charCodeAt(0) === 0xfeff ? text.slice(1) : text);
  } catch (e) {
    throw new Error(`${file} is not valid JSON: ${e.message}`);
  }
}

/** Validate and print warnings; throw with every error listed. */
function checked(file) {
  const doc = readDoc(file);
  const baseDir = path.dirname(path.resolve(file));
  const { errors, warnings } = validate(doc, { baseDir });
  for (const w of warnings) process.stderr.write(`warning: ${w}\n`);
  if (errors.length) {
    throw new Error(`${file}: ${errors.length} problem${errors.length > 1 ? 's' : ''}\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  }
  return { doc, baseDir };
}

function write(out, content) {
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  fs.writeFileSync(out, content);
}

/** The output path next to the input: guesthouse.json -> guesthouse.html. */
const nextTo = (file, suffix) => path.join(path.dirname(file), path.basename(file).replace(/\.json$/i, '') + suffix);

function option(value, allowed, name) {
  if (value === undefined) return undefined;
  if (value === true || !allowed.includes(value)) throw new UsageError(`--${name} needs one of: ${allowed.join(', ')}`);
  return value;
}

export async function run(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);
  const [cmd, file] = args._;
  if (args.version || cmd === 'version') return void process.stdout.write(`${VERSION}\n`);
  if (!cmd || args.help || cmd === 'help') return void process.stdout.write(HELP);
  const webfonts = !args['no-webfonts'];
  switch (cmd) {
    case 'validate': {
      checked(file);
      process.stdout.write(`ok: ${file} is valid\n`);
      return;
    }
    case 'render': {
      const { doc, baseDir } = checked(file);
      const theme = option(args.theme, THEME_IDS, 'theme') || doc.theme || DEFAULT_THEME;
      const paper = option(args.paper, PAPER_IDS, 'paper') || doc.paper || DEFAULT_PAPER;
      const format = option(args.format, FORMAT_IDS, 'format');
      const fold = option(args.fold, FOLD_IDS, 'fold');
      const marks = args.marks ? true : args['no-marks'] ? false : undefined;
      const out = typeof args.out === 'string' ? args.out : nextTo(file, '.html');
      write(out, renderBrochure(doc, { theme, paper, format, fold, marks, baseDir, webfonts }));
      process.stdout.write(`wrote ${out}: theme ${theme}, ${PAPERS[paper].label} landscape, ${format || doc.format || 'trifold'}\n`);
      return;
    }
    case 'preview': {
      const { doc, baseDir } = checked(file);
      let themes;
      if (args.themes === 'all') themes = THEME_IDS;
      else if (typeof args.themes === 'string') themes = args.themes.split(',').map((s) => s.trim()).filter(Boolean);
      for (const t of themes || []) option(t, THEME_IDS, 'themes');
      const paper = option(args.paper, PAPER_IDS, 'paper');
      const format = option(args.format, FORMAT_IDS, 'format');
      const out = typeof args.out === 'string' ? args.out : nextTo(file, '-previews.html');
      const html = renderPreview(doc, { themes, paper, format, baseDir, webfonts });
      const used = [...html.matchAll(/<figure class="pv"><div class="bro theme-([a-z]+)"/g)].map((m) => m[1]);
      write(out, html);
      process.stdout.write(`wrote ${out}: ${used.length} theme preview${used.length === 1 ? '' : 's'} (${used.join(', ')})\n`);
      return;
    }
    case 'pdf': {
      if (!file) throw new UsageError('Missing the HTML file.');
      if (!fs.existsSync(file)) throw new Error(`cannot read ${file}: no such file`);
      const { htmlToPdf } = await import('./lib/pdf.mjs');
      const out = typeof args.out === 'string' ? args.out : file.replace(/\.html?$/i, '') + '.pdf';
      const { pages } = await htmlToPdf(file, out);
      process.stdout.write(`wrote ${out}: ${pages} page${pages === 1 ? '' : 's'}\n`);
      return;
    }
    case 'themes': {
      if (args.json) {
        const list = THEME_IDS.map((id) => ({ id, label: THEMES[id].label, mood: THEMES[id].mood }));
        process.stdout.write(JSON.stringify(list, null, 2) + '\n');
      } else {
        for (const id of THEME_IDS) process.stdout.write(`${id.padEnd(10)} ${THEMES[id].label}: ${THEMES[id].mood}\n`);
      }
      return;
    }
    default:
      throw new UsageError(`Unknown command "${cmd}".`);
  }
}

/** Run the CLI and turn errors into exit codes. */
export async function main(argv) {
  process.stdout.on('error', (e) => {
    if (e.code === 'EPIPE') process.exit(0);
    throw e;
  });
  try {
    await run(argv);
  } catch (e) {
    if (e instanceof UsageError) {
      process.stderr.write(`${e.message}\n\n${HELP}`);
      process.exitCode = 2;
    } else {
      process.stderr.write(`error: ${e.message}\n`);
      process.exitCode = 1;
    }
  }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
