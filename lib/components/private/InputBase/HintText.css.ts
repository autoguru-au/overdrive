import { style } from '@vanilla-extract/css';

import { overdriveTokens as vars } from '../../../themes/theme.css';

export const hintText = style({
	transition: `color ${vars.animation.duration.medium} ${vars.animation.easing.decelerate} 0s`,
});
