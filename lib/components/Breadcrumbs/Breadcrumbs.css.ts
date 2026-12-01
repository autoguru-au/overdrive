import { globalLayer, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';
import { linkedText } from '../TextLink/TextLink.css';

globalLayer(LAYER_ORDER);

/**
 * The block size every crumb reserves. 24px is the WCAG 2.2 minimum target
 * size (2.5.8), so a link is never a smaller target than that, and a trail
 * that wraps sets its rows 24px apart.
 */
const TARGET_SIZE = vars.space['6'];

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
 * The trail. It wraps onto further rows when it does not fit, so every label
 * shows in full.
 *
 * The gaps leave room for the focus ring, which sits outside the crumb's box:
 * the column gap keeps it off the separators, and the row gap keeps it off
 * the underlines of the row above. Small text sits further inside its row, so
 * its rows can sit closer.
 */
export const list = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				columnGap: vars.space['2'],
				display: 'flex',
				flexWrap: 'wrap',
				listStyle: 'none',
				margin: 0,
				padding: 0,
			},
		},
	},
	variants: {
		size: {
			large: {
				'@layer': {
					[cssLayerComponent]: { rowGap: vars.space['2'] },
				},
			},
			small: {
				'@layer': {
					[cssLayerComponent]: { rowGap: vars.space['1'] },
				},
			},
		},
	},
	defaultVariants: {
		size: 'large',
	},
});

/**
 * One crumb and the separator after it. The separator trails its crumb, so a
 * row that wraps starts on a label, never on a separator.
 *
 * An item is never wider than the trail. A crumb longer than a whole row is
 * therefore the only one that truncates, and it keeps the full row.
 */
export const item = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'start',
			// The list's own gap, so the space either side of a separator is
			// the same.
			columnGap: 'inherit',
			display: 'flex',
			maxInlineSize: '100%',
			minBlockSize: TARGET_SIZE,
			minInlineSize: 0,
		},
	},
});

const ICON_SEPARATOR = '&:has(> [data-od-component="icon"])';

export const separator = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			// The quietest thing in the trail: it only divides.
			blockSize: TARGET_SIZE,
			color: vars.color.foreground.tertiary,
			display: 'inline-flex',
			// One line box tall, so an icon separator is centred on the
			// crumb's text.
			flex: 'none',
			lineHeight: TARGET_SIZE,
			selectors: {
				// Separators sit between crumbs, never after the last.
				[`${item}:last-child > &`]: {
					display: 'none',
				},
				// An Overdrive icon draws its glyph inside a square box, with
				// air either side that a slash does not have. Pulling the
				// box in keeps the rhythm of the trail the same with either.
				[ICON_SEPARATOR]: {
					marginInline: `calc(${vars.space['1']} * -1)`,
				},
				// An icon is a picture of a direction, so it is mirrored
				// where the trail runs right to left. Text separators are
				// left to the font, which mirrors the ones Unicode says to.
				[`${ICON_SEPARATOR}:dir(rtl)`]: {
					transform: 'scaleX(-1)',
				},
			},
			userSelect: 'none',
			whiteSpace: 'nowrap',
		},
	},
});

/**
 * The crumb's box: one row of the trail tall, which is also the target a link
 * offers. It carries the focus ring and the truncation, so nothing clips the
 * ring. Truncation only bites on a crumb longer than a whole row.
 */
export const crumb = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				color: 'inherit',
				display: 'block',
				lineHeight: TARGET_SIZE,
				minInlineSize: 0,
				overflow: 'hidden',
				selectors: {
					// The current page is where the eye should land: body
					// ink and a heavier weight.
					'&[aria-current]': {
						color: vars.color.foreground.primary,
						fontWeight: vars.typography.fontWeight.semiBold,
					},
				},
				textDecoration: 'none',
				textOverflow: 'ellipsis',
				whiteSpace: 'nowrap',
			},
		},
	},
	variants: {
		kind: {
			// The link's own ink, so an ellipsis matches the label it cuts.
			link: {
				'@layer': {
					[cssLayerComponent]: {
						color: vars.color.link.secondary,
					},
				},
			},
			text: {},
		},
	},
	defaultVariants: {
		kind: 'text',
	},
});

/**
 * A link crumb's label: TextLink's quieter linked-text appearance, unchanged.
 * It is body ink, underlined in every state, so a link differs from a plain
 * crumb by more than colour (WCAG 1.4.1). It stays inline inside the crumb's
 * box, so the underline sits under the text as it does on any other link,
 * not on the edge of the row.
 */
export const linkLabel = linkedText({ variant: 'secondary' });
