import {
	createVar,
	globalLayer,
	globalStyle,
	keyframes,
	style,
} from '@vanilla-extract/css';

import { focusOutline } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/*
 * Staggered row-entrance animation — slide-up with fade.
 *
 * Opt in by passing `staggerIndex={i}` to a <TableRow>; that applies
 * the `rowEntering` class and sets the `--staggerIndex` CSS variable.
 * TableRow uses `display: contents` so we can't animate the row box
 * itself — the global selector targets the row's gridcell children.
 *
 * Hence `backwards` rather than `both`. `backwards` holds the `from` frame
 * through the stagger delay, so rows stay hidden until their turn, then retains
 * nothing — the cell falls back to its base style. `both` would retain the `to`
 * frame forever, and a retained frame is an animated value: the interpolation
 * stack normalises even `transform: none` to the identity transform list, so
 * every cell computes to `matrix(1, 0, 0, 1, 0, 0)` and becomes a stacking
 * context for the life of the page. The `to` frame matches the base style, so
 * nothing moves when the fill drops.
 */

export const staggerIndex = createVar();

const slideUp = keyframes({
	from: {
		opacity: 0,
		transform: 'translateY(12px)',
	},
	to: {
		opacity: 1,
		transform: 'translateY(0)',
	},
});

export const rowEntering = style({});

globalStyle(`${rowEntering} > [role="gridcell"]`, {
	animation: `${slideUp} ${vars.animation.duration.long} ${vars.animation.easing.decelerate} backwards`,
	animationDelay: `calc(${staggerIndex} * 50ms)`,

	'@media': {
		'(prefers-reduced-motion: reduce)': {
			animation: 'none',
		},
	},
});

/*
 * Intent accent.
 *
 * A row has no box of its own (the `<tr>` is display: contents) and may hold
 * only cells, so the `IntentStripe` is painted by a cell. A cell cannot know
 * its own column index without measuring, so every `TableCell` of an intent
 * row renders the stripe and only the row's first cell shows it.
 */
export const intentStripe = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				':not(:first-child) > &': {
					display: 'none',
				},
			},
		},
	},
});

export const expandButton = style({
	'@layer': {
		[cssLayerComponent]: {
			borderRadius: vars.border.radius.small,
			color: vars.color.foreground.primary,
			cursor: 'pointer',
			selectors: {
				'&:focus-visible': focusOutline,
			},
		},
	},
});

export const expandCaret = style({
	'@layer': {
		[cssLayerComponent]: {
			'@media': {
				[MOTION_OK]: {
					transition: `transform ${vars.animation.duration.medium} ${vars.animation.easing.standard}`,
				},
			},
			selectors: {
				[`${expandButton}[aria-expanded="true"] &`]: {
					transform: 'rotate(180deg)',
				},
			},
		},
	},
});

export const contentCell = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.background.emphasisLight,
			borderBottomColor: vars.color.border.default,
			gridColumn: '1 / -1',
		},
	},
});
