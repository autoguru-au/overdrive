import { style, styleVariants } from '@vanilla-extract/css';

import { overdriveTokens as vars } from '../../themes/theme.css';

export const root = style({
	display: 'grid',
	gridGap: `${vars.space['1']} ${vars.space['5']}`,
});

/**
 * Long row labels wrap within this share of the width, so the bars keep
 * room in every locale. Short labels take only their own width, as before.
 */
const prefixColumn = 'fit-content(40%)';

/** One grid column per label set the group was given, beside the bars. */
export const columns = styleVariants({
	barsOnly: { gridTemplateColumns: '1fr' },
	prefix: { gridTemplateColumns: `${prefixColumn} 1fr` },
	prefixAndSuffix: { gridTemplateColumns: `${prefixColumn} 1fr auto` },
	suffix: { gridTemplateColumns: '1fr auto' },
});

export const label = style({
	// Lets a long unbroken word (a German compound, an identifier) break, so the
	// label column still stays within its share of the width.
	overflowWrap: 'anywhere',
	textAlign: 'end',
});
