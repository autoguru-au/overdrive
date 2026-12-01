import { globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';
import { focusRing, linkedText } from '../TextLink/TextLink.css';

globalLayer(LAYER_ORDER);

/**
 * The block size every crumb reserves, and the narrowest a truncated ancestor
 * may get. 24px is the WCAG 2.2 minimum target size (2.5.8), so a link never
 * drops below it on either axis.
 */
const TARGET_SIZE = vars.space['6'];

/**
 * The order crumbs give up room in: the middle first, then the first and the
 * last (the current page) together, and a crumb being widened last of all.
 *
 * Flex shares overflow in proportion to `flex-shrink`, so there is no true
 * priority, only a ratio. A million to one between levels keeps the share
 * taken from the next level far below a device pixel until the level before
 * it has reached its minimum, which is what stops an ellipsis appearing early.
 *
 * Three levels and no more. With a fourth, a million times further out,
 * Safari stops shrinking the lowest crumb at all and the trail runs past its
 * container (measured in WebKit; rounding in its flex arithmetic is the
 * likely cause).
 */
const SHRINK_LEVEL = 1_000_000;
const SHRINK_WIDENED = 1;
const SHRINK_ENDS = SHRINK_LEVEL;
const SHRINK_MIDDLE = SHRINK_LEVEL ** 2;

export const breadcrumbs = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				color: vars.color.foreground.secondary,
			},
		},
	},
	variants: {
		size: {
			large: {
				'@layer': {
					[cssLayerComponent]: {
						fontSize: vars.typography.size.p1.fontSize,
					},
				},
			},
			small: {
				'@layer': {
					[cssLayerComponent]: {
						fontSize: vars.typography.size.p3.fontSize,
					},
				},
			},
		},
	},
	defaultVariants: {
		size: 'large',
	},
});

export type StyledBreadcrumbsProps = NonNullable<
	RecipeVariants<typeof breadcrumbs>
>;

/**
 * One crumb and the separator in front of it.
 *
 * A grid rather than a flex row because of how the minimum is found: the list
 * may shrink an item to its min-content size, and a grid's min-content is the
 * sum of its track minimums. That makes it the separator plus the crumb's
 * stated minimum, with no need to know how wide the separator is.
 */
export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			// The list's own gap, so the space either side of a separator is
			// the same.
			columnGap: 'inherit',
			display: 'grid',
			flexShrink: SHRINK_MIDDLE,
			gridTemplateColumns: `auto minmax(${TARGET_SIZE}, 1fr)`,
			minBlockSize: TARGET_SIZE,
			selectors: {
				// The first crumb has no separator, so it has no first column.
				'&:first-child': {
					flexShrink: SHRINK_ENDS,
					gridTemplateColumns: `minmax(${TARGET_SIZE}, 1fr)`,
				},
				'&:last-child': {
					flexShrink: SHRINK_ENDS,
				},
				// Widens a truncated crumb while it is pointed at or holds
				// keyboard focus, by making it the last to give up room. No
				// other crumb changes level, so none can grow: the widened
				// crumb only spreads outwards and stays under the pointer,
				// and the trail keeps its box. Separate rules, not one
				// selector list, so a browser without `:has()` still gets
				// hover.
				'&:hover': {
					flexShrink: SHRINK_WIDENED,
				},
				'&:has(:focus-visible)': {
					flexShrink: SHRINK_WIDENED,
				},
			},
		},
	},
});

export const separator = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'inline-flex',
			lineHeight: TARGET_SIZE,
			selectors: {
				// Separators sit between crumbs, never before the first.
				[`${item}:first-child > &`]: {
					display: 'none',
				},
			},
			userSelect: 'none',
			// A separator of several words must not wrap when its crumb is
			// squeezed: a second line would grow the trail.
			whiteSpace: 'nowrap',
		},
	},
});

export const crumb = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				// A trail never wraps, so the line box only sets the height
				// the crumb reserves. Truncation is on the crumb itself, not
				// an ancestor, so nothing clips its focus outline.
				display: 'block',
				lineHeight: TARGET_SIZE,
				minInlineSize: 0,
				overflow: 'hidden',
				selectors: {
					[`${item}[data-current] > &`]: {
						color: vars.color.foreground.primary,
					},
				},
				textOverflow: 'ellipsis',
				whiteSpace: 'nowrap',
			},
		},
	},
	variants: {
		kind: {
			// TextLink's linked-text appearance and focus ring: underlined in
			// every state, so a link differs from a plain crumb by more than
			// colour (WCAG 1.4.1). Importing TextLink's styles puts them ahead
			// of these, so the base's block display and truncation win.
			link: [linkedText({ variant: 'primary' }), focusRing],
			text: {},
		},
	},
	defaultVariants: {
		kind: 'text',
	},
});

/**
 * Story-only: a 320 CSS px column, the width WCAG 1.4.10 (Reflow) is tested
 * at, for showing that a trail stays on one line there. It gives way to a
 * narrower canvas, so the 320px Chromatic viewport shows the whole trail.
 */
export const storyNarrowColumn = style({
	'@layer': {
		[cssLayerComponent]: {
			inlineSize: `calc(${vars.space['11']} * 4)`,
			maxInlineSize: '100%',
		},
	},
});
