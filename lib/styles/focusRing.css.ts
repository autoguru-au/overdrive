import { createVar, fallbackVar, style } from '@vanilla-extract/css';

import { overdriveTokens as tokens } from '../themes/theme.css';

const ringOnLightGate = createVar('focus-ring-on-light-gate');
const ringOnDarkGate = createVar('focus-ring-on-dark-gate');
export const focusRingVar = createVar('focus-ring');

/** Applied by `<OverdriveProvider accessibleFocusRing>` to its wrapper, portals and popovers. */
export const accessibleFocusRing = style({
	vars: {
		[focusRingVar]: tokens.color.focus.ringOnLight,
		[ringOnDarkGate]: tokens.color.focus.ringOnDark,
		[ringOnLightGate]: tokens.color.focus.ringOnLight,
	},
});

export const legacyFocusRing = style({
	vars: {
		[focusRingVar]: 'initial',
		[ringOnDarkGate]: 'initial',
		[ringOnLightGate]: 'initial',
	},
});

export const lightSurfaceFocusRingVars = { [focusRingVar]: ringOnLightGate };
export const darkSurfaceFocusRingVars = { [focusRingVar]: ringOnDarkGate };
export const groundFocusRingVars = { [focusRingVar]: 'inherit' };

export const focusRingColour = fallbackVar(
	focusRingVar,
	// eslint-disable-next-line no-restricted-syntax -- RETAINED: the ring every consumer had before opting in; stays on the legacy contract until the major (docs/ds2026-plan/track-c.md §1.9 C-P9 work order).
	tokens.colours.foreground.link,
);
