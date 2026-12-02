import {
	ComplexStyleRule,
	globalLayer,
	style,
	styleVariants,
} from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

type Size = 1 | 2 | 3;
const sizes: Size[] = [1, 2, 3];
type SizeMap = Record<string | number, ComplexStyleRule>;
export const size = {
	horizontal: styleVariants<SizeMap>(
		sizes.reduce((sizes, size) => {
			sizes[size] = {
				height: size,
			};
			return sizes as SizeMap;
		}, {} as SizeMap),
	),
	vertical: styleVariants(
		sizes.reduce((sizes, size) => {
			sizes[size] = {
				width: size,
			};
			return sizes as SizeMap;
		}, {} as SizeMap),
	),
};

/**
 * The shortest a rule beside a label may get. The two rules share the free
 * space equally; this keeps a visible stub of each when a long label takes
 * most of the divider.
 */
const LABEL_RULE_MIN_LENGTH = vars.space['6'];

/** A rule on either side of a label, sized along the divider's own axis. */
export const labelRule = styleVariants({
	horizontal: {
		'@layer': {
			[cssLayerComponent]: { minInlineSize: LABEL_RULE_MIN_LENGTH },
		},
	},
	vertical: {
		'@layer': {
			[cssLayerComponent]: { minBlockSize: LABEL_RULE_MIN_LENGTH },
		},
	},
});

/**
 * The colour of the rules beside a label when no `colour` is passed: the
 * border colour, so the rules match the borders of the fields and cards the
 * divider sits among.
 */
export const labelRuleColour = style({
	'@layer': {
		[cssLayerComponent]: { backgroundColor: vars.color.border.default },
	},
});

/**
 * The tracking of the uppercase label, as on `Badge`. Capitals set this
 * small run together without it, and the theme has no letter-spacing token.
 */
const LABEL_TRACKING = '0.5px';

/** The label of any divider, horizontal or vertical. */
export const label = style({
	'@layer': {
		[cssLayerComponent]: {
			letterSpacing: LABEL_TRACKING,
		},
	},
});

/**
 * The label of a horizontal divider. A flex item will not shrink below its
 * content by default, so the minimum is released and translated copy wraps
 * between the rules instead of pushing them out of the container. It takes at
 * most 70% of the divider, so the rules keep some length, and its lines fill
 * that width, so each rule ends as close to the text as the line breaks allow.
 * The last line is never a single stray word where the browser can avoid it.
 *
 * A word too long for a line is broken. Where the browser has a dictionary
 * for the language of the page it breaks at a syllable, with a hyphen, and
 * leaves at least four letters before it and five after.
 *
 * A vertical divider's label keeps its minimum: without it a crowded row
 * would squeeze even a short label onto several lines.
 */
export const labelWraps = style({
	'@layer': {
		[cssLayerComponent]: {
			hyphenateLimitChars: 'auto 4 5',
			hyphens: 'auto',
			maxInlineSize: '70%',
			minInlineSize: 0,
			overflowWrap: 'anywhere',
			textWrap: 'pretty',
			// keeps a Japanese phrase together where the browser can
			wordBreak: 'auto-phrase',
		},
	},
});
