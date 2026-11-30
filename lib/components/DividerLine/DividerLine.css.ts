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
 * The label of a horizontal divider. A flex item will not shrink below its
 * content by default, so the minimum is released and long words may break:
 * translated copy then wraps between the rules instead of pushing them out of
 * the container. A vertical divider's label keeps its minimum: without it a
 * crowded row would squeeze even a short label onto several lines.
 */
export const label = style({
	'@layer': {
		[cssLayerComponent]: {
			minInlineSize: 0,
			overflowWrap: 'anywhere',
		},
	},
});
