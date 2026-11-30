import { globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusOutline } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { selectors } from '../../styles/selectors';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

// Every dimension is derived from the space ladder so both rail widths stay
// tokens and re-scale with the theme. DS-2026 draws no dedicated rail tokens.
/** Expanded rail: 96 + 96 + 64 + 8 = 264. */
const RAIL_EXPANDED = `calc(${vars.space['12']} * 2 + ${vars.space['10']} + ${vars.space['2']})`;
/** Icon-only rail: 8 + 12 + 24 + 12 + 8 = 64. */
const RAIL_COLLAPSED = vars.space['10'];
/** Row: 24 of content + 16 of block padding either side = 56. */
const ROW_BLOCK_SIZE = `calc(${vars.space['6']} + ${vars.space['4']} * 2)`;
const ICON_SIZE = vars.space['6']; // 24
const TRANSITION_DURATION = '0.2s';

export const rail = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				// No block size of its own: the shell's flex or grid track
				// stretches the rail, so its height never follows its content.
				backgroundColor: vars.color.background.default,
				boxSizing: 'border-box',
				flexShrink: 0,
				overflowX: 'hidden',
				overflowY: 'auto',
				// The rail width only animates when `type` changes after first
				// paint, and only for people who have not asked for less motion.
				'@media': {
					'(prefers-reduced-motion: no-preference)': {
						transitionDuration: TRANSITION_DURATION,
						transitionProperty: 'inline-size',
						transitionTimingFunction:
							vars.animation.easing.standard,
					},
				},
			},
		},
	},
	variants: {
		type: {
			iconOnly: {
				'@layer': {
					[cssLayerComponent]: { inlineSize: RAIL_COLLAPSED },
				},
			},
			textIcon: {
				'@layer': {
					[cssLayerComponent]: { inlineSize: RAIL_EXPANDED },
				},
			},
		},
	},
	defaultVariants: { type: 'textIcon' },
});

export type RailVariants = NonNullable<RecipeVariants<typeof rail>>;

/**
 * The list is never narrower than the rail's token width, so a classic
 * scrollbar, when the rail overflows, sits over the rows' end padding instead
 * of narrowing every row.
 */
export const list = recipe({
	variants: {
		type: {
			iconOnly: {
				'@layer': {
					[cssLayerComponent]: { minInlineSize: RAIL_COLLAPSED },
				},
			},
			textIcon: {
				'@layer': {
					[cssLayerComponent]: { minInlineSize: RAIL_EXPANDED },
				},
			},
		},
	},
	defaultVariants: { type: 'textIcon' },
});

const highlighted = {
	backgroundColor: vars.color.background.emphasisInactive,
};

/**
 * The row shared by items and section headers. Its colour is the icon's; the
 * label is a `Text` and brings its own type. It carries its own element reset:
 * the shared anchor reset ships an unlayered outward focus ring, which the
 * scrolling rail would clip on these full-bleed rows.
 */
export const row = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				appearance: 'none',
				background: 'none',
				borderStyle: 'none',
				boxSizing: 'border-box',
				color: vars.color.foreground.primary,
				cursor: 'pointer',
				display: 'flex',
				fontFamily: vars.typography.fontFamily,
				inlineSize: '100%',
				margin: 0,
				minBlockSize: ROW_BLOCK_SIZE,
				outline: 'none',
				paddingBlock: 0,
				paddingInline: vars.space['2'],
				position: 'relative',
				textAlign: 'start',
				textDecoration: 'none',
				'@media': {
					'(prefers-reduced-motion: no-preference)': {
						transitionDuration: TRANSITION_DURATION,
						transitionProperty: 'background-color',
						transitionTimingFunction:
							vars.animation.easing.standard,
					},
				},
				selectors: {
					[selectors.focusVisible]: {
						...focusOutline,
						// Inset, so the ring is never clipped by the rail.
						outlineOffset: `calc(${vars.border.width['2']} * -1)`,
					},
				},
			},
		},
	},
	variants: {
		disabled: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.foreground.tertiary,
						cursor: 'not-allowed',
					},
				},
			},
		},
		// Links and buttons tint on hover, unless disabled. A plain section
		// heading is not interactive and stays still.
		interactive: {
			false: {
				'@layer': {
					[cssLayerComponent]: { cursor: 'default' },
				},
			},
			true: {
				'@layer': {
					[cssLayerComponent]: {
						selectors: { [selectors.hover]: highlighted },
					},
				},
			},
		},
		open: {
			true: {
				'@layer': { [cssLayerComponent]: highlighted },
			},
		},
		selected: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						...highlighted,
						// The current page is not marked by tint alone.
						selectors: {
							'&::before': {
								borderInlineStart: `${vars.border.width['3']} solid ${vars.color.border.strong}`,
								content: '""',
								insetBlock: 0,
								insetInlineStart: 0,
								position: 'absolute',
							},
						},
					},
				},
			},
		},
	},
	defaultVariants: { interactive: true },
});

export const iconBox = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexShrink: 0,
			paddingInline: vars.space['3'],
		},
	},
});

export const icon = style({
	'@layer': {
		[cssLayerComponent]: {
			blockSize: ICON_SIZE,
			inlineSize: ICON_SIZE,
		},
	},
});

export const label = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				flexBasis: 'auto',
				flexGrow: 1,
				flexShrink: 1,
				minInlineSize: 0,
				overflow: 'hidden',
				textOverflow: 'ellipsis',
				whiteSpace: 'nowrap',
			},
		},
	},
	variants: {
		// With no icon to show in an icon-only rail, the label keeps the
		// whole row rather than disappearing.
		compact: {
			false: {
				'@layer': {
					[cssLayerComponent]: {
						paddingInlineEnd: vars.space['3'],
						paddingInlineStart: vars.space['2'],
					},
				},
			},
			true: {
				'@layer': {
					[cssLayerComponent]: { textAlign: 'center' },
				},
			},
		},
	},
	defaultVariants: { compact: false },
});

export const caret = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				flexShrink: 0,
				marginInlineEnd: vars.space['3'],
				selectors: {
					// A closed caret points with the reading direction.
					'&:dir(rtl)': { transform: 'scaleX(-1)' },
				},
				'@media': {
					'(prefers-reduced-motion: no-preference)': {
						transitionDuration: TRANSITION_DURATION,
						transitionProperty: 'transform',
						transitionTimingFunction:
							vars.animation.easing.standard,
					},
				},
			},
		},
	},
	variants: {
		open: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						transform: 'rotate(90deg)',
						selectors: {
							'&:dir(rtl)': { transform: 'rotate(90deg)' },
						},
					},
				},
			},
		},
	},
});

/**
 * The list a section discloses. It sets no `display`, so the `hidden`
 * attribute alone decides whether it is rendered.
 */
export const panel = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.background.emphasisLight,
		},
	},
});

/** Lets the tooltip take the pointer; the shared positioner turns it off. */
export const tooltip = style({
	'@layer': {
		[cssLayerComponent]: {
			pointerEvents: 'auto',
		},
	},
});
