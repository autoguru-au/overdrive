import { accessibleFocusRing, legacyFocusRing } from './focusRing.css';

export const resolveFocusRingClass = (
	accessible: boolean | undefined,
	inheritedClass: string | undefined,
) => {
	if (accessible) return accessibleFocusRing;
	return inheritedClass ? legacyFocusRing : undefined;
};
