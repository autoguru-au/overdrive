import { style } from '@vanilla-extract/css';

import { focusRingColour } from './focusRing.css';

const width = '2px';

export const focusOutline = {
	outline: `solid ${width} ${focusRingColour}`,
	outlineOffset: width,
};

export const focusOutlineStyle = style({
	selectors: {
		'&:focus-visible, &[data-focus-visible], [data-focus-visible] &': {
			outline: `solid ${width} ${focusRingColour}`,
			outlineOffset: width,
		},
	},
});
