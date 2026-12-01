import { createVar, globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import {
	LAYER_ORDER,
	cssLayerComponent,
	cssLayerReset,
} from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/*
 * The list sets these on the `dl` and every item reads them. An item
 * therefore follows its list's layout through the cascade alone, with no
 * props to repeat on each pair. Its type size comes from the list through
 * `DescriptionListContext`.
 */

/** How an item lays out its pair: a grid when stacked, a wrapping row inline. */
const itemDisplay = createVar();
/** The width a term starts from: the term width inline, its cell when stacked. */
const termInlineSize = createVar();
/** The width a value starts from: its narrowest inline, its cell when stacked. */
const valueInlineSize = createVar();
/** The narrowest an item may get before the list drops a column. */
const itemMinWidth = createVar();
/** The width of the term column, which follows the list's size. */
const termWidth = createVar();
/** The narrowest a value gets, which follows the list's size. */
const valueMinWidth = createVar();
/** Between a term and its value when the value sits beneath. */
const stackedGap = createVar();

/** Between two columns of items. */
const COLUMN_GAP = vars.space['6'];
/** Between a term and its value when they sit side by side. */
const TERM_GAP = vars.space['4'];

/**
 * The term column is a fixed width so that a value starts at the same place
 * whatever the term says, in any language.
 *
 * The theme has no width scale, so each width is a sum of space steps: 128
 * pixels at `standard` and 112 at `small` in the base theme. That is wide
 * enough for an everyday term of two or three words ("Next service due") to
 * stay on one line at the list's type size. A longer term wraps inside the
 * column.
 */
const TERM_WIDTH = {
	standard: `calc(${vars.space['12']} + ${vars.space['7']})`,
	small: `calc(${vars.space['12']} + ${vars.space['4']})`,
};

/**
 * The narrowest a value gets: 192 pixels at `standard` and 160 at `small` in
 * the base theme. A date, a name or a 17-character vehicle identifier fits
 * that on one line at the list's type size.
 *
 * It is the floor of a column of stacked items, so the list drops a column
 * before it would break one of those. It is also the room a value needs
 * beside its term, so an inline pair on a narrow phone puts the value beneath
 * instead.
 */
const VALUE_MIN_WIDTH = {
	standard: `calc(${vars.space['12']} * 2)`,
	small: `calc(${vars.space['12']} + ${vars.space['10']})`,
};

/**
 * At most `count` equal columns, fewer when the container cannot give each
 * one `itemMinWidth` — by the container's own width, with no media or
 * container query.
 *
 * The track minimum is the larger of that floor and 1/(`count` + 1) of the
 * container. `count` + 1 tracks of that size, plus their gaps, are always
 * wider than the container, so `auto-fill` never fits more than `count`.
 * Where that share decides, `count` tracks leave room to spare, so the cap
 * does not rest on an exact fit that a browser's rounding could miss. Where
 * the floor decides, a column drops exactly when the floor no longer fits.
 * `min(100%, …)` keeps a single track from overflowing a container narrower
 * than the floor.
 */
const columnTracks = (count: 2 | 3) =>
	`repeat(auto-fill, minmax(min(100%, max(${itemMinWidth}, 100% / ${count + 1})), 1fr))`;

export const root = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				// Rows keep their own height when a parent stretches the
				// list, instead of spreading apart.
				alignContent: 'start',
				columnGap: COLUMN_GAP,
				display: 'grid',
			},
			// The browser's own `dl` margin goes in the reset layer, so a
			// spacing utility passed through `className` still applies.
			[cssLayerReset]: {
				margin: 0,
				padding: 0,
			},
		},
	},

	variants: {
		layout: {
			stacked: {
				'@layer': {
					[cssLayerComponent]: {
						vars: {
							[itemDisplay]: 'grid',
							[itemMinWidth]: valueMinWidth,
							[termInlineSize]: 'auto',
							[valueInlineSize]: 'auto',
						},
					},
				},
			},
			inline: {
				'@layer': {
					[cssLayerComponent]: {
						vars: {
							[itemDisplay]: 'flex',
							// Room for the term and the narrowest value: the
							// same width below which a pair stacks.
							[itemMinWidth]: `calc(${termWidth} + ${TERM_GAP} + ${valueMinWidth})`,
							[termInlineSize]: termWidth,
							[valueInlineSize]: valueMinWidth,
						},
					},
				},
			},
		},

		columns: {
			1: {
				'@layer': {
					[cssLayerComponent]: {
						gridTemplateColumns: 'minmax(0, 1fr)',
					},
				},
			},
			2: {
				'@layer': {
					[cssLayerComponent]: {
						gridTemplateColumns: columnTracks(2),
					},
				},
			},
			3: {
				'@layer': {
					[cssLayerComponent]: {
						gridTemplateColumns: columnTracks(3),
					},
				},
			},
		},

		size: {
			standard: {
				'@layer': {
					[cssLayerComponent]: {
						rowGap: vars.space['4'],
						vars: {
							[stackedGap]: vars.space['1'],
							[termWidth]: TERM_WIDTH.standard,
							[valueMinWidth]: VALUE_MIN_WIDTH.standard,
						},
					},
				},
			},
			small: {
				'@layer': {
					[cssLayerComponent]: {
						rowGap: vars.space['3'],
						vars: {
							// tighter, so a pair holds together as firmly
							// as it does at `standard`
							[stackedGap]: vars.space['0'],
							[termWidth]: TERM_WIDTH.small,
							[valueMinWidth]: VALUE_MIN_WIDTH.small,
						},
					},
				},
			},
		},
	},

	defaultVariants: {
		layout: 'stacked',
		columns: 1,
		size: 'standard',
	},
});

export type DescriptionListVariants = NonNullable<RecipeVariants<typeof root>>;

/**
 * The `div` that groups one term with its value.
 *
 * Stacked, it is a one-column grid. Inline, it is a wrapping row: the term
 * has a fixed width and the value starts at its narrowest and takes what is left, so
 * the two sit side by side while the item has room for both and the value
 * drops beneath its term when it does not. Neither starting width follows
 * its content, so which of the two an item shows depends on its width alone,
 * never on its copy — and a list that takes its width from its content is
 * exactly wide enough for both.
 *
 * `align-content` keeps the value directly under its term when a taller
 * neighbour in the same row stretches the item. The `flex-start` keyword is
 * the one that both a grid and a flex container take.
 *
 * Side by side, a term and its value share a baseline. The term is set a
 * size smaller than the value, so lining up their top edges would leave the
 * two lines of text at different heights.
 */
export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			alignContent: 'flex-start',
			alignItems: 'baseline',
			columnGap: TERM_GAP,
			display: itemDisplay,
			flexWrap: 'wrap',
			gridTemplateColumns: 'minmax(0, 1fr)',
			rowGap: stackedGap,
		},
	},
});

/**
 * `overflow-wrap: break-word` lets a word longer than its cell — a German
 * compound, a URL, an identifier — break inside the cell instead of pushing
 * its neighbour or overflowing the list. Words that fit are never broken.
 *
 * Type size, weight, colour and selection colours come from `typography()`
 * in `DescriptionListItem`, the same utility `Text` uses.
 *
 * In the inline layout the starting width is an `inline-size`, not a
 * `flex-basis`, because every browser counts it when a parent sizes the list
 * to its content. `min-inline-size: 0` lets a cell narrow with a container
 * narrower than that, even around a word that long.
 *
 * `hyphens: auto` breaks a long term at a syllable, with a hyphen, where the
 * browser has a dictionary for the language of the page. Where it has none,
 * the word still breaks, at the end of the line.
 */
export const term = style({
	'@layer': {
		[cssLayerComponent]: {
			// A term whose value has dropped beneath it has its row to
			// itself, and takes all of it. Beside its value it stays the
			// width of the term column: the value's share of any spare room
			// is ten thousand times the term's, which leaves the term less
			// than a tenth of a pixel.
			flexGrow: 1,
			// a hyphen leaves at least four letters before it and five
			// after, so no line holds a stub of a word
			hyphenateLimitChars: 'auto 4 5',
			hyphens: 'auto',
			inlineSize: termInlineSize,
			margin: 0,
			minInlineSize: 0,
			overflowWrap: 'break-word',
			// a term that wraps never leaves one character on a line of its
			// own
			textWrap: 'pretty',
			// Japanese breaks between phrases, not inside a word, where the
			// browser can tell them apart. The property's type does not
			// list the value yet.
			wordBreak: 'auto-phrase' as 'normal',
		},
	},
});

/**
 * The value always holds at least one line box of its own type (`1lh`), so
 * a one-line value that arrives late lands in the space already kept for it.
 *
 * A value with no text in it has no baseline for its term to line up with:
 * one that is still empty, or one that holds only a `LoadingBox` or an image.
 * So every value starts with a line of its own type that holds a zero-width
 * space and takes up no room. That line is the value's first baseline, and
 * the same one a line of text there would have, so the term is already where
 * it will be once the value arrives.
 */
export const details = style({
	'@layer': {
		[cssLayerComponent]: {
			// Inline, the value takes the room the term leaves.
			flexGrow: 10_000,
			inlineSize: valueInlineSize,
			margin: 0,
			minBlockSize: '1lh',
			minInlineSize: 0,
			overflowWrap: 'break-word',

			'::before': {
				blockSize: 0,
				content: String.raw`"\200B"`,
				display: 'block',
			},
		},
	},
});
