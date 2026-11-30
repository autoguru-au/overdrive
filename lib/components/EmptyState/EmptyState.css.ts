import { globalLayer, globalStyle, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The root is the centring box. It sets no block size of its own, so the
 * consumer's reserved size always wins: a `min-block-size` passed through
 * `className`, or the stretch a flex or grid parent gives it. `flexGrow` is
 * what makes it take the free space of a flex parent; a grid parent stretches
 * it by default.
 */
export const root = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				boxSizing: 'border-box',
				display: 'flex',
				flexDirection: 'column',
				flexGrow: 1,
				justifyContent: 'center',
				// Without this a flex or grid parent could not shrink the root
				// below its longest word, and long copy would overflow.
				minInlineSize: 0,
				textAlign: 'center',
			},
		},
	},

	variants: {
		size: {
			standard: {
				'@layer': {
					[cssLayerComponent]: {
						gap: vars.space['6'],
						padding: vars.space['6'],
					},
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: {
						gap: vars.space['4'],
						padding: vars.space['4'],
					},
				},
			},
		},
	},

	defaultVariants: {
		size: 'standard',
	},
});

export type StyledEmptyStateProps = NonNullable<RecipeVariants<typeof root>>;

/**
 * The media slot is a fixed square per size, so an image that is still
 * loading, has failed or has arrived all occupy the same box: loading changes
 * paint, never layout. Whatever is larger than the box is cropped to it, so
 * media can never paint over the heading.
 */
const mediaBox = style({
	'@layer': {
		[cssLayerComponent]: {
			// The colour an icon drawn in `currentColor` takes.
			color: vars.color.foreground.secondary,
			display: 'grid',
			flexShrink: 0,
			// One cell, exactly the size of the box. An automatic track
			// would grow to fit a tall image and carry it past the box; a
			// track with a zero minimum cannot, and keeps what is larger
			// than the box centred in it.
			gridTemplateColumns: 'minmax(0, 1fr)',
			gridTemplateRows: 'minmax(0, 1fr)',
			overflow: 'hidden',
			placeItems: 'center',
		},
	},
});

export const media = recipe({
	base: mediaBox,

	variants: {
		size: {
			standard: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['12'],
						inlineSize: vars.space['12'],
					},
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['10'],
						inlineSize: vars.space['10'],
					},
				},
			},
		},
	},

	defaultVariants: {
		size: 'standard',
	},
});

/**
 * An image or SVG handed straight to the slot is fitted to the box, whatever
 * its intrinsic size, and keeps its proportions. Anything else — an `Icon`, a
 * wrapper — is centred at its own size.
 */
globalStyle(`${mediaBox} > img, ${mediaBox} > svg`, {
	'@layer': {
		[cssLayerComponent]: {
			blockSize: '100%',
			display: 'block',
			inlineSize: '100%',
			objectFit: 'contain',
		},
	},
});

/** The heading and description, kept to a readable measure. */
export const body = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				display: 'flex',
				flexDirection: 'column',
				maxInlineSize: vars.contentWidth.small,
				// A long unbroken word — a German compound, a URL — wraps
				// inside the box rather than widening it.
				overflowWrap: 'anywhere',
			},
		},
	},

	variants: {
		size: {
			standard: {
				'@layer': {
					[cssLayerComponent]: { gap: vars.space['2'] },
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: { gap: vars.space['1'] },
				},
			},
		},
	},

	defaultVariants: {
		size: 'standard',
	},
});
