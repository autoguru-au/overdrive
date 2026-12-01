import { createVar, globalLayer, keyframes, style } from '@vanilla-extract/css';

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
});

/** One line box of the text the placeholder sits in. */
const lineVar = createVar();

/**
 * One line of the surrounding text tall. The colour is inset by half the `2`
 * space token above and below, so stacked lines read as separate lines while
 * the stack stays exactly as tall as the text it stands for.
 */
export const textLine = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundClip: 'content-box',
			blockSize: lineVar,
			boxSizing: 'border-box',
			paddingBlock: `calc(${vars.space['2']} / 2)`,
			vars: {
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
