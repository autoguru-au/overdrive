import { globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { arrive, MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * Circle diameters, taken from the Figma `Step` set. The space ladder carries
 * the only 32px/24px steps in the system, so the diameters ride on it rather
 * than on a magic number.
 */
const CIRCLE_SIZE = {
	large: vars.space['7'], // 32px
	small: vars.space['6'], // 24px
} as const;

/**
 * The vertical connector cell is a fixed 32px tall at both sizes, so a vertical
 * sequence keeps the same rhythm whichever step size it is drawn at. Verified
 * against the Figma `Step progress` frames: every `Layout=Vertical` variant
 * measures `steps x circle + (steps - 1) x 32`.
 */
const VERTICAL_CONNECTOR_LENGTH = vars.space['7']; // 32px

/** The drawn part of a connector — the caret glyph and the vertical rule. */
const CONNECTOR_GLYPH_LENGTH = vars.space['5']; // 20px

/**
 * Steps and connectors align to the top of the row so the circles line up with
 * each other rather than with labels of differing height.
 */
const CROSS_AXIS_START = 'flex-start';

/**
 * The accent the current step takes on a dark surface. Figma binds it to
 * `primary/500`, whose swatch label reads #00dd95 while its variable reads
 * #00DDA5 — the master plan's open question Q1 records that mismatch and rules
 * the variable canonical, which is this ramp entry.
 *
 * It is the ramp rather than a semantic token because no branded accent token
 * exists yet: `color.brand.solid` resolves to gray-900, invisible on a dark
 * surface. `primary/*` is a tenant ramp, so this wants the same per-tenant
 * treatment `color.link.*` just received. Repoint it when that token lands.
 */
const DARK_SELECTED_FILL = vars.color.gamut.green['500'];

export const step = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				display: 'inline-flex',
				gap: vars.space['2'],
			},
		},
	},

	variants: {
		arrangement: {
			vertical: {
				'@layer': {
					[cssLayerComponent]: { flexDirection: 'column' },
				},
			},
			horizontal: {
				'@layer': {
					[cssLayerComponent]: { flexDirection: 'row' },
				},
			},
		},
	},

	defaultVariants: {
		arrangement: 'vertical',
	},
});

export type StyledStepProgressItemProps = NonNullable<
	RecipeVariants<typeof step>
>;

export const circle = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				borderRadius: vars.border.radius.pill,
				borderStyle: 'solid',
				borderWidth: vars.border.width['1'],
				display: 'inline-flex',
				flexShrink: 0,
				justifyContent: 'center',
				// The step that becomes current takes its fill and ink over
				// the same time as the tick arrives, so the eye follows the
				// flow moving on. Paint only, so nothing moves.
				transitionDuration: vars.animation.duration.medium,
				transitionProperty: 'background-color, border-color, color',
				transitionTimingFunction: vars.animation.easing.decelerate,
			},
		},
	},

	variants: {
		size: {
			large: {
				'@layer': {
					[cssLayerComponent]: {
						fontSize: vars.typography.size['4'].fontSize,
						height: CIRCLE_SIZE.large,
						lineHeight: vars.typography.size['4'].lineHeight,
						width: CIRCLE_SIZE.large,
					},
				},
			},
			small: {
				'@layer': {
					[cssLayerComponent]: {
						fontSize: vars.typography.size['3'].fontSize,
						height: CIRCLE_SIZE.small,
						lineHeight: vars.typography.size['3'].lineHeight,
						width: CIRCLE_SIZE.small,
					},
				},
			},
		},

		selected: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						fontWeight: vars.typography.fontWeight.bold,
					},
				},
			},
			false: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.background.default,
						// An unselected circle is a white disc with a grey ring
						// on both polarities — the ring reads against a dark
						// surface without going white.
						borderColor: vars.color.border.default,
						color: vars.color.foreground.primary,
						fontWeight: vars.typography.fontWeight.semiBold,
					},
				},
			},
		},

		onDark: {
			true: {},
			false: {},
		},
	},

	compoundVariants: [
		{
			// Only the selected circle changes with polarity.
			variants: { selected: true, onDark: false },
			style: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.background.reverse,
						borderColor: vars.color.background.reverse,
						color: vars.color.foreground.reverse,
					},
				},
			},
		},
		{
			variants: { selected: true, onDark: true },
			style: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: DARK_SELECTED_FILL,
						borderColor: DARK_SELECTED_FILL,
						color: vars.color.foreground.primary,
					},
				},
			},
		},
	],

	defaultVariants: {
		size: 'large',
		selected: false,
		onDark: false,
	},
});

export const label = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				textAlign: 'center',
				selectors: {
					// Beside the circle, a label that wraps starts each line
					// at the leading edge, as a list does. Under the circle
					// it stays centred. A one-line label is as wide as its
					// text, so this moves nothing there.
					[`.${step.classNames.variants.arrangement.horizontal} > &`]:
						{
							textAlign: 'start',
						},
				},
			},
		},
	},

	variants: {
		size: {
			large: {
				'@layer': {
					[cssLayerComponent]: {
						fontSize: vars.typography.size['4'].fontSize,
						lineHeight: vars.typography.size['4'].lineHeight,
					},
				},
			},
			small: {
				'@layer': {
					[cssLayerComponent]: {
						fontSize: vars.typography.size['3'].fontSize,
						lineHeight: vars.typography.size['3'].lineHeight,
					},
				},
			},
		},

		selected: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						fontWeight: vars.typography.fontWeight.semiBold,
					},
				},
			},
			false: {
				'@layer': {
					[cssLayerComponent]: {
						fontWeight: vars.typography.fontWeight.normal,
					},
				},
			},
		},

		onDark: {
			true: {},
			false: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.foreground.primary,
					},
				},
			},
		},
	},

	compoundVariants: [
		{
			// On a dark surface the current step's label takes the accent, and
			// the rest go white.
			variants: { selected: false, onDark: true },
			style: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.foreground.reverse,
					},
				},
			},
		},
		{
			variants: { selected: true, onDark: true },
			style: {
				'@layer': {
					[cssLayerComponent]: {
						color: DARK_SELECTED_FILL,
					},
				},
			},
		},
	],

	defaultVariants: {
		size: 'large',
		selected: false,
		onDark: false,
	},
});

export const list = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: CROSS_AXIS_START,
				display: 'flex',
				listStyle: 'none',
				margin: 0,
				padding: 0,
			},
		},
	},

	variants: {
		layout: {
			/**
			 * Equal-width columns, each sized to the widest step in the
			 * sequence. `1fr` under an intrinsic (`max-content`) container
			 * resolves every track to the largest track's content rather than
			 * to a share of the container, so the row still hugs its labels
			 * while the circles sit at an even pitch. A flex row cannot do
			 * this: it sizes each step to its own label, which is what made
			 * the gaps follow the copy.
			 */
			horizontal: {
				'@layer': {
					[cssLayerComponent]: {
						display: 'grid',
						gridAutoColumns: '1fr',
						gridAutoFlow: 'column',
						maxWidth: '100%',
						width: 'max-content',
					},
				},
			},
			vertical: {
				'@layer': {
					[cssLayerComponent]: { flexDirection: 'column' },
				},
			},
		},
	},

	defaultVariants: {
		layout: 'horizontal',
	},
});

export const item = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: CROSS_AXIS_START,
				display: 'flex',
			},
		},
	},

	variants: {
		layout: {
			horizontal: {
				'@layer': {
					[cssLayerComponent]: { flexDirection: 'row' },
				},
			},
			vertical: {
				'@layer': {
					[cssLayerComponent]: { flexDirection: 'column' },
				},
			},
		},
	},

	defaultVariants: {
		layout: 'horizontal',
	},
});

/**
 * Applied to the step inside a horizontal column. It fills the column so the
 * circle centres on it, and reserves the connector's own width either side —
 * which is what keeps a row of one-word labels from collapsing onto the circle,
 * and is why the minimum gap tracks the glyph rather than a magic number.
 */
export const horizontalStep = style({
	'@layer': {
		[cssLayerComponent]: {
			flex: 1,
			minWidth: 0,
			paddingInline: CONNECTOR_GLYPH_LENGTH,
		},
	},
});

/**
 * The cell between two steps. It is sized to the circle on the cross axis so
 * the connector lines up with the circles rather than with the labels beneath
 * them.
 */
export const connector = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				color: vars.color.border.default,
				display: 'flex',
				flexShrink: 0,
				justifyContent: 'center',
			},
		},
	},

	variants: {
		layout: {
			/**
			 * The negative inline margins are half its own width either side,
			 * so the cell nets to nothing: the step takes the whole column and
			 * the caret is drawn straddling the seam between two of them —
			 * which, the columns being equal and each circle centred in its
			 * own, is exactly the midpoint of the pair it joins. A caret that
			 * claimed width would sit at the end of its own label again, and
			 * the last column, having no caret, would fall out of step with
			 * the rest.
			 */
			horizontal: {
				'@layer': {
					[cssLayerComponent]: {
						marginInline: `calc(${CONNECTOR_GLYPH_LENGTH} / -2)`,
						width: CONNECTOR_GLYPH_LENGTH,
					},
				},
			},
			vertical: {
				'@layer': {
					[cssLayerComponent]: {
						height: VERTICAL_CONNECTOR_LENGTH,
					},
				},
			},
		},

		size: {
			large: {},
			small: {},
		},
	},

	compoundVariants: [
		{
			variants: { layout: 'horizontal', size: 'large' },
			style: {
				'@layer': {
					[cssLayerComponent]: { height: CIRCLE_SIZE.large },
				},
			},
		},
		{
			variants: { layout: 'horizontal', size: 'small' },
			style: {
				'@layer': {
					[cssLayerComponent]: { height: CIRCLE_SIZE.small },
				},
			},
		},
		{
			variants: { layout: 'vertical', size: 'large' },
			style: {
				'@layer': {
					[cssLayerComponent]: { width: CIRCLE_SIZE.large },
				},
			},
		},
		{
			variants: { layout: 'vertical', size: 'small' },
			style: {
				'@layer': {
					[cssLayerComponent]: { width: CIRCLE_SIZE.small },
				},
			},
		},
	],

	defaultVariants: {
		layout: 'horizontal',
		size: 'large',
	},
});

/** The rule drawn in a vertical connector cell. */
export const connectorLine = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: 'currentColor',
			height: CONNECTOR_GLYPH_LENGTH,
			width: vars.border.width['1'],
		},
	},
});

/*
 * The `stages` variant — the flat, text-only row from the Figma `Stages` set.
 */

/**
 * Stages the user has not reached yet fade to 20% — taken from the Figma
 * `Stages` set, which dims each upcoming link and the caret leading into it
 * with a 0.2 layer opacity. It is an opacity rather than a colour token so the
 * same fade reads on a light and a dark surface alike.
 */
const UPCOMING_OPACITY = '0.2';

export const stagesList = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			gap: vars.space['3'],
			listStyle: 'none',
			margin: 0,
			padding: 0,
		},
	},
});

export const stagesItem = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			gap: vars.space['3'],
		},
	},
});

export const stagesLabel = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				fontSize: vars.typography.size['4'].fontSize,
				lineHeight: vars.typography.size['4'].lineHeight,
				whiteSpace: 'nowrap',
			},
		},
	},

	variants: {
		selected: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						fontWeight: vars.typography.fontWeight.semiBold,
					},
				},
			},
			false: {
				'@layer': {
					[cssLayerComponent]: {
						fontWeight: vars.typography.fontWeight.normal,
					},
				},
			},
		},

		upcoming: {
			true: {
				'@layer': {
					[cssLayerComponent]: { opacity: UPCOMING_OPACITY },
				},
			},
			false: {},
		},

		onDark: {
			true: {},
			false: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.foreground.primary,
					},
				},
			},
		},
	},

	compoundVariants: [
		{
			// On a dark surface the current stage takes the accent, and the
			// rest go white — the same treatment as the circle labels.
			variants: { selected: false, onDark: true },
			style: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.foreground.reverse,
					},
				},
			},
		},
		{
			variants: { selected: true, onDark: true },
			style: {
				'@layer': {
					[cssLayerComponent]: { color: DARK_SELECTED_FILL },
				},
			},
		},
	],

	defaultVariants: {
		selected: false,
		upcoming: false,
		onDark: false,
	},
});

/** The caret between two stages. It fades along with the stage it leads to. */
export const stagesConnector = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				color: vars.color.border.default,
				display: 'flex',
				flexShrink: 0,
			},
		},
	},

	variants: {
		upcoming: {
			true: {
				'@layer': {
					[cssLayerComponent]: { opacity: UPCOMING_OPACITY },
				},
			},
			false: {},
		},
	},

	defaultVariants: {
		upcoming: false,
	},
});

/*
 * Opt-in additions: the completed tick and the vertical group labels. They sit
 * at the end of the file on purpose. Vanilla Extract numbers a file's class
 * names in the order they are declared, so a style added above would rename
 * every class after it and move every consumer's snapshot.
 */

/** One green for a finished step's ring and its tick. */
const COMPLETED_INK = vars.color.success.backgroundStrong;

/**
 * The circle of a step the user has been through, drawn only when the
 * consumer opts in to the tick: a tinted disc ringed in green with a green
 * tick, the way `StageStatusList` draws a finished stage. So the three states
 * read in order. The current step is solid, a finished step is ringed in
 * green, and a step still to come is ringed in grey. The success colours do
 * not follow a tenant's brand, so a finished step is green whatever the
 * brand is.
 *
 * Declared after `circle`, so at equal specificity inside the same layer it
 * wins over the unselected fill, ring and ink it replaces. It sets colour only:
 * the diameter stays with `circle`, which is what keeps the swap from number
 * to tick from moving anything.
 */
export const circleCompleted = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.success.backgroundSubtle,
			borderColor: COMPLETED_INK,
			color: COMPLETED_INK,
		},
	},
});

/**
 * On a dark surface the tinted disc sits too close to the white disc of a step
 * still to come, and its green ring is lost against the panel. So the disc
 * goes solid green with a white tick: it reads apart from the white discs
 * ahead of it and from the brighter accent of the current step.
 *
 * Declared after `circleCompleted`, so it wins over the fill and ink it
 * replaces. The ring keeps the same green.
 */
export const circleCompletedOnDark = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: COMPLETED_INK,
			color: vars.color.foreground.reverse,
		},
	},
});

/**
 * A tick that takes the place of a number arrives: it fades in as it grows to
 * size. The ticks a sequence is first drawn with are simply there. Transform
 * and opacity only, so nothing around it moves, and not at all for people who
 * ask their system for less motion.
 */
export const tickEntering = style({
	'@layer': {
		[cssLayerComponent]: {
			'@media': {
				[MOTION_OK]: {
					animation: `${arrive} ${vars.animation.duration.medium} ${vars.animation.easing.decelerate}`,
				},
			},
		},
	},
});

/**
 * The heading above the first step of a group in a vertical sequence. Type
 * size, weight and colour come from `Text`; this owns the spacing only.
 *
 * A group that is not the first takes the room the connector into it would
 * have had, so the gap between two groups is wider than the gap between two
 * steps and each group reads as its own run.
 */
export const groupLabel = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				paddingBlockEnd: vars.space['2'],
				// Headings get balanced wrapping from the element reset; set it
				// here too, so a text label and a heading break the same way.
				// Where it is not supported, both wrap as normal.
				textWrap: 'balance',
			},
		},
	},

	variants: {
		first: {
			true: {},
			false: {
				'@layer': {
					[cssLayerComponent]: {
						paddingBlockStart: vars.space['6'],
					},
				},
			},
		},
	},

	defaultVariants: {
		first: false,
	},
});
