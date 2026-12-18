import { globalLayer, type StyleRule } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as tokens } from '../../themes/theme.css';

// Declared here too, so the order holds wherever a bundler puts this file.
globalLayer(LAYER_ORDER);

const { color, space, typography } = tokens;

/** The type and padding of each size, from the DS-2026 Figma Badge. */
const sizes = {
	small: {
		fontSize: typography.size.p3.fontSize,
		paddingBlock: space[1],
		paddingInline: space[1],
	},
	standard: {
		fontSize: typography.size.p2.fontSize,
		paddingBlock: space[1],
		paddingInline: space[2],
	},
	large: {
		fontSize: typography.size.p1.fontSize,
		paddingBlock: space[2],
		paddingInline: space[2],
	},
} as const satisfies Record<string, StyleRule>;

type BadgeSize = keyof typeof sizes;

/** The box and type every look shares. */
const base = {
	display: 'inline-block',
	overflow: 'hidden',
	fontWeight: typography.fontWeight.bold,
	textOverflow: 'ellipsis',
	lineHeight: '1',
	whiteSpace: 'nowrap',
	...sizes.standard,
} as const satisfies StyleRule;

/** The fill and label of each colour, standard look then inverted. */
const fills = {
	neutral: {
		standard: {
			backgroundColor: color.foreground.secondary,
			color: color.foreground.reverse,
		},
		inverted: {
			backgroundColor: color.background.emphasisInactive,
			color: color.foreground.secondary,
		},
	},
	blue: {
		standard: {
			backgroundColor: color.info.foreground,
			color: color.foreground.reverse,
		},
		inverted: {
			backgroundColor: color.info.backgroundSubtle,
			color: color.info.text,
		},
	},
	green: {
		standard: {
			backgroundColor: color.success.backgroundStrong,
			color: color.foreground.reverse,
		},
		inverted: {
			backgroundColor: color.success.backgroundSubtle,
			color: color.success.text,
		},
	},
	red: {
		standard: {
			backgroundColor: color.alert.foreground,
			color: color.foreground.reverse,
		},
		inverted: {
			backgroundColor: color.alert.backgroundSubtle,
			color: color.alert.text,
		},
	},
	yellow: {
		standard: {
			backgroundColor: color.warning.backgroundStrong,
			color: color.warning.text,
		},
		inverted: {
			backgroundColor: color.warning.backgroundSubtle,
			color: color.warning.text,
		},
	},
} as const satisfies Record<string, Record<'standard' | 'inverted', StyleRule>>;

type BadgeColour = keyof typeof fills;

const colourKeys = Object.keys(fills) as BadgeColour[];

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
	compoundVariants: colourKeys.flatMap((colour) => [
		{
			variants: { colour, inverted: false },
			style: fills[colour].standard,
		},
		{
			variants: { colour, inverted: true },
			style: fills[colour].inverted,
		},
	]),
});

export type StyledBadgeProps = NonNullable<RecipeVariants<typeof styledBadge>>;

/** The weight of Overdrive's resting borders; the heavier one is the focus ring's. */
const OUTLINE_WIDTH = tokens.border.width['1'];

/**
 * The type and padding of an outlined badge. On the block axis the border
 * comes out of the padding, so the badge is as tall as a filled one and the
 * two line up in a row. On the inline axis the padding keeps its full measure
 * inside the border: a fill can end close to its label, a drawn line cannot.
 *
 * As a least inline size, one line of type and the block padding make a
 * one-character badge a square, never a box taller than it is wide.
 */
const insideOutline = (size: BadgeSize) => {
	const { fontSize, paddingBlock, paddingInline } = sizes[size];

	return {
		fontSize,
		minInlineSize: `calc(1em + 2 * ${paddingBlock})`,
		paddingBlock: `calc(${paddingBlock} - ${OUTLINE_WIDTH})`,
		paddingInline,
	} as const satisfies StyleRule;
};

const layered = (rule: StyleRule) => ({
	'@layer': {
		[cssLayerComponent]: rule,
	},
});

/**
 * The outlined look, on semantic tokens. It stands beside `styledBadge` rather
 * than inside it, so the filled looks keep their class names.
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
		...insideOutline('standard'),
		backgroundColor: color.background.default,
		borderStyle: 'solid',
		borderWidth: OUTLINE_WIDTH,
		color: color.foreground.primary,
		textAlign: 'center',
	}),
	variants: {
		colour: {
			neutral: layered({ borderColor: color.border.strong }),
			red: layered({ borderColor: color.alert.foreground }),
			green: layered({ borderColor: color.success.backgroundStrong }),
			blue: layered({ borderColor: color.info.foreground }),
			yellow: layered({ borderColor: color.warning.foreground }),
		},
		size: {
			small: layered(insideOutline('small')),
			standard: layered(insideOutline('standard')),
			large: layered(insideOutline('large')),
		},
	},
});
