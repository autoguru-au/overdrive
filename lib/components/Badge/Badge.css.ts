import { globalLayer, style, type StyleRule } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as tokens } from '../../themes/theme.css';

// Declared here too, so the order holds wherever a bundler puts this file.
globalLayer(LAYER_ORDER);

const INLINE_FLEX = 'inline-flex';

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

const filledColours = {
	neutral: {
		standard: {
			backgroundColor: tokens.color.foreground.secondary,
			color: tokens.color.background.emphasisInactive,
		},
		inverted: {
			backgroundColor: tokens.color.background.emphasisInactive,
			color: tokens.color.foreground.secondary,
		},
	},
	red: {
		standard: {
			backgroundColor: tokens.color.alert.backgroundStrong,
			color: tokens.color.foreground.reverse,
		},
		inverted: {
			backgroundColor: tokens.color.alert.backgroundSubtle,
			color: tokens.color.alert.text,
		},
	},
	green: {
		standard: {
			backgroundColor: tokens.color.success.backgroundStrong,
			color: tokens.color.foreground.reverse,
		},
		inverted: {
			backgroundColor: tokens.color.success.backgroundSubtle,
			color: tokens.color.success.text,
		},
	},
	blue: {
		standard: {
			backgroundColor: tokens.color.info.backgroundStrong,
			color: tokens.color.background.emphasisInactive,
		},
		inverted: {
			backgroundColor: tokens.color.info.backgroundSubtle,
			color: tokens.color.info.text,
		},
	},
	yellow: {
		standard: {
			backgroundColor: tokens.color.warning.backgroundStrong,
			color: tokens.color.warning.text,
		},
		inverted: {
			backgroundColor: tokens.color.warning.backgroundSubtle,
			color: tokens.color.warning.text,
		},
	},
} as const satisfies Record<string, Record<'standard' | 'inverted', StyleRule>>;

type BadgeColour = keyof typeof filledColours;

/**
 * The filled looks, on semantic tokens. Every label holds at least 4.5:1
 * against its fill.
 */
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
	compoundVariants: (Object.keys(filledColours) as BadgeColour[]).flatMap(
		(colour) => [
			{
				variants: { colour, inverted: false },
				style: filledColours[colour].standard,
			},
			{
				variants: { colour, inverted: true },
				style: filledColours[colour].inverted,
			},
		],
	),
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

/**
 * The height of a filled badge at a size. A ghost badge is held to it, so the
 * looks line up in a row although the ghost label is set in a larger style.
 */
const filledHeightOf = (fontSize: string, padding: string) =>
	`calc(${fontSize} + 2 * ${padding})`;

/**
 * The ghost look: no fill and no border, only the label and its icon. The
 * label is set in sentence case and secondary ink in every colour, and
 * `colour` tints the icon alone. It is as tall as a filled badge, and drops the
 * inline padding, so its label lines up with the text around it.
 */
export const styledGhostBadge = recipe({
	base: layered({
		...base,
		alignItems: 'center',
		backgroundColor: 'transparent',
		color: tokens.color.foreground.secondary,
		display: INLINE_FLEX,
		fontWeight: tokens.typography.fontWeight.semiBold,
		letterSpacing: 'normal',
		paddingBlock: base.padding,
		paddingInline: 0,
		textTransform: 'none',
	}),
	variants: {
		size: {
			small: layered({
				blockSize: filledHeightOf(sizes.small.fontSize, base.padding),
				fontSize: tokens.typography.size.p3.fontSize,
			}),
			standard: layered({
				blockSize: filledHeightOf(
					sizes.standard.fontSize,
					base.padding,
				),
				fontSize: sizes.standard.fontSize,
			}),
			large: layered({
				blockSize: filledHeightOf(
					sizes.large.fontSize,
					sizes.large.padding,
				),
				fontSize: tokens.typography.size.p1.fontSize,
				paddingBlock: sizes.large.padding,
			}),
		},
	},
});

/** The colour of a ghost badge's icon. */
export const ghostIcon = recipe({
	variants: {
		colour: {
			neutral: layered({ color: tokens.color.foreground.secondary }),
			red: layered({ color: tokens.color.alert.foreground }),
			green: layered({ color: tokens.color.success.foreground }),
			blue: layered({ color: tokens.color.info.foreground }),
			yellow: layered({ color: tokens.color.warning.foreground }),
		},
	},
});

export const withIcon = recipe({
	base: {
		alignItems: 'center',
		display: INLINE_FLEX,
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

/** The type and padding of each size of a sentence-case badge. */
const sentenceSizes = {
	small: {
		fontSize: tokens.typography.size.p3.fontSize,
		paddingBlock: tokens.space[1],
		paddingInline: tokens.space[1],
	},
	standard: {
		fontSize: tokens.typography.size.p2.fontSize,
		paddingBlock: tokens.space[1],
		paddingInline: tokens.space[2],
	},
	large: {
		fontSize: tokens.typography.size.p1.fontSize,
		paddingBlock: tokens.space[2],
		paddingInline: tokens.space[2],
	},
} as const satisfies Record<string, StyleRule>;

type BadgeSize = keyof typeof sentenceSizes;

/**
 * The box and type every sentence-case look shares. The label keeps the case it was
 * given, and the resets stop an ancestor's case or spacing leaking in.
 */
const sentenceBase = {
	display: 'inline-block',
	overflow: 'hidden',
	fontWeight: tokens.typography.fontWeight.bold,
	letterSpacing: 'normal',
	textOverflow: 'ellipsis',
	textTransform: 'none',
	lineHeight: '1',
	whiteSpace: 'nowrap',
	...sentenceSizes.standard,
} as const satisfies StyleRule;

/** The sentence-case fill and label of each colour, standard look then inverted. */
const sentenceFills = {
	neutral: {
		standard: {
			backgroundColor: tokens.color.foreground.secondary,
			color: tokens.color.foreground.reverse,
		},
		inverted: {
			backgroundColor: tokens.color.background.emphasisInactive,
			color: tokens.color.foreground.secondary,
		},
	},
	blue: {
		standard: {
			backgroundColor: tokens.color.info.foreground,
			color: tokens.color.foreground.reverse,
		},
		inverted: {
			backgroundColor: tokens.color.info.backgroundSubtle,
			color: tokens.color.info.text,
		},
	},
	green: {
		standard: {
			backgroundColor: tokens.color.success.backgroundStrong,
			color: tokens.color.foreground.reverse,
		},
		inverted: {
			backgroundColor: tokens.color.success.backgroundSubtle,
			color: tokens.color.success.text,
		},
	},
	red: {
		standard: {
			backgroundColor: tokens.color.alert.foreground,
			color: tokens.color.foreground.reverse,
		},
		inverted: {
			backgroundColor: tokens.color.alert.backgroundSubtle,
			color: tokens.color.alert.text,
		},
	},
	yellow: {
		standard: {
			backgroundColor: tokens.color.warning.backgroundStrong,
			color: tokens.color.warning.text,
		},
		inverted: {
			backgroundColor: tokens.color.warning.backgroundSubtle,
			color: tokens.color.warning.text,
		},
	},
} as const satisfies Record<
	BadgeColour,
	Record<'standard' | 'inverted', StyleRule>
>;

/**
 * The filled looks with `uppercase={false}`. Every label holds at least 4.5:1 against its
 * fill.
 */
export const styledSentenceBadge = recipe({
	base: layered(sentenceBase),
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
		size: {
			small: layered(sentenceSizes.small),
			standard: layered(sentenceSizes.standard),
			large: layered(sentenceSizes.large),
		},
	},
	compoundVariants: (Object.keys(sentenceFills) as BadgeColour[]).flatMap(
		(colour) => [
			{
				variants: { colour, inverted: false },
				style: layered(sentenceFills[colour].standard),
			},
			{
				variants: { colour, inverted: true },
				style: layered(sentenceFills[colour].inverted),
			},
		],
	),
});

/**
 * The type and padding of a sentence-case outlined badge. The border comes out of
 * the block padding, so it is as tall as a filled one, and a one-character
 * badge is a square.
 */
const sentenceInsideOutline = (size: BadgeSize) => {
	const { fontSize, paddingBlock, paddingInline } = sentenceSizes[size];

	return layered({
		fontSize,
		minInlineSize: `calc(1em + 2 * ${paddingBlock})`,
		paddingBlock: `calc(${paddingBlock} - ${OUTLINE_WIDTH})`,
		paddingInline,
	});
};

/** The outlined look with `uppercase={false}`. `colour` tints the border only. */
export const styledOutlinedSentenceBadge = recipe({
	base: layered({
		...sentenceBase,
		backgroundColor: tokens.color.background.default,
		borderStyle: 'solid',
		borderWidth: OUTLINE_WIDTH,
		color: tokens.color.foreground.primary,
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
			small: sentenceInsideOutline('small'),
			standard: sentenceInsideOutline('standard'),
			large: sentenceInsideOutline('large'),
		},
	},
});

/** A sentence-case ghost badge at a size, held to the height of a filled one. */
const sentenceGhostSize = (size: BadgeSize) => {
	const { fontSize, paddingBlock } = sentenceSizes[size];

	return layered({
		blockSize: `calc(${fontSize} + 2 * ${paddingBlock})`,
		fontSize,
		paddingBlock,
	});
};

/** The ghost look with `uppercase={false}`: only the label and its icon. */
export const styledGhostSentenceBadge = recipe({
	base: layered({
		...sentenceBase,
		alignItems: 'center',
		backgroundColor: 'transparent',
		color: tokens.color.foreground.secondary,
		display: INLINE_FLEX,
		fontWeight: tokens.typography.fontWeight.semiBold,
		paddingInline: 0,
	}),
	variants: {
		size: {
			small: sentenceGhostSize('small'),
			standard: sentenceGhostSize('standard'),
			large: sentenceGhostSize('large'),
		},
	},
});
