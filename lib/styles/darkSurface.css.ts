import { style } from '@vanilla-extract/css';

import { darkSurfaceLinkVars } from './surfaceLinkVars';

/**
 * Opt a dark-filled region into the dark-surface link colour.
 *
 * Escape hatch only. Any element painted through the `backgroundColor`
 * sprinkle already carries the right link vars for its own fill, so a
 * `<Box backgroundColor="gray900">` needs nothing. Reach for this when the
 * dark fill comes from somewhere sprinkles cannot see — a raw `background`
 * declaration, a gradient, or a photographic image.
 *
 * Focus rings follow: the accessible ring takes the dark-surface colour, and
 * without it the ring falls back to `colours.foreground.link`, which this
 * repoints.
 *
 * @example
 * <Box as="header" className={darkSurface} style={{ background: 'url(hero.jpg)' }}>
 */
export const darkSurface = style({
	vars: darkSurfaceLinkVars,
});
