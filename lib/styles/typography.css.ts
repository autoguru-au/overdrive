import { style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';
import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles';

import { overdriveTokens as tokens } from '../themes/theme.css';

import { cssLayerTypography } from './layers.css';

const legacyTextProperties = defineProperties({
	'@layer': cssLayerTypography,
	properties: {
		color: {
			...tokens.typography.colour,
			unset: 'unset',
		},
	},
});

export const sprinklesLegacyText = createSprinkles(legacyTextProperties);
export type LegacyTextColours = Parameters<
	typeof sprinklesLegacyText
>[0]['color'];

export const common = style({
	'@layer': {
		[cssLayerTypography]: {
			selectors: {
				'&::selection': {
					background: tokens.color.surface.accent,
					color: tokens.color.content.inverse,
				},
			},
		},
	},
});

/**
 * Opt-in font family and figure styles. Declared after the styles above so
 * their generated class names do not move.
 */
export const fontStyle = recipe({
	variants: {
		family: {
			sans: {
				'@layer': {
					[cssLayerTypography]: {
						fontFamily: tokens.typography.fontFamily,
					},
				},
			},
			mono: {
				'@layer': {
					[cssLayerTypography]: {
						fontFamily: tokens.typography.fontFamilyMono,
					},
				},
			},
		},
		tabularNums: {
			true: {
				'@layer': {
					[cssLayerTypography]: {
						fontVariantNumeric: 'tabular-nums',
					},
				},
			},
		},
	},
});
export type FontStyleVariants = NonNullable<RecipeVariants<typeof fontStyle>>;
