import { globalLayer, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** One line of the delta's type: the height of the slot its arrow sits in. */
const DELTA_LINE = vars.typography.size['3'].lineHeight;

/** A parent whose every child is a tile: a row or a grid of figures. */
const AMONG_TILES_ONLY = ':not(:has(> :not([data-od-component="stat-tile"])))';

/**
 * The tile is a single column of four rows: label, value, delta, caption.
 * Only the lines that are passed take up room, so a tile with a label and a
 * value alone is a compact one, with no hollow under the figure.
 *
 * In a grid that holds nothing but tiles, the four rows become the grid's
 * own: every tile in a row of the grid shares them. A label that wraps in one
 * tile lowers the figure in all of them, so figures and the lines under them
 * stay on common lines across the row. Anywhere else (a flex row, a stack, a
 * grid with other things in it) the tile keeps its rows to itself.
 *
 * A line that is not passed leaves no empty row behind: the last line the
 * tile has takes the rows left over (see `value`, `delta` and `caption`).
 * An empty row would otherwise cost one of the grid's gaps.
 *
 * A line grows when its own copy wraps, or when the reader raises the line
 * height, so text is never clipped.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			'@supports': {
				'(grid-template-rows: subgrid)': {
					selectors: {
						[`${AMONG_TILES_ONLY} > &`]: {
							gridRow: 'span 4',
							gridTemplateRows: 'subgrid',
							// The grid's own gap belongs between tiles, not
							// between the lines of one.
							rowGap: 0,
						},
					},
				},
			},
			// Spare block size, given by a parent that stretches the tile,
			// goes under the last line rather than between the lines.
			alignContent: 'start',
			borderColor: vars.color.border.default,
			borderRadius: vars.border.radius.md,
			borderStyle: 'solid',
			borderWidth: vars.border.width['1'],
			boxSizing: 'border-box',
			display: 'grid',
			// A zero minimum, so the column can be narrower than the longest
			// word in it and that word wraps instead of widening the tile.
			gridTemplateColumns: 'minmax(0, 1fr)',
			// Without this a flex or grid parent could not shrink the tile
			// below its longest word.
			minInlineSize: 0,
			// A word too long for the tile (a German compound, a figure wider
			// than a narrow column) breaks inside it rather than spill out,
			// where a neighbour could cover it or a parent clip it. A word
			// that fits on a line of its own is never broken.
			overflowWrap: 'anywhere',
			paddingBlock: vars.space['3'],
			paddingInline: vars.space['4'],
		},
	},
});

/**
 * The label names the figure and sits tight above it. Where a neighbour's
 * longer label makes the shared row taller, this one stays seated on its
 * figure and the spare room goes above it.
 */
export const label = style({
	'@layer': {
		[cssLayerComponent]: { alignSelf: 'end', gridRow: 1 },
	},
});

/**
 * The value line: the value, then its unit, set as one run of text so that
 * whatever is passed as the value (text, marked-up text, a placeholder) sits
 * in the line the way text does.
 *
 * The value asks for tabular figures, which give every digit the same advance
 * so that a value updating in place keeps its width. A font draws them only
 * if it has them: the Averta files the base theme loads do not, so there the
 * digits stay proportional until the font carries the feature.
 */
export const value = style({
	'@layer': {
		[cssLayerComponent]: {
			fontVariantNumeric: 'tabular-nums',
			gridRow: 2,
		},
	},
});

/** With no delta and no caption, the value line takes their rows too. */
export const valueIsLastLine = style({
	'@layer': {
		[cssLayerComponent]: { gridRow: '2 / span 3' },
	},
});

/**
 * The unit follows the value on its baseline, after a space in the text
 * itself, so the two read and copy as two words. As an inline block it is one
 * piece: a line too narrow for both breaks before the unit, never inside it
 * and not inside the figure while the figure fits on a line of its own.
 */
export const unit = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'inline-block',
		},
	},
});

/**
 * The delta line: the trend arrow, then the text. They align to the start so
 * the arrow stays on the first line when the text wraps, and the text wraps
 * in its own column beside the arrow rather than under it.
 */
export const delta = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'start',
			columnGap: vars.space['1'],
			display: 'flex',
			gridRow: 3,
			marginBlockStart: vars.space['1'],
		},
	},
});

/** With no caption, the delta line takes its row too. */
export const deltaIsLastLine = style({
	'@layer': {
		[cssLayerComponent]: { gridRow: '3 / span 2' },
	},
});

/**
 * Everything passed as the delta's text stays one run of text in one column,
 * however it is marked up, and that column can be narrower than its longest
 * word.
 */
export const deltaText = style({
	'@layer': {
		[cssLayerComponent]: { minInlineSize: 0 },
	},
});

/**
 * The arrow sits in a slot one line of the delta's type tall and is centred
 * in it, the way `Alert` holds its icon. So the arrow stays on the first line
 * when the text wraps, and keeps its size whatever the text does. The slot is
 * pulled back by the blank edge inside the icon, so the arrow's ink starts on
 * the same edge as the label and the figure.
 */
export const trendIconSlot = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flex: 'none',
			height: DELTA_LINE,
			marginInlineStart: `calc(${vars.space['0']} * -1)`,
		},
	},
});

/** The level arrow points the way the text runs, so it turns round right to left. */
export const levelTrend = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				'&:dir(rtl)': { transform: 'scaleX(-1)' },
			},
		},
	},
});

/** The caption is the last and quietest line. */
export const caption = style({
	'@layer': {
		[cssLayerComponent]: {
			gridRow: 4,
			marginBlockStart: vars.space['1'],
		},
	},
});

/** With no delta, the caption moves up to sit under the figure. */
export const captionFollowsValue = style({
	'@layer': {
		[cssLayerComponent]: { gridRow: '3 / span 2' },
	},
});
