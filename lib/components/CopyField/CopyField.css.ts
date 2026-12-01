import { globalStyle, globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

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
 * The `TextInput` beside the copy button. It may shrink below the input's
 * intrinsic width, so the field fits a narrow container instead of
 * overflowing it.
 */
export const field = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				minInlineSize: 0,
			},
		},
	},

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
