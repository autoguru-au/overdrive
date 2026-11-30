import { globalLayer, keyframes } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

const TRANSITION_DURATION = '150ms';
const PULSE_DURATION = '1.6s';
const SPIN_DURATION = '1s';

const BORDER_WIDTH = vars.border.width['1'];

/** A native `disabled` button, or the `aria-disabled` one `unavailable` renders. */
const INERT = ':disabled, [aria-disabled="true"]';
const LISTENING = '[data-state="listening"]';

/**
 * Every colour selector below excludes the others, so none depends on source
 * order to win.
 */
const selector = {
	inert: `&:disabled, &[aria-disabled="true"]`,
	restingHover: `&:hover:not(:active, ${INERT}, ${LISTENING})`,
	restingActive: `&:active:not(${INERT}, ${LISTENING})`,
	listening: `&${LISTENING}:not(${INERT}, :hover, :active)`,
	listeningHover: `&${LISTENING}:hover:not(:active, ${INERT})`,
	listeningActive: `&${LISTENING}:active:not(${INERT})`,
	listeningRing: `&${LISTENING}:not(${INERT})::after`,
};

const motionAllowed = '(prefers-reduced-motion: no-preference)';
const motionReduced = '(prefers-reduced-motion: reduce)';

const pulse = keyframes({
	from: { opacity: 0.6, transform: 'scale(1)' },
	to: { opacity: 0, transform: 'scale(1.5)' },
});

const spin = keyframes({
	to: { transform: 'rotate(360deg)' },
});

export const root = recipe({
	base: [
		{
			'@layer': {
				[cssLayerComponent]: {
					backgroundColor: vars.color.background.default,
					borderColor: vars.color.button.secondary.border,
					borderRadius: vars.border.radius.full,
					borderStyle: 'solid',
					borderWidth: BORDER_WIDTH,
					boxSizing: 'border-box',
					color: vars.color.button.secondary.text,
					// The listening ring scales past the box. Layout containment
					// turns that into ink overflow, so the ring can never give a
					// scroll container something to scroll to.
					contain: 'layout',
					display: 'inline-grid',
					flexShrink: 0,
					padding: 0,
					placeItems: 'center',
					position: 'relative',
					selectors: {
						'&::after': {
							borderColor: vars.color.button.primary.solid.border,
							borderRadius: 'inherit',
							borderStyle: 'solid',
							borderWidth: vars.border.width['2'],
							content: '""',
							// Sits on the border box, not the padding box.
							inset: `calc(${BORDER_WIDTH} * -1)`,
							opacity: 0,
							pointerEvents: 'none',
							position: 'absolute',
						},
						[selector.listeningRing]: {
							'@media': {
								[motionAllowed]: {
									animationDuration: PULSE_DURATION,
									animationIterationCount: 'infinite',
									animationName: pulse,
									animationTimingFunction:
										vars.animation.easing.decelerate,
								},
							},
						},
						[selector.restingHover]: {
							backgroundColor: vars.color.button.secondary.hover,
						},
						[selector.restingActive]: {
							backgroundColor:
								vars.color.button.secondary.pressed,
						},
						[selector.listening]: {
							backgroundColor:
								vars.color.button.primary.solid.default,
							borderColor: vars.color.button.primary.solid.border,
							color: vars.color.button.primary.solid.text,
						},
						[selector.listeningHover]: {
							backgroundColor:
								vars.color.button.primary.solid.hover,
							borderColor: vars.color.button.primary.solid.border,
							color: vars.color.button.primary.solid.text,
						},
						[selector.listeningActive]: {
							backgroundColor:
								vars.color.button.primary.solid.pressed,
							borderColor: vars.color.button.primary.solid.border,
							color: vars.color.button.primary.solid.text,
						},
						[selector.inert]: {
							backgroundColor: vars.color.button.disabled.fill,
							borderColor: vars.color.button.disabled.fill,
							color: vars.color.button.disabled.text,
							cursor: 'not-allowed',
						},
					},
				},
			},
		},
		focusOutlineStyle,
	],

	variants: {
		size: {
			small: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['7'],
						inlineSize: vars.space['7'],
					},
				},
			},
			medium: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['8'],
						inlineSize: vars.space['8'],
					},
				},
			},
			large: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['9'],
						inlineSize: vars.space['9'],
					},
				},
			},
		},
	},

	defaultVariants: {
		size: 'medium',
	},
});

export type DictationButtonSize = NonNullable<
	NonNullable<RecipeVariants<typeof root>>['size']
>;

/**
 * One of the four state icons. All four share a single grid cell and only the
 * current one is opaque, so a state change is a cross-fade inside a fixed box.
 */
export const icon = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				gridArea: '1 / 1',
				opacity: 0,
				pointerEvents: 'none',
				transitionDuration: TRANSITION_DURATION,
				transitionProperty: 'opacity',
				transitionTimingFunction: vars.animation.easing.standard,
				'@media': {
					[motionReduced]: {
						transitionDuration: '0s',
					},
				},
			},
		},
	},

	variants: {
		size: {
			small: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.icon.size.small,
						inlineSize: vars.icon.size.small,
					},
				},
			},
			medium: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.icon.size.medium,
						inlineSize: vars.icon.size.medium,
					},
				},
			},
			// `icon.size.large` would crowd the large square, and no icon token
			// sits between it and medium, so this one comes from the space scale.
			large: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['6'],
						inlineSize: vars.space['6'],
					},
				},
			},
		},

		visible: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						opacity: 1,
					},
				},
			},
			false: {},
		},

		spinning: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						'@media': {
							[motionAllowed]: {
								animationDuration: SPIN_DURATION,
								animationIterationCount: 'infinite',
								animationName: spin,
								animationTimingFunction: 'linear',
							},
						},
					},
				},
			},
			false: {},
		},
	},

	defaultVariants: {
		size: 'medium',
		spinning: false,
		visible: false,
	},
});
