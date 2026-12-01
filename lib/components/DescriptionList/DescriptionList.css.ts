import { createVar, globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import {
	LAYER_ORDER,
	cssLayerComponent,
	cssLayerReset,
} from '../../styles/layers.css';
import { common as textSelection } from '../../styles/typography.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/*
 * The list sets these on the `dl` and every item reads them. An item
 * therefore follows its list's layout and size through the cascade alone: no
 * props to repeat on each pair, no React context, and nothing that needs the
 * client — the markup a server renders is already laid out.
 */

/** How an item lays out its pair: a grid when stacked, a wrapping row inline. */
const itemDisplay = createVar();
/** The width a term and a value start from: the term width inline, their cell when stacked. */
const cellInlineSize = createVar();
/** The narrowest an item may get before the list drops a column. */
const itemMinWidth = createVar();
/** The fixed inline-size of the term column in the `inline` layout. */
const termWidth = createVar();
const termFontSize = createVar();
/** The term's line height from its own type step. */
const termOwnLineHeight = createVar();
/** The line height the term is drawn at — set by the layout. */
const termLineHeight = createVar();
const valueFontSize = createVar();
const valueLineHeight = createVar();

/** Between two columns of items. */
const COLUMN_GAP = vars.space['6'];
/** Between a term and its value when they sit side by side. */
const TERM_GAP = vars.space['4'];
/** Between a term and its value when the value sits beneath. */
const STACKED_GAP = vars.space['1'];

/**
 * The term column is a fixed width so that a value starts at the same place
 * whatever the term says, in any language. There is no width step on the
 * token ladders, so it is the sum of two space steps rather than a magic
 * number: steps 12 and 10 for `standard`, 12 and 7 for `small`.
 */
const TERM_WIDTH = {
	// 160px and 128px, from the Fleet Foundry plan (N8); DS-2026 sets no width.
	standard: `calc(${vars.space['12']} + ${vars.space['10']})`,
	small: `calc(${vars.space['12']} + ${vars.space['7']})`,
} as const;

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
							[cellInlineSize]: 'auto',
							[itemDisplay]: 'grid',
							[itemMinWidth]: termWidth,
							[termLineHeight]: termOwnLineHeight,
						},
					},
				},
			},
			inline: {
				'@layer': {
					[cssLayerComponent]: {
						vars: {
							[cellInlineSize]: termWidth,
							[itemDisplay]: 'flex',
							// Room for a value at least as wide as its term —
							// the same width below which a pair stacks.
							[itemMinWidth]: `calc(${termWidth} * 2 + ${TERM_GAP})`,
							// The term takes the value's line height, so a
							// one-line term and a one-line value sit level, to
							// within a pixel, without baseline alignment —
							// which would move the term when an empty value
							// fills in.
							[termLineHeight]: valueLineHeight,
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
							[termFontSize]: vars.typography.size['3'].fontSize,
							[termOwnLineHeight]:
								vars.typography.size['3'].lineHeight,
							[termWidth]: TERM_WIDTH.standard,
							[valueFontSize]: vars.typography.size['4'].fontSize,
							[valueLineHeight]:
								vars.typography.size['4'].lineHeight,
						},
					},
				},
			},
			small: {
				'@layer': {
					[cssLayerComponent]: {
						rowGap: vars.space['3'],
						vars: {
							[termFontSize]: vars.typography.size['2'].fontSize,
							[termOwnLineHeight]:
								vars.typography.size['2'].lineHeight,
							[termWidth]: TERM_WIDTH.small,
							[valueFontSize]: vars.typography.size['3'].fontSize,
							[valueLineHeight]:
								vars.typography.size['3'].lineHeight,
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
 * has a fixed width and the value starts as wide and takes what is left, so
 * the two sit side by side while the item has room for both and the value
 * drops beneath its term when it does not. Neither starting width follows
 * its content, so which of the two an item shows depends on its width alone,
 * never on its copy — and a list that takes its width from its content is
 * exactly wide enough for both.
 *
 * `align-content` keeps the value directly under its term when a taller
 * neighbour in the same row stretches the item. The `flex-start` keyword is
 * the one that both a grid and a flex container take.
 */
export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			alignContent: 'flex-start',
			alignItems: 'flex-start',
			columnGap: TERM_GAP,
			display: itemDisplay,
			flexWrap: 'wrap',
			gridTemplateColumns: 'minmax(0, 1fr)',
			rowGap: STACKED_GAP,
		},
	},
});

/**
 * `overflow-wrap: break-word` lets a word longer than its cell — a German
 * compound, a URL, an identifier — break inside the cell instead of pushing
 * its neighbour or overflowing the list. Words that fit are never broken.
 *
 * Both cells take the selection colours `Text` uses, so a selection across
 * plain values and `Text` values reads as one.
 *
 * In the inline layout the starting width is an `inline-size`, not a
 * `flex-basis`, because every browser counts it when a parent sizes the list
 * to its content. `min-inline-size: 0` lets a cell narrow with a container
 * narrower than that, even around a word that long.
 */
export const term = style([
	textSelection,
	{
		'@layer': {
			[cssLayerComponent]: {
				color: vars.color.foreground.secondary,
				fontSize: termFontSize,
				fontWeight: vars.typography.fontWeight.normal,
				inlineSize: cellInlineSize,
				lineHeight: termLineHeight,
				margin: 0,
				minInlineSize: 0,
				overflowWrap: 'break-word',
			},
		},
	},
]);

/**
 * The value always holds at least one line box at the list's size, so a
 * one-line value that arrives late lands in the space already kept for it.
 */
export const details = style([
	textSelection,
	{
		'@layer': {
			[cssLayerComponent]: {
				color: vars.color.foreground.primary,
				// Inline, the value takes the room the term leaves.
				flexGrow: 1,
				fontSize: valueFontSize,
				fontWeight: vars.typography.fontWeight.normal,
				inlineSize: cellInlineSize,
				lineHeight: valueLineHeight,
				margin: 0,
				minBlockSize: valueLineHeight,
				minInlineSize: 0,
				overflowWrap: 'break-word',
			},
		},
	},
]);
