import {
	createVar,
	globalLayer,
	keyframes,
	style,
	styleVariants,
} from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

export const root = style({
	minHeight: vars.typography.size['3'].fontSize,
});

const blinker = keyframes({
	'0%': {
		opacity: 0.4,
	},

	'100%': {
		opacity: 0.4,
	},

	'50%': {
		opacity: 1,
	},
});

export const blinking = style({
	animationDuration: '1.5s',
	animationIterationCount: 'infinite',
	animationName: blinker,
	animationTimingFunction: vars.animation.easing.standard,
	// People who ask their system for less motion get a still bar at full
	// strength: the blink never ends on its own
	'@media': {
		'(prefers-reduced-motion: reduce)': {
			animationName: 'none',
		},
	},
});

/**
 * The last of several stacked lines ends short, the way a paragraph does, so
 * the stack reads as text and not as a striped block. Two thirds of the
 * stack's width: a share of the parent, which no token names.
 */
export const lastLine = style({
	'@layer': {
		[cssLayerComponent]: {
			inlineSize: 'calc(100% * 2 / 3)',
		},
	},
});

/** One line box of the text the placeholder sits in. */
const lineVar = createVar();

/** How far the colour of a text line is inset above and below. */
const insetVar = createVar();

/**
 * One line of the surrounding text tall. The colour is inset by the `1` space
 * token above and below, so stacked lines read as separate lines while the
 * stack stays exactly as tall as the text it stands for. The inset follows the
 * text at both ends of the scale, so the bar stays near the height of the
 * letters. In large text it grows to keep the bar at 0.875em, its share in
 * body text, where a fixed inset would leave a slab. In the smallest text it
 * gives way so the bar is never thinner than 0.8em, where it would leave a
 * hairline. The unlayered `minHeight` lifts `root`'s floor, which would
 * otherwise make a line in small text taller than the text.
 */
export const textLine = style({
	minHeight: 0,
	'@layer': {
		[cssLayerComponent]: {
			backgroundClip: 'content-box',
			blockSize: lineVar,
			boxSizing: 'border-box',
			paddingBlock: insetVar,
			vars: {
				[insetVar]: `min(max(${vars.space['1']}, calc((${lineVar} - 0.875em) / 2)), calc((${lineVar} - 0.8em) / 2))`,
				[lineVar]: vars.typography.size['4'].lineHeight,
			},
			verticalAlign: 'top',
			'@supports': {
				'(block-size: 1lh)': {
					vars: {
						[lineVar]: '1lh',
					},
				},
			},
		},
	},
});

/**
 * Rounds a text line. Its colour is clipped to the padded content box, where a
 * border radius is cut down by the padding and paints square. So the radius
 * goes on a clip of the bar itself. A theme that sets the radius to none
 * leaves the clip off and the bar square.
 */
export const textLineRadius = styleVariants(vars.border.radius, (radius) => ({
	'@layer': {
		[cssLayerComponent]: {
			clipPath: `inset(${insetVar} 0 round ${radius})`,
		},
	},
}));
