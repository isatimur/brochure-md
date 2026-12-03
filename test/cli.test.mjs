// CLI tests: run the real entry point as a user would and check exit codes and files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERSION } from '../skills/brochure-md/scripts/brochure-md.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(root, 'cli', 'brochure-md.mjs');
const ENGINE = path.join(root, 'skills', 'brochure-md', 'scripts', 'brochure-md.mjs');
const examplesDir = path.join(root, 'examples');
const example = path.join(examplesDir, 'gull-quay-guesthouse.json');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'brochure-md-cli-'));
const run = (args, bin = CLI) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', cwd: tmp });
const write = (name, value) => {
  const p = path.join(tmp, name);
  fs.writeFileSync(p, typeof value === 'string' ? value : JSON.stringify(value));
  return p;
};
const section = (n) => ({ title: `Section ${n}`, body: `Body ${n}.` });
const mini = { name: 'Gull Quay', cover: { title: 'T' }, sections: [section(1), section(2), section(3), section(4)] };

test('help and version', () => {
  const r = run(['help']);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Usage:/);
  assert.equal(run([]).status, 0);
  assert.equal(run(['--version']).stdout.trim(), VERSION);
});

test('the wrapper and the engine inside the skill give the same result', () => {
  assert.equal(run(['themes'], ENGINE).stdout, run(['themes']).stdout);
  const list = JSON.parse(run(['themes', '--json']).stdout);
  assert.equal(list.length, 5);
  assert.ok(list.every((t) => t.id && t.label && t.mood));
});

test('validate: ok exits 0; a bad file exits 1 and lists every problem', () => {
  const ok = run(['validate', example]);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /is valid/);
  const bad = run(['validate', write('bad.json', { name: '', cover: { title: 'x' }, sections: [section(1)], theme: 'neon', extra: 1 })]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /3 problems/);
  const broken = run(['validate', write('broken.json', '{ "name": ')]);
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /not valid JSON/);
  assert.match(run(['validate', 'missing.json']).stderr, /no such file/);
  const bom = run(['validate', write('bom.json', String.fromCharCode(0xfeff) + JSON.stringify(mini))]);
  assert.equal(bom.status, 0, bom.stderr);
});

test('validate: a missing image file exits 1 with the fix', () => {
  const r = run(['validate', write('img.json', { ...mini, cover: { title: 'T', image: 'photos/none.jpg' } })]);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /"cover.image": image "photos\/none.jpg": no such file/);
});

test('validate prints warnings and still exits 0', () => {
  const r = run(['validate', write('nocontact.json', mini)]);
  assert.equal(r.status, 0);
  assert.match(r.stderr, /warning: no "contact"/);
});

test('render writes the HTML file; theme, paper, fold and marks flags apply', () => {
  const out = path.join(tmp, 'out', 'brochure.html');
  const r = run(['render', example, '--theme', 'studio', '--paper', 'letter', '--fold', 'roll', '--no-marks', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /theme studio, US Letter landscape, trifold/);
  const html = fs.readFileSync(out, 'utf8');
  assert.match(html, /class="bro theme-studio"/);
  assert.match(html, /@page\{size:279.4mm 215.9mm/);
  assert.doesNotMatch(html, /<i class="fold"/);
  assert.match(html, /width:95.133mm/, 'roll fold: 279.4 / 3 + 2 = 95.133');
  const marked = path.join(tmp, 'marked.html');
  assert.equal(run(['render', write('m.json', mini), '--marks', '--out', marked]).status, 0);
  assert.match(fs.readFileSync(marked, 'utf8'), /<i class="fold"/);
});

test('render embeds image files that sit next to the JSON file', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'brochure-md-cli-img-'));
  fs.copyFileSync(path.join(examplesDir, 'images', 'section-drawing.svg'), path.join(dir, 'plan.svg'));
  const input = path.join(dir, 'b.json');
  fs.writeFileSync(input, JSON.stringify({ ...mini, cover: { title: 'T', image: 'plan.svg' } }));
  const r = run(['render', input]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(fs.readFileSync(path.join(dir, 'b.html'), 'utf8'), /<img src="data:image\/svg\+xml;base64,/);
});

test('render defaults the output next to the input file', () => {
  const input = write('note.json', mini);
  assert.equal(run(['render', input]).status, 0);
  assert.ok(fs.existsSync(path.join(tmp, 'note.html')));
  assert.ok(fs.existsSync(input), 'keeps the input');
});

test('every example renders through the CLI', () => {
  for (const f of fs.readdirSync(examplesDir).filter((n) => n.endsWith('.json'))) {
    const out = path.join(tmp, `${f}.html`);
    const r = run(['render', path.join(examplesDir, f), '--out', out]);
    assert.equal(r.status, 0, `${f}: ${r.stderr}`);
    assert.match(fs.readFileSync(out, 'utf8'), /data-fit="pending"/);
  }
});

test('preview renders the chosen themes, three by default, all on request', () => {
  const out = path.join(tmp, 'prev.html');
  const r = run(['preview', example, '--themes', 'voyage,studio', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.equal((fs.readFileSync(out, 'utf8').match(/<figure class="pv"/g) || []).length, 2);
  const def = path.join(tmp, 'preview-default.html');
  assert.equal(run(['preview', example, '--out', def]).status, 0);
  assert.equal((fs.readFileSync(def, 'utf8').match(/<figure class="pv"/g) || []).length, 3);
  assert.match(run(['preview', example, '--themes', 'all', '--out', path.join(tmp, 'all.html')]).stdout, /5 theme previews/);
});

test('usage errors exit 2', () => {
  assert.equal(run(['bogus']).status, 2);
  assert.equal(run(['render']).status, 2);
  assert.equal(run(['render', example, '--theme', 'neon']).status, 2);
  assert.equal(run(['render', example, '--paper']).status, 2);
  assert.equal(run(['render', example, '--format', 'gatefold']).status, 2);
  assert.equal(run(['render', example, '--fold', 'z']).status, 2);
  assert.equal(run(['preview', example, '--themes', 'voyage,neon']).status, 2);
  assert.equal(run(['pdf']).status, 2);
});

test('pdf of a missing file exits 1 with a clear message', () => {
  const r = run(['pdf', 'nope.html']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no such file/);
});
