import { fallbackVar } from '@vanilla-extract/css';

import { focusRingVar } from './focusRing.css';

export const focusRingColourOr = (legacyColour: string) =>
	fallbackVar(focusRingVar, legacyColour);
