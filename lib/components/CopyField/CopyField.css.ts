import { globalStyle, globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** The input and its copy button, side by side. */
export const control = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			gap: vars.space['2'],
		},
	},
});

/**
 * A `TextInput` draws its border outside its height, and a `Button` inside.
 * Here the button is a square of the input's outer height, so the pair lines
 * up top and bottom.
 */
const INPUT_OUTER_SIZE = `calc(${vars.space['9']} + 2 * ${vars.border.width['1']})`;

globalStyle(`${control} button`, {
	'@layer': {
		[cssLayerComponent]: {
			height: INPUT_OUTER_SIZE,
			width: INPUT_OUTER_SIZE,
		},
	},
});

/**
 * Sets the value in the theme's monospace family. `TextInput` takes no class
 * name for its `input`, so the family is set on the input inside the field.
 */
const monospace = style({});

globalStyle(`${monospace} input`, {
	'@layer': {
		[cssLayerComponent]: {
			fontFamily: vars.typography.fontFamilyMono,
		},
	},
});

/**
 * A value too long for the field ends in an ellipsis, which says there is more
 * of it than is shown. The browser drops the ellipsis while the input is
 * focused, so the whole value can still be scrolled through.
 */
const base = style({});

globalStyle(`${base} input`, {
	'@layer': {
		[cssLayerComponent]: {
			textOverflow: 'ellipsis',
		},
	},
});

/**
 * The `TextInput` beside the copy button. It is tinted, which sets a
 * read-only value apart from a field that can be typed in. It may shrink below
 * the input's intrinsic width, so the field fits a narrow container instead of
 * overflowing it.
 */
export const field = recipe({
	base: [
		base,
		{
			'@layer': {
				[cssLayerComponent]: {
					// The tint of a value that is there to be read, not typed
					// over. `TextInput` draws no background of its own, so
					// this shows through it, inside its rounded border.
					backgroundColor: vars.color.background.emphasisInactive,
					borderRadius: vars.border.radius.md,
					minInlineSize: 0,
				},
			},
		},
	],

	variants: {
		isMonospace: {
			true: [monospace],
			false: {},
		},
	},

	defaultVariants: {
		isMonospace: false,
	},
});

export type StyledCopyFieldInputProps = NonNullable<
	RecipeVariants<typeof field>
>;
