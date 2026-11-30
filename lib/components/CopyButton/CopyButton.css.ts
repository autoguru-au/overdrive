import { globalLayer, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';

globalLayer(LAYER_ORDER);

/**
 * Hugs the button, and is the positioning context for the visually hidden
 * live region that sits beside it.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'inline-flex',
			position: 'relative',
			verticalAlign: 'middle',
		},
	},
});

/**
 * Both labels of the `text` variant share this one grid cell, so the cell —
 * and with it the button — is always as wide as the longer of the two. Nothing
 * is measured, and swapping labels moves nothing.
 *
 * The cell may shrink below its content, so in a container too narrow for the
 * longer label the button narrows with it and the labels truncate, instead of
 * the button overflowing.
 */
export const labels = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'grid',
			gridTemplateColumns: 'minmax(0, 1fr)',
			justifyItems: 'start',
			minInlineSize: 0,
			whiteSpace: 'nowrap',
		},
	},
});

/**
 * Clipped on the inline axis only: `Button` sets a line height of 1, so
 * clipping the block axis as well would cut off descenders. `overflow-inline`
 * is not yet Baseline, hence the physical property.
 */
const stackedLabel = style({
	'@layer': {
		[cssLayerComponent]: {
			gridArea: '1 / 1',
			maxInlineSize: '100%',
			overflowX: 'clip',
			textOverflow: 'ellipsis',
		},
	},
});

/** Shown at rest; keeps its space while the copied label is on show. */
export const idleLabel = style([
	stackedLabel,
	{
		'@layer': {
			[cssLayerComponent]: {
				selectors: {
					[`${root}[data-copied] &`]: { visibility: 'hidden' },
				},
			},
		},
	},
]);

/** Shown after a successful copy; keeps its space at rest. */
export const copiedLabel = style([
	stackedLabel,
	{
		'@layer': {
			[cssLayerComponent]: {
				visibility: 'hidden',
				selectors: {
					[`${root}[data-copied] &`]: { visibility: 'visible' },
				},
			},
		},
	},
]);
