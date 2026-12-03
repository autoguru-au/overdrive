import {
	createContainer,
	globalLayer,
	globalStyle,
	keyframes,
	style,
	styleVariants,
} from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { arrive, MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * A row less than this wide inside its padding (a container query reads the
 * content box) is compact: a smaller tile, tighter gaps and a shorter end to
 * a cut name, so the name keeps enough of itself to be recognised. The row is
 * queried, not the viewport, so a row in a narrow column of a wide page is
 * compact as well. It is a plain number because a container query cannot
 * read a token, as with `WIDTH_ALIGNED_BARS`.
 */
const COMPACT_ROW_MAX_INLINE_SIZE = 360;

export const rowContainer = createContainer();

const COMPACT = `${rowContainer} (width < ${COMPACT_ROW_MAX_INLINE_SIZE}px)`;

/** The tile behind the file-type glyph. */
const TILE_SIZE = vars.space['8'];
const TILE_SIZE_COMPACT = vars.space['7'];

/** Between the tile, the name and the actions. */
const COLUMN_GAP = vars.space['3'];
const COLUMN_GAP_COMPACT = vars.space['2'];

/** The name's line. The action slot is as tall, so its buttons centre on the name. */
const NAME_LINE = vars.typography.size['4'].lineHeight;

/**
 * Room for one `small` icon-only button. The slot is never narrower than
 * this, so a row with no action lines up with a row that has one.
 */
const ACTION_SLOT_MIN_INLINE_SIZE = vars.space['8'];

const ACTION_SLOT_OUTDENT = vars.space['2'];

const STATUS_LINE = vars.typography.size['3'];

/**
 * The tile spans the name and the status line and is centred on the two of
 * them. It is placed by a margin worked out from the line heights rather than
 * centred by the grid, so a status that wraps grows the row downwards without
 * moving the tile: it sits in the same place in every status.
 */
const tileOffset = (size: string) =>
	`max(0px, calc((${NAME_LINE} + ${STATUS_LINE.lineHeight} - ${size}) / 2))`;

/**
 * A grid or flex item refuses to shrink below its content by default.
 * `minmax(0, 1fr)` takes that floor away, so a long file name wraps inside
 * the column instead of widening it.
 */
const SHRINKABLE_COLUMN = 'minmax(0, 1fr)';

/**
 * Two rows beside the tile. The first holds the name and the actions. The
 * second is the status line, which starts under the name and runs to the end
 * of the row, under the actions. So the status has the same room whether the
 * row holds two buttons, one or none, and a failed file that gains a retry
 * button does not squeeze its own message.
 *
 * Nothing in the row depends on the status for its height: the name keeps to
 * one line, the status line is one line tall whether it holds the bar, a few
 * words or nothing, and the action slot is fixed.
 *
 * The row is the container its compact layout is queried against. The tile
 * column is as wide as the tile, and the gaps are the tile's and the action
 * slot's margins, so both can tighten in a compact row.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'start',
			backgroundColor: vars.color.background.default,
			borderColor: vars.color.border.default,
			borderRadius: vars.border.radius.md,
			borderStyle: 'solid',
			borderWidth: vars.border.width['1'],
			containerName: rowContainer,
			containerType: 'inline-size',
			display: 'grid',
			gridTemplateColumns: `auto ${SHRINKABLE_COLUMN} auto`,
			paddingBlock: vars.space['3'],
			paddingInline: vars.space['4'],
		},
	},
});

/** A failed file's tile takes the alert tone, so failures can be picked out down a list. */
export const iconTile = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				blockSize: TILE_SIZE,
				borderRadius: vars.border.radius.md,
				display: 'flex',
				gridColumn: 1,
				gridRow: '1 / span 2',
				inlineSize: TILE_SIZE,
				justifyContent: 'center',
				marginBlockStart: tileOffset(TILE_SIZE),
				marginInlineEnd: COLUMN_GAP,
				'@container': {
					[COMPACT]: {
						blockSize: TILE_SIZE_COMPACT,
						inlineSize: TILE_SIZE_COMPACT,
						marginBlockStart: tileOffset(TILE_SIZE_COMPACT),
						marginInlineEnd: COLUMN_GAP_COMPACT,
					},
				},
			},
		},
	},

	variants: {
		tone: {
			neutral: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.background.emphasisInactive,
						color: vars.color.foreground.secondary,
					},
				},
			},
			alert: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.alert.backgroundSubtle,
						color: vars.color.alert.text,
					},
				},
			},
		},
	},
});

/** The file-type glyph, large enough for its letters to be read. */
export const tileGlyph = style({
	'@layer': {
		[cssLayerComponent]: {
			blockSize: vars.space['6'],
			inlineSize: vars.space['6'],
		},
	},
});

/**
 * The name keeps to one line. It is a flex box so that the drawn name, which
 * takes the name's own direction, starts at the row's start edge in either
 * direction.
 */
export const name = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			gridColumn: 2,
			gridRow: 1,
			minInlineSize: 0,
			overflow: 'hidden',
			whiteSpace: 'nowrap',
		},
	},
});

/**
 * The name as drawn, in two pieces: the stem, which gives way first and ends
 * in an ellipsis, and the tail — the last few characters and the extension —
 * which always shows. Where the whole name fits, the two read as one. CSS
 * alone does the cut, so nothing is measured and nothing moves once drawn.
 */
export const nameParts = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			minInlineSize: 0,
		},
	},
});

export const nameStem = style({
	'@layer': {
		[cssLayerComponent]: {
			minInlineSize: 0,
			overflow: 'hidden',
			textOverflow: 'ellipsis',
		},
	},
});

export const nameTail = style({
	'@layer': {
		[cssLayerComponent]: { flexShrink: 0 },
	},
});

/**
 * The tail is shorter in a compact row: two characters and the extension,
 * not four. The two characters it gives up are drawn twice, once at the start
 * of the tail and once at the end of the stem, and the row's width decides
 * which copy shows, so the name reads the same either way.
 */
export const nameInTail = style({
	'@layer': {
		[cssLayerComponent]: {
			'@container': { [COMPACT]: { display: 'none' } },
		},
	},
});

export const nameInStem = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'none',
			'@container': { [COMPACT]: { display: 'inline' } },
		},
	},
});

/** The gap between the pieces of the status line. The dot sits in the middle of it. */
const STATUS_GAP = vars.space['3'];

/** The narrowest bar worth drawing. */
const PROGRESS_MIN_INLINE_SIZE = vars.space['8'];

/**
 * The line under the name: the size, then where the file is up to. It is one
 * line tall even when it is empty.
 *
 * With words alone, the size and the words sit side by side while there is
 * room. Words that do not fit beside the size drop under it and wrap there,
 * rather than be cut. The line clips sideways only, which hides the dot of
 * words that have dropped to the start of a line.
 *
 * With the bar, the line is held to one line: the size, the bar, then the
 * words. Words there is no room for beside the narrowest bar wrap out of the
 * line and are clipped whole, so the bar never loses its line to them.
 */
export const statusLineContainer = createContainer();

export const statusLine = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				color: vars.color.foreground.secondary,
				columnGap: STATUS_GAP,
				containerName: statusLineContainer,
				containerType: 'inline-size',
				// Between the size and words that have dropped under it.
				display: 'flex',
				flexWrap: 'wrap',
				fontSize: STATUS_LINE.fontSize,
				gridColumn: '2 / -1',
				gridRow: 2,
				lineHeight: STATUS_LINE.lineHeight,
				minBlockSize: '1lh',
				overflowX: 'clip',
				position: 'relative',
				rowGap: vars.space['1'],
			},
		},
	},

	variants: {
		progress: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: '1lh',
						overflowY: 'clip',
					},
				},
			},
			false: {},
		},
	},
});

/**
 * Room for a size such as "126.4 MB". Beside the bar the size takes at least
 * this much, so the bars down a list start at the same edge as well as end
 * at it, and can be compared by eye. A status line narrower than
 * `WIDTH_ALIGNED_BARS` has no room for that beside the narrowest bar and
 * a figure, so there the size takes only what it needs.
 */
const META_BESIDE_BAR_MIN_INLINE_SIZE = vars.space['10'];
const WIDTH_ALIGNED_BARS = 160;

/** The size keeps to one piece, and uses tabular figures so sizes line up down a list. */
export const meta = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				flexShrink: 0,
				fontVariantNumeric: 'tabular-nums',
				whiteSpace: 'nowrap',
			},
		},
	},

	variants: {
		besideBar: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						'@container': {
							[`${statusLineContainer} (width >= ${WIDTH_ALIGNED_BARS}px)`]:
								{
									minInlineSize:
										META_BESIDE_BAR_MIN_INLINE_SIZE,
								},
						},
					},
				},
			},
			false: {},
		},
	},
});

/**
 * The progress bar stays mounted and is taken out of the layout while it is
 * not shown, which also takes it out of the accessibility tree — a finished
 * file has no progress to report. Shown, it is one status line tall with the
 * bar in the middle of it, and takes the room the size and the words leave.
 *
 * Forced colours repaint every background with the page colour, which would
 * erase a bar drawn from two backgrounds, so the bar keeps its own colours
 * there. The property does nothing outside that mode.
 */
export const progress = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignContent: 'center',
				blockSize: '1lh',
				display: 'grid',
				flexBasis: PROGRESS_MIN_INLINE_SIZE,
				flexGrow: 1,
				forcedColorAdjust: 'none',
				minInlineSize: 0,
			},
		},
	},

	variants: {
		visible: {
			true: {},
			false: {
				'@layer': {
					[cssLayerComponent]: { display: 'none' },
				},
			},
		},
	},
});

/**
 * The bar's own track is close to the colour of the row, so an empty bar
 * would not be seen. This ring is drawn around it, and gives the bar its two
 * ends from the first moment.
 */
export const track = style({
	'@layer': {
		[cssLayerComponent]: {
			borderColor: vars.color.border.default,
			borderRadius: vars.border.radius.xsmall,
			borderStyle: 'solid',
			borderWidth: vars.border.width['1'],
			overflow: 'hidden',
		},
	},
});

export type StyledFileRowProgressProps = NonNullable<
	RecipeVariants<typeof progress>
>;

/**
 * Room for a three-digit percentage after the bar, in tabular figures.
 * Shorter figures are set against the end of it, so the bars down a list all
 * end at the same edge.
 */
const BAR_WORDS_MIN_INLINE_SIZE = '4ch';

const GLYPH_SPACE = `calc(${vars.icon.size.small} + ${vars.space['1']})`;

/**
 * The status in words, with the live region inside it. The live region has to
 * stay rendered while it is empty, so with nothing to show the box steps out
 * of the line instead of leaving it: an empty box in the line would still
 * take a gap. With a glyph, the words hang beside it, so a wrapped status
 * keeps a clean edge. Beside the bar the words stay in one piece.
 */
export const statusWords = recipe({
	variants: {
		shown: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						minInlineSize: 0,
						overflowWrap: 'anywhere',
						position: 'relative',
					},
				},
			},
			false: {
				'@layer': {
					[cssLayerComponent]: { position: 'absolute' },
				},
			},
		},
		withGlyph: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						paddingInlineStart: GLYPH_SPACE,
					},
				},
			},
			false: {},
		},
		besideBar: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						flexShrink: 0,
						fontVariantNumeric: 'tabular-nums',
						minInlineSize: BAR_WORDS_MIN_INLINE_SIZE,
						textAlign: 'end',
						whiteSpace: 'nowrap',
					},
				},
			},
			false: {},
		},
	},
});

/** The dot between the size and the words. It fills the gap before the words. */
export const separator = style({
	'@layer': {
		[cssLayerComponent]: {
			inlineSize: STATUS_GAP,
			insetBlockStart: 0,
			insetInlineEnd: '100%',
			position: 'absolute',
			textAlign: 'center',
		},
	},
});

const glyphBase = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			blockSize: '1lh',
			display: 'flex',
			inlineSize: vars.icon.size.small,
			insetBlockStart: 0,
			insetInlineStart: 0,
			justifyContent: 'center',
			position: 'absolute',
		},
	},
});

/**
 * The glyph before the words: a notched ring while the file is being worked
 * on, a tick or a warning for an outcome. It is one status line tall, so it
 * sits level with the first line of the words.
 */
export const glyph = styleVariants(
	{
		complete: vars.color.success.text,
		error: vars.color.alert.text,
		working: vars.color.foreground.secondary,
	},
	(color) => [glyphBase, { '@layer': { [cssLayerComponent]: { color } } }],
);

/**
 * The slot is as wide as its buttons. It sits in the first row and is one
 * name line tall, so its buttons are centred on the name. A button is taller
 * than the line and spills evenly over and under it, into the row's padding
 * and beside the status line, rather than stretching the row.
 */
export const actions = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			blockSize: NAME_LINE,
			columnGap: vars.space['2'],
			display: 'flex',
			gridColumn: 3,
			gridRow: 1,
			justifyContent: 'flex-end',
			// An icon-only button draws its glyph well inside its box. The
			// slot is pulled towards the edge, so the glyph, not the empty
			// box around it, lines up with the end of the status line.
			marginInlineEnd: `calc(${ACTION_SLOT_OUTDENT} * -1)`,
			marginInlineStart: COLUMN_GAP,
			minInlineSize: ACTION_SLOT_MIN_INLINE_SIZE,
			// In a compact row the buttons close up. Each keeps its own box,
			// well over the 24 by 24 minimum target, and the boxes do not
			// overlap.
			'@container': {
				[COMPACT]: {
					columnGap: vars.space['1'],
					marginInlineStart: COLUMN_GAP_COMPACT,
				},
			},
		},
	},
});

/**
 * The action slot is held even when it is empty, so the row keeps its places
 * when a button comes or goes. The name runs on into an empty slot rather
 * than being cut beside a gap.
 */
globalStyle(`${root}:has(> ${actions}:empty) > ${name}`, {
	'@layer': {
		[cssLayerComponent]: { gridColumn: '2 / -1' },
	},
});

const turn = keyframes({
	to: { transform: 'rotate(1turn)' },
});

/**
 * The ring turns while the file is being worked on. It moves by transform
 * alone, and stands still for a reader who has asked for less motion: the
 * ring and the words still say the file is being worked on.
 */
export const turning = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			'@media': {
				'(prefers-reduced-motion: no-preference)': {
					animationDuration: '1s',
					animationIterationCount: 'infinite',
					animationName: turn,
					animationTimingFunction: 'linear',
				},
			},
		},
	},
});

const fadeIn = keyframes({
	from: { opacity: 0 },
});

/**
 * An outcome that replaces another status fades in where the bar or the
 * words were. With the bar's last fill that is 350 ms in all. Opacity only,
 * so nothing around it moves; none at all for a reader who has asked for
 * less motion.
 */
export const fadingIn = style({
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
 * The outcome's glyph grows in as it fades, as the markers of
 * `StageStatusList` and the ticks of `StepProgress` do, in the same time as
 * the words.
 */
export const arriving = style({
	'@layer': {
		[cssLayerComponent]: {
			'@media': {
				[MOTION_OK]: {
					animation: `${arrive} ${vars.animation.duration.short} ${vars.animation.easing.decelerate}`,
				},
			},
		},
	},
});
