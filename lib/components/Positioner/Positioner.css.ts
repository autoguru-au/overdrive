import { style } from '@vanilla-extract/css';

import { fadeIn, MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

export const root = style({
	left: 0,
	top: 0,
	transform: 'translateZ(0)',
	willChange: 'transform',
	zIndex: 1050,
});

/**
 * Each time it opens after the first paint, what it holds fades in on its trigger rather than
 * appearing in one frame. Opacity only: its place is Popper's transform, and
 * nothing around it moves. None for a reader who has asked for less motion.
 */
export const arriving = style({
	'@media': {
		[MOTION_OK]: {
			animation: `${fadeIn} ${vars.animation.duration.short} ${vars.animation.easing.decelerate}`,
		},
	},
});
