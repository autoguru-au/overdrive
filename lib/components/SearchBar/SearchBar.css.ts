import {
	createContainer,
	globalLayer,
	globalStyle,
	style,
} from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { sprinkles } from '../../styles/sprinkles.css';
import { overdriveTokens as tokens } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

const hideWebkitAppearance = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				'&::-webkit-search-cancel-button, &::-webkit-search-decoration':
					{
						appearance: 'none',
					},
			},
		},
	},
});

const placeholder = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				'&::placeholder': {
					color: tokens.color.gamut.gray['400'],
				},
				'&:disabled::placeholder': {
					color: tokens.color.gamut.gray['300'],
				},
			},
		},
	},
});

export const searchBarStyle = style([
	{
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				backgroundColor: tokens.color.background.default,
				borderColor: tokens.border.colours.gray,
				borderRadius: tokens.border.radius['md'],
				borderStyle: 'solid',
				borderWidth: tokens.border.width[2],
				color: tokens.color.gamut.gray['400'],
				display: 'flex',
				gap: tokens.space[2],
				padding: `0 ${tokens.space[4]}`,
				selectors: {
					'&:focus, &[data-focus], &[data-focused]': {
						borderColor: tokens.border.colours.dark,
						color: tokens.color.gamut.gray['900'],
					},
					'&:disabled, &[data-disabled]': {
						borderColor: tokens.border.colours.light,
						color: tokens.color.gamut.gray['300'],
						cursor: 'not-allowed',
					},
					'&:hover:not(:disabled,[data-disabled]), &[data-hover]:not(:disabled,[data-disabled])':
						{
							cursor: 'text',
						},
					'&:hover:not(:focus,[data-focus],[data-focused]):not(:disabled,[data-disabled]), &[data-hover]:not(:focus,[data-focus],[data-focused]):not(:disabled,[data-disabled])':
						{
							backgroundColor: tokens.border.colours.light,
							borderColor: tokens.border.colours.light,
						},
				},
			},
		},
	},
	focusOutlineStyle,
]);

export const inputStyle = style([
	{
		'@layer': {
			[cssLayerComponent]: {
				background: 'transparent',
				borderWidth: 0,
				cursor: 'inherit',
				fontSize: tokens.typography.size[8].fontSize,
				height: '72px',
				outlineStyle: 'none',
				textAlign: 'center',
				width: '100%',
			},
		},
	},
	hideWebkitAppearance,
	placeholder,
]);

export const clearButtonVariants = recipe({
	base: [
		sprinkles({
			alignItems: 'center',
			borderStyle: 'none',
			justifyContent: 'center',
			opacity: '1',
			p: 'none',
			pointerEvents: 'auto',
			position: 'relative',
			size: '6',
		}),
		{
			'@layer': {
				[cssLayerComponent]: {
					background: 'transparent',
					cursor: 'pointer',
				},
			},
		},
	],
	variants: {
		hasValue: {
			false: {},
		},
		isFocused: {
			false: {},
		},
	},
	compoundVariants: [
		{
			variants: { hasValue: false },
			style: sprinkles({ display: 'none' }),
		},
		{
			variants: { hasValue: true, isFocused: false },
			style: sprinkles({ opacity: '0', pointerEvents: 'none' }),
		},
		{
			variants: { hasValue: true, isFocused: true },
			style: sprinkles({ display: 'flex' }),
		},
	],
});

export const fieldWrapper = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flexGrow: 1,
		},
	},
});

/**
 * A bar with a slot is a query container, so the slot and the input answer to
 * the width of the bar they are in and not to the width of the screen. A bar
 * without a slot is not a container and is laid out as it always has been.
 *
 * The bar is roomy from 480px wide, the width at which a twenty-character
 * line of its type fits beside two controls. A container query measures the
 * room inside the bar's padding and border and cannot read a token, so the
 * width is written out: 480px less the bar's two 16px paddings and two 2px
 * borders.
 */
const END_SLOT_ROOMY_WIDTH = '444px';
const searchBarContainer = createContainer();
const roomyBar = `${searchBarContainer} (width >= ${END_SLOT_ROOMY_WIDTH})`;
const narrowBar = `${searchBarContainer} (width < ${END_SLOT_ROOMY_WIDTH})`;

/**
 * A disabled bar with a slot stays legible. Its fill is the inactive grey,
 * which says it cannot be used, and its edge, search icon and placeholder
 * take Overdrive's disabled tokens. The icon and the placeholder take the
 * disabled content colour, which reads at more than 4.5:1 on the fill.
 *
 * Overdrive's disabled border token is too faint to show the bar's edge, so
 * the border takes the disabled surface colour, the strongest disabled token
 * there is. It holds 3:1 against a white page and no more, a little under on
 * a grey one. The fill is the grey the bar takes on hover; the border is what
 * tells a disabled bar from a hovered one.
 *
 * A bar without a slot keeps its own disabled look.
 *
 * A query container takes no width from its content, so a bar with a slot
 * would shrink to its padding in a parent that sizes it to its content (a
 * flex row, a centred column, `fit-content`). It takes the full width of
 * its parent instead, which is what a block-level bar does anyway.
 */
export const searchBarWithEndSlotStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			boxSizing: 'border-box',
			containerName: searchBarContainer,
			containerType: 'inline-size',
			inlineSize: '100%',
			selectors: {
				'&:disabled, &[data-disabled]': {
					backgroundColor: tokens.color.background.emphasisInactive,
					borderColor: tokens.color.interactive.surfaceDisabled,
					color: tokens.color.interactive.contentDisabled,
				},
			},
		},
	},
});

/**
 * Room for two controls at the end of the bar, sized for the largest `Button`
 * and the gap between a pair of them. In a roomy bar the room is a minimum,
 * held whether the slot is full, half full or empty, so the input beside it
 * keeps one width; only content wider than that widens the slot. A narrow bar
 * has no room to hold back, so there the slot is as wide as what is in it and
 * the input takes the rest. There the controls also sit closer together and
 * closer to the end of the bar, which with two small `Button`s leaves room
 * for a short placeholder such as "Ask anything" on a 320px screen.
 *
 * The slot is as tall as the bar in every one of those states, with its
 * controls centred in it. It reaches a little into the bar's end padding, so
 * in a roomy bar a control as tall as the largest `Button` sits as far from
 * the end of the bar as it does from the top and the bottom. A narrow bar
 * gives that evenness up for room.
 *
 * The slot belongs to the controls in it. A press in it does not focus the
 * input, so it does not take the bar's text cursor either. A slot with
 * nothing in it has no controls to keep a press for, so it lets the pointer
 * through to the bar: the room it holds hovers, shows the text cursor and
 * focuses the input like the rest of the bar.
 */
const END_SLOT_GAP = tokens.space[2];
const END_SLOT_CONTROL_SIZE = tokens.space[9];

export const endSlotStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			alignSelf: 'stretch',
			cursor: 'default',
			display: 'flex',
			flexShrink: 0,
			gap: END_SLOT_GAP,
			justifyContent: 'flex-end',
			marginInlineEnd: `calc(${tokens.space[1]} * -1)`,
			selectors: {
				'&:empty': {
					pointerEvents: 'none',
				},
			},
			'@container': {
				[narrowBar]: {
					gap: tokens.space[1],
					marginInlineEnd: `calc(${tokens.space[2]} * -1)`,
				},
				[roomyBar]: {
					minInlineSize: `calc(${END_SLOT_CONTROL_SIZE} * 2 + ${END_SLOT_GAP})`,
				},
			},
		},
	},
});

/**
 * `focusOutlineStyle`, and `TextLink`'s own focus ring, ring an element that
 * has focus and also any element inside a `[data-focus-visible]` ancestor.
 * The bar carries that attribute while its input has keyboard focus, which
 * would ring every such control in the slot along with the bar. This takes
 * the ring back off everything in the slot. No control in the slot can have
 * focus while the bar carries the attribute, because only the input sets it,
 * so a control's own ring is never removed.
 *
 * It is unlayered because those rings are: a layered rule could not win over
 * them.
 */
globalStyle(`${searchBarStyle}[data-focus-visible] ${endSlotStyle} *`, {
	outline: 'none',
});

/**
 * The bar's hover look says "press to type", which is not true over the slot,
 * and its fill is the same grey a minimal `Button` uses for its own hover. So
 * while the pointer is over the slot the bar keeps its resting look. A
 * browser without `:has()` skips the rule and shows the bar's hover look
 * there, as it would anywhere else on the bar.
 *
 * The resting border is the legacy `border.colours.gray`; this uses its
 * semantic twin `color.border.default`, which has the same value in every
 * theme Overdrive ships, because new styles take semantic tokens only.
 */
globalStyle(
	`${searchBarStyle}:has(${endSlotStyle}:hover):not(:focus,[data-focus],[data-focused]):not(:disabled,[data-disabled])`,
	{
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: tokens.color.background.default,
				borderColor: tokens.color.border.default,
			},
		},
	},
);

/**
 * The slot takes room from the input, so text is more likely to be longer
 * than the input beside a slot. There, a placeholder or a value that does not
 * fit ends in an ellipsis in place of a hard cut through a letter. The whole
 * text is still in the field: the browser drops the ellipsis while the input
 * has focus, so the text can be read and edited from end to end.
 *
 * In a narrow bar the oversized type would leave room for three or four
 * letters beside the controls, so the type steps down there and a short
 * placeholder, or the words being typed, can be read. The input gives up the
 * browser's own inline padding there as well, which is room for one more
 * letter. A value being edited keeps a little of it at the end, where the
 * clear button then follows the text, so the button does not read as the
 * value's last character. The search icon steps down with the type
 * (`searchIconWithEndSlotStyle`).
 *
 * A disabled input, its placeholder and any value in it, takes the disabled
 * content colour, as the bar's search icon does.
 *
 * Only a bar with a slot takes this. A bar without one sets and cuts its text
 * as it always has.
 */
export const inputWithEndSlotStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			textOverflow: 'ellipsis',
			selectors: {
				'&:disabled, &:disabled::placeholder': {
					color: tokens.color.interactive.contentDisabled,
				},
			},
			'@container': {
				[narrowBar]: {
					fontSize: tokens.typography.size[5].fontSize,
					paddingInline: 0,
					selectors: {
						'&:focus:not(:placeholder-shown)': {
							paddingInlineEnd: tokens.space[1],
						},
					},
				},
			},
		},
	},
});

/**
 * The search icon of a bar with a slot. It is sized to the bar's type: in a
 * narrow bar, where the type steps down, the icon does too and hands the room
 * to the input. It also sits a little into the bar's start padding there,
 * as the controls do at the end.
 *
 * `Icon` sets its size in an unlayered rule, which a layered rule could not
 * win over, so this is unlayered as well and names the bar to outrank it.
 */
export const searchIconWithEndSlotStyle = style({});

globalStyle(`${searchBarWithEndSlotStyle} > ${searchIconWithEndSlotStyle}`, {
	'@container': {
		[narrowBar]: {
			height: tokens.icon.size.medium,
			marginInlineStart: `calc(${tokens.space[1]} * -1)`,
			width: tokens.icon.size.medium,
		},
	},
});
