import { describe, expect, it } from 'vitest';

import { themes } from '../themes';
import { getContrastRatio } from '../themes/helpers';

import {
	darkSurfaceFocusRingVars,
	lightSurfaceFocusRingVars,
} from './focusRing.css';
import {
	darkSurfaceLinkVars,
	darkSurfaceValues,
	lightSurfaceLinkVars,
	lightSurfaceValues,
} from './surfaceLinkVars';

const NON_TEXT_CONTRAST = 3;

const contrast = (a: string, b: string) => 1 / getContrastRatio(a, b);

type ThemeTokens = (typeof themes)[number]['tokens'];

const resolveSurface = (tokens: ThemeTokens, name: string): string => {
	const byName: Record<string, string> = {
		...tokens.colours.gamut,
		...tokens.color.surface,
		...tokens.color.background,
		white: tokens.colours.gamut.white ?? '#ffffff',
		black900: tokens.colours.gamut.gray900,
	};
	const hex = byName[name];
	if (!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(hex ?? ''))
		throw new Error(`${name} did not resolve to a plain hex: ${hex}`);
	return hex;
};

describe('accessible focus ring', () => {
	it('points the ring at a different gate on light and dark surfaces', () => {
		const [ring] = Object.keys(lightSurfaceFocusRingVars);

		expect(Object.keys(darkSurfaceFocusRingVars)).toEqual([ring]);
		expect(lightSurfaceFocusRingVars[ring]).not.toBe(
			darkSurfaceFocusRingVars[ring],
		);
	});

	it('repoints the ring on every surface that repoints links', () => {
		const [ring] = Object.keys(lightSurfaceFocusRingVars);

		expect(lightSurfaceLinkVars).toHaveProperty(
			[ring],
			lightSurfaceFocusRingVars[ring],
		);
		expect(darkSurfaceLinkVars).toHaveProperty(
			[ring],
			darkSurfaceFocusRingVars[ring],
		);
	});

	describe.each(themes)('$name', ({ tokens }) => {
		it.each(lightSurfaceValues)(
			'ringOnLight reaches 3:1 on %s',
			(surface) => {
				expect(
					contrast(
						tokens.color.focus.ringOnLight,
						resolveSurface(tokens, surface),
					),
				).toBeGreaterThanOrEqual(NON_TEXT_CONTRAST);
			},
		);

		it.each(darkSurfaceValues)(
			'ringOnDark reaches 3:1 on %s',
			(surface) => {
				expect(
					contrast(
						tokens.color.focus.ringOnDark,
						resolveSurface(tokens, surface),
					),
				).toBeGreaterThanOrEqual(NON_TEXT_CONTRAST);
			},
		);
	});
});
