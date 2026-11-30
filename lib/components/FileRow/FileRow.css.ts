import { globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The file-type glyph is drawn at the `large` icon size, so its box rides on
 * the same token and cannot drift from the glyph inside it.
 */
const ICON_BOX_SIZE = vars.icon.size.large;

/**
 * Room for two `small` icon-only buttons side by side — a retry beside a
 * remove — and the gap between them. The slot holds this width whether it
 * carries two buttons, one or none, which is what keeps the name and the
 * progress bar from moving when an action appears or goes.
 */
const ACTION_SLOT_INLINE_SIZE = vars.space['11'];

/** The slot's height is fixed too, so a control taller than it spills over rather than stretching the row. */
const ACTION_SLOT_BLOCK_SIZE = vars.space['8'];

const NAME_LINE = vars.typography.size['4'];
const STATUS_LINE = vars.typography.size['3'];

/**
 * A grid or flex item refuses to shrink below its content by default, and a
 * line that never wraps is as wide as its text. `minmax(0, 1fr)` takes that
 * floor away, so a long file name truncates inside the column instead of
 * widening it.
 */
const SHRINKABLE_COLUMN = 'minmax(0, 1fr)';

/** One line, cut with an ellipsis. The full text stays in the DOM. */
const singleLine = {
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap',
} as const;

/**
 * A line of the body is one line box tall — `1lh` of the type size set here —
 * and clips, whatever it is given. So content that brings a second line or a
 * larger type size cannot make the row taller. The measure is a line rather
 * than a length, and it is taken from the same font size and line height as
 * the text inside, so it still follows a reader's own text spacing.
 */
const oneLineTall = ({ fontSize, lineHeight }: typeof NAME_LINE) =>
	({
		blockSize: '1lh',
		fontSize,
		lineHeight,
		overflow: 'hidden',
	}) as const;

/**
 * Every column has a block size that does not depend on what it holds: the
 * icon box and the action slot are fixed, and the body is two lines that are
 * each exactly one line tall. So the row is the same height in every status.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			backgroundColor: vars.color.background.default,
			borderColor: vars.color.border.default,
			borderRadius: vars.border.radius.md,
			borderStyle: 'solid',
			borderWidth: vars.border.width['1'],
			columnGap: vars.space['3'],
			display: 'grid',
			gridTemplateColumns: `${ICON_BOX_SIZE} ${SHRINKABLE_COLUMN} ${ACTION_SLOT_INLINE_SIZE}`,
			paddingBlock: vars.space['3'],
			paddingInline: vars.space['4'],
		},
	},
});

export const iconBox = style({
	'@layer': {
		[cssLayerComponent]: {
			blockSize: ICON_BOX_SIZE,
			color: vars.color.foreground.secondary,
			inlineSize: ICON_BOX_SIZE,
		},
	},
});

export const body = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'grid',
			gridTemplateColumns: SHRINKABLE_COLUMN,
		},
	},
});

export const nameLine = style({
	'@layer': {
		[cssLayerComponent]: {
			...oneLineTall(NAME_LINE),
			alignItems: 'baseline',
			columnGap: vars.space['2'],
			display: 'flex',
		},
	},
});

/** The name takes the room the line has left and gives it up first. */
export const name = style({
	'@layer': {
		[cssLayerComponent]: {
			...singleLine,
			flexGrow: 1,
			flexShrink: 1,
			minInlineSize: 0,
		},
	},
});

/**
 * The size and type sit at the end of the line. They are capped at half of it
 * so a long translation cannot squeeze the file name out altogether, and they
 * use tabular figures so the sizes line up down a list.
 */
export const meta = style({
	'@layer': {
		[cssLayerComponent]: {
			...singleLine,
			flexShrink: 0,
			fontVariantNumeric: 'tabular-nums',
			maxInlineSize: '50%',
		},
	},
});

/**
 * One cell, three occupants. The progress bar, the status text and the
 * announced outcome are all placed in the same grid area and only one of them
 * shows at a time, so swapping them moves nothing. The cell is one status line
 * tall even when it is empty.
 */
export const statusCell = style({
	'@layer': {
		[cssLayerComponent]: {
			...oneLineTall(STATUS_LINE),
			alignItems: 'center',
			display: 'grid',
			gridTemplateColumns: SHRINKABLE_COLUMN,
		},
	},
});

const sharedCell = {
	gridColumn: 1,
	gridRow: 1,
} as const;

export const statusText = style({
	'@layer': {
		[cssLayerComponent]: {
			...sharedCell,
			...singleLine,
		},
	},
});

/**
 * The progress bar stays mounted and is hidden with `visibility`, which also
 * takes it out of the accessibility tree — a finished file has no progress to
 * report. A shown bar sets nothing, so it still follows an ancestor that hides
 * the row.
 *
 * Forced colours repaint every background with the page colour, which would
 * erase a bar drawn from two backgrounds, so the bar keeps its own colours
 * there. The property does nothing outside that mode.
 */
export const progress = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				...sharedCell,
				forcedColorAdjust: 'none',
			},
		},
	},

	variants: {
		visible: {
			true: {},
			false: {
				'@layer': {
					[cssLayerComponent]: { visibility: 'hidden' },
				},
			},
		},
	},
});

export type StyledFileRowProgressProps = NonNullable<
	RecipeVariants<typeof progress>
>;

export const actions = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			blockSize: ACTION_SLOT_BLOCK_SIZE,
			columnGap: vars.space['1'],
			display: 'flex',
			inlineSize: ACTION_SLOT_INLINE_SIZE,
			justifyContent: 'flex-end',
		},
	},
});
