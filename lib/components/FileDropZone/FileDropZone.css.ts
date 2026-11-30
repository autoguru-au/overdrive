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
export const BODY_TEXT_SIZE = '3';

/**
 * The floor every state shares: three of the `12` space step. It is taller
 * than the content at its default copy, so the zone is the same box with or
 * without a description, and a roomy target to drop on.
 */
const MIN_BLOCK_SIZE = `calc(${vars.space['12']} * 3)`;

/** How many lines of error fit before the zone has to grow. */
const ERROR_LINES = 2;

const DISABLED = '[data-disabled]';
const DRAG_VALID = '[data-drag-state="valid"]';
const DRAG_REJECTED = '[data-drag-state="rejected"]';

/**
 * The drop target and the only box the component draws. Every state changes
 * colour and nothing that takes up room: the border keeps one width and one
 * style, so no state can move the content or the page.
 *
 * Three rows: the content in the middle, the error under it, and an empty row
 * above that always matches the error's row. So the content stays centred
 * whether the error row is empty or full, and never moves when it fills.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.background.default,
			borderColor: vars.color.border.emphasis,
			borderRadius: vars.border.radius.medium,
			borderStyle: 'dashed',
			borderWidth: vars.border.width['1'],
			display: 'grid',
			// lets the column shrink below its content, so long copy wraps
			// instead of forcing the zone wider
			gridTemplateColumns: 'minmax(0, 1fr)',
			gridTemplateRows: '1fr auto 1fr',
			justifyItems: 'center',
			minBlockSize: MIN_BLOCK_SIZE,
			overflowWrap: 'anywhere',
			paddingBlock: vars.space['4'],
			paddingInline: vars.space['6'],
			// contains the visually hidden file input
			position: 'relative',
			rowGap: vars.space['2'],
			textAlign: 'center',

			selectors: {
				'&[data-invalid]': {
					borderColor: vars.color.alert.foreground,
				},
				// a drag in progress outranks a standing error: it describes
				// what the pointer is doing right now
				[`&${DRAG_VALID}`]: {
					backgroundColor: vars.color.info.backgroundSubtle,
					borderColor: vars.color.info.foreground,
				},
				[`&${DRAG_REJECTED}`]: {
					backgroundColor: vars.color.alert.backgroundSubtle,
					borderColor: vars.color.alert.foreground,
				},
				[`&${DISABLED}`]: {
					backgroundColor: vars.color.background.emphasisInactive,
					borderColor: vars.color.border.default,
				},
			},
		},
	},
});

/** The middle row: icon, heading, description and browse button. */
export const content = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flexDirection: 'column',
			gap: vars.space['2'],
			gridRow: 2,
		},
	},
});

/**
 * One fixed cell holding both icons. They stack in the same grid area and swap
 * by visibility, so the rejected state changes paint only.
 */
export const iconSlot = style({
	'@layer': {
		[cssLayerComponent]: {
			color: vars.color.foreground.secondary,
			display: 'grid',
			flexShrink: 0,

			selectors: {
				[`${root}${DRAG_VALID} &`]: {
					color: vars.color.info.foreground,
				},
				[`${root}${DRAG_REJECTED} &`]: {
					color: vars.color.alert.foreground,
				},
				[`${root}${DISABLED} &`]: {
					color: vars.color.interactive.contentDisabled,
				},
			},
		},
	},
});

/** The upload icon: shown in every state but a rejected drag. */
export const idleIcon = style({
	'@layer': {
		[cssLayerComponent]: {
			gridArea: '1 / 1',

			selectors: {
				[`${root}${DRAG_REJECTED} &`]: {
					visibility: 'hidden',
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
			gridArea: '1 / 1',
			visibility: 'hidden',

			selectors: {
				[`${root}${DRAG_REJECTED} &`]: {
					visibility: 'visible',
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

/** Sets the browse button apart from the copy above it. */
export const browse = style({
	'@layer': {
		[cssLayerComponent]: {
			marginBlockStart: vars.space['2'],
		},
	},
});

/**
 * The bottom row. It reserves its lines whether or not there is an error to
 * show, so an error arriving or clearing never changes the height of the zone.
 */
export const error = style({
	'@layer': {
		[cssLayerComponent]: {
			gridRow: 3,
			minBlockSize: `calc(${vars.typography.size[BODY_TEXT_SIZE].lineHeight} * ${ERROR_LINES})`,
		},
	},
});
