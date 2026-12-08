import { style, styleVariants } from '@vanilla-extract/css';

import { MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

export const root = style({
	bottom: 0,
	left: 0,
	right: 0,
	top: 0,
	zIndex: 1000,
});

/**
 * The dialog and backdrop fade over `animation.duration.long`. `Modal` keeps a
 * closing dialog on screen for `CLOSE_DURATION_MS`, the same value: keep the
 * two in step.
 */
const fade = `opacity ${vars.animation.duration.long} ${vars.animation.easing.standard}`;

export const transition = style({
	transition: fade,
	'@media': {
		[MOTION_OK]: {
			transition: `transform ${vars.animation.duration.medium} ${vars.animation.easing.standard}, ${fade}`,
		},
	},
});

/**
 * A dialog that is opening grows from just below its size as it fades in.
 * Movement only for a reader who has not asked for less of it; they get the
 * fade alone.
 */
export const entry = style({
	'@media': {
		[MOTION_OK]: {
			transform: 'scale(.95)',
		},
	},
});

export const backdrop = styleVariants({
	invisible: {
		backdropFilter: 'none',
	},
	/**
	 * The backdrop fades in with the dialog from clear, rather than appearing
	 * at full strength in one frame. Its opacity lives here, not in a style
	 * prop, because a style prop's layer loses to this unlayered style.
	 */
	opening: {
		opacity: 0,
	},
	root: {
		backdropFilter: 'blur(5px)',
		bottom: 0,
		left: 0,
		right: 0,
		top: 0,
		zIndex: 999,
	},
	shown: {
		opacity: 0.75,
	},
});
