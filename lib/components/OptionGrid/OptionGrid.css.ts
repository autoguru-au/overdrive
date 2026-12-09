import {
	createContainer,
	globalLayer,
	globalStyle,
	style,
} from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { selectors } from '../../styles/selectors';
import { sprinkles } from '../../styles/sprinkles.css';
import { breakpoints } from '../../themes/makeTheme';
import { overdriveTokens as tokens } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

// === Container styles

export const gridContainer = createContainer();
export const gridContainerStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			containerName: gridContainer,
			containerType: 'inline-size',
		},
	},
});

// === Grid styles

const minWidth1200 = '(min-width: 1200px)';
const repeat2Col = 'repeat(2, 1fr)';
const repeat3Col = 'repeat(3, 1fr)';
const repeat4Col = 'repeat(4, 1fr)';
const repeat5Col = 'repeat(5, 1fr)';

const grid4ColStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			'@container': {
				[`${gridContainer} (min-width: ${breakpoints.mobile})`]: {
					gridTemplateColumns: repeat2Col,
				},
				[`${gridContainer} (min-width: ${breakpoints.tablet})`]: {
					gridTemplateColumns: repeat3Col,
				},
				[`${gridContainer} (min-width: ${breakpoints.desktop})`]: {
					gridTemplateColumns: repeat4Col,
				},
			},
		},
	},
});

export const gridVariants = recipe({
	base: sprinkles({
		display: 'grid',
		gridColumns: { mobile: '1' },
		gap: '3',
	}),
	variants: {
		columns: {
			'1': {},
			'2': {
				'@layer': {
					[cssLayerComponent]: {
						'@container': {
							[`${gridContainer} (min-width: 640px)`]: {
								gridTemplateColumns: repeat2Col,
							},
							[`${gridContainer} ${minWidth1200}`]: {
								gridTemplateColumns: repeat3Col,
							},
						},
					},
				},
			},
			'3': {
				'@layer': {
					[cssLayerComponent]: {
						'@container': {
							[`${gridContainer} (min-width: 550px)`]: {
								gridTemplateColumns: repeat2Col,
							},
							[`${gridContainer} (min-width: ${breakpoints.desktop})`]:
								{
									gridTemplateColumns: repeat3Col,
								},
						},
					},
				},
			},
			'4': grid4ColStyle,
			'5': [
				grid4ColStyle,
				{
					'@layer': {
						[cssLayerComponent]: {
							'@container': {
								[`${gridContainer} ${minWidth1200}`]: {
									gridTemplateColumns: repeat5Col,
								},
							},
						},
					},
				},
			],
		},
	},
	defaultVariants: {
		columns: '2',
	},
});

export type GridVariants = NonNullable<RecipeVariants<typeof gridVariants>>;

// === Option item styles

const optionTransition = style({
	'@layer': {
		[cssLayerComponent]: {
			transition: `background ${tokens.animation.duration.quick} ease-in, border-color ${tokens.animation.duration.quick} ease-in`,
		},
	},
});

export const gridItemContainerStyle = style([
	sprinkles({
		alignItems: 'center',
		borderRadius: 'md',
		borderStyle: 'solid',
		borderWidth: '1',
		display: 'flex',
		gap: '2',
		px: '4',
		py: '3',
		position: 'relative',
		userSelect: 'none',
	}),
	{
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: tokens.color.background.default,
				borderColor: tokens.border.colours.gray,
				minHeight: '80px',
			},
		},
	},
]);

export const gridItemStyle = style([
	gridItemContainerStyle,
	{
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: tokens.color.background.default,
				borderColor: tokens.border.colours.gray,
				minHeight: '80px',
				selectors: {
					[selectors.hover]: {
						cursor: 'pointer',
					},
					[selectors.selected]: {
						backgroundColor: tokens.color.background.default,
						borderColor: tokens.border.colours.dark,
					},
					[`${selectors.hoverNotSelected}, ${selectors.focusVisibleNotSelected}`]:
						{
							backgroundColor: tokens.border.colours.light,
							borderColor: tokens.border.colours.light,
						},
					[`&[data-selected]:after`]: {
						borderRadius: 'inherit',
						content: '',
						display: 'block',
						height: '100%',
						left: 0,
						outlineColor: tokens.color.gamut.gray['900'],
						outlineStyle: 'solid',
						outlineWidth: tokens.border.width[2],
						position: 'absolute',
						top: 0,
						width: '100%',
					},
					[selectors.disabled]: {
						backgroundColor: tokens.color.gamut.gray['100'],
						borderColor: 'transparent',
						color: tokens.color.gamut.gray['500'],
						cursor: 'not-allowed',
					},
				},
			},
		},
	},
	optionTransition,
	focusOutlineStyle,
]);

// === Indicator styles

export const indicatorStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			height: '26px',
			width: '26px',
		},
	},
});

export const checkboxStyle = style([
	sprinkles({
		alignItems: 'center',
		borderColor: 'default',
		borderRadius: 'sm',
		borderStyle: 'solid',
		borderWidth: '1',
		display: 'flex',
		flexShrink: '0',
		justifyContent: 'center',
		size: '6',
	}),
	{
		'@layer': {
			[cssLayerComponent]: {
				color: 'transparent',
				selectors: {
					[selectors.selected]: {
						backgroundColor: tokens.color.foreground.primary,
						color: tokens.color.background.default,
					},
					[`${selectors.hoverNotSelected}, ${selectors.focusVisibleNotSelected}`]:
						{
							backgroundColor: tokens.color.gamut.gray['300'],
							color: tokens.color.background.default,
						},
					[selectors.disabled]: {
						borderColor: tokens.color.gamut.gray['200'],
					},
				},
			},
		},
	},
	optionTransition,
]);

const pseudoRadio = style({
	'@layer': {
		[cssLayerComponent]: {
			selectors: {
				'&:after': {
					borderRadius: 'inherit',
					content: '',
					display: 'block',
					height: '100%',
					left: 0,
					position: 'absolute',
					top: 0,
					transform: 'scale(0.475)',
					width: '100%',
				},
				[`${selectors.hover}:after, ${selectors.focusVisible}:after`]: {
					background: tokens.color.gamut.gray['200'],
				},
				[`&[data-selected]:after`]: {
					background: tokens.color.gamut.white,
				},
			},
		},
	},
});

export const radioButtonStyle = style([
	sprinkles({
		alignItems: 'center',
		borderRadius: 'full',
		borderStyle: 'solid',
		borderWidth: '1',
		position: 'relative',
		size: '6',
	}),
	{
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: tokens.color.background.default,
				borderColor: tokens.border.colours.gray,
				selectors: {
					[selectors.selected]: {
						backgroundColor: tokens.color.foreground.primary,
						borderColor: tokens.border.colours.dark,
					},
					[`${selectors.hoverNotSelected}, ${selectors.focusVisibleNotSelected}`]:
						{
							backgroundColor: tokens.color.gamut.gray['300'],
							borderColor: tokens.color.gamut.gray['300'],
						},
					[selectors.disabled]: {
						backgroundColor: tokens.color.gamut.gray['100'],
						borderColor: tokens.color.gamut.gray['200'],
					},
				},
			},
		},
	},
	pseudoRadio,
	optionTransition,
]);

// === Media styles

/**
 * A fixed square box, so an option is the same size before and after its
 * media loads, and with or without it while its copy fits.
 */
export const mediaStyle = style([
	sprinkles({
		alignItems: 'center',
		borderRadius: 'sm',
		display: 'flex',
		flexShrink: '0',
		justifyContent: 'center',
		overflow: 'hidden',
	}),
	{
		'@layer': {
			[cssLayerComponent]: {
				blockSize: tokens.space[9],
				inlineSize: tokens.space[9],
			},
		},
	},
]);

globalStyle(`${mediaStyle} > *`, {
	'@layer': {
		[cssLayerComponent]: {
			maxBlockSize: '100%',
			maxInlineSize: '100%',
		},
	},
});

globalStyle(
	`${mediaStyle} > img, ${mediaStyle} > picture, ${mediaStyle} > picture > img, ${mediaStyle} > video, ${mediaStyle} > svg`,
	{
		'@layer': {
			[cssLayerComponent]: {
				blockSize: '100%',
				inlineSize: '100%',
			},
		},
	},
);

globalStyle(
	`${mediaStyle} > img, ${mediaStyle} > picture > img, ${mediaStyle} > video`,
	{
		'@layer': {
			[cssLayerComponent]: {
				objectFit: 'cover',
			},
		},
	},
);

/**
 * A photo or video in a disabled option fades with it, as a disabled Button
 * does. An icon is left alone: it already takes the disabled text colour.
 */
globalStyle(`${gridItemStyle}[data-disabled] ${mediaStyle} :is(img, video)`, {
	'@layer': {
		[cssLayerComponent]: {
			opacity: '0.3',
		},
	},
});

// === Label styles

export const labelStyle = sprinkles({ fontSize: '4' });
export const descriptionStyle = sprinkles({ fontSize: '2' });

// === Tag styles

/**
 * An option that has media, or sits in a grid with tags, can be narrower than
 * its copy, so a long tag or word never widens one column of the grid.
 */
export const gridItemShrinkStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			minInlineSize: 0,
		},
	},
});

/**
 * The text column of an option that has media, or sits in a grid with tags.
 * It takes the room that is left whatever it holds, so a longer tag moves
 * nothing beside it, and long copy wraps inside it.
 */
export const contentContainer = createContainer();

/**
 * The narrowest text column that shows a tag. Below it a tag could show only
 * a few letters, so it is not shown at all. A container query cannot read a
 * theme variable, so this is a length: the size of space 12.
 */
const narrowestTagColumn = '96px';

export const contentStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			containerName: contentContainer,
			containerType: 'inline-size',
			flexBasis: 0,
			flexGrow: 1,
			minInlineSize: 0,
			overflowWrap: 'anywhere',
		},
	},
});

/**
 * A line of fixed height above the label of an option with a tag, so no tag
 * makes an option taller than another. The tag is centred in it and clipped
 * to it. Text in a tag of your own is set at the small size and a heavier
 * weight, so it reads as a tag and not as a second label or description.
 *
 * In a text column too narrow for it the tag is not painted. It keeps its
 * line, so nothing moves, and stays in the option's accessible name.
 */
export const tagSlotStyle = style([
	sprinkles({
		alignItems: 'center',
		display: 'flex',
		overflow: 'hidden',
	}),
	{
		'@layer': {
			[cssLayerComponent]: {
				blockSize: tokens.space[6],
				fontSize: tokens.typography.size[2].fontSize,
				fontWeight: tokens.typography.fontWeight.semiBold,
				lineHeight: tokens.typography.size[2].lineHeight,
				whiteSpace: 'nowrap',
				'@container': {
					[`${contentContainer} (max-width: ${narrowestTagColumn})`]:
						{
							opacity: 0,
						},
				},
			},
		},
	},
]);

/**
 * An option without a tag, in a grid with tags, keeps the room of the tag
 * slot: half above its copy and half below. It is then as tall as an option
 * with a tag, and its copy stays centred instead of sitting under an empty
 * line.
 */
export const contentNoTagStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			paddingBlock: `calc(${tokens.space[6]} / 2)`,
		},
	},
});

/**
 * A tag wider than its option is cut short. Text directly in the tag element
 * ends in an ellipsis; a tag that lays out children of its own is clipped.
 */
globalStyle(`${tagSlotStyle} > *`, {
	'@layer': {
		[cssLayerComponent]: {
			maxInlineSize: '100%',
			minInlineSize: 0,
			overflow: 'hidden',
			textOverflow: 'ellipsis',
		},
	},
});
