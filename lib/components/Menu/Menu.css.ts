import { globalLayer, style } from '@vanilla-extract/css';

import { focusRingColour } from '../../styles/focusRing.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { sprinkles } from '../../styles/sprinkles.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

export const list = style([
	sprinkles({ display: 'flex', flexDirection: 'column' }),
	{
		'@layer': {
			[cssLayerComponent]: {
				maxHeight: `calc(${vars.space['12']} * 3)`,
				minWidth: `calc(${vars.space['12']} * 2)`,
				overflowY: 'auto',
			},
		},
	},
]);

export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			cursor: 'pointer',
			textAlign: 'start',
			transition: `background-color ${vars.animation.duration.medium} ${vars.animation.easing.decelerate} 0s`,
			selectors: {
				'& + &': {
					borderTopColor: vars.border.colours.light,
					borderTopStyle: 'solid',
					borderTopWidth: vars.border.width['1'],
				},
				'&:hover, &:focus-visible': {
					backgroundColor: vars.colours.background.light,
				},
				'&:focus-visible': {
					outline: `solid ${vars.border.width['2']} ${focusRingColour}`,
					outlineOffset: `calc(-1 * ${vars.border.width['2']})`,
				},
				'&[aria-disabled="true"]': {
					cursor: 'not-allowed',
				},
			},
		},
	},
});

const dimWhenDisabled = {
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				[`${item}[aria-disabled="true"] &`]: {
					opacity: '0.3',
				},
			},
		},
	},
};

export const icon = style([sprinkles({ display: 'flex' }), dimWhenDisabled]);

export const label = style(dimWhenDisabled);
