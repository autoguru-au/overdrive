import {
	createVar,
	fallbackVar,
	globalLayer,
	keyframes,
	style,
} from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** Inline size of the skeleton, assigned from the `width` prop. */
export const widthVar = createVar();

/** Block size of the skeleton, assigned from the `height` prop. */
export const heightVar = createVar();

/** One line box of the text the skeleton sits in. */
const lineVar = createVar();

const radiusVar = createVar();

const SHIMMER_DURATION = '1.5s';

const FORCED_COLORS_OUTLINE_WIDTH = vars.border.width['1'];

const shimmer = keyframes({
	from: { transform: 'translateX(-100%)' },
	to: { transform: 'translateX(100%)' },
});

export const skeleton = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				blockSize: fallbackVar(heightVar, lineVar),
				boxSizing: 'border-box',
				display: 'grid',
				gridAutoRows: '1fr',
				inlineSize: fallbackVar(widthVar, '100%'),
				maxInlineSize: '100%',
				position: 'relative',
				rowGap: vars.space['2'],
				vars: {
					[lineVar]: vars.typography.size['4'].lineHeight,
				},
				// Without a height the skeleton stands for whole lines of the
				// text around it, so swapping it for that text moves nothing.
				// Browsers without the `lh` unit keep the body line height.
				'@supports': {
					'(block-size: 1lh)': {
						vars: {
							[lineVar]: '1lh',
						},
					},
				},
			},
		},
	},

	variants: {
		shape: {
			large: {
				'@layer': {
					[cssLayerComponent]: {
						vars: {
							[radiusVar]: vars.border.radius.small,
						},
					},
				},
			},
			small: {
				'@layer': {
					[cssLayerComponent]: {
						vars: {
							[radiusVar]: vars.border.radius.xsmall,
						},
					},
				},
			},
			circle: {
				'@layer': {
					[cssLayerComponent]: {
						// A circle keeps its shape: a tight flex row or a
						// narrow container must not squash one axis.
						flexShrink: 0,
						inlineSize: fallbackVar(widthVar, lineVar),
						maxInlineSize: 'none',
						vars: {
							[radiusVar]: vars.border.radius.pill,
						},
					},
				},
			},
		},

		lines: {
			1: {},
			2: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: fallbackVar(
							heightVar,
							`calc(${lineVar} * 2)`,
						),
					},
				},
			},
		},

		// Without a size the skeleton is a line of text. It sits in the line
		// the way text does, so the line box is the one the loaded text gets,
		// even in inline text smaller than the block around it.
		inline: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						display: 'inline-grid',
						verticalAlign: 'top',
					},
				},
			},
			false: {},
		},

		// Lines are inset by half the row gap, so lines that follow each
		// other read as separate lines whether they come from one skeleton
		// or two.
		inset: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						paddingBlock: `calc(${vars.space['2']} / 2)`,
					},
				},
			},
			false: {},
		},
	},

	defaultVariants: {
		shape: 'large',
		lines: 1,
		inline: false,
		inset: false,
	},
});

export type StyledSkeletonProps = NonNullable<RecipeVariants<typeof skeleton>>;

export const bone = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.background.emphasisInactive,
			backgroundImage: `linear-gradient(to right, ${vars.color.background.emphasisInactive}, ${vars.color.background.emphasisLight})`,
			borderRadius: radiusVar,
			overflow: 'hidden',
			position: 'relative',
			selectors: {
				'&::after': {
					backgroundImage: `linear-gradient(to right, transparent, ${vars.color.background.inactive}, transparent)`,
					content: '""',
					inset: 0,
					position: 'absolute',
					transform: 'translateX(-100%)',
				},
			},
			'@media': {
				// Forced colours drop backgrounds and gradients, which would
				// leave nothing to see. An outline keeps the placeholder's
				// shape.
				'(forced-colors: active)': {
					outline: `${FORCED_COLORS_OUTLINE_WIDTH} solid GrayText`,
					outlineOffset: `calc(${FORCED_COLORS_OUTLINE_WIDTH} * -1)`,
				},
				// Motion is opted into, so reduced motion leaves a still
				// placeholder with the highlight parked out of view.
				'(prefers-reduced-motion: no-preference)': {
					selectors: {
						'&::after': {
							animation: `${shimmer} ${SHIMMER_DURATION} ${vars.animation.easing.standard} infinite`,
						},
					},
				},
			},
		},
	},
});
