import { keyframes, style, styleVariants } from '@vanilla-extract/css';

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
 * The exit: the modal and its backdrop fade out before they unmount. The
 * unmount timer in `Modal.tsx` reads the same `medium` token.
 */
export const transition = style({
	transition: `opacity ${vars.animation.duration.medium} ${vars.animation.easing.standard}`,
});

/** Fades in from nothing to the element's own opacity. */
const fadeIn = keyframes({
	from: { opacity: 0 },
});

/** Fades in as it grows to size from just under it. */
const growIn = keyframes({
	from: { opacity: 0, transform: 'scale(0.95)' },
});

/**
 * The entrance plays once, when the dialog mounts. A keyframe needs no first
 * frame painted at the start style, so it plays however fast the open state
 * settles. It only fades for people who ask for less motion.
 */
export const entrance = style({
	animation: `${fadeIn} ${vars.animation.duration.medium} ${vars.animation.easing.decelerate}`,
	'@media': {
		[MOTION_OK]: {
			animationName: growIn,
		},
	},
});

/**
 * The backdrop fades in under the dialog. Opacity only: animating the blur
 * radius is costly.
 */
export const backdropEntrance = style({
	animation: `${fadeIn} ${vars.animation.duration.medium} ${vars.animation.easing.decelerate}`,
});

export const backdrop = styleVariants({
	invisible: {
		backdropFilter: 'none',
	},
	root: {
		backdropFilter: 'blur(5px)',
		bottom: 0,
		left: 0,
		opacity: 0.75,
		right: 0,
		top: 0,
		zIndex: 999,
	},
});
