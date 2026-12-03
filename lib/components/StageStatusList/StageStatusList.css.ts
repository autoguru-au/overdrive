import { globalLayer, keyframes, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** The label is set at this size, and the marker is centred on its first line. */
const LABEL_LINE = vars.typography.size['4'];

/**
 * Every status draws its marker at the `medium` icon size, so the marker
 * column rides on the same token.
 */
const MARKER_SIZE = vars.icon.size.medium;

/**
 * `ProgressSpinner` at its default size. It draws its arc on a circle nine
 * tenths of this box across, a tenth of the box thick; the track under the
 * arc follows the same two ratios.
 */
const SPINNER_SIZE = vars.space['4'];
const SPINNER_TRACK_SIZE = `calc(${SPINNER_SIZE} * 0.9)`;
const SPINNER_TRACK_WIDTH = `calc(${SPINNER_SIZE} * 0.1)`;

/** The space between two stages. The rail crosses it. */
const STAGE_GAP = vars.space['3'];

const RAIL_WIDTH = vars.border.width['2'];

/** One green for a finished stage's ring, its tick and the rail below it. */
const SUCCESS_INK = vars.color.success.backgroundStrong;

/** The rail stops short of the markers it joins. */
const RAIL_GAP = vars.space['1'];

/** How far the marker sits below the top of its stage. */
const MARKER_INSET = `calc((${LABEL_LINE.lineHeight} - ${MARKER_SIZE}) / 2)`;

/**
 * A grid item refuses to shrink below its content by default. `minmax(0, 1fr)`
 * takes that floor away, so a long word wraps inside the text column instead
 * of widening the row.
 */
const SHRINKABLE_COLUMN = 'minmax(0, 1fr)';

const TEXT_COLUMN = 2;

/**
 * The label and the detail both sit in the text column. Their `Text` sets
 * `breakWord`, so long words and unspaced scripts break rather than spill out
 * of the row.
 */
const textCell = {
	gridColumn: TEXT_COLUMN,
} as const;

export const list = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexDirection: 'column',
			gap: STAGE_GAP,
		},
	},
});

/**
 * The rail from one marker to the next. It hangs from the stage above, runs
 * under its marker and crosses the gap, however tall the stage is.
 */
const rail = {
	borderRadius: vars.border.radius.pill,
	content: '""',
	inlineSize: RAIL_WIDTH,
	insetBlockEnd: `calc((${STAGE_GAP} + ${MARKER_INSET} - ${RAIL_GAP}) * -1)`,
	insetBlockStart: `calc(${MARKER_INSET} + ${MARKER_SIZE} + ${RAIL_GAP})`,
	insetInlineStart: `calc((${MARKER_SIZE} - ${RAIL_WIDTH}) / 2)`,
	position: 'absolute',
} as const;

/**
 * One stage: a fixed marker column and a text column. The marker column never
 * changes width, so the label and the detail start at the same place in every
 * status. The stage is the containing block for its rail and for its visually
 * hidden status, which then scrolls with it inside a scrolling parent.
 *
 * The rail is two layers. The quiet one is always there. The one over it is
 * drawn once the stage is complete, and grows from the marker down, so the
 * list fills as the job moves on. The last stage has no rail.
 */
export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			'::after': {
				...rail,
				backgroundColor: SUCCESS_INK,
				transform: 'scaleY(0)',
				transformOrigin: 'center top',
			},
			'::before': {
				...rail,
				backgroundColor: vars.color.border.emphasis,
			},
			'@media': {
				[MOTION_OK]: {
					'::after': {
						transition: `transform ${vars.animation.duration.medium} ${vars.animation.easing.standard}`,
					},
				},
			},
			alignItems: 'start',
			columnGap: vars.space['3'],
			display: 'grid',
			gridTemplateColumns: `${MARKER_SIZE} ${SHRINKABLE_COLUMN}`,
			position: 'relative',
			rowGap: vars.space['1'],
			selectors: {
				'&:last-child::before, &:last-child::after': {
					display: 'none',
				},
				'&[data-status="complete"]::after': {
					transform: 'scaleY(1)',
				},
			},
		},
	},
});

/**
 * The one cell the four markers share. It is as tall as the label's first
 * line and as wide as the marker, whichever marker it holds, so a change of
 * status repaints the cell and moves nothing.
 */
export const markerBox = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			blockSize: LABEL_LINE.lineHeight,
			display: 'flex',
			inlineSize: MARKER_SIZE,
			justifyContent: 'center',
		},
	},
});

const markerEnter = keyframes({
	from: { opacity: 0, transform: 'scale(0.9)' },
});

/**
 * The marker: one disc, drawn four ways, in three weights. The stage under way
 * and a failed stage are solid, so they are read first: one holds the spinner
 * over its track, the other a cross. A finished stage is a tinted disc ringed
 * in green with a tick, and a stage still waiting is a hollow grey ring. Each
 * has its own shape as well as its own colour, and the status is in the text
 * too.
 *
 * The transparent outline is for forced colours, which drop the fills: there
 * it draws the disc's edge.
 */
export const marker = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				blockSize: MARKER_SIZE,
				borderRadius: vars.border.radius.pill,
				display: 'flex',
				flexShrink: 0,
				inlineSize: MARKER_SIZE,
				justifyContent: 'center',
				outline: `${RAIL_WIDTH} solid transparent`,
				outlineOffset: `calc(${RAIL_WIDTH} * -1)`,
			},
		},
	},

	variants: {
		status: {
			complete: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.success.backgroundSubtle,
						borderColor: SUCCESS_INK,
						borderStyle: 'solid',
						borderWidth: RAIL_WIDTH,
						color: SUCCESS_INK,
					},
				},
			},
			inProgress: {
				'@layer': {
					[cssLayerComponent]: {
						// The track the spinner's arc runs on. It gives the
						// marker a shape of its own when nothing is moving.
						'::before': {
							blockSize: SPINNER_TRACK_SIZE,
							borderColor: vars.color.foreground.reverse,
							borderRadius: vars.border.radius.pill,
							borderStyle: 'solid',
							borderWidth: SPINNER_TRACK_WIDTH,
							content: '""',
							inlineSize: SPINNER_TRACK_SIZE,
							inset: 0,
							margin: 'auto',
							opacity: 0.45,
							position: 'absolute',
						},
						backgroundColor: vars.color.background.reverse,
						position: 'relative',
					},
				},
			},
			waiting: {
				'@layer': {
					[cssLayerComponent]: {
						borderColor: vars.color.border.selected,
						borderStyle: 'solid',
						borderWidth: RAIL_WIDTH,
					},
				},
			},
			error: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.alert.backgroundStrong,
						color: vars.color.foreground.reverse,
					},
				},
			},
		},
		/** A marker that replaces another arrives; the first one drawn does not. */
		entering: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						'@media': {
							[MOTION_OK]: {
								animation: `${markerEnter} ${vars.animation.duration.medium} ${vars.animation.easing.decelerate}`,
							},
						},
					},
				},
			},
			false: {},
		},
	},
});

/**
 * The tick sits inside the finished stage's ring, so it is drawn smaller than
 * the icon box to stand clear of it all the way round.
 */
export const tick = style({
	'@layer': {
		[cssLayerComponent]: {
			transform: 'scale(0.75)',
		},
	},
});

export type StyledStageStatusMarkerProps = NonNullable<
	RecipeVariants<typeof marker>
>;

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
