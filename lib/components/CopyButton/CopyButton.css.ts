import { globalLayer, keyframes, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

const REDUCED_MOTION_OFF = '(prefers-reduced-motion: no-preference)';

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

/** An icon beside a label keeps its size when the label has to shrink. */
export const glyph = style({
	'@layer': {
		[cssLayerComponent]: {
			flexShrink: 0,
		},
	},
});

/**
 * The confirmation icon is green in both variants: the confirmation is a
 * change of colour as well as of shape.
 */
export const tick = style([
	glyph,
	{
		'@layer': {
			[cssLayerComponent]: {
				color: vars.color.success.backgroundStrong,
			},
		},
	},
]);

const arrive = keyframes({
	from: { opacity: 0, transform: 'scale(0.6)' },
});

/**
 * The `icon` variant draws one icon at a time. One that replaces another
 * fades and grows in; the first one drawn does not.
 */
export const arriving = style({
	'@layer': {
		[cssLayerComponent]: {
			'@media': {
				[REDUCED_MOTION_OFF]: {
					animation: `${arrive} 200ms ${vars.animation.easing.decelerate}`,
				},
			},
		},
	},
});

/**
 * Both states of the `text` variant share this one grid cell, so the cell —
 * and with it the button — is always as wide as the longer of the two. Nothing
 * is measured, and swapping states moves nothing.
 *
 * The cell may shrink below its content, so in a container too narrow for the
 * longer label the button narrows with it and the labels truncate, instead of
 * the button overflowing.
 */
export const states = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'grid',
			gridTemplateColumns: 'minmax(0, 1fr)',
			minInlineSize: 0,
			whiteSpace: 'nowrap',
		},
	},
});

/**
 * One state: its icon and its label, centred in the cell as a pair, as the
 * content of every `Button` is, so the shorter of the two states is not left
 * hanging at one side. A state is hidden by opacity alone, which keeps its
 * width in the cell and lets the swap cross-fade.
 */
const state = style({
	'@layer': {
		[cssLayerComponent]: {
			'@media': {
				[REDUCED_MOTION_OFF]: {
					transitionDuration: '150ms',
					transitionProperty: 'opacity, transform',
					transitionTimingFunction: vars.animation.easing.standard,
				},
			},
			alignItems: 'center',
			display: 'flex',
			gap: vars.space['1'],
			gridArea: '1 / 1',
			justifyContent: 'center',
			minInlineSize: 0,
		},
	},
});

const hidden = { opacity: 0, transform: 'scale(0.96)' } as const;
const shown = { opacity: 1, transform: 'none' } as const;

/** Shown at rest; keeps its space while the copied state is on show. */
export const idleState = style([
	state,
	{
		'@layer': {
			[cssLayerComponent]: {
				selectors: {
					[`${root}[data-copied] &`]: hidden,
				},
			},
		},
	},
]);

/** Shown after a successful copy; keeps its space at rest. */
export const copiedState = style([
	state,
	{
		'@layer': {
			[cssLayerComponent]: {
				...hidden,
				selectors: {
					[`${root}[data-copied] &`]: shown,
				},
			},
		},
	},
]);

/**
 * Clipped on the inline axis only: `Button` sets a line height of 1, so
 * clipping the block axis as well would cut off descenders. `overflow-inline`
 * is not yet Baseline, hence the physical property.
 */
export const stateLabel = style({
	'@layer': {
		[cssLayerComponent]: {
			minInlineSize: 0,
			overflowX: 'clip',
			textOverflow: 'ellipsis',
		},
	},
});
