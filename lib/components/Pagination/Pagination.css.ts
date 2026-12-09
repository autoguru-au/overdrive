import { style } from '@vanilla-extract/css';

import { overdriveTokens as vars } from '../../themes/theme.css';

const paginationBubbleSize = '36px';

export const disabled = style({
	color: vars.colours.background.neutral,
});

export const selectedItem = style({
	transition: 'none',
});

export const activeItem = style({
	cursor: 'pointer',
	height: paginationBubbleSize,
	lineHeight: `calc(${paginationBubbleSize} - 3px)`,
	transition: `background-color ${vars.animation.duration.medium} ${vars.animation.easing.decelerate} 0s, box-shadow ${vars.animation.duration.medium} ${vars.animation.easing.decelerate} 0s`,
	width: paginationBubbleSize,

	selectors: {
		[`&:not(${selectedItem}):hover`]: {
			backgroundColor: vars.color.background.default,
			boxShadow: `inset 0 0 0 1px ${vars.colours.intent.primary.background.strong}, ${vars.elevation['1']}`,
		},
		[`&:not(${selectedItem}):active`]: {
			backgroundColor: vars.color.background.default,
			boxShadow: `inset 0 0 0 1px ${vars.colours.intent.primary.background.strong}, ${vars.elevation['1']}`,
		},
	},
});
