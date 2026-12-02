import { globalLayer, globalStyle, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The widest the copy and the actions run: a short, centred measure of about
 * 45 characters a line, built from the space scale. Centred copy any wider
 * reads as one flat line with nothing to hold it together.
 */
const MEASURE = {
	standard: `calc(${vars.space['12']} * 4)`,
	compact: `calc(${vars.space['11']} * 4)`,
} as const;

/**
 * The root is the centring box. It sets no block size of its own, so the
 * consumer's reserved size always wins: a `min-block-size` passed through
 * `className`, or the stretch a flex or grid parent gives it. `flexGrow` is
 * what makes it take the free space of a flex parent; a grid parent stretches
 * it by default.
 *
 * It sets no gap either. The parts are not evenly spaced: the heading sits
 * close under its icon and the description close under the heading, so the
 * three read as one statement, and the actions stand a step apart.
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
						paddingBlock: vars.space['8'],
						paddingInline: vars.space['6'],
					},
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: {
						paddingBlock: vars.space['6'],
						paddingInline: vars.space['4'],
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
 * The room between what leads the empty state and its heading, and between
 * the copy and the actions. The first is about two thirds of the second once
 * the heading's own leading is counted, which is what makes the icon and the
 * copy read as one statement.
 */
const LEAD_GAP = {
	standard: vars.space['4'],
	compact: vars.space['3'],
} as const;
const ACTIONS_GAP = {
	standard: vars.space['7'],
	compact: vars.space['5'],
} as const;

/**
 * The icon's tile: a soft disc that gives a line icon enough weight to lead
 * the empty state without competing with the heading. It is a circle, as
 * Overdrive's other glyph holders are, in every theme: a square in this grey
 * would read as a disabled button. The icon is half the tile, at both sizes.
 */
export const iconTile = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				backgroundColor: vars.color.background.emphasisInactive,
				borderRadius: vars.border.radius.pill,
				color: vars.color.foreground.secondary,
				display: 'flex',
				flexShrink: 0,
				justifyContent: 'center',
			},
		},
	},

	variants: {
		size: {
			standard: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['10'],
						inlineSize: vars.space['10'],
						marginBlockEnd: LEAD_GAP.standard,
					},
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['8'],
						inlineSize: vars.space['8'],
						marginBlockEnd: LEAD_GAP.compact,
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
 * The media slot is a fixed square per size, so an image that is still
 * loading, has failed or has arrived all occupy the same box: loading changes
 * paint, never layout. Whatever is larger than the box is cropped to it, so
 * media can never paint over the heading.
 */
const mediaBox = style({
	'@layer': {
		[cssLayerComponent]: {
			// The colour an illustration drawn in `currentColor` takes.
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
						marginBlockEnd: LEAD_GAP.standard,
					},
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['10'],
						inlineSize: vars.space['10'],
						marginBlockEnd: LEAD_GAP.compact,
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
 * its intrinsic size, and keeps its proportions. Anything else is centred at
 * its own size.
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

/** The heading and description, kept to the measure. */
export const body = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				display: 'flex',
				flexDirection: 'column',
				// A long unbroken word — a German compound, a URL — wraps
				// inside the box rather than widening it.
				overflowWrap: 'anywhere',
				// Where the language has no spaces, lines break between
				// phrases rather than inside a word.
				wordBreak: 'auto-phrase',
			},
		},
	},

	variants: {
		size: {
			standard: {
				'@layer': {
					[cssLayerComponent]: {
						gap: vars.space['2'],
						maxInlineSize: MEASURE.standard,
					},
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: {
						gap: vars.space['2'],
						maxInlineSize: MEASURE.compact,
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
 * The actions sit side by side at their own widths while the empty state has
 * room for them, which may be wider than the copy. When it has not, each
 * takes a row of its own and they share one width, never wider than the
 * measure, so a narrow screen shows a tidy stack of equal buttons rather
 * than a ragged wrap. No query is involved: the row is as wide as its
 * buttons until it runs out of room, and only a row that has wrapped has
 * room to grow into.
 */
const actionsRow = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexWrap: 'wrap',
			justifyContent: 'center',
			maxInlineSize: '100%',
		},
	},
});

export const actions = recipe({
	base: actionsRow,

	variants: {
		size: {
			standard: {
				'@layer': {
					[cssLayerComponent]: {
						gap: vars.space['3'],
						marginBlockStart: ACTIONS_GAP.standard,
					},
				},
			},
			compact: {
				'@layer': {
					[cssLayerComponent]: {
						gap: vars.space['2'],
						marginBlockStart: ACTIONS_GAP.compact,
					},
				},
			},
		},
	},

	defaultVariants: {
		size: 'standard',
	},
});

globalStyle(`${actionsRow} > *`, {
	'@layer': {
		[cssLayerComponent]: {
			flexGrow: 1,
			maxInlineSize: MEASURE.standard,
		},
	},
});
