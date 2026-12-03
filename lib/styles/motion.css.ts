import { keyframes } from '@vanilla-extract/css';

/**
 * Media condition for movement. Put transforms, size changes and keyframe
 * animations under it, so people who ask their system for less motion get
 * none of it.
 */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * Something that replaces something else arrives: it fades in as it grows to
 * size. Apply it only after a change, never to what is first drawn. Transform
 * and opacity only, so nothing around it moves. Pair with
 * `animation.duration.medium` and `animation.easing.decelerate`, under
 * `MOTION_OK`.
 */
export const arrive = keyframes({
	from: { opacity: 0, transform: 'scale(0.6)' },
});

/**
 * Something that replaces something else in the same place fades in. Apply it
 * only after a change, never to what is first drawn. Pair with
 * `animation.duration.short` and `animation.easing.decelerate`, under
 * `MOTION_OK`.
 */
export const fadeIn = keyframes({
	from: { opacity: 0 },
});
