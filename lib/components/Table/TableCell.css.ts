import { createVar, globalLayer, style } from '@vanilla-extract/css';

import { focusRingColour } from '../../styles/focusRing.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

const wash = {
	backgroundColor: vars.color.button.primary.outlined.hover,
	transitionTimingFunction: vars.animation.easing.decelerate,
};

const edge = vars.border.width['2'];
const negativeEdge = `calc(-1 * ${edge})`;
const noShadow = '0 0 0 0 transparent';
const selectedBar = createVar('table-row-selected-bar');
const focusEdges = createVar('table-row-focus-edges');
const rowShadow = {
	boxShadow: `${selectedBar}, ${focusEdges}`,
};

const focusTop = `inset 0 ${edge} 0 ${focusRingColour}`;
const focusBottom = `inset 0 ${negativeEdge} 0 ${focusRingColour}`;
const focusLeft = `inset ${edge} 0 0 ${focusRingColour}`;
const focusRight = `inset ${negativeEdge} 0 0 ${focusRingColour}`;
const focusedRow = 'tr:has(:focus-visible, [data-focus-visible])';

export const root = style({
	borderBottomColor: vars.color.border.default,
	transition: `background-color ${vars.animation.duration.medium} ${vars.animation.easing.accelerate}`,

	'@layer': {
		/*
		The wash sits in the component layer so that any unlayered rule a
			consumer writes beats it outright, whatever its specificity. It sets
			`background-color` on the cell itself, and the row-wide selector
			carries a specificity of (0,6,1) — `:has()` contributes its most
			specific argument — so an ordinary `.selected > td { background }`
			at (0,1,1) would lose to it on specificity alone. Layer order
			settles that before specificity is ever consulted.
		 */
		[cssLayerComponent]: {
			vars: {
				[focusEdges]: noShadow,
				[selectedBar]: noShadow,
			},
			selectors: {
				'tr[data-selected] > &': {
					...rowShadow,
					backgroundColor: vars.color.background.emphasisInactive,
				},
				'tr[data-selected] > &:first-child': {
					vars: {
						[selectedBar]: `inset ${edge} 0 0 ${vars.color.brand.solid}`,
					},
				},

				[`${focusedRow} > &`]: {
					...rowShadow,
					vars: { [focusEdges]: `${focusTop}, ${focusBottom}` },
				},
				[`${focusedRow} > &:first-child`]: {
					vars: {
						[focusEdges]: `${focusTop}, ${focusBottom}, ${focusLeft}`,
					},
				},
				[`${focusedRow} > &:last-child`]: {
					vars: {
						[focusEdges]: `${focusTop}, ${focusBottom}, ${focusRight}`,
					},
				},
				[`${focusedRow} > &:only-child`]: {
					vars: {
						[focusEdges]: `${focusTop}, ${focusBottom}, ${focusLeft}, ${focusRight}`,
					},
				},

				/*
				The wash is painted by the cells themselves rather than by one
					cell's pseudo-element stretched across the row. Our rows have
					no box of their own (the `<tr>` is display: contents), and
					anything that has to escape a cell to paint — a
					`z-index: -1` pseudo-element, say — is trapped the moment any
					cell forms a stacking context. A cell's own background
					cannot be.
				 */
				'tr[data-hover]:has(> &[data-hover]:hover) > &[data-hover]':
					wash,

				/* A cell that opts back in inside a `hover={false}` row washes alone. */
				'&[data-hover]:hover': wash,
			},
		},
	},
});
