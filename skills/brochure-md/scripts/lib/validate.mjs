// Validate a brochure document. Zero dependencies: this mirrors schema/brochure-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS, FORMAT_IDS, FOLD_IDS } from './papers.mjs';
import { ART_IDS } from './art.mjs';
import { resolveImage } from './images.mjs';
import { SLOTS, spread } from './layout.mjs';
import { charCount } from './text.mjs';

export const LIMITS = {
  name: 60,
  cover: { title: 80, subtitle: 160, kicker: 40 },
  section: { title: 60, kicker: 30, body: 700 },
  cta: { title: 60, text: 200, button: 30, detail: 80 },
  contact: { heading: 40, phone: 40, email: 80, web: 80, hours: 160 },
  address: { heading: 40, line: 60, directions: 200 },
};
export const REQUIRED = ['name', 'cover', 'sections'];
export const MAX_SECTIONS = { trifold: 4, bifold: 2 };
const TOP = ['$schema', 'name', 'format', 'fold', 'paper', 'theme', 'lang', 'marks', 'cover', 'sections', 'cta', 'contact', 'address'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Check a document. Returns { errors, warnings }; errors block rendering. Pass baseDir to check image files. */
export function validate(doc, { baseDir } = {}) {
  const errors = [];
  const warnings = [];
  if (!isObj(doc)) return { errors: ['the file must hold one JSON object'], warnings };

  const text = (where, obj, key, max, required = false) => {
    const v = obj[key];
    const label = where ? `${where}.${key}` : key;
    if (v === undefined) {
      if (required) errors.push(`"${label}" is required`);
      return;
    }
    if (typeof v !== 'string') return void errors.push(`"${label}" must be text`);
    if (required && v.trim() === '') errors.push(`"${label}" is required and must be non-empty text`);
    else if (charCount(v) > max) errors.push(`"${label}" has ${charCount(v)} characters; the limit is ${max}`);
  };
  const keys = (where, obj, allowed) => {
    for (const k of Object.keys(obj)) if (!allowed.includes(k)) errors.push(`unknown field "${where}.${k}" (allowed: ${allowed.join(', ')})`);
  };
  const choice = (where, v, ids) => {
    if (v !== undefined && !ids.includes(v)) errors.push(`"${where}" is ${JSON.stringify(v)}; use one of: ${ids.join(', ')}`);
  };
  const picture = (where, obj) => {
    choice(`${where}.art`, obj.art, [...ART_IDS, 'none']);
    if (obj.image === undefined) return;
    if (typeof obj.image !== 'string' || !obj.image) return void errors.push(`"${where}.image" must be a file path`);
    if (baseDir !== undefined) {
      try {
        resolveImage(obj.image, baseDir);
      } catch (e) {
        errors.push(`"${where}.image": ${e.message}`);
      }
    }
    if (obj.art !== undefined) warnings.push(`"${where}" has both image and art; the image wins`);
  };
  const object = (where, obj, allowed) => {
    if (!isObj(obj)) {
      errors.push(`"${where}" must be an object`);
      return false;
    }
    keys(where, obj, allowed);
    return true;
  };

  for (const k of Object.keys(doc)) if (!TOP.includes(k)) errors.push(`unknown field "${k}" (allowed: ${TOP.slice(1).join(', ')})`);
  if (doc.$schema !== undefined && typeof doc.$schema !== 'string') errors.push('"$schema" must be text');
  text('', doc, 'name', LIMITS.name, true);
  choice('format', doc.format, FORMAT_IDS);
  choice('fold', doc.fold, FOLD_IDS);
  choice('paper', doc.paper, PAPER_IDS);
  choice('theme', doc.theme, THEME_IDS);
  if (doc.lang !== undefined && (typeof doc.lang !== 'string' || !LANG.test(doc.lang))) {
    errors.push(`"lang" is ${JSON.stringify(doc.lang)}; use a language tag such as "en", "pt-BR" or "ar"`);
  }
  if (doc.marks !== undefined && typeof doc.marks !== 'boolean') errors.push('"marks" must be true or false');
  if (doc.format === 'bifold' && doc.fold !== undefined) warnings.push('"fold" has no effect on a bi-fold');

  if (doc.cover === undefined) errors.push('"cover" is required');
  else if (object('cover', doc.cover, ['title', 'subtitle', 'kicker', 'art', 'image'])) {
    text('cover', doc.cover, 'title', LIMITS.cover.title, true);
    text('cover', doc.cover, 'subtitle', LIMITS.cover.subtitle);
    text('cover', doc.cover, 'kicker', LIMITS.cover.kicker);
    picture('cover', doc.cover);
  }

  const format = FORMAT_IDS.includes(doc.format) ? doc.format : 'trifold';
  let sectionCount = 0;
  if (doc.sections === undefined) errors.push('"sections" is required');
  else if (!Array.isArray(doc.sections)) errors.push('"sections" must be a list');
  else {
    const max = MAX_SECTIONS[format];
    if (doc.sections.length === 0) errors.push('"sections" needs at least one section');
    if (doc.sections.length > max) errors.push(`a ${format} has room for ${max} sections; "sections" has ${doc.sections.length}`);
    sectionCount = doc.sections.length;
    doc.sections.forEach((s, i) => {
      const where = `sections[${i}]`;
      if (!object(where, s, ['title', 'kicker', 'body', 'art', 'image'])) return;
      text(where, s, 'title', LIMITS.section.title, true);
      text(where, s, 'kicker', LIMITS.section.kicker);
      text(where, s, 'body', LIMITS.section.body, true);
      picture(where, s);
    });
  }

  if (doc.cta !== undefined && object('cta', doc.cta, ['title', 'text', 'button', 'detail'])) {
    text('cta', doc.cta, 'title', LIMITS.cta.title, true);
    for (const k of ['text', 'button', 'detail']) text('cta', doc.cta, k, LIMITS.cta[k]);
  }
  if (doc.contact === undefined) warnings.push('no "contact": the back cover will hold only the name');
  else if (object('contact', doc.contact, ['heading', 'phone', 'email', 'web', 'hours'])) {
    for (const k of Object.keys(LIMITS.contact)) text('contact', doc.contact, k, LIMITS.contact[k]);
    if (!['phone', 'email', 'web', 'hours'].some((k) => typeof doc.contact[k] === 'string' && doc.contact[k].trim())) {
      errors.push('"contact" needs at least one of: phone, email, web, hours');
    }
  }
  if (doc.address !== undefined && object('address', doc.address, ['heading', 'lines', 'directions'])) {
    text('address', doc.address, 'heading', LIMITS.address.heading);
    text('address', doc.address, 'directions', LIMITS.address.directions);
    const lines = doc.address.lines;
    if (!Array.isArray(lines) || lines.length < 1 || lines.length > 4) errors.push('"address.lines" must be a list of 1 to 4 lines');
    else {
      lines.forEach((l, i) => {
        if (typeof l !== 'string' || !l.trim()) errors.push(`"address.lines[${i}]" must be non-empty text`);
        else if (charCount(l) > LIMITS.address.line) errors.push(`"address.lines[${i}]" has ${charCount(l)} characters; the limit is ${LIMITS.address.line}`);
      });
    }
  }

  // Every inside panel needs content. Report an empty one with the way to fix it.
  if (!errors.length) {
    const { empty, onBack } = spread(doc, format);
    if (empty.length) {
      const inside = SLOTS[format].length;
      errors.push(
        `a ${format} has ${inside} inside panels; ${sectionCount} section${sectionCount === 1 ? '' : 's'}${doc.cta ? ', a cta' : ''}${doc.address ? ' and an address' : ''} fill ${inside - empty.length}. ` +
          `Add ${empty.length === 1 ? 'a section, a "cta" or an "address"' : `${empty.length} more sections, a "cta" or an "address"`}`,
      );
    }
    if (onBack.length > 1) warnings.push('the back cover holds the contact block, the call to action and the address; the text may shrink to fit');
  }
  return { errors, warnings };
}
