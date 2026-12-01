import { createVar, globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** The DS-2026 badge box and the dot drawn in the middle of it: 16 and 12 pixels. */
const BOX_SIZE = vars.space['4'];
const DOT_SIZE = vars.space['3'];

/** The label, the detail and the indicator's line all take this type size. */
const TEXT_SIZE = vars.typography.size['3'];

export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'baseline',
			columnGap: vars.space['1'],
			display: 'inline-flex',
			maxInlineSize: '100%',
		},
	},
});

/**
 * The fixed slot the dot sits in: the badge box wide and one line of text
 * tall. The zero-width character gives it a real text baseline, so the dot is
 * centred on the first line of the label and the badge sits on the baseline
 * of the text around it, with or without a label.
 */
export const indicator = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'inline-flex',
			flex: 'none',
			fontSize: TEXT_SIZE.fontSize,
			inlineSize: BOX_SIZE,
			justifyContent: 'center',
			lineHeight: TEXT_SIZE.lineHeight,
			'::before': {
				content: String.raw`"\200b"`,
			},
		},
	},
});

const dotColour = createVar();

export const dot = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: dotColour,
				blockSize: DOT_SIZE,
				borderRadius: vars.border.radius.full,
				flex: 'none',
				inlineSize: DOT_SIZE,
				'@media': {
					// Forced-colours mode replaces an author background with
					// the page's, which would hide the dot, so there the dot
					// is painted like the system's text (`CanvasText`). The
					// three statuses then look alike, which is why the status
					// is always in the text as well.
					'(forced-colors: active)': {
						backgroundColor: 'CanvasText',
					},
				},
			},
		},
	},

	variants: {
		status: {
			active: {
				'@layer': {
					[cssLayerComponent]: {
						vars: { [dotColour]: vars.color.success.foreground },
					},
				},
			},
			pending: {
				'@layer': {
					[cssLayerComponent]: {
						vars: { [dotColour]: vars.color.warning.foreground },
					},
				},
			},
			inactive: {
				'@layer': {
					[cssLayerComponent]: {
						vars: { [dotColour]: vars.color.alert.foreground },
					},
				},
			},
		},
	},
});

export type StyledActivityBadgeProps = NonNullable<RecipeVariants<typeof dot>>;

/**
 * The label and the detail. They share a line while there is room; the detail
 * drops under the label when there is not, and both stay clear of the dot.
 */
export const content = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'baseline',
			columnGap: vars.space['2'],
			display: 'flex',
			flexWrap: 'wrap',
			minInlineSize: 0,
		},
	},
});

export const text = style({
	'@layer': {
		[cssLayerComponent]: {
			minInlineSize: 0,
			overflowWrap: 'break-word',
		},
	},
});
