import { globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { lightSurfaceFocusRingVars } from '../../styles/focusRing.css';
import { focusRingColourOr } from '../../styles/focusRingColourOr';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { MOTION_OK } from '../../styles/motion.css';
import { selectors } from '../../styles/selectors';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** The resting rule of a card and between flush items. */
const RULE = `${vars.border.width['1']} solid ${vars.color.border.default}`;

/** The focus ring. It sits inside the header, so the card does not clip it. */
const RING_WIDTH = vars.border.width['2'];

/** The Figma disabled header shows its trailing content at 40% opacity. */
const DISABLED_TRAILING_OPACITY = 0.4;

/**
 * A disabled header. The header carries `aria-disabled`, not `disabled`, so it
 * stays in the Tab order and keeps focus.
 */
const DISABLED = '[aria-disabled="true"]';

/**
 * The stack of items. Cards stand apart with a gap; flush items touch and
 * divide with their own bottom rule. The "Expand all" button takes the same
 * gap above the first card.
 */
export const root = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				display: 'flex',
				flexDirection: 'column',
				minInlineSize: 0,
			},
		},
	},
	variants: {
		appearance: {
			card: {
				'@layer': {
					[cssLayerComponent]: { rowGap: vars.space['3'] },
				},
			},
			flush: {},
		},
	},
	defaultVariants: { appearance: 'card' },
});

export type AccordionVariants = NonNullable<RecipeVariants<typeof root>>;

/**
 * "Expand all" / "Collapse all": a text button in the link colour, underlined,
 * at the end of its own line above the items, outside every heading.
 */
export const expandAll = style({
	'@layer': {
		[cssLayerComponent]: {
			alignSelf: 'flex-end',
			color: vars.color.link.primary,
			textDecorationLine: 'underline',
			selectors: {
				[selectors.hover]: { color: vars.color.link.hover },
				[selectors.focusVisible]: {
					borderRadius: vars.border.radius.xsmall,
					outline: `${RING_WIDTH} solid ${focusRingColourOr(vars.color.focus.ring)}`,
					outlineOffset: RING_WIDTH,
				},
				[`&${DISABLED}`]: {
					color: vars.color.foreground.tertiary,
					cursor: 'not-allowed',
				},
			},
		},
	},
});

/**
 * One item. A card is bordered and rounded, and clips its header's fill to its
 * corners. A flush item has no box, only a rule beneath it. A disabled card
 * takes the inactive fill; a disabled flush item changes its header only.
 */
export const item = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				display: 'flex',
				flexDirection: 'column',
				minInlineSize: 0,
			},
		},
	},
	variants: {
		appearance: {
			card: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.background.default,
						border: RULE,
						borderRadius: vars.border.radius.md,
						overflow: 'clip',
						vars: lightSurfaceFocusRingVars,
						selectors: {
							'&[data-disabled]': {
								backgroundColor:
									vars.color.background.emphasisInactive,
							},
						},
					},
				},
			},
			flush: {
				'@layer': {
					[cssLayerComponent]: { borderBlockEnd: RULE },
				},
			},
		},
	},
	defaultVariants: { appearance: 'card' },
});

/**
 * The root of the header: the heading, or with actions, the row that holds
 * the heading and the actions. It carries the resting fill, so a `className`
 * on `AccordionHeader` can change that fill. Hover, focus and disabled fills
 * sit on the button and paint over it.
 */
export const header = recipe({
	variants: {
		appearance: {
			card: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.background.emphasisLight,
					},
				},
			},
			flush: {},
		},
	},
	defaultVariants: { appearance: 'card' },
});

/**
 * The button: the full width and height of the header, so the whole row is
 * the hit target. Its state shows from `aria-expanded` and `aria-disabled`,
 * never from a class, so a wrong attribute shows as a wrong caret.
 */
export const trigger = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			boxSizing: 'border-box',
			color: vars.color.foreground.primary,
			columnGap: vars.space['3'],
			cursor: 'pointer',
			display: 'flex',
			// A button does not inherit its text styles by default.
			font: 'inherit',
			inlineSize: '100%',
			letterSpacing: 'inherit',
			padding: vars.space['5'],
			textAlign: 'start',
			textTransform: 'inherit',
			wordSpacing: 'inherit',
			'@media': {
				[MOTION_OK]: {
					transition: `background-color ${vars.animation.duration.quick} ${vars.animation.easing.standard}`,
				},
			},
			selectors: {
				[selectors.hover]: {
					backgroundColor: vars.color.background.emphasisInactive,
					vars: lightSurfaceFocusRingVars,
				},
				[selectors.focusVisible]: {
					borderRadius: vars.border.radius.md,
					outline: `${RING_WIDTH} solid ${focusRingColourOr(vars.color.focus.ring)}`,
					outlineOffset: `calc(-1 * ${RING_WIDTH})`,
				},
				[`&${DISABLED}`]: {
					backgroundColor: vars.color.background.emphasisInactive,
					color: vars.color.foreground.tertiary,
					cursor: 'not-allowed',
					vars: lightSurfaceFocusRingVars,
					'@media': {
						// Forced colours replace the tokens above, so name the
						// disabled state in the system's own colour.
						'(forced-colors: active)': { color: 'GrayText' },
					},
				},
			},
		},
	},
});

/**
 * A header with actions: one row that holds the heading, the actions and the
 * cue, in that order (the cue comes first when it leads). The actions sit
 * outside the heading, because the heading must hold only the button. The row
 * sets the gaps and the inline padding, so the actions sit before the cue, as
 * an icon in `trailing` does.
 */
export const headerRow = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			color: vars.color.foreground.primary,
			columnGap: vars.space['3'],
			display: 'flex',
			// The fills of the stretched button paint between the row's resting
			// fill and its content.
			isolation: 'isolate',
			paddingInline: vars.space['5'],
			position: 'relative',
			selectors: {
				'&[data-disabled]': {
					color: vars.color.foreground.tertiary,
					'@media': {
						// The cue sits outside the button here, so it needs the
						// button's forced-colours disabled colour too.
						'(forced-colors: active)': { color: 'GrayText' },
					},
				},
			},
		},
	},
});

/**
 * The button in a header with actions. A pseudo-element stretches it over the
 * whole row, under the content, so a click anywhere on the row toggles the
 * item, the cue too. Only the actions sit above it. That layer carries the
 * button's hover, disabled and focus fills, so they cover the row.
 */
export const triggerInRow = style({
	'@layer': {
		[cssLayerComponent]: {
			paddingInline: 0,
			selectors: {
				'&::after': {
					content: '""',
					inset: 0,
					position: 'absolute',
					zIndex: -1,
					'@media': {
						[MOTION_OK]: {
							transition: `background-color ${vars.animation.duration.quick} ${vars.animation.easing.standard}`,
						},
					},
				},
				[selectors.hover]: { backgroundColor: 'transparent' },
				[`&:hover:not(${DISABLED})`]: {
					vars: lightSurfaceFocusRingVars,
				},
				[`&:hover:not(${DISABLED})::after`]: {
					backgroundColor: vars.color.background.emphasisInactive,
				},
				[`&${DISABLED}`]: {
					backgroundColor: 'transparent',
					vars: lightSurfaceFocusRingVars,
				},
				[`&${DISABLED}::after`]: {
					backgroundColor: vars.color.background.emphasisInactive,
				},
				[selectors.focusVisible]: { outline: 'none' },
				'&:focus-visible::after': {
					borderRadius: vars.border.radius.md,
					outline: `${RING_WIDTH} solid ${focusRingColourOr(vars.color.focus.ring)}`,
					outlineOffset: `calc(-1 * ${RING_WIDTH})`,
				},
			},
		},
	},
});

/** The heading in a header with actions. Its button fills the row's height. */
export const heading = style({
	'@layer': {
		[cssLayerComponent]: {
			alignSelf: 'stretch',
			display: 'flex',
			flexGrow: 1,
			minInlineSize: 0,
		},
	},
});

/** The actions, between the heading and the cue. */
export const actions = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			columnGap: vars.space['2'],
			display: 'flex',
			flexShrink: 0,
		},
	},
});

/** An icon before the title. */
export const icon = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexShrink: 0,
		},
	},
});

/** The title and the description, stacked. It takes the free width. */
export const titleBlock = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexDirection: 'column',
			flexGrow: 1,
			minInlineSize: 0,
			overflowWrap: 'anywhere',
			rowGap: vars.space['1'],
		},
	},
});

/** The description under the title. */
export const description = style({
	'@layer': {
		[cssLayerComponent]: {
			color: vars.color.foreground.secondary,
		},
	},
});

/**
 * Short secondary content before the cue: a count, a status, icons. Plain text
 * takes small secondary type. The design shows tertiary, but tertiary on the
 * header fill gives 2.9:1, and WCAG 1.4.3 needs 4.5:1 for text this size.
 */
export const trailing = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			color: vars.color.foreground.secondary,
			columnGap: vars.space['2'],
			display: 'flex',
			flexShrink: 0,
			whiteSpace: 'nowrap',
			selectors: {
				[`${trigger}${DISABLED} &`]: {
					opacity: DISABLED_TRAILING_OPACITY,
				},
			},
		},
	},
});

/**
 * The expand cue: an optional "Show" / "Hide" label and the caret. It is
 * decoration, hidden from assistive technology: `aria-expanded` already
 * announces the state. It is never the click target.
 */
export const toggle = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			columnGap: vars.space['1'],
			display: 'flex',
			flexShrink: 0,
			pointerEvents: 'none',
		},
	},
});

/** The "Show" / "Hide" label, underlined. */
export const toggleLabel = style({
	'@layer': {
		[cssLayerComponent]: {
			textDecorationLine: 'underline',
			whiteSpace: 'nowrap',
		},
	},
});

/**
 * The cue's state. In a header with actions the cue sits outside the button,
 * so there it reads the row's `data-expanded`, which comes from the same state
 * as `aria-expanded`.
 */
const EXPANDED_CUE = `${trigger}[aria-expanded="true"] &, ${headerRow}[data-expanded] &`;
const COLLAPSED_CUE = `${trigger}:not([aria-expanded="true"]) &, ${headerRow}:not([data-expanded]) &`;

/** "Show" while collapsed. */
export const showLabel = style({
	selectors: {
		[EXPANDED_CUE]: { display: 'none' },
	},
});

/** "Hide" while expanded. */
export const hideLabel = style({
	selectors: {
		[COLLAPSED_CUE]: { display: 'none' },
	},
});

/**
 * One caret that turns, rather than two icons swapped: one element, one
 * property to animate, and nothing extra in the accessibility tree.
 */
export const caret = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			'@media': {
				[MOTION_OK]: {
					transition: `transform ${vars.animation.duration.medium} ${vars.animation.easing.standard}`,
				},
			},
			selectors: {
				[EXPANDED_CUE]: {
					transform: 'rotate(180deg)',
				},
			},
		},
	},
});

/**
 * The panel. Its one row grows from `0fr` to `1fr`, the height of its content,
 * so the items below slide instead of jump. Motion is opted in, so under
 * reduced motion it opens and closes at once.
 *
 * React Aria sets `hidden="until-found"` once the panel has finished closing.
 * Browsers that support that value skip the content's rendering, which takes
 * it out of the Tab order and the accessibility tree while find-in-page can
 * still reveal it. The component's own `display: grid` would override the
 * plain `hidden` rule of other browsers, so the rules below hide it there.
 */
export const panel = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'grid',
			gridTemplateRows: '0fr',
			'@media': {
				[MOTION_OK]: {
					transition: `grid-template-rows ${vars.animation.duration.medium} ${vars.animation.easing.standard}`,
				},
			},
			'@supports': {
				'not (content-visibility: hidden)': {
					selectors: { '&[hidden]': { display: 'none' } },
				},
			},
			selectors: {
				'&[data-expanded]': { gridTemplateRows: '1fr' },
				'&[hidden]': { contentVisibility: 'hidden' },
			},
		},
	},
});

/**
 * The panel's one grid item. A grid item will not shrink below its content by
 * default, so without `min-block-size: 0` the `0fr` row would not close.
 * `clip`, not `hidden`, so content focused while the panel opens does not
 * scroll inside it.
 */
export const panelClip = style({
	'@layer': {
		[cssLayerComponent]: {
			minBlockSize: 0,
			overflow: 'clip',
		},
	},
});

/**
 * The content. A card rules it off from its header. It adds no padding:
 * content brings its own, so rows can run edge to edge.
 */
export const panelContent = recipe({
	variants: {
		appearance: {
			card: {
				'@layer': {
					[cssLayerComponent]: { borderBlockStart: RULE },
				},
			},
			flush: {},
		},
	},
	defaultVariants: { appearance: 'card' },
});

/**
 * Content that stays in view when the item is collapsed, such as a subtotal.
 * It sits outside the button and the panel, so it can hold anything.
 */
export const footer = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			backgroundColor: vars.color.background.emphasisLight,
			borderBlockStart: RULE,
			columnGap: vars.space['4'],
			display: 'flex',
			flexWrap: 'wrap',
			justifyContent: 'flex-end',
			paddingBlock: vars.space['4'],
			paddingInline: vars.space['5'],
		},
	},
});
