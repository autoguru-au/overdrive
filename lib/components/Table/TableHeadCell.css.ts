import { style, styleVariants } from '@vanilla-extract/css';

import { focusOutline } from '../../styles/focusOutline.css';
import { MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

export const sorterButton = style({
	userSelect: 'text',

	selectors: {
		'&:focus-visible': focusOutline,
	},
});

export const text = style({
	selectors: {
		[`${sorterButton}:hover &`]: {
			color: vars.color.foreground.primary,
		},
	},
});

const sorterRoot = style({
	transformOrigin: 'center',
	transitionDuration: vars.animation.duration.long,
	transitionProperty: 'opacity, color',
	willChange: 'transform, opacity',
	'@media': {
		[MOTION_OK]: { transitionProperty: 'transform, opacity, color' },
	},
});

export const sorter = {
	root: [
		sorterRoot,
		style({
			color: vars.color.foreground.primary,
			transitionTimingFunction: vars.animation.easing.standard,
		}),
	],
	...styleVariants({
		asc: {
			opacity: '1',
			transform: 'rotateX(0)',
		},
		desc: {
			opacity: '1',
			transform: 'rotateX(180deg)',
		},
		none: {
			opacity: '0.5',
			transform: 'rotateX(0)',

			selectors: {
				[`${sorterButton}:hover &`]: {
					opacity: '1',
				},
			},
		},
	}),
};

export const sticky = style({
	position: 'sticky',
	top: 0,
	zIndex: 1,
});
