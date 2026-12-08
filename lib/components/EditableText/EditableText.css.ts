import { globalLayer, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			boxShadow: `inset 0 -1px 0 0 ${vars.color.foreground.tertiary}`,
			transitionDelay: '0s',
			transitionDuration: vars.animation.duration.medium,
			transitionProperty: 'box-shadow',
			transitionTimingFunction: vars.animation.easing.decelerate,
		},
	},
});

export const input = style({
	'@layer': {
		[cssLayerComponent]: {
			width: 'var(--width)',

			'@supports': {
				'(field-sizing: content)': {
					fieldSizing: 'content',
					width: 'unset',
				},
			},
			selectors: {
				'&[type="date"]': {
					width: '125px', // Firefox native date picker is wider
				},
			},
		},
	},
});

export const text = style({
	'@layer': {
		[cssLayerComponent]: {
			cursor: 'pointer',
		},
	},
});

export const textHidden = style({
	'@layer': {
		[cssLayerComponent]: {
			position: 'absolute',
			visibility: 'hidden',
		},
	},
});
