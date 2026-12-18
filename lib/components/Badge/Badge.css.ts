import { globalLayer, style, type StyleRule } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { styledIntentionalElement } from '../../styles/intentColorset.css';
import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as tokens } from '../../themes/theme.css';

// Declared here too, so the order holds wherever a bundler puts this file.
globalLayer(LAYER_ORDER);

/** The box and type every look shares. */
const base = {
	display: 'inline-block',
	overflow: 'hidden',
	fontWeight: tokens.typography.fontWeight.medium,
	textOverflow: 'ellipsis',
	textTransform: 'uppercase',
	letterSpacing: '0.5px',
	lineHeight: '1',
	whiteSpace: 'nowrap',
	padding: tokens.space[1],
} as const satisfies StyleRule;

const sizes = {
	small: {
		fontSize: tokens.typography.size[1].fontSize,
		fontWeight: tokens.typography.fontWeight.bold,
	},
	standard: {
		fontSize: tokens.typography.size[2].fontSize,
	},
	large: {
		fontSize: tokens.typography.size[4].fontSize,
		padding: tokens.space[4],
	},
} as const satisfies Record<string, StyleRule>;

export const styledBadge = recipe({
	base: [base],
	variants: {
		colour: {
			neutral: {},
			red: {},
			green: {},
			blue: {},
			yellow: {},
		},
		inverted: {
			true: {},
			false: {},
		},
		size: sizes,
	},
	compoundVariants: [
		{
			variants: { colour: 'neutral', inverted: false },
			style: styledIntentionalElement({
				intention: 'neutral',
				inverted: false,
			}),
		},
		{
			variants: { colour: 'neutral', inverted: true },
			style: styledIntentionalElement({
				intention: 'neutral',
				inverted: true,
			}),
		},
		{
			variants: { colour: 'red', inverted: false },
			style: styledIntentionalElement({
				intention: 'danger',
				inverted: false,
			}),
		},
		{
			variants: { colour: 'red', inverted: true },
			style: styledIntentionalElement({
				intention: 'danger',
				inverted: true,
			}),
		},
		{
			variants: { colour: 'green', inverted: false },
			style: styledIntentionalElement({
				intention: 'success',
				inverted: false,
			}),
		},
		{
			variants: { colour: 'green', inverted: true },
			style: styledIntentionalElement({
				intention: 'success',
				inverted: true,
			}),
		},
		{
			variants: { colour: 'blue', inverted: false },
			style: styledIntentionalElement({
				intention: 'information',
				inverted: false,
			}),
		},
		{
			variants: { colour: 'blue', inverted: true },
			style: styledIntentionalElement({
				intention: 'information',
				inverted: true,
			}),
		},
		{
			variants: { colour: 'yellow', inverted: false },
			style: styledIntentionalElement({
				intention: 'warning',
				inverted: false,
			}),
		},
		{
			variants: { colour: 'yellow', inverted: true },
			style: styledIntentionalElement({
				intention: 'warning',
				inverted: true,
			}),
		},
	],
});

export type StyledBadgeProps = NonNullable<RecipeVariants<typeof styledBadge>>;

/** The weight of Overdrive's resting borders; the heavier one is the focus ring's. */
const OUTLINE_WIDTH = tokens.border.width['1'];

/**
 * The padding of an outlined badge. On the block axis the border comes out of
 * the padding, so the badge is as tall as a filled one and the two line up in
 * a row. On the inline axis the padding keeps its full measure inside the
 * border: a fill can end close to its label, a drawn line cannot.
 */
const insideOutline = (padding: string) =>
	`calc(${padding} - ${OUTLINE_WIDTH}) ${padding}`;

/**
 * The height of a badge: one line of its type and the block padding. As a
 * least inline size it makes a one-character badge a square, never a box
 * taller than it is wide.
 */
const heightOf = (padding: string) => `calc(1em + 2 * ${padding})`;

const layered = (rule: StyleRule) => ({
	'@layer': {
		[cssLayerComponent]: rule,
	},
});

/**
 * The outlined look, on semantic tokens. It stands beside `styledBadge` rather
 * than inside it, so the filled looks keep their class names and the legacy
 * intent colours never reach an outlined badge.
 *
 * `colour` tints the border only. The label stays in body ink on the default
 * surface, which holds its contrast in every theme: `color.warning.text` is
 * red in the base theme, so a label in its own hue could not tell a warning
 * from a danger.
 *
 * Green takes the strong step of its intent, as the outlined primary button
 * does: `color.success.foreground` is the colour of the focus ring, and a
 * badge at rest must not look focused.
 */
export const styledOutlinedBadge = recipe({
	base: layered({
		...base,
		backgroundColor: tokens.color.background.default,
		borderStyle: 'solid',
		borderWidth: OUTLINE_WIDTH,
		color: tokens.color.foreground.primary,
		minInlineSize: heightOf(base.padding),
		padding: insideOutline(base.padding),
		textAlign: 'center',
	}),
	variants: {
		colour: {
			neutral: layered({ borderColor: tokens.color.border.strong }),
			red: layered({ borderColor: tokens.color.alert.foreground }),
			green: layered({
				borderColor: tokens.color.success.backgroundStrong,
			}),
			blue: layered({ borderColor: tokens.color.info.foreground }),
			yellow: layered({ borderColor: tokens.color.warning.foreground }),
		},
		size: {
			small: layered(sizes.small),
			standard: layered(sizes.standard),
			large: layered({
				...sizes.large,
				minInlineSize: heightOf(sizes.large.padding),
				padding: insideOutline(sizes.large.padding),
			}),
		},
	},
});

export const withIcon = recipe({
	base: {
		alignItems: 'center',
		display: 'inline-flex',
		gap: tokens.space[1],
		maxInlineSize: '100%',
	},
	variants: {
		size: {
			small: {},
			standard: {},
			large: { gap: tokens.space[2] },
		},
	},
});

export const icon = style({
	blockSize: '1em',
	flexShrink: 0,
	inlineSize: '1em',
});

export const iconLabel = style({
	minInlineSize: 0,
	overflow: 'hidden',
	textOverflow: 'ellipsis',
});
