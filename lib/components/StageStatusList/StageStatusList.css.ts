import { globalLayer, keyframes, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** The label is set at this size, and the icon is centred on its first line. */
const LABEL_LINE = vars.typography.size['4'];

/** The status glyph is drawn at the `medium` icon size, so its box rides on the same token. */
const ICON_SIZE = vars.icon.size.medium;

const SPIN_DURATION = '1s';

/**
 * A grid item refuses to shrink below its content by default. `minmax(0, 1fr)`
 * takes that floor away, so a long word wraps inside the text column instead
 * of widening the row.
 */
const SHRINKABLE_COLUMN = 'minmax(0, 1fr)';

const TEXT_COLUMN = 2;

/**
 * The label and the detail both sit in the text column, and long words and
 * unspaced scripts break rather than spill out of the row.
 */
const textCell = {
	gridColumn: TEXT_COLUMN,
	overflowWrap: 'anywhere',
} as const;

const spin = keyframes({
	to: { transform: 'rotate(360deg)' },
});

/**
 * One stage: a fixed icon column and a text column. The icon column never
 * changes width, so the label and the detail start at the same place in every
 * status. The stage is the containing block for its visually hidden status,
 * which then scrolls with it inside a scrolling parent.
 */
export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'start',
			columnGap: vars.space['3'],
			display: 'grid',
			gridTemplateColumns: `${ICON_SIZE} ${SHRINKABLE_COLUMN}`,
			position: 'relative',
		},
	},
});

/**
 * The one cell the four status icons share. It is as tall as the label's
 * first line and as wide as the icon, whichever icon it holds, so a change of
 * status repaints the cell and moves nothing. The colour is an extra: each
 * status has its own shape, and its name is in the text.
 */
export const iconBox = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				blockSize: LABEL_LINE.lineHeight,
				display: 'flex',
				inlineSize: ICON_SIZE,
				justifyContent: 'center',
			},
		},
	},

	variants: {
		status: {
			complete: {
				'@layer': {
					[cssLayerComponent]: { color: vars.color.success.text },
				},
			},
			inProgress: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.foreground.primary,
					},
				},
			},
			waiting: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.foreground.secondary,
					},
				},
			},
			error: {
				'@layer': {
					[cssLayerComponent]: { color: vars.color.alert.text },
				},
			},
		},
	},
});

export type StyledStageStatusIconProps = NonNullable<
	RecipeVariants<typeof iconBox>
>;

/**
 * The in-progress icon turns, by `transform` alone, and only for a reader who
 * has not asked for less motion. Without it the icon stands still: its shape
 * and the status text still say the stage is under way.
 */
export const spinning = style({
	'@layer': {
		[cssLayerComponent]: {
			'@media': {
				'(prefers-reduced-motion: no-preference)': {
					animationDuration: SPIN_DURATION,
					animationIterationCount: 'infinite',
					animationName: spin,
					animationTimingFunction: 'linear',
				},
			},
		},
	},
});

export const label = style({
	'@layer': {
		[cssLayerComponent]: textCell,
	},
});

/**
 * The detail line is reserved: it is one line tall even when it is empty, so
 * a detail that arrives with a change of status does not push the stages
 * below it down. `1lh` is one line of this element's own type, so the
 * reserved space still follows a reader's own text spacing.
 */
export const detail = style({
	'@layer': {
		[cssLayerComponent]: {
			...textCell,
			minBlockSize: '1lh',
		},
	},
});
