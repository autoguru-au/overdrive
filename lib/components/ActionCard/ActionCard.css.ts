import { globalLayer, globalStyle, style } from '@vanilla-extract/css';

import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { selectors } from '../../styles/selectors';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The media slot is a fixed square, so an icon, an image that is still loading
 * and an image that failed all occupy the same box.
 */
const MEDIA_SIZE = vars.space['9'];

/**
 * The minimum height, padding and border of an `OptionGrid` item, so the two
 * cards sit together. A card whose heading and description each fit on one
 * line is this tall with or without the description, media or trailing
 * content, so a row of mixed cards keeps one height. Copy that wraps grows the
 * card past it.
 */
const MIN_BLOCK_SIZE = vars.space['11'];

/** What `selectors.disabled` matches, for use inside `:not()`. */
const DISABLED = ':disabled, [data-disabled], [aria-disabled="true"]';
/** The card while it is pressed. `data-pressed` holds the state for a story. */
const PRESSED = `:is(:active, [data-pressed]):not(${DISABLED})`;

/**
 * Colours ease between states at the pace of `FilterChip`, whose hover look
 * the card takes. Left out for those who ask for less motion.
 */
const colourTransition = (...properties: string[]) => ({
	'(prefers-reduced-motion: no-preference)': {
		transition: properties
			.map(
				(property) =>
					`${property} ${vars.animation.duration.short} ${vars.animation.easing.standard}`,
			)
			.join(', '),
	},
});

export const root = style([
	{
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				backgroundColor: vars.color.background.default,
				borderColor: vars.color.border.default,
				borderRadius: vars.border.radius.small,
				borderStyle: 'solid',
				borderWidth: vars.border.width['1'],
				boxSizing: 'border-box',
				color: vars.color.foreground.primary,
				columnGap: vars.space['3'],
				cursor: 'pointer',
				display: 'flex',
				// A button does not inherit its text styles by default, so
				// without these four a button card in a container that styles
				// its text would set its copy differently from a link card.
				font: 'inherit',
				inlineSize: '100%',
				letterSpacing: 'inherit',
				minBlockSize: MIN_BLOCK_SIZE,
				paddingBlock: vars.space['3'],
				paddingInline: vars.space['4'],
				textAlign: 'start',
				textDecoration: 'none',
				textTransform: 'inherit',
				wordSpacing: 'inherit',
				'@media': colourTransition('background-color', 'border-color'),
				selectors: {
					// The hover look of an interactive `FilterChip`.
					[selectors.hover]: {
						backgroundColor: vars.color.background.emphasisLight,
						borderColor: vars.color.border.emphasis,
					},
					// Pressed: a step darker than hover, so a click or a
					// tap is answered before the page moves on.
					// It lands at once and eases back out: a quick tap would
					// otherwise be over before the colour arrived.
					[`&${PRESSED}`]: {
						backgroundColor: vars.color.background.emphasisInactive,
						borderColor: vars.color.border.emphasis,
						transitionDuration: '0s',
					},
					// Disabled recedes: the lightest fill, a muted border
					// and muted copy.
					[selectors.disabled]: {
						backgroundColor: vars.color.background.emphasisLight,
						borderColor: vars.color.interactive.borderMuted,
						color: vars.color.interactive.contentDisabled,
						cursor: 'not-allowed',
						// Forced colours replace the tokens above. A disabled
						// button is already drawn in the system's disabled
						// colour; an anchor with no `href` is not, so name it.
						'@media': {
							'(forced-colors: active)': {
								borderColor: 'GrayText',
								color: 'GrayText',
							},
						},
					},
				},
			},
		},
	},
	focusOutlineStyle,
]);

/**
 * The copy and what trails it, as one column after the media. It fills the
 * card's height, so the default chevron can be placed from the top of it.
 */
export const body = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			alignSelf: 'stretch',
			columnGap: vars.space['3'],
			display: 'flex',
			flexBasis: 0,
			flexGrow: 1,
			minInlineSize: 0,
		},
	},
});

/**
 * Custom trailing content sits beside the copy while there is room for it and
 * for the copy's share of the column. When there is not, it moves to a line
 * of its own beneath the copy, on the copy's leading edge, where it has the
 * column's whole width. So a status is shown in full at any width, and is
 * never squeezed into a sliver beside the copy.
 */
export const trailingWraps = style({
	'@layer': {
		[cssLayerComponent]: {
			alignContent: 'center',
			flexWrap: 'wrap',
			rowGap: vars.space['2'],
		},
	},
});

/**
 * How far the square sits from the top of the card's content: the distance
 * that centres it in a card of the minimum height. It keeps that distance in
 * a taller card, so the square stays level with the heading rather than
 * drifting to the middle of a long description.
 */
const MEDIA_INSET = `calc((${MIN_BLOCK_SIZE} - ${MEDIA_SIZE}) / 2 - ${vars.space['3']} - ${vars.border.width['1']})`;

/**
 * The square is a tinted tile, so an icon has the same box and the same
 * leading edge as an image in the card above or below it. An image covers
 * the tile; until it loads, or if it fails, the tile holds its place.
 */
export const media = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			alignSelf: 'flex-start',
			backgroundColor: vars.color.background.emphasisInactive,
			blockSize: MEDIA_SIZE,
			borderRadius: vars.border.radius.xsmall,
			display: 'flex',
			flexShrink: 0,
			inlineSize: MEDIA_SIZE,
			justifyContent: 'center',
			marginBlockStart: MEDIA_INSET,
			overflow: 'hidden',
			// So media that positions itself is placed against, and clipped
			// by, the square rather than the whole card.
			position: 'relative',

			'@media': colourTransition('background-color'),
			selectors: {
				// A pressed card takes the tile's colour, so the tile moves
				// a step darker to stay in view.
				[`${root}${PRESSED} &`]: {
					backgroundColor: vars.color.background.inactive,
					transitionDuration: '0s',
				},
			},
		},
	},
});

/**
 * An image fills the square and is cropped to it, whatever size it arrives at,
 * so one that is still loading, or has failed, reserves the same room. It
 * takes the tile's colour behind it, so the tile shows until it has loaded.
 */
globalStyle(`${media} > img`, {
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: 'inherit',
			blockSize: '100%',
			inlineSize: '100%',
			objectFit: 'cover',
		},
	},
});

/** How far a disabled card's image fades, as a disabled `ToggleButtons` item does. */
const DISABLED_IMAGE_OPACITY = 0.6;

/**
 * A disabled card mutes its image as it mutes its copy: drained of colour and
 * faded, so a photograph does not stay the loudest thing on a card that is
 * unavailable.
 */
globalStyle(`${root}:is(${DISABLED}) ${media} > img`, {
	'@layer': {
		[cssLayerComponent]: {
			filter: 'grayscale(1)',
			opacity: DISABLED_IMAGE_OPACITY,
		},
	},
});

/**
 * A browser draws an image's own `::after` only when the image has failed,
 * in place of the picture. Filled with the tile's colour, it covers the
 * broken-image mark some browsers draw there, so a failed image leaves a
 * clean tile.
 */
globalStyle(`${media} > img::after`, {
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: 'inherit',
			content: '""',
			inset: 0,
			position: 'absolute',
		},
	},
});

/**
 * `minInlineSize: 0` lets the column shrink below its longest word, and
 * `overflowWrap` then breaks that word rather than letting it push the
 * trailing slot out of the card. Where the browser has a dictionary for the
 * language of the page, `hyphens` breaks it at a syllable, with a hyphen,
 * and leaves at least four letters before it and five after.
 *
 * Beside custom trailing content the copy starts from half the column, the
 * share it keeps before the trailing content moves beneath, and takes all the
 * room that is left over.
 */
export const content = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexBasis: 0,
			flexDirection: 'column',
			flexGrow: 1,
			hyphenateLimitChars: 'auto 4 5',
			hyphens: 'auto',
			minInlineSize: 0,
			overflowWrap: 'anywhere',
			rowGap: vars.space['1'],

			selectors: {
				[`${trailingWraps} > &`]: {
					flexBasis: '50%',
					flexGrow: 9999,
				},
			},
		},
	},
});

/**
 * The trailing slot keeps its natural width beside the copy, at the end edge
 * of the card. Once it has moved beneath, it takes the whole line and starts
 * on the copy's leading edge, so the card keeps one edge for its text. It is
 * never wider than the card, and wraps between words when it would be.
 *
 * No word is broken in two. Content that cannot wrap and is wider than the
 * whole card ends in an ellipsis: a last resort, with most of it still in
 * view.
 */
export const trailing = style({
	'@layer': {
		[cssLayerComponent]: {
			hyphenateLimitChars: 'auto 4 5',
			hyphens: 'auto',
			maxInlineSize: '100%',
			overflow: 'hidden',
			textAlign: 'start',
			textOverflow: 'ellipsis',

			selectors: {
				// Next to nothing beside the copy, which takes the room that
				// is left; the whole line once it has one to itself.
				[`${trailingWraps} > &`]: {
					flexGrow: 1,
				},
			},
		},
	},
});

const CHEVRON_NUDGE = `translateX(${vars.space['1']})`;
/** The card being pointed at or focused from the keyboard, and not disabled. */
const ENGAGED = `${root}:is(:hover, [data-hover], :focus-visible, [data-focus-visible]):not(${DISABLED})`;

/**
 * The default chevron points the way the card leads, so it flips where the
 * inline direction does. Custom trailing content is left as the caller drew
 * it.
 *
 * It sits on the centre line of the media square, in a box of the square's
 * height placed the same distance from the top. So the two stay level with
 * each other, and with the heading, however far the copy runs.
 *
 * It moves a step the way it points while the card is hovered or focused: the
 * card saying where a click will take you. The move is a transform, so it
 * shifts nothing else, and it is left out for those who ask for less motion.
 */
export const chevron = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			alignSelf: 'flex-start',
			blockSize: MEDIA_SIZE,
			display: 'flex',
			flexShrink: 0,
			marginBlockStart: MEDIA_INSET,
			// The glyph sits a step inside its box. Pulled out by that step,
			// its tip meets the edge that trailing text ends on.
			marginInlineEnd: `calc(-1 * ${vars.space['1']})`,
			transition: `transform ${vars.animation.duration.short} ${vars.animation.easing.standard}`,

			selectors: {
				'&:dir(rtl)': {
					transform: 'scaleX(-1)',
				},
			},

			'@media': {
				'(prefers-reduced-motion: no-preference)': {
					selectors: {
						[`${ENGAGED} &`]: {
							transform: CHEVRON_NUDGE,
						},
						[`${ENGAGED} &:dir(rtl)`]: {
							transform: `scaleX(-1) ${CHEVRON_NUDGE}`,
						},
					},
				},
				'(prefers-reduced-motion: reduce)': {
					transition: 'none',
				},
			},
		},
	},
});
