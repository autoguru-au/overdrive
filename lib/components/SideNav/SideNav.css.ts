import { createVar, globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusOutline } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { fadeIn, MOTION_OK } from '../../styles/motion.css';
import { selectors } from '../../styles/selectors';
import { breakpoints } from '../../themes/makeTheme';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

// Only theme values, and only combined for what the content needs.
const ICON_SIZE = vars.icon.size.medium;
const ICON_PADDING_INLINE = vars.space['3'];
/** The icon and its own padding: the start of every row with an icon. */
const ICON_BOX = `calc(${ICON_SIZE} + ${ICON_PADDING_INLINE} * 2)`;
/**
 * How far in a section's rows start, so that their labels start exactly
 * where the section's own label does.
 */
const NESTED_INDENT = `calc(${ICON_BOX} - ${ICON_PADDING_INLINE})`;
/** The rows sit this far inside the rail, on every side. */
const RAIL_PADDING = vars.space['2'];
const RAIL_BORDER = vars.border.width['1'];
const ROW_PADDING_BLOCK = vars.space['2'];
const ROW_GAP = vars.space['1'];
/** A section stands this far from what is above and below it. */
const SECTION_GAP = vars.space['4'];
/**
 * A group label stands further still from what is above it. With the label's
 * own box and the gap under it, that is the room of one row, so the icons of
 * the icon-only rail keep one beat across a group.
 */
const GROUP_GAP = vars.space['6'];
/**
 * Every row reserves a block size, in both layouts, so a row keeps its place
 * when the icon-only rail hides its label. A row is as tall as its icon box
 * is wide, which makes its tint a square in the icon-only rail.
 */
const ROW_BLOCK_SIZE = ICON_BOX;
const GROUP_LABEL_BLOCK_SIZE = vars.space['6'];
/** The list of an icon-only rail: one icon box and the rail's padding. */
const LIST_COLLAPSED = `calc(${ICON_BOX} + ${RAIL_PADDING} * 2)`;
const RAIL_COLLAPSED = `calc(${LIST_COLLAPSED} + ${RAIL_BORDER})`;
/**
 * The expanded rail fills the column its shell gives it, but is never
 * narrower than this. Under it a label has no room to say anything: an icon,
 * a caret and one level of nesting would leave it a letter or two.
 */
const RAIL_EXPANDED_MIN = `calc(${LIST_COLLAPSED} * 4)`;
const TRANSITION_DURATION = vars.animation.duration.medium;

const SURFACE = vars.color.background.default;
/**
 * The cover over each scroll hairline is three hairlines deep and reaches
 * one past the end of the list, and the hairline at the foot sits one in
 * from the edge. A list whose height falls between two pixels is painted a
 * fraction short, and would otherwise leave that hairline showing at rest.
 */
const SCROLL_COVER = `calc(${RAIL_BORDER} * 3)`;
const EDGE = vars.color.border.default;

/**
 * How much of the row's tint shows: none at rest, part of it on hover, all of
 * it when pressed and on the current page. One fill, so hover is told from
 * the current page by strength as well as by the bar and the heavier label.
 */
const tint = createVar();
const TINT_HOVER = '0.6';

export const rail = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				// No block size of its own: the shell's flex or grid track
				// stretches the rail, so its height never follows its content.
				//
				// A rail that has scrolled shows a hairline on the edge its
				// rows run under. The two hairlines stay with the rail; a
				// cover of the surface colour travels with each end of the
				// list and hides the hairline there until the list has moved.
				background: [
					`linear-gradient(${SURFACE}, ${SURFACE}) 0 calc(${RAIL_BORDER} * -1) / 100% ${SCROLL_COVER} no-repeat local`,
					`linear-gradient(${SURFACE}, ${SURFACE}) 0 calc(100% + ${RAIL_BORDER}) / 100% ${SCROLL_COVER} no-repeat local`,
					`linear-gradient(${EDGE}, ${EDGE}) top / 100% ${RAIL_BORDER} no-repeat scroll`,
					`linear-gradient(${EDGE}, ${EDGE}) 0 calc(100% - ${RAIL_BORDER}) / 100% ${RAIL_BORDER} no-repeat scroll`,
					SURFACE,
				].join(', '),
				// The rail draws its own edge, so it reads as a rail on a
				// page of any colour, its own included.
				borderInlineEndColor: EDGE,
				borderInlineEndStyle: 'solid',
				borderInlineEndWidth: RAIL_BORDER,
				boxSizing: 'border-box',
				flexShrink: 0,
				overflowX: 'hidden',
				overflowY: 'auto',
				// No width transition: the shell owns the expanded width, so
				// the shell animates its own column if it wants motion.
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
					[cssLayerComponent]: {
						inlineSize: '100%',
						minInlineSize: RAIL_EXPANDED_MIN,
					},
				},
			},
		},
	},
	defaultVariants: { type: 'textIcon' },
});

export type RailVariants = NonNullable<RecipeVariants<typeof rail>>;

/**
 * The rows sit inside the rail's padding. In the icon-only rail the list is
 * never narrower than the rail, so a classic scrollbar, when the rail
 * overflows, sits over the end padding instead of squeezing the icons. The
 * expanded rows fill whatever the rail leaves.
 */
export const list = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				boxSizing: 'border-box',
				padding: RAIL_PADDING,
			},
		},
	},
	variants: {
		type: {
			iconOnly: {
				'@layer': {
					[cssLayerComponent]: { minInlineSize: LIST_COLLAPSED },
				},
			},
			textIcon: {},
		},
	},
	defaultVariants: { type: 'textIcon' },
});

/** A section. It carries `data-open` while its items are shown. */
export const section = style({});

/**
 * An item or a section. A hairline of rail shows between two tinted rows, and
 * a little more after a section.
 */
export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				'& + &': { marginBlockStart: ROW_GAP },
				[`${section} + &`]: { marginBlockStart: SECTION_GAP },
			},
		},
	},
});

/**
 * A section stands a little apart from the row above it, as the row below it
 * does from the section, in both layouts.
 */
export const sectionGap = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				[`${item} + &`]: { marginBlockStart: SECTION_GAP },
			},
		},
	},
});

/** A section that cannot be closed: its group label needs more air above. */
export const group = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				[`${item} + &`]: { marginBlockStart: GROUP_GAP },
			},
		},
	},
});

/**
 * A closed section that holds the current page. Its header then carries the
 * current page's bar and heavier label, so the rail always shows where the
 * reader is.
 */
const HOLDS_CURRENT = `${section}:not([data-open]):has([aria-current="page"])`;

const RULE_OFFSET = `calc((${SECTION_GAP} + ${RAIL_BORDER}) / -2)`;

/**
 * In the icon-only rail a collapsible section is set off by a hairline above
 * and below it, the same device as a group label there. With no labels and no
 * indent, the hairlines are what say these icons belong together. They sit in
 * the gaps the section already keeps, so nothing moves when the rail changes
 * layout.
 */
export const sectionRules = style({
	'@layer': {
		[cssLayerComponent]: {
			position: 'relative',
			selectors: {
				'&::before, &::after': {
					backgroundColor: EDGE,
					blockSize: RAIL_BORDER,
					content: '""',
					insetInline: 0,
					pointerEvents: 'none',
					position: 'absolute',
				},
				'&::before': { insetBlockStart: RULE_OFFSET },
				'&::after': { insetBlockEnd: RULE_OFFSET },
				// Nothing to set it off from at either end of the rail, and a
				// group label that follows draws a hairline of its own.
				[`&:first-child::before, &:last-child::after, &:has(+ ${group})::after`]:
					{ display: 'none' },
			},
		},
	},
});

const FOCUSED_BAR = selectors.focusVisible
	.split(', ')
	.map((selector) => `${selector}::before`)
	.join(', ');

/** The bar on the leading edge of the current page's row. */
const currentBar = {
	backgroundColor: vars.color.border.strong,
	// The row's own radius, so the bar is square where the theme is.
	borderRadius: vars.border.radius.md,
	content: '""',
	inlineSize: vars.border.width['3'],
	insetBlock: vars.space['2'],
	insetInlineStart: 0,
	position: 'absolute',
} as const;

/**
 * The row shared by items and section headers. Its colour is the icon's; the
 * label is a `Text` and brings its own type. It carries its own element reset:
 * the shared anchor reset ships an unlayered outward focus ring, which the
 * scrolling rail would clip.
 */
export const row = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				appearance: 'none',
				background: 'none',
				borderRadius: vars.border.radius.md,
				borderStyle: 'none',
				boxSizing: 'border-box',
				color: vars.color.foreground.primary,
				cursor: 'pointer',
				display: 'flex',
				fontFamily: vars.typography.fontFamily,
				inlineSize: '100%',
				// The tint sits behind the row's content, inside the row.
				isolation: 'isolate',
				margin: 0,
				minBlockSize: ROW_BLOCK_SIZE,
				outline: 'none',
				paddingBlock: ROW_PADDING_BLOCK,
				paddingInline: 0,
				position: 'relative',
				textAlign: 'start',
				textDecoration: 'none',
				vars: { [tint]: '0' },
				selectors: {
					// The tint is a layer of its own, so that it fades by
					// opacity alone.
					'&::after': {
						backgroundColor: vars.color.background.emphasisInactive,
						borderRadius: 'inherit',
						content: '""',
						inset: 0,
						opacity: tint,
						pointerEvents: 'none',
						position: 'absolute',
						zIndex: -1,
						'@media': {
							[MOTION_OK]: {
								transitionDuration: TRANSITION_DURATION,
								transitionProperty: 'opacity',
								transitionTimingFunction:
									vars.animation.easing.standard,
							},
						},
					},
					[selectors.hover]: { vars: { [tint]: TINT_HOVER } },
					[selectors.active]: { vars: { [tint]: '1' } },
					[selectors.focusVisible]: {
						...focusOutline,
						// Inset, so the ring is never clipped by the rail.
						outlineOffset: `calc(${vars.border.width['2']} * -1)`,
					},
					// The bar steps inside the ring, clear of it.
					[FOCUSED_BAR]: {
						marginInlineStart: `calc(${vars.border.width['2']} * 2)`,
					},
					[`${HOLDS_CURRENT} > &::before`]: currentBar,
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
						selectors: {
							[selectors.hover]: { vars: { [tint]: '0' } },
							[selectors.active]: { vars: { [tint]: '0' } },
						},
					},
				},
			},
		},
		// A row under its section's label in the expanded rail. The row
		// starts just clear of the section's rule, so its tint, its bar and
		// its focus ring stay inside the section, and its content starts
		// where it would have with the indent as padding: nothing moves.
		hanging: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						inlineSize: `calc(100% - ${NESTED_INDENT})`,
						marginInlineStart: NESTED_INDENT,
					},
				},
			},
		},
		selected: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						vars: { [tint]: '1' },
						// The current page is not marked by tint alone: it
						// carries a bar here and a heavier label.
						selectors: {
							'&::before': currentBar,
							[selectors.hover]: { vars: { [tint]: '1' } },
						},
					},
				},
			},
		},
	},
});

export const iconBox = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexShrink: 0,
			paddingInline: ICON_PADDING_INLINE,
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

/** How far the monogram's tile reaches past an icon's box, on every side. */
const MONOGRAM_BLEED = vars.space['1'];

/**
 * Stands in for the icon of a row that has none, in the icon-only rail: the
 * first two characters of its label, in a soft tile. The tile fills the row's
 * content box and is centred on the icon column. On the current page, whose
 * row is tinted the tile's colour, the tile takes the rail's surface.
 */
export const monogram = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			backgroundColor: vars.color.background.emphasisInactive,
			blockSize: `calc(${ICON_SIZE} + ${MONOGRAM_BLEED} * 2)`,
			borderRadius: vars.border.radius.xsmall,
			boxSizing: 'border-box',
			display: 'flex',
			inlineSize: `calc(${ICON_SIZE} + ${MONOGRAM_BLEED} * 2)`,
			justifyContent: 'center',
			marginInline: `calc(${MONOGRAM_BLEED} * -1)`,
			selectors: {
				'[aria-current="page"] &': { backgroundColor: SURFACE },
			},
		},
	},
});

const labelBase = style({
	'@layer': {
		[cssLayerComponent]: {
			flexBasis: 'auto',
			flexGrow: 1,
			flexShrink: 1,
			minInlineSize: 0,
			// Below the tablet breakpoint the expanded rail is a menu on a
			// touch screen, with no hover to show a tooltip: a long label
			// wraps there and is never cut. From the tablet up the rail is
			// a column, and a label keeps to one line.
			overflowWrap: 'anywhere',
			paddingInlineEnd: vars.space['2'],
			'@media': {
				[`(min-width: ${breakpoints.tablet})`]: {
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
				},
			},
			selectors: {
				[`${HOLDS_CURRENT} > * > &`]: {
					fontWeight: vars.typography.fontWeight.semiBold,
				},
			},
		},
	},
});

/**
 * A label drawn after the rail has changed layout fades in, while the shell
 * widens the column, rather than appearing in one frame. Opacity only, so no
 * row moves; none for a reader who has asked for less motion.
 */
export const labelArriving = style({
	'@layer': {
		[cssLayerComponent]: {
			'@media': {
				[MOTION_OK]: {
					animation: `${fadeIn} ${vars.animation.duration.short} ${vars.animation.easing.decelerate}`,
				},
			},
		},
	},
});

/**
 * A label starts straight after its icon's box, so the icon sits as close to
 * its label as to the edge of its row. With no icon it starts where an icon
 * would.
 */
export const label = recipe({
	base: labelBase,
	variants: {
		leading: {
			false: {
				'@layer': {
					[cssLayerComponent]: {
						paddingInlineStart: ICON_PADDING_INLINE,
					},
				},
			},
			true: {},
		},
	},
});

export const caret = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				blockSize: vars.icon.size.small,
				color: vars.color.foreground.secondary,
				flexShrink: 0,
				inlineSize: vars.icon.size.small,
				marginInlineEnd: vars.space['2'],
				selectors: {
					// A closed caret points with the reading direction.
					'&:dir(rtl)': { transform: 'scaleX(-1)' },
				},
				'@media': {
					[MOTION_OK]: {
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
		// In the icon-only rail the caret is a small mark in the corner of
		// the tile, clear of the icon and of the focus ring. It takes no
		// room, so the icon stays in its column. It points down, the way
		// the section opens, never sideways as a flyout's would.
		compact: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['3'],
						inlineSize: vars.space['3'],
						insetBlockEnd: vars.space['0'],
						insetInlineEnd: vars.space['1'],
						marginInlineEnd: 0,
						position: 'absolute',
						transform: 'rotate(90deg)',
						selectors: {
							'&:dir(rtl)': { transform: 'rotate(90deg)' },
						},
					},
				},
			},
		},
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
	compoundVariants: [
		{
			// Open in the icon-only rail: the caret points back up.
			variants: { compact: true, open: true },
			style: {
				'@layer': {
					[cssLayerComponent]: {
						transform: 'rotate(-90deg)',
						selectors: {
							'&:dir(rtl)': { transform: 'rotate(-90deg)' },
						},
					},
				},
			},
		},
	],
});

/**
 * The heading of a section that cannot be closed: a small label over its
 * items, quieter than any destination. It sits at the foot of its box, close
 * to the items it names. It wraps, so it is never cut. The icon-only rail has
 * no room for it and draws a hairline in the same box, so the rows under it
 * keep their place in both layouts.
 */
export const groupLabel = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'flex-end',
				boxSizing: 'border-box',
				display: 'flex',
				minBlockSize: GROUP_LABEL_BLOCK_SIZE,
				overflowWrap: 'anywhere',
				paddingBlockEnd: vars.space['1'],
				paddingInline: ICON_PADDING_INLINE,
			},
		},
	},
	variants: {
		type: {
			iconOnly: {
				'@layer': {
					[cssLayerComponent]: {
						alignItems: 'center',
						paddingBlockEnd: 0,
						paddingInline: 0,
						selectors: {
							'&::before': {
								backgroundColor: EDGE,
								blockSize: RAIL_BORDER,
								content: '""',
								flexGrow: 1,
								// Centred between the rows either side of
								// the group's gap, not in the label's box.
								transform: `translateY(calc((${ROW_GAP} - ${GROUP_GAP}) / 2))`,
							},
						},
					},
				},
			},
			textIcon: {},
		},
	},
	defaultVariants: { type: 'textIcon' },
});

/**
 * Holds the list a section discloses, and opens and closes it. Its one row
 * grows from `0fr` to `1fr`, the height of the list, so the rows below slide
 * rather than jump, in step with the caret. The gap above the list opens with
 * it, so a closed section takes no room at all.
 *
 * A closed list is `visibility: hidden`, out of the accessibility tree and
 * the Tab order. On close that waits for the height to reach nothing; on open
 * it is visible at once. Under reduced motion it opens and closes instantly.
 */
const PANEL_MOTION = (visibilityDelay: string) =>
	[
		`grid-template-rows ${TRANSITION_DURATION} ${vars.animation.easing.standard}`,
		`padding-block-start ${TRANSITION_DURATION} ${vars.animation.easing.standard}`,
		`visibility 0s linear ${visibilityDelay}`,
	].join(', ');

export const panelClip = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				display: 'grid',
				gridTemplateRows: '0fr',
				paddingBlockStart: 0,
				visibility: 'hidden',
				'@media': {
					[MOTION_OK]: {
						transition: PANEL_MOTION(TRANSITION_DURATION),
					},
				},
			},
		},
	},
	variants: {
		open: {
			false: {},
			true: {
				'@layer': {
					[cssLayerComponent]: {
						gridTemplateRows: '1fr',
						paddingBlockStart: ROW_GAP,
						visibility: 'visible',
						'@media': {
							[MOTION_OK]: { transition: PANEL_MOTION('0s') },
						},
					},
				},
			},
		},
	},
});

/**
 * The list a section discloses. It may be shorter than its rows while its
 * section opens or closes, and clips them meanwhile.
 *
 * In the expanded rail the list of a collapsible section runs beside a rule
 * dropped from the middle of the section's icon, and its labels start where
 * the section's label starts. That is the hierarchy: an item inside a section
 * sits under its label, never to the left of it. The rows start clear of the
 * rule, so it always shows. The icon-only rail has no
 * labels to sit under, so its rows stay in the one column.
 */
export const panel = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				// A grid item will not shrink below its content by default:
				// a long label would widen the rail.
				minBlockSize: 0,
				minInlineSize: 0,
				// `clip`, not `hidden`: a row focused while its section is
				// still opening must not scroll the list inside its clip.
				overflow: 'clip',
			},
		},
	},
	variants: {
		indented: {
			false: {},
			true: {
				'@layer': {
					[cssLayerComponent]: {
						position: 'relative',
						selectors: {
							'&::before': {
								backgroundColor: EDGE,
								content: '""',
								inlineSize: RAIL_BORDER,
								insetBlock: 0,
								insetInlineStart: `calc(${ICON_BOX} / 2)`,
								position: 'absolute',
							},
						},
					},
				},
			},
		},
	},
	defaultVariants: { indented: false },
});

/** Lets the tooltip take the pointer; the shared positioner turns it off. */
export const tooltip = style({
	'@layer': {
		[cssLayerComponent]: {
			// Never wider than the screen less the rail's own padding.
			maxInlineSize: `calc(100vw - ${RAIL_PADDING} * 2)`,
			pointerEvents: 'auto',
		},
	},
});
