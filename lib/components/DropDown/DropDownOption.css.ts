import { style } from '@vanilla-extract/css';

import { overdriveTokens as vars } from '../../themes/theme.css';

export const root = style({
	cursor: 'pointer',
	transition: `background-color ${vars.animation.duration.medium} ${vars.animation.easing.decelerate} 0s`,

	':hover': {
		backgroundColor: vars.colours.background.light,
	},
});
export const disabled = style({
	cursor: 'not-allowed',
	opacity: '0.3',
});
export const action = style({
	opacity: 0,
	pointerEvents: 'none',
	transition: `opacity ${vars.animation.duration.long} ${vars.animation.easing.standard} ${vars.animation.duration.quick}`,
	willChange: 'transform',
	selectors: {
		[`${root}:hover &`]: {
			opacity: '1',
			pointerEvents: 'initial',
		},
	},
});
