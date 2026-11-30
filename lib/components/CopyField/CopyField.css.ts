import { globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusOutline } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The block size of a medium `TextInput` and a medium `Button`, so a
 * CopyField lines up beside either.
 */
const CONTROL_BLOCK_SIZE = vars.space['9'];

/**
 * One column that may shrink below the input's intrinsic width, so the field
 * fits a narrow container instead of overflowing it.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'grid',
			gap: vars.space['1'],
			gridTemplateColumns: 'minmax(0, 1fr)',
		},
	},
});

/**
 * The bordered box around the value and its copy button. It carries the focus
 * ring for the input, so the ring wraps the whole field. Browsers without
 * `:has()` drop this rule and ring the input itself instead — see `input`.
 */
export const control = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			backgroundColor: vars.color.background.default,
			blockSize: CONTROL_BLOCK_SIZE,
			borderColor: vars.color.border.default,
			borderRadius: vars.border.radius.md,
			borderStyle: 'solid',
			borderWidth: vars.border.width['1'],
			boxSizing: 'border-box',
			display: 'flex',
			paddingInlineEnd: vars.space['1'],
			selectors: {
				'&:has(input:focus-visible)': focusOutline,
			},
		},
	},
});

export const input = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: 'transparent',
				blockSize: '100%',
				borderRadius: vars.border.radius.md,
				boxSizing: 'border-box',
				color: vars.color.foreground.primary,
				flexBasis: 0,
				flexGrow: 1,
				fontSize: vars.typography.size['4'].fontSize,
				fontWeight: vars.typography.fontWeight.normal,
				lineHeight: vars.typography.size['4'].lineHeight,
				minInlineSize: 0,
				paddingInlineEnd: vars.space['2'],
				paddingInlineStart: vars.space['4'],
				textOverflow: 'ellipsis',
				selectors: {
					// The fallback ring, for browsers without `:has()`.
					'&:focus-visible': focusOutline,
				},
				'@supports': {
					'selector(:has(*))': {
						selectors: {
							// The control draws the ring instead.
							'&:focus-visible': { outlineStyle: 'none' },
						},
					},
				},
			},
		},
	},

	variants: {
		isMonospace: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						fontFamily: vars.typography.fontFamilyMono,
					},
				},
			},
			false: {
				'@layer': {
					[cssLayerComponent]: {
						fontFamily: vars.typography.fontFamily,
					},
				},
			},
		},
	},

	defaultVariants: {
		isMonospace: false,
	},
});

export type StyledCopyFieldInputProps = NonNullable<
	RecipeVariants<typeof input>
>;
