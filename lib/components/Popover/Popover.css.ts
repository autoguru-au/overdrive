import { globalLayer, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { fadeIn, MOTION_OK } from '../../styles/motion.css';
import { selectors } from '../../styles/selectors';
import { sprinkles } from '../../styles/sprinkles.css';
import { overdriveTokens as tokens } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The popover, or the full-screen dialog on a phone, fades in each time it
 * opens rather than appearing in one frame. Opacity only, so nothing moves;
 * none for a reader who has asked for less motion.
 */
const arriving = {
	'@media': {
		[MOTION_OK]: {
			animation: `${fadeIn} ${tokens.animation.duration.short} ${tokens.animation.easing.decelerate}`,
		},
	},
};

export const overlayStyle = style([
	sprinkles({
		borderRadius: 'md',
		borderWidth: '1',
		borderStyle: 'solid',
		borderColor: 'gray200',
		padding: '4',
	}),
	{
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: tokens.color.background.default,
				boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
				minWidth: '280px',
				...arriving,
			},
		},
	},
]);

export const triggerStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			background: 'transparent',
			border: 'none',
			color: 'inherit',
			cursor: 'pointer',
			padding: 0,
			selectors: {
				[selectors.disabled]: {
					cursor: 'not-allowed',
					opacity: 0.5,
				},
			},
		},
	},
});

export const fullScreenStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: tokens.color.background.default,
			bottom: 0,
			left: 0,
			position: 'fixed',
			right: 0,
			top: 0,
			zIndex: 2000, // higher than modal
			...arriving,
		},
	},
});
