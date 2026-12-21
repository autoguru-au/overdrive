import { fallbackVar } from '@vanilla-extract/css';

import {
	accessibleFocusRing,
	focusRingVar,
	legacyFocusRing,
} from './focusRing.css';

export const resolveFocusRingClass = (
	accessible: boolean | undefined,
	inheritedClass: string | undefined,
) => {
	if (accessible) return accessibleFocusRing;
	return inheritedClass ? legacyFocusRing : undefined;
};

export const focusRingColourOr = (legacyColour: string) =>
	fallbackVar(focusRingVar, legacyColour);
