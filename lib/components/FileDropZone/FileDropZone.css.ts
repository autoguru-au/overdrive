import { globalLayer, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The type scale steps the text lines are set in. `FileDropZone.tsx` passes
 * the same steps to `Text`, so the reserved error line below always matches
 * the rendered type.
 */
export const HEADING_TEXT_SIZE = '4';
/** The description and the error that can stand in for it share a size. */
export const BODY_TEXT_SIZE = '3';

/** How many lines of error fit before the zone has to grow. */
const ERROR_LINES = 2;

/** The round badge behind the icon, and the icon inside it: 48 and 24 pixels. */
const BADGE_SIZE = vars.space['9'];
const ICON_SIZE = vars.space['6'];

const DISABLED = '[data-disabled]';
const DRAG_VALID = '[data-drag-state="valid"]';
const DRAG_REJECTED = '[data-drag-state="rejected"]';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
/**
 * How long a drag state takes to arrive and leave. Only opacity, transform and
 * the badge's colours are animated, so a state change never costs a layout or
 * a repaint of the page around the zone.
 */
const fade = (property: 'opacity' | 'transform') =>
	`${property} ${vars.animation.duration.short} ${vars.animation.easing.standard}`;

/**
 * A wash of colour laid over the zone's background, under its content. The
 * zone clips it to its own corners.
 */
const tint = {
	content: '""',
	inset: 0,
	opacity: 0,
	pointerEvents: 'none',
	position: 'absolute',
	transition: fade('opacity'),
	zIndex: -1,
} as const;

/**
 * The drop target and the only box the component draws. It has no size of its
 * own: its width is its container's, and its height comes from its content
 * and the theme padding. Every state changes paint and nothing that takes up
 * room: the border keeps one width, so no state can move the content or the
 * page.
 *
 * Three rows: the content in the middle, the error under it, and an empty row
 * above that always matches the error's row. So the content stays centred
 * whether the error row is empty or full, and never moves when it fills.
 *
 * The two drag states wash the zone with colour. Each wash is a layer of its
 * own that fades in and out, so the colour of one never flashes through the
 * other.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.background.default,
			borderColor: vars.color.border.emphasis,
			// the radius of the fields and buttons the zone sits among, so a
			// theme that squares those off squares the zone off with them
			borderRadius: vars.border.radius.small,
			borderStyle: 'dashed',
			borderWidth: vars.border.width['1'],
			display: 'grid',
			// lets the column shrink below its content, so long copy wraps
			// instead of forcing the zone wider
			gridTemplateColumns: 'minmax(0, 1fr)',
			gridTemplateRows: '1fr auto 1fr',
			// keeps the washes above the background and under the content
			isolation: 'isolate',
			justifyItems: 'center',
			// a line never starts with a character that may not start one,
			// such as a small kana
			lineBreak: 'strict',
			// clips the washes to the zone's corners
			overflow: 'hidden',
			overflowWrap: 'anywhere',
			paddingBlock: vars.space['5'],
			paddingInline: vars.space['5'],
			// contains the washes and the visually hidden file input
			position: 'relative',
			rowGap: vars.space['3'],
			textAlign: 'center',
			// Centred copy wraps into lines of even length, so a narrow zone
			// never leaves the last word of a line on its own.
			textWrap: 'balance',
			// Where the browser can, copy in a language written without
			// spaces breaks between phrases, not inside a word. The value
			// is newer than the style types.
			wordBreak: 'auto-phrase' as 'normal',

			selectors: {
				'&::before': {
					...tint,
					backgroundColor: vars.color.info.backgroundSubtle,
				},
				'&::after': {
					...tint,
					backgroundColor: vars.color.alert.backgroundSubtle,
				},
				'&[data-invalid]': {
					borderColor: vars.color.alert.foreground,
				},
				// A drag in progress outranks a standing error: it describes
				// what the pointer is doing right now. The border turns solid
				// as well as changing colour, so the zone reads as live.
				[`&${DRAG_VALID}`]: {
					borderColor: vars.color.info.foreground,
					borderStyle: 'solid',
				},
				[`&${DRAG_VALID}::before`]: {
					opacity: 1,
				},
				[`&${DRAG_REJECTED}`]: {
					borderColor: vars.color.alert.foreground,
					borderStyle: 'solid',
				},
				[`&${DRAG_REJECTED}::after`]: {
					opacity: 1,
				},
				[`&${DISABLED}`]: {
					backgroundColor: vars.color.background.emphasisInactive,
					borderColor: vars.color.border.default,
				},
			},

			'@media': {
				[REDUCED_MOTION]: {
					selectors: {
						'&::before, &::after': {
							transition: 'none',
						},
					},
				},
			},
		},
	},
});

/**
 * The middle row: icon, heading, description and browse button. The space
 * between them is set on each, so the heading and its description read as one
 * block and the button stands apart from both.
 */
export const content = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flexDirection: 'column',
			gridRow: 2,
			maxInlineSize: '100%',
		},
	},
});

/**
 * The round badge that anchors the zone, holding both icons. They stack in
 * the same grid area and swap by opacity, so the rejected state changes paint
 * only. A valid drag lifts the badge towards the file being carried in.
 */
export const iconSlot = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.background.emphasisInactive,
			blockSize: BADGE_SIZE,
			borderRadius: vars.border.radius.pill,
			color: vars.color.foreground.secondary,
			display: 'grid',
			flexShrink: 0,
			inlineSize: BADGE_SIZE,
			marginBlockEnd: vars.space['3'],
			placeItems: 'center',
			// The badge takes its drag colours as it lifts, not a frame
			// before. Paint only, and the badge alone.
			transition: [
				fade('transform'),
				`background-color ${vars.animation.duration.short} ${vars.animation.easing.standard}`,
				`color ${vars.animation.duration.short} ${vars.animation.easing.standard}`,
			].join(', '),

			selectors: {
				[`${root}${DRAG_VALID} &`]: {
					backgroundColor: vars.color.background.default,
					color: vars.color.info.foreground,
				},
				[`${root}${DRAG_REJECTED} &`]: {
					backgroundColor: vars.color.background.default,
					color: vars.color.alert.foreground,
				},
				[`${root}${DISABLED} &`]: {
					backgroundColor: vars.color.background.inactive,
					color: vars.color.interactive.contentDisabled,
				},
			},

			// The lift is movement, so it is kept for those who have not
			// asked for less of it.
			'@media': {
				'(prefers-reduced-motion: no-preference)': {
					selectors: {
						[`${root}${DRAG_VALID} &`]: {
							transform: `translateY(calc(${vars.space['1']} * -1))`,
						},
					},
				},
				[REDUCED_MOTION]: {
					transition: 'none',
				},
			},
		},
	},
});

/** What the two icons share: one cell, one size, and a fade between them. */
const icon = {
	blockSize: ICON_SIZE,
	gridArea: '1 / 1',
	inlineSize: ICON_SIZE,
	transition: fade('opacity'),

	'@media': {
		[REDUCED_MOTION]: {
			transition: 'none',
		},
	},
} as const;

/** The upload icon: shown in every state but a rejected drag. */
export const idleIcon = style({
	'@layer': {
		[cssLayerComponent]: {
			...icon,

			selectors: {
				[`${root}${DRAG_REJECTED} &`]: {
					opacity: 0,
				},
			},
		},
	},
});

/**
 * The prohibit icon: shown only during a rejected drag, so that state is not
 * told apart from a valid drag by colour alone.
 */
export const rejectedIcon = style({
	'@layer': {
		[cssLayerComponent]: {
			...icon,
			opacity: 0,

			selectors: {
				[`${root}${DRAG_REJECTED} &`]: {
					opacity: 1,
				},
			},
		},
	},
});

/** Heading and description: they mute with the zone when it is disabled. */
export const copy = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				[`${root}${DISABLED} &`]: {
					color: vars.color.interactive.contentDisabled,
				},
			},
		},
	},
});

/** The description sits close under the heading it explains. */
export const description = style({
	'@layer': {
		[cssLayerComponent]: {
			marginBlockStart: vars.space['1'],
		},
	},
});

/** Sets the browse button apart from the copy above it. */
export const browse = style({
	'@layer': {
		[cssLayerComponent]: {
			marginBlockStart: vars.space['4'],
		},
	},
});

/**
 * The bottom row. It reserves its lines whether or not there is an error to
 * show, so an error arriving or clearing never changes the height of the zone.
 *
 * A standing error fades out while files are dragged over the zone: it is
 * about the last files, and the drag state is about these ones.
 */
export const error = style({
	'@layer': {
		[cssLayerComponent]: {
			gridRow: 3,
			minBlockSize: `calc(${vars.typography.size[BODY_TEXT_SIZE].lineHeight} * ${ERROR_LINES})`,
			transition: fade('opacity'),

			selectors: {
				[`${root}[data-drag-state] &`]: {
					opacity: 0,
				},
			},

			'@media': {
				[REDUCED_MOTION]: {
					transition: 'none',
				},
			},
		},
	},
});

/**
 * The icon that leads the error, so the error is not told apart from the
 * description by colour alone. It sits in the first line of the message and
 * is no taller than that line, so it adds no height.
 */
export const errorIcon = style({
	'@layer': {
		[cssLayerComponent]: {
			blockSize: vars.icon.size.small,
			inlineSize: vars.icon.size.small,
			marginInlineEnd: vars.space['1'],
			verticalAlign: 'text-bottom',
		},
	},
});
