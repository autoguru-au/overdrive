import { createVar, globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The badge box, the dot in the middle of it and the soft halo around the dot:
 * 16, 8 and 4 pixels. The halo fills the box exactly, so the indicator reads as
 * one 16 pixel mark with a saturated core, not as a heavy blob beside the text.
 */
const BOX_SIZE = vars.space['4'];
const DOT_SIZE = vars.space['2'];
const HALO_SIZE = vars.space['1'];
/** How much of the dot's colour the halo keeps. */
const HALO_OPACITY = 0.24;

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
 * of the text around it.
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
				position: 'relative',
				// A status that changes while it is on screen changes colour
				// over a moment, so the change is seen. Paint only.
				transition: `background-color ${vars.animation.duration.short} ${vars.animation.easing.standard}`,
				// The halo is the dot's own colour, thinned, so the three
				// statuses carry the same optical weight whatever their hue.
				'::after': {
					backgroundColor: dotColour,
					borderRadius: vars.border.radius.full,
					content: '',
					inset: `calc(${HALO_SIZE} * -1)`,
					opacity: HALO_OPACITY,
					position: 'absolute',
					transition: `background-color ${vars.animation.duration.short} ${vars.animation.easing.standard}`,
				},
				'@media': {
					// Forced-colours mode replaces an author background with
					// the page's, which would hide the dot, so there the dot
					// is painted like the system's text (`CanvasText`), and
					// its halo with it. The three statuses then look alike,
					// which is why the status is always in the text as well.
					'(forced-colors: active)': {
						backgroundColor: 'CanvasText',
						'::after': { backgroundColor: 'CanvasText' },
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
