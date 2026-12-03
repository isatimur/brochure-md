// Sheet sizes in millimetres. Every brochure sheet is landscape.

export const PAPERS = {
  a4: { w: 297, h: 210, label: 'A4' },
  letter: { w: 279.4, h: 215.9, label: 'US Letter' },
};
export const PAPER_IDS = Object.keys(PAPERS);
export const DEFAULT_PAPER = 'a4';

export const FORMAT_IDS = ['trifold', 'bifold'];
export const DEFAULT_FORMAT = 'trifold';
export const FOLD_IDS = ['letter', 'roll'];
export const DEFAULT_FOLD = 'letter';
