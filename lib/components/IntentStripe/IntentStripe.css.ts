import { style } from '@vanilla-extract/css';

import { overdriveTokens as vars } from '../../themes/theme.css';

export const intentBox = style({
	insetInlineStart: 0,
	top: 0,
	width: vars.space['1'],
});
