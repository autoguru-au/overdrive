import { invariant } from '@autoguru/utilities';
import type { assignInlineVars } from '@vanilla-extract/dynamic';
import type React from 'react';
import { createContext, useContext, useEffect } from 'react';

import { accessibleFocusRing as accessibleFocusRingClass } from '../../styles/focusRing.css';
import type { RuntimeTokens } from '../../themes/makeTheme';
import type { overdriveTokens } from '../../themes/theme.css';
import { isBrowser } from '../../utils';

import type { ColorOverrides } from './useColorOverrides';

/*
 * The React contexts every Overdrive component reads, shared by
 * `<OverdriveProvider>` and `<OverdriveLiteProvider>`. Kept apart from both
 * so a component can read them without importing either provider, and so the
 * lite provider never pulls in the runtime colour maths behind
 * `colorOverrides`.
 */

type ThemeContract = typeof overdriveTokens;
export type PortalMountPoint = React.RefObject<HTMLElement | null>;

export interface ProviderContext {
	/** The colour overrides passed to the provider, if any */
	colorOverrides?: Partial<ColorOverrides>;
	/** Reference to an HTML element where portals should be mounted */
	portalMountPoint?: PortalMountPoint;
	/** The theme's class name, applied to the provider and portal wrappers */
	themeClass: string;
	/** Whether the provider opted into the accessible focus ring */
	accessibleFocusRing?: boolean;
	/**
	 * The focus ring class for the provider's wrapper and portals: the
	 * accessible ring when it opted in, the legacy ring when an ancestor
	 * provider opted in and it did not, otherwise none.
	 */
	focusRingClass?: string;
	/** The theme's name */
	themeName: string;
	/** Inline custom properties that carry the colour overrides */
	overrideStyles: ReturnType<typeof assignInlineVars>;
	/** The theme contract: `var(--od-…)` references to every token */
	vars: ThemeContract;
}

export const OverdriveContext = createContext<ProviderContext | null>(null);
export const RuntimeTokensContext = createContext<RuntimeTokens | null>(null);
const msgInvariantError = "You haven't used an `<OverdriveProvider>`.";

export const useTheme = () => {
	const context = useContext(OverdriveContext);
	invariant(context !== null, msgInvariantError);
	return context;
};

export const useRuntimeTokens = (): RuntimeTokens => {
	const tokens = useContext(RuntimeTokensContext);
	invariant(tokens !== null, msgInvariantError);
	return tokens;
};

/**
 * Maps 2-letter language codes to full BCP47 locale codes.
 * English defaults to Australian locale (DD/MM/YYYY format).
 */
const LANGUAGE_TO_LOCALE: Record<string, string> = {
	en: 'en-AU',
	de: 'de-DE',
	fr: 'fr-FR',
	es: 'es-ES',
	it: 'it-IT',
	nl: 'nl-NL',
	pl: 'pl-PL',
	sv: 'sv-SE',
	ja: 'ja-JP',
};

/**
 * Resolves the locale for React Aria components.
 * Priority: explicit prop > i18next language (mapped to full locale) > undefined (React Aria browser default)
 */
export function resolveLocale(localeProp?: string): string | undefined {
	if (localeProp) return localeProp;
	if (!isBrowser) return undefined;

	const i18nextLang = (
		window as unknown as { i18next?: { language?: string } }
	).i18next?.language;

	if (i18nextLang) {
		return LANGUAGE_TO_LOCALE[i18nextLang] || i18nextLang;
	}

	return undefined;
}

const isSafeElement = (element: HTMLElement | null): boolean => {
	return (
		element instanceof HTMLElement &&
		!element.hasAttribute('onclick') &&
		!element.hasAttribute('onerror')
	);
};

/**
 * Adds the theme class to `document.body` unless opted out or already there,
 * and the accessible focus ring class when the provider opted into it.
 * Keyed on the theme object, not its class, as `<OverdriveProvider>` always
 * was, so a new theme object re-runs it.
 */
let bodyFocusRingHolders = 0;

export const useBodyLevelTheming = (
	theme: { themeRef: string },
	noBodyLevelTheming: boolean,
	accessibleFocusRing = false,
) => {
	useEffect(() => {
		if (!isBrowser || noBodyLevelTheming || !accessibleFocusRing) return;

		bodyFocusRingHolders += 1;
		document.body.classList.add(accessibleFocusRingClass);
		return () => {
			bodyFocusRingHolders -= 1;
			if (bodyFocusRingHolders === 0)
				document.body.classList.remove(accessibleFocusRingClass);
		};
	}, [accessibleFocusRing, noBodyLevelTheming]);

	useEffect(() => {
		if (
			!isBrowser ||
			noBodyLevelTheming ||
			document.body.classList.contains(theme.themeRef)
		)
			return;

		document.body.classList.add(theme.themeRef);
		return () => {
			document.body.classList.remove(theme.themeRef);
		};
	}, [noBodyLevelTheming, theme]);
};

/** Drops a portal mount point that carries inline event handlers. */
export const usePortalMountPointCheck = (
	portalMountPoint: PortalMountPoint | undefined,
) => {
	useEffect(() => {
		if (
			portalMountPoint?.current &&
			!isSafeElement(portalMountPoint.current)
		) {
			console.error('Unsafe portal mount point detected');
			portalMountPoint.current = null;
		}
	}, [portalMountPoint]);
};
