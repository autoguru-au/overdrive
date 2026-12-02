import { globalLayer, globalStyle, style } from '@vanilla-extract/css';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The type scale steps the two text lines are set in. `Field.tsx` passes the
 * same steps to `Text`, so the reserved line boxes below always match the
 * rendered type.
 */
export const LABEL_TEXT_SIZE = '3';
export const DESCRIPTION_TEXT_SIZE = '2';

export const root = style({});

/**
 * A word too long for the field breaks where it must. Where the browser can
 * hyphenate the page's language, a word of this many letters or more breaks
 * between syllables with a hyphen instead. Shorter words are never
 * hyphenated, so ordinary labels wrap between words as before. Browsers that
 * cannot hold hyphenation to long words get none.
 */
const HYPHENATED_FROM = '20';

const hyphenatedLongWords = {
	'@supports': {
		[`(hyphenate-limit-chars: ${HYPHENATED_FROM})`]: {
			hyphenateLimitChars: HYPHENATED_FROM,
			hyphens: 'auto',
		},
	},
} as const;

/**
 * The label hugs its text, so only the text is a click target, and reserves one
 * full line even while its content is empty or still loading.
 */
export const label = style({
	'@layer': {
		[cssLayerComponent]: {
			alignSelf: 'flex-start',
			minBlockSize: vars.typography.size[LABEL_TEXT_SIZE].lineHeight,
			overflowWrap: 'anywhere',
			...hyphenatedLongWords,
		},
	},
});

/**
 * Reserves at least one line, so description copy that arrives late or changes
 * within one line never moves the control.
 */
export const description = style({
	'@layer': {
		[cssLayerComponent]: {
			minBlockSize:
				vars.typography.size[DESCRIPTION_TEXT_SIZE].lineHeight,
			overflowWrap: 'anywhere',
			...hyphenatedLongWords,
		},
	},
});

/**
 * A label with an indicator does not wrap, so no line breaks between its last
 * word and the indicator. The caller's text inside it wraps as usual.
 */
export const labelWithIndicator = style({
	'@layer': {
		[cssLayerComponent]: {
			whiteSpace: 'nowrap',
		},
	},
});

export const labelText = style({
	'@layer': {
		[cssLayerComponent]: {
			whiteSpace: 'normal',
		},
	},
});

/**
 * The last line of text above the control. The label and its description sit
 * close together and read as one block. Room after that block sets it apart
 * from the control it belongs to.
 */
export const aboveControl = style({
	'@layer': {
		[cssLayerComponent]: {
			marginBlockEnd: vars.space['2'],
		},
	},
});

/** A field whose control is disabled; a disabled `option` or button inside it does not count. */
const disabledRoot = `${root}:has(:is(input, select, textarea):disabled)`;

/**
 * A disabled control dims its label and indicator. They stay readable, a step
 * lighter than the description, so the field can still be told apart from
 * its neighbours. The description keeps its colour, so the reason the control
 * cannot be used can still be read.
 */
globalStyle(`${disabledRoot} > ${label}, ${disabledRoot} > ${label} *`, {
	'@layer': {
		[cssLayerComponent]: {
			color: vars.color.foreground.tertiary,
		},
	},
});
