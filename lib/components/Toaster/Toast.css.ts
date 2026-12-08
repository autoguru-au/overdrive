import { keyframes, style } from '@vanilla-extract/css';

import { MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

export const root = style({
	justifyItems: 'center',
	left: '50vw',
	top: vars.space['3'],
	transform: 'translateX(-50%)',
	zIndex: 3000,
});

/**
 * A toast drops in from just above its place as it fades in, so it is seen to
 * arrive rather than appearing in one frame. Transform and opacity only, so
 * the toasts already showing don't move.
 */
const dropIn = keyframes({
	from: {
		opacity: 0,
		transform: `translateY(calc(${vars.space['2']} * -1))`,
	},
});

export const alert = style({
	pointerEvents: 'initial',
	'@media': {
		[MOTION_OK]: {
			animation: `${dropIn} ${vars.animation.duration.medium} ${vars.animation.easing.decelerate}`,
		},
	},
});
