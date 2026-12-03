// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import voyage from './voyage.mjs';
import calm from './calm.mjs';
import studio from './studio.mjs';
import festival from './festival.mjs';
import grove from './grove.mjs';

export const THEMES = Object.fromEntries([voyage, calm, studio, festival, grove].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'voyage';
