import { globalLayer, globalStyle, style } from '@vanilla-extract/css';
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
 * Room for two controls at the end of the bar, sized for the largest `Button`
 * and the gap between a pair of them. The room is a minimum, held whether the
 * slot is full, half full or empty, so the input beside it keeps one width;
 * only content wider than that widens the slot. The slot is as tall as the bar
 * in every one of those states, with its controls centred in it.
 *
 * The slot belongs to the controls in it. A press in it does not focus the
 * input, so it does not take the bar's text cursor either.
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
			minInlineSize: `calc(${END_SLOT_CONTROL_SIZE} * 2 + ${END_SLOT_GAP})`,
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
