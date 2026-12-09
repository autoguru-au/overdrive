import {
	createContainer,
	globalLayer,
	style,
	type StyleRule,
} from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { elementReset } from '../../styles/elementReset.css';
import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { selectors } from '../../styles/selectors';
import { sprinkles } from '../../styles/sprinkles.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

import { WIDTH_COMPACT_ORIENTATION } from './constants';

globalLayer(LAYER_ORDER);

const TOGGLE_BUTTON_HEIGHT = '40px';

export const toggleButtonsContainer = createContainer();
export const toggleButtonsContainerStyle = style({
	'@layer': {
		[cssLayerComponent]: {
			containerName: toggleButtonsContainer,
			containerType: 'inline-size',
		},
	},
});

const COLUMNS_ROW = 'repeat(auto-fit, minmax(0, 1fr))';
const COLUMNS_STACKED = '1fr';

export const toggleButtonGroup = recipe({
	base: [
		{
			'@layer': {
				[cssLayerComponent]: {
					color: vars.color.gamut.gray[500],
					display: 'grid',
				},
			},
		},
	],
	variants: {
		orientation: {
			auto: {
				'@layer': {
					[cssLayerComponent]: {
						gridTemplateColumns: COLUMNS_STACKED,
						'@container': {
							[`${toggleButtonsContainer} (width >= ${WIDTH_COMPACT_ORIENTATION}px)`]:
								{
									gridTemplateColumns: COLUMNS_ROW,
								},
						},
					},
				},
			},
			horizontal: {
				'@layer': {
					[cssLayerComponent]: {
						gridTemplateColumns: COLUMNS_ROW,
					},
				},
			},
			vertical: {
				'@layer': {
					[cssLayerComponent]: {
						gridTemplateColumns: COLUMNS_STACKED,
					},
				},
			},
		},
		iconOnly: {
			true: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.content.normal,
						display: 'block',
						lineHeight: 1,
					},
				},
			},
		},
	},
	defaultVariants: {
		iconOnly: false,
		orientation: 'auto',
	},
});

type ToggleButtonGroupVariants = NonNullable<
	RecipeVariants<typeof toggleButtonGroup>
>;

/**
 * Layout direction of a `ToggleButtons` group: `auto`, `horizontal` or
 * `vertical`. Derived from the recipe, so adding a variant widens this too.
 */
export type ToggleButtonsOrientation = NonNullable<
	ToggleButtonGroupVariants['orientation']
>;

const groupNotIconOnly = `${toggleButtonGroup.classNames.base}:not([data-icon-only])`;
const selectorAuto = `${groupNotIconOnly}[data-orientation='auto']`;
const selectorVertical = `${groupNotIconOnly}[data-orientation='vertical']`;

const stackedBorders = (groupSelector: string): StyleRule['selectors'] => ({
	[`${groupSelector} &`]: {
		borderLeftStyle: 'solid',
	},
	[`${groupSelector} &+&`]: {
		borderTopStyle: 'none',
	},
	[`${groupSelector} &:first-child`]: {
		borderBottomLeftRadius: 0,
		borderTopLeftRadius: vars.border.radius.md,
		borderTopRightRadius: vars.border.radius.md,
	},
	[`${groupSelector} &:last-child`]: {
		borderBottomLeftRadius: vars.border.radius.md,
		borderBottomRightRadius: vars.border.radius.md,
		borderTopRightRadius: 0,
	},
});

export const toggleButton = style([
	elementReset.button,
	focusOutlineStyle,
	sprinkles({
		backgroundColor: 'page',
		borderColour: 'gray',
		borderStyle: 'solid',
		borderWidth: '1',
		px: '3',
		text: '4',
		textWrap: 'nowrap',
	}),
	{
		'@layer': {
			[cssLayerComponent]: {
				appearance: 'none',
				color: 'inherit',
				height: TOGGLE_BUTTON_HEIGHT,
				overflow: 'hidden',
				textOverflow: 'ellipsis',
				transitionDuration: vars.animation.duration.quick,
				transitionProperty:
					'background-color, border-color, box-shadow, color',
				transitionTimingFunction: vars.animation.easing.standard,
				userSelect: 'none',
				selectors: {
					'&:first-child': {
						borderBottomLeftRadius: vars.border.radius.md,
						borderTopLeftRadius: vars.border.radius.md,
					},
					'&:last-child': {
						borderBottomRightRadius: vars.border.radius.md,
						borderTopRightRadius: vars.border.radius.md,
					},
					'&:focus-visible': {
						position: 'relative',
						zIndex: 1,
					},
					'&+&': {
						borderLeftStyle: 'none',
					},
					[selectors.hoverNotDisabled]: {
						cursor: 'pointer',
					},
					[selectors.hoverNotSelected]: {
						backgroundColor: vars.color.gamut.gray[200],
						boxShadow:
							'inset 0 1px 5px 0 rgba(0, 0, 0, 0.03), inset 0 2px 2px 0 rgba(0, 0, 0, 0.03), inset 0 3px 1px -2px rgba(0, 0, 0, 0.05)',
						transitionDelay: '50ms',
						transitionDuration: vars.animation.duration.medium,
					},
					[selectors.selected]: {
						backgroundColor: vars.color.surface.hard,
						borderColor: vars.color.surface.hard,
						color: vars.color.content.inverse,
					},
					[selectors.disabled]: {
						cursor: 'not-allowed',
						opacity: 0.6,
					},
					...stackedBorders(selectorVertical),
				},
				'@container': {
					[`${toggleButtonsContainer} (width < ${WIDTH_COMPACT_ORIENTATION}px)`]:
						{
							selectors: stackedBorders(selectorAuto),
						},
				},
			},
		},
	},
]);
