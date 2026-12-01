import { globalLayer, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The type scale steps the two text lines are set in. `Field.tsx` passes the
 * same steps to `Text`, so the reserved line boxes below always match the
 * rendered type.
 */
export const LABEL_TEXT_SIZE = '3';
export const DESCRIPTION_TEXT_SIZE = '2';

/**
 * The label hugs its text, so only the text is a click target, and reserves one
 * full line even while its content is empty or still loading.
 */
export const label = style({
	'@layer': {
		[cssLayerComponent]: {
			alignSelf: 'flex-start',
			minBlockSize: vars.typography.size[LABEL_TEXT_SIZE].lineHeight,
			overflowWrap: 'anywhere',
		},
	},
});

/**
 * Reserves at least one line, so description copy that arrives late or changes
 * within one line never moves the control.
 */
export const description = style({
	'@layer': {
		[cssLayerComponent]: {
			minBlockSize:
				vars.typography.size[DESCRIPTION_TEXT_SIZE].lineHeight,
			overflowWrap: 'anywhere',
		},
	},
});
