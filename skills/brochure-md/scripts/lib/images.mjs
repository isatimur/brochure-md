// Local image files. A brochure embeds each image as a data URI, so the HTML file
// stays one file. SVG goes in an <img>, so a script inside an SVG never runs.

import fs from 'node:fs';
import path from 'node:path';

export const IMAGE_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
};
export const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

/** Find an image file next to the JSON file. Returns { file, type } or throws with a fix. */
export function resolveImage(ref, baseDir = process.cwd()) {
  const type = IMAGE_TYPES[path.extname(String(ref)).toLowerCase()];
  if (!type) throw new Error(`image "${ref}": use one of ${Object.keys(IMAGE_TYPES).join(' ')}`);
  if (/^[a-z][a-z0-9+.-]*:/i.test(ref) || path.isAbsolute(ref)) {
    throw new Error(`image "${ref}": use a path relative to the JSON file, such as "images/room.jpg"`);
  }
  const base = path.resolve(baseDir);
  const file = path.resolve(base, ref);
  if (path.relative(base, file).startsWith('..')) {
    throw new Error(`image "${ref}": the file must sit in the folder of the JSON file or below it`);
  }
  let stat;
  try {
    stat = fs.statSync(file);
  } catch {
    throw new Error(`image "${ref}": no such file (looked in ${base})`);
  }
  if (!stat.isFile()) throw new Error(`image "${ref}": not a file`);
  if (stat.size > MAX_IMAGE_BYTES) {
    throw new Error(`image "${ref}": ${(stat.size / 1048576).toFixed(1)} MB; the limit is ${MAX_IMAGE_BYTES / 1048576} MB. Shrink it first`);
  }
  return { file, type };
}

/** The image as a data URI. */
export function imageDataUri(ref, baseDir) {
  const { file, type } = resolveImage(ref, baseDir);
  return `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;
}
