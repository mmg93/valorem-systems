/**
 * Geometry of the preliminary Valorem Systems mark (pending owner approval), on a 40×40 grid.
 * Three segments (stages of understanding) resolve into one solid stroke (clarity).
 * Single source for the Logo component and scripts/generate-brand-assets.mjs.
 */
export const LOGO_VIEWBOX = '0 0 40 40';

/** The three stepped segments, drawn in the signal color. */
export const LOGO_SEGMENTS = [
  '4,6 11,6 14.54,13.33 7.54,13.33',
  '8.98,16.33 15.98,16.33 19.52,23.67 12.52,23.67',
  '13.96,26.67 20.96,26.67 23.5,31.93 22.5,34 17.5,34',
] as const;

/** The continuous arm, drawn in the text color. */
export const LOGO_ARM = '29,6 36,6 22.5,34 17.5,34 16.5,31.93';
