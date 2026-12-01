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
				selectors: {
					// The hover look of an interactive `FilterChip`.
					[selectors.hover]: {
						backgroundColor: vars.color.background.emphasisLight,
						borderColor: vars.color.border.emphasis,
					},
					[selectors.disabled]: {
						backgroundColor: vars.color.background.emphasisInactive,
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

export const media = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			blockSize: MEDIA_SIZE,
			borderRadius: vars.border.radius.xsmall,
			display: 'flex',
			flexShrink: 0,
			inlineSize: MEDIA_SIZE,
			justifyContent: 'center',
			overflow: 'hidden',
			// So media that positions itself is placed against, and clipped
			// by, the square rather than the whole card.
			position: 'relative',
		},
	},
});

/**
 * An image fills the square and is cropped to it, whatever size it arrives at,
 * so one that is still loading, or has failed, reserves the same room.
 */
globalStyle(`${media} > img`, {
	'@layer': {
		[cssLayerComponent]: {
			blockSize: '100%',
			inlineSize: '100%',
			objectFit: 'cover',
		},
	},
});

/**
 * `minInlineSize: 0` lets the column shrink below its longest word, and
 * `overflowWrap` then breaks that word rather than letting it push the
 * trailing slot out of the card.
 */
export const content = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flexBasis: 0,
			flexDirection: 'column',
			flexGrow: 1,
			minInlineSize: 0,
			overflowWrap: 'anywhere',
			rowGap: vars.space['1'],
		},
	},
});

/**
 * The trailing slot keeps its natural width up to a quarter of the card, then
 * wraps, so a long status cannot squeeze the copy out or spill past the edge.
 * A quarter, not a third: with media beside the copy at 320px, a third left
 * the copy narrower than the slot.
 * Content that cannot wrap is clipped at that width instead.
 */
export const trailing = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flexShrink: 0,
			maxInlineSize: 'calc(100% / 4)',
			overflow: 'hidden',
			overflowWrap: 'anywhere',
			textAlign: 'end',
		},
	},
});

/**
 * The default chevron points the way the card leads, so it flips where the
 * inline direction does. Custom trailing content is left as the caller drew
 * it.
 */
export const chevron = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				'&:dir(rtl)': {
					transform: 'scaleX(-1)',
				},
			},
		},
	},
});
