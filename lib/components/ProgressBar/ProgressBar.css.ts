import { style } from '@vanilla-extract/css';

import { MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

export const container = style({
	height: vars.space['2'],
});

/** The fill sweeps to a new value, except for a reader who asked for less motion. */
export const bar = style({
	willChange: 'width',
	'@media': {
		[MOTION_OK]: {
			transition: `width ${vars.animation.duration.medium} ${vars.animation.easing.standard} 0s`,
		},
	},
});
