import {
	createVar,
	globalLayer,
	style,
	styleVariants,
} from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/** How far the fill sits back from the inline end, as a percentage of the track. */
const fillOffset = createVar();

/**
 * The track. Its border is gray500 (4.8:1 on white), so the full length of
 * the bar is visible (WCAG 1.4.11); the old borderless gray100 track was
 * 1.04:1. The border is inside the box, so the bar keeps its space-2 height.
 */
export const track = style({
	'@layer': {
		[cssLayerComponent]: {
			backgroundColor: vars.color.gamut.gray['100'],
			border: `${vars.border.width['1']} solid ${vars.color.gamut.gray['500']}`,
			borderRadius: vars.border.radius.xsmall,
			boxSizing: 'border-box',
			height: vars.space['2'],
			overflow: 'hidden',
			'@media': {
				'(forced-colors: active)': {
					borderColor: 'CanvasText',
				},
			},
		},
	},
});

/**
 * The fill spans the whole track and slides in from the inline start, so the
 * value moves it with `transform` only and never changes its size. The
 * track clips the part that is pushed out.
 */
export const fill = style({
	'@layer': {
		[cssLayerComponent]: {
			borderRadius: vars.border.radius.xsmall,
			height: '100%',
			transform: `translateX(${fillOffset})`,
			selectors: {
				'&:dir(rtl)': {
					transform: `translateX(calc(-1 * ${fillOffset}))`,
				},
			},
			'@media': {
				// Forced colours replace every background with Canvas, which would
				// hide the fill. The fill holds the value, so it keeps a system colour.
				'(forced-colors: active)': {
					backgroundColor: 'CanvasText',
					forcedColorAdjust: 'none',
				},
				'(prefers-reduced-motion: no-preference)': {
					transition: `transform 0.2s ${vars.animation.easing.standard}`,
				},
			},
		},
	},
});

/**
 * Fill colour per `colour` prop. In the base theme each one is at least 3:1 against the track and the page
 * (WCAG 1.4.11), except `yellow`: no yellow in the palette reaches 3:1 on a
 * light background (the darkest, yellow900, is 2.41:1 on white).
 */
export const colour = styleVariants(
	{
		blue: vars.color.gamut.blue['500'],
		green: vars.color.gamut.green['800'],
		neutral: vars.color.gamut.gray['500'],
		red: vars.color.gamut.red['500'],
		yellow: vars.color.gamut.yellow['600'],
	},
	(backgroundColor) => ({
		'@layer': { [cssLayerComponent]: { backgroundColor } },
	}),
);

/**
 * One class per whole percent, 0 to 100, so the value needs no inline style
 * and every style ships in the compiled stylesheet.
 */
export const step = styleVariants(
	Object.fromEntries(
		Array.from({ length: 101 }, (_, percent) => [percent, percent]),
	) as Record<number, number>,
	(percent) => ({
		'@layer': {
			[cssLayerComponent]: {
				vars: { [fillOffset]: `${percent - 100}%` },
			},
		},
	}),
);
