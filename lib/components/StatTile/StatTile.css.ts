import { globalLayer, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * One line box for each of the four lines, read off the type scale the line
 * is set in: the label at size `2`, the value at size `7`, the delta and the
 * caption at size `3`.
 */
const LABEL_LINE = vars.typography.size['2'].lineHeight;
const VALUE_LINE = vars.typography.size['7'].lineHeight;
const DETAIL_LINE = vars.typography.size['3'].lineHeight;

/**
 * The tile is a four-row grid: label, value, delta, caption. Each row is at
 * least one line of its own type, whether or not anything is placed in it, so
 * a tile with no delta or caption is the same size as one with both. That is
 * also what fixes the tile's minimum block size: it is the sum of the four
 * lines, the gaps and the padding, with nothing measured at run time.
 *
 * The rows are minimums, not fixed heights. A row grows when its own copy
 * wraps to a second line, or when the reader raises the line height, so text
 * is never clipped.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			// Spare block size, given by a parent that stretches the tile,
			// goes under the last line rather than between the lines.
			alignContent: 'start',
			borderColor: vars.color.border.default,
			borderRadius: vars.border.radius.medium,
			borderStyle: 'solid',
			borderWidth: vars.border.width['1'],
			boxSizing: 'border-box',
			display: 'grid',
			// A zero minimum, so the column can be narrower than the longest
			// word in it and that word wraps instead of widening the tile.
			gridTemplateColumns: 'minmax(0, 1fr)',
			gridTemplateRows: [LABEL_LINE, VALUE_LINE, DETAIL_LINE, DETAIL_LINE]
				.map((line) => `minmax(${line}, auto)`)
				.join(' '),
			// Without this a flex or grid parent could not shrink the tile
			// below its longest word.
			minInlineSize: 0,
			// A word too long for the tile (a German compound, a figure wider
			// than a narrow column) breaks inside it rather than spill out,
			// where a neighbour could cover it or a parent clip it. A word
			// that fits on a line of its own is never broken.
			overflowWrap: 'anywhere',
			padding: vars.space['4'],
			// The smallest step of the space scale, which is not zero.
			rowGap: vars.space['0'],
		},
	},
});

export const label = style({
	'@layer': {
		[cssLayerComponent]: { gridRow: 1 },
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
		},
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
 * when the text wraps, and keeps its size whatever the text does.
 */
export const trendIconSlot = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flex: 'none',
			height: DETAIL_LINE,
		},
	},
});

export const caption = style({
	'@layer': {
		[cssLayerComponent]: { gridRow: 4 },
	},
});
