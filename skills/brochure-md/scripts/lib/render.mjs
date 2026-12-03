// Render a brochure document to one self-contained HTML file.
// The file holds two views of the same panels:
//   - on screen: a flat preview in reading order, then the two printed pages;
//   - in print: exactly two landscape pages (outside, then inside).
// A small inline script shrinks the text of a panel until it fits (data-fit="ok" on <html>).

import { esc, langDir, notesToHtml, linesToHtml } from './text.mjs';
import { PAPERS, DEFAULT_PAPER, DEFAULT_FORMAT, DEFAULT_FOLD, FORMAT_IDS, FOLD_IDS } from './papers.mjs';
import { plan, spread, PANEL_LABELS, BIFOLD_LABELS } from './layout.mjs';
import { art, sketchMap, icon } from './art.mjs';
import { imageDataUri } from './images.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#d9d8de;color:#1c1c24;font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:32px 16px 72px}
.ui-head{max-width:760px;margin:0 auto 28px;text-align:center}
.ui-head h1{font-size:22px;line-height:1.2}
.ui-head p{color:#555560;margin-top:8px}
.ui-h{max-width:1180px;margin:44px auto 16px;font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;color:#4d4d58;text-align:center}
.reading{display:flex;flex-wrap:wrap;gap:26px 22px;justify-content:center;align-items:flex-start}
.fig{display:flex;flex-direction:column;align-items:center;gap:10px}
.fig figcaption{font:500 12px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;color:#4d4d58}
.sheets{display:flex;flex-direction:column;align-items:center;gap:30px}
.sheet{position:relative;flex:none;display:flex;direction:ltr;width:var(--sw);height:var(--sh);overflow:hidden;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.1),0 18px 40px rgba(0,0,0,.18)}
.fold{position:absolute;top:0;bottom:0;width:0;pointer-events:none;z-index:5}
.fold::before,.fold::after{content:"";position:absolute;left:-.13mm;width:.26mm;height:4mm;background:#111;box-shadow:0 0 0 .2mm #fff}
.fold::before{top:0}.fold::after{bottom:0}
.panel{position:relative;flex:none;height:100%;overflow:hidden;background:var(--bg,var(--paper));color:var(--fg,var(--ink));font-family:var(--f-body);line-height:1.45;overflow-wrap:break-word;box-shadow:0 1px 2px rgba(0,0,0,.1),0 14px 30px rgba(0,0,0,.14)}
.fig .panel,.pv-panels .panel{height:var(--sh)}
.sheet .panel{box-shadow:none}
.pin{position:absolute;inset:0;overflow:hidden}
.in{position:relative;min-height:100%;display:flex;flex-direction:column;padding:12mm 10mm;font-size:calc(9pt * var(--s,1))}
.in>*{flex:none}
.idx{display:none}
.media{position:relative;overflow:hidden;flex:1 1 30mm;min-height:20mm}
.media img,.media svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.media img{object-fit:cover}
.kick{font-family:var(--f-label);font-size:.78em;letter-spacing:.16em;text-transform:uppercase}
.body p+p,.body p+ul,.body ul+p,.body ul+ul{margin-top:.7em}
.body ul{list-style:none}
.body li{position:relative;padding-inline-start:1.2em}
.body li+li{margin-top:.3em}
.body li::before{content:"";position:absolute;inset-inline-start:0;top:.58em;width:.42em;height:.42em;border-radius:50%;background:var(--a1)}
.ct{list-style:none}
.ct li{display:flex;gap:.7em;align-items:flex-start}
.ct li+li{margin-top:.55em}
.ct .ic{flex:none;width:1.25em;height:1.25em;margin-top:.1em}
.a-lines{font-style:normal;display:block}
.a-lines span{display:block}
.map{position:relative;overflow:hidden;aspect-ratio:10/7;max-height:110mm}
.map svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.art .bg{fill:var(--art-bg,var(--paper))}
.art .f1{fill:var(--a1)}.art .f2{fill:var(--a2)}.art .f3{fill:var(--a3)}.art .f4{fill:var(--a4)}.art .fp{fill:var(--paper)}
.art .s1{fill:none;stroke:var(--a1)}.art .rg{fill:none;stroke:var(--a2)}
.m-land{fill:var(--m-land,#ece9e1)}.m-water{fill:var(--m-water,#b9d4de)}.m-park{fill:var(--m-park,#cfdcc0)}
.m-road{fill:none;stroke:var(--m-road,#fff);stroke-width:2.2;stroke-linecap:round}
.m-main{fill:none;stroke:var(--m-main,#fff);stroke-width:4.2;stroke-linecap:round}
.m-ring{fill:var(--m-pin,#d33);fill-opacity:.18}.m-pin{fill:var(--m-pin,#d33)}.m-dot{fill:var(--m-dot,#fff)}
.m-north{fill:var(--m-pin,#d33)}.m-north-l{fill:none;stroke:var(--m-pin,#d33);stroke-width:1.1}
.pv-set{display:flex;flex-wrap:wrap;gap:34px;justify-content:center;align-items:flex-start}
.pv{display:flex;flex-direction:column;align-items:center;gap:12px}
.pv-panels{display:flex;flex-direction:column;gap:14px;zoom:.62}
.pv figcaption{font:600 14px/1.3 system-ui,sans-serif}
.pv figcaption span{font-weight:400;color:#555560}
@media print{
  html,body{width:var(--sw);margin:0;padding:0;background:none}
  .ui-head,.ui-h,.reading,.pv-set{display:none!important}
  .sheets{display:block;zoom:1!important}
  .sheet{break-after:page;break-inside:avoid;box-shadow:none;margin:0}
  .sheet:last-child{break-after:auto}
}`;

// Shrink the text of each panel in small steps until it fits. Runs again after web fonts
// load and before printing. data-fit and data-min on <html> tell the checks what happened.
const SCRIPT = `(function(){function zoomOff(){document.querySelectorAll('.sheets,.reading').forEach(function(e){e.style.zoom='1'})}
function fit(){var bad=0,min=1;document.querySelectorAll('.panel').forEach(function(p){var pin=p.querySelector('.pin'),inn=p.querySelector('.in');if(!pin||!inn||!pin.clientHeight)return;var s=1;p.style.setProperty('--s','1');while(inn.offsetHeight>pin.clientHeight+1&&s>0.7){s=Math.round((s-0.02)*100)/100;p.style.setProperty('--s',String(s));}p.setAttribute('data-scale',String(s));if(s<min)min=s;if(inn.offsetHeight>pin.clientHeight+1)bad++;});var h=document.documentElement;h.setAttribute('data-min',String(min));h.setAttribute('data-fit',bad?'overflow':'ok');}
function zoom(){var w=Math.max(280,innerWidth-32);zoomOff();document.querySelectorAll('.sheets,.reading').forEach(function(el){var t=el.classList.contains('sheets')?el.querySelector('.sheet').offsetWidth:Math.max.apply(null,[].map.call(el.querySelectorAll('.panel'),function(x){return x.offsetWidth}));el.style.zoom=String(Math.min(1,w/t));});}
function go(){zoomOff();fit();zoom();}
go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);addEventListener('load',go);addEventListener('resize',zoom);addEventListener('beforeprint',function(){zoomOff();fit();});})();`;

function pick(map, id, what) {
  const v = map[id];
  if (!v) throw new Error(`unknown ${what} "${id}"; use one of: ${Object.keys(map).join(', ')}`);
  return v;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

/** Everything a panel needs: the document, the theme, and the options that shape the page. */
function context(doc, theme, opts) {
  const format = opts.format || doc.format || DEFAULT_FORMAT;
  const fold = opts.fold || doc.fold || DEFAULT_FOLD;
  const paper = opts.paper || doc.paper || DEFAULT_PAPER;
  pick(Object.fromEntries(FORMAT_IDS.map((k) => [k, 1])), format, 'format');
  pick(Object.fromEntries(FOLD_IDS.map((k) => [k, 1])), fold, 'fold');
  pick(PAPERS, paper, 'paper');
  const rtl = langDir(doc.lang || 'en') === 'rtl';
  const layout = plan({ format, fold, paper, rtl });
  return {
    doc,
    theme,
    format,
    fold,
    paper,
    rtl,
    layout,
    baseDir: opts.baseDir,
    marks: opts.marks ?? doc.marks ?? false,
    seed: `${doc.name}|${doc.cover.title}`,
    content: spread(doc, format),
    total: layout.reading.length,
  };
}

const media = (ctx, item, artId, cls = '') => {
  if (item.image) return `<div class="media ${cls}"><img src="${imageDataUri(item.image, ctx.baseDir)}" alt=""></div>`;
  const id = item.art || artId;
  return id && id !== 'none' ? `<div class="media ${cls}">${art(id, `${ctx.seed}|${item.title ?? ''}`)}</div>` : '';
};

const T = (cls, tag, text) => (text ? `<${tag} class="${cls}" dir="auto">${esc(text)}</${tag}>` : '');

function coverHtml(ctx) {
  const c = ctx.doc.cover;
  return `${media(ctx, c, ctx.theme.art, 'cv-media')}
<div class="cv-text">${c.kicker ? `<p class="kick cv-kick" dir="auto">${esc(c.kicker)}</p>` : ''}<h1 class="cv-title" dir="auto">${esc(c.title)}</h1>${T('cv-sub', 'p', c.subtitle)}</div>
<p class="cv-name" dir="auto">${esc(ctx.doc.name)}</p>`;
}

function sectionHtml(ctx, s, n) {
  const arts = ctx.theme.sectionArts;
  return `${media(ctx, s, arts[(n - 1) % arts.length], 's-media')}
<div class="s-text"><div class="s-head"><span class="s-num">${String(n).padStart(2, '0')}</span>${s.kicker ? `<span class="kick s-kick" dir="auto">${esc(s.kicker)}</span>` : ''}</div>
<h2 class="s-title" dir="auto">${esc(s.title)}</h2>
<div class="body">${notesToHtml(s.body)}</div></div>`;
}

const ctaText = (c) =>
  `<h2 class="c-title" dir="auto">${esc(c.title)}</h2>${T('c-text', 'p', c.text)}${c.button ? `<p class="c-btn"><span dir="auto">${esc(c.button)}</span></p>` : ''}${T('c-detail', 'p', c.detail)}`;

function ctaHtml(ctx, c) {
  return `${media(ctx, { title: c.title }, ctx.theme.ctaArt, 'c-media')}<div class="c-text-wrap">${ctaText(c)}</div>`;
}

const addressText = (ctx, a) =>
  `${T('a-title', 'h2', a.heading)}<div class="map">${sketchMap(a.lines.join('|') + ctx.seed)}</div>
<address class="a-lines">${a.lines.map((l) => `<span dir="auto">${esc(l)}</span>`).join('')}</address>${T('a-dir', 'p', a.directions)}`;

function contactHtml(ct) {
  if (!ct) return '';
  const row = (key, html) => (html ? `<li class="ct-${key}">${icon(key)}<span dir="auto">${html}</span></li>` : '');
  const items = [row('phone', esc(ct.phone || '')), row('email', esc(ct.email || '')), row('web', esc(ct.web || '')), row('hours', linesToHtml(ct.hours))].join('');
  return `<div class="b-contact">${T('b-h', 'h2', ct.heading)}<ul class="ct">${items}</ul></div>`;
}

function backHtml(ctx) {
  const { doc, content } = ctx;
  const blocks = content.onBack
    .map((k) => (k === 'cta' ? `<div class="blk blk-cta">${ctaText(doc.cta)}</div>` : `<div class="blk blk-address">${addressText(ctx, doc.address)}</div>`))
    .join('');
  const top = blocks ? `<div class="b-top">${blocks}</div>` : media(ctx, { title: 'back' }, ctx.theme.backArt, 'b-media');
  return `${top}${contactHtml(doc.contact)}<p class="b-name" dir="auto">${esc(doc.name)}</p>`;
}

function panel(ctx, key) {
  const { layout, content } = ctx;
  const n = layout.reading.indexOf(key) + 1;
  const slot = content.placed[key];
  let kind;
  let inner;
  if (key === 'front') [kind, inner] = ['cover', coverHtml(ctx)];
  else if (key === 'back') [kind, inner] = ['back', backHtml(ctx)];
  else if (slot.kind === 'section') [kind, inner] = ['section', sectionHtml(ctx, slot.data, slot.n)];
  else if (slot.kind === 'cta') [kind, inner] = ['cta', ctaHtml(ctx, slot.data)];
  else [kind, inner] = ['address', addressText(ctx, slot.data)];
  const w = layout.widths[key].toFixed(3);
  return `<div class="panel k-${kind}" data-key="${key}" data-n="${n}" data-of="${ctx.total}"${kind === 'section' ? ` data-sec="${slot.n}"` : ''} dir="${ctx.rtl ? 'rtl' : 'ltr'}" style="width:${w}mm"><div class="pin"><div class="in"><span class="idx" aria-hidden="true">${String(n).padStart(2, '0')} / ${String(ctx.total).padStart(2, '0')}</span>${inner}</div></div></div>`;
}

const label = (ctx, key) => (ctx.format === 'bifold' && BIFOLD_LABELS[key]) || PANEL_LABELS[key];

function sheetHtml(ctx, sheet) {
  const { layout } = ctx;
  const marks = ctx.marks ? sheet.folds.map((x) => `<i class="fold" style="left:${x}mm"></i>`).join('') : '';
  const aria = sheet.side === 'outside' ? 'Outside page' : 'Inside page';
  return `<section class="sheet" data-side="${sheet.side}" aria-label="${aria}" style="--sw:${layout.sheetW}mm;--sh:${layout.sheetH}mm">${sheet.keys.map((k) => panel(ctx, k)).join('')}${marks}</section>`;
}

function page({ title, lang, themes, ctx, body, webfonts }) {
  const { layout } = ctx;
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${layout.sheetW}mm ${layout.sheetH}mm;margin:0}
:root{--sw:${layout.sheetW}mm;--sh:${layout.sheetH}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
${body}
<script>${SCRIPT}</script>
</body>
</html>
`;
}

/** Render one brochure: the reading-order preview on screen, two pages in print. */
export function renderBrochure(doc, { theme, paper, format, fold, marks, baseDir, webfonts = true } = {}) {
  const t = pick(THEMES, theme || doc.theme || DEFAULT_THEME, 'theme');
  const ctx = context(doc, t, { paper, format, fold, marks, baseDir });
  const { layout } = ctx;
  const flat = layout.reading.map((k, i) => `<figure class="fig">${panel(ctx, k)}<figcaption>${i + 1} · ${label(ctx, k)}</figcaption></figure>`).join('\n');
  const how = ctx.format === 'bifold' ? 'Fold it once, with the cover outside.' : ctx.fold === 'roll' ? 'Roll-fold it: fold the flap in first, then roll the cover over it.' : 'Letter-fold it: fold the flap in first, then fold the cover over it.';
  const body = `<header class="ui-head"><h1 dir="auto">${esc(doc.name)}</h1><p>${PAPERS[ctx.paper].label} · ${ctx.format === 'bifold' ? 'bi-fold' : 'tri-fold'} · ${esc(t.label)}. Print both pages on one sheet: set margins to None, scale to 100%, and print double-sided, flipping on the short edge. ${how}</p></header>
<div class="bro theme-${t.id}">
<h2 class="ui-h">Reading order</h2>
<section class="reading" aria-label="Panels in reading order">
${flat}
</section>
<h2 class="ui-h">The two printed pages</h2>
<div class="sheets">
${layout.sheets.map((s) => sheetHtml(ctx, s)).join('\n')}
</div>
</div>`;
  return page({ title: `${doc.name} · ${doc.cover.title}`, lang: doc.lang || 'en', themes: [t], ctx, body, webfonts });
}

/** Render the cover and the first inside panel in several themes side by side, to pick one. */
export function renderPreview(doc, { themes, paper, format, fold, baseDir, webfonts = true } = {}) {
  // By default: the document's theme first, then the next two in the list.
  const start = Math.max(0, THEME_IDS.indexOf(doc.theme));
  const ids = themes || [0, 1, 2].map((i) => THEME_IDS[(start + i) % THEME_IDS.length]);
  const list = ids.map((id) => pick(THEMES, id, 'theme'));
  const cols = list.map((t) => {
    const ctx = context(doc, t, { paper, format, fold, baseDir });
    const first = ctx.layout.reading[1];
    return `<figure class="pv"><div class="bro theme-${t.id}"><div class="pv-panels">${panel(ctx, 'front')}${panel(ctx, first)}</div></div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`;
  });
  const ctx = context(doc, list[0], { paper, format, fold, baseDir });
  const body = `<header class="ui-head"><h1 dir="auto">${esc(doc.name)}</h1><p>The cover and the first inside panel in each theme. Pick one.</p></header>
<div class="pv-set">
${cols.join('\n')}
</div>`;
  return page({ title: `${doc.name} · themes`, lang: doc.lang || 'en', themes: list, ctx, body, webfonts });
}
