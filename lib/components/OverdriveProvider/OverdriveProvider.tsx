import clsx from 'clsx';
import { isEqual } from 'es-toolkit';
import React, { useContext, useMemo } from 'react';
import { I18nProvider as ReactAriaI18nProvider } from 'react-aria';

import { resolveFocusRingClass } from '../../styles/focusRing';
import type { BreakPoints } from '../../themes';
import baseTheme from '../../themes/base';
import { makeRuntimeTokens } from '../../themes/makeTheme';

import {
	OverdriveContext,
	resolveLocale,
	RuntimeTokensContext,
	useBodyLevelTheming,
	usePortalMountPointCheck,
	type PortalMountPoint,
} from './OverdriveContext';
import { useColorOverrides, type ColorOverrides } from './useColorOverrides';

export { useRuntimeTokens, useTheme } from './OverdriveContext';
export type { ProviderContext } from './OverdriveContext';

export interface ProviderProps {
	/** The theme object to be used throughout the application */
	theme?: typeof baseTheme;
	/** Custom breakpoints for responsive design */
	breakpoints?: BreakPoints;
	/** When true, prevents applying theme styles at the body level */
	noBodyLevelTheming?: boolean;
	/**
	 * Custom colour overrides for select theme tokens — the runtime brand hook.
	 *
	 * `primaryBackground` drives the primary Button, the brand accent behind
	 * Switch/Radio/CheckBox on-states, the outlined Button, and
	 * `<Text colour="primary">`. `primaryForeground` is the content placed on
	 * top of it; when omitted it is derived for contrast.
	 *
	 * `linkColor` is deliberately separate rather than following
	 * `primaryBackground`: it also drives every focus ring in the library, and a
	 * colour picked as a fill behind white text is often illegible as link text
	 * on the page background. Pass it explicitly to brand links.
	 */
	colorOverrides?: Partial<ColorOverrides>;
	/**
	 * Opts into a focus ring that reaches 3:1 (WCAG 1.4.11) on the surfaces
	 * Overdrive can classify: white to gray300 and gray700 to gray900, painted
	 * by the `backgroundColor` or `backgroundColour` sprinkle, and anything
	 * marked `darkSurface`. Mid greys, tinted fills and raw CSS fills take the
	 * ring of the nearest classified ancestor. It reads
	 * `color.focus.ringOnLight` and `color.focus.ringOnDark`, and a `linkColor`
	 * brand override still colours it. Applies to the provider's children, its
	 * portals and popovers, and `document.body` unless `noBodyLevelTheming` is
	 * set. A nested provider sets its own ring, so leaving the prop off there
	 * keeps the legacy ring inside it.
	 *
	 * @default false
	 */
	accessibleFocusRing?: boolean;
	/** Reference to an HTML element where portals should be mounted */
	portalMountPoint?: PortalMountPoint;
	/**
	 * BCP47 locale string for React Aria components (DateInput, Calendar, etc.).
	 * Controls date segment ordering, number formatting, and text direction.
	 *
	 * @example "en-AU" for Australian English (DD/MM/YYYY)
	 * @example "de-DE" for German
	 * @default Falls back to browser's navigator.language
	 */
	locale?: string;
	children?: React.ReactNode;
}

export const Provider = ({
	accessibleFocusRing = false,
	breakpoints,
	children,
	colorOverrides,
	locale,
	noBodyLevelTheming = false,
	portalMountPoint,
	theme = baseTheme,
}: ProviderProps) => {
	const runtimeTokens = useMemo(
		() => makeRuntimeTokens(breakpoints),
		[breakpoints],
	);
	// The theme's resolved tokens, not `theme.vars` — those are CSS var
	// *references* (`var(--od-mode)`), so the mode check downstream never
	// matched and its light/dark branch was dead. Passing the tokens also lets
	// contrast decisions be made against this theme's own page background and
	// body ink rather than the base theme's.
	const styles = useColorOverrides(colorOverrides, theme.tokens);
	const parent = useContext(OverdriveContext);
	const focusRingClass = resolveFocusRingClass(
		accessibleFocusRing,
		parent?.focusRingClass,
	);
	const themeValues = useMemo(
		() => ({
			themeClass: theme.themeRef,
			themeName: theme.name,
			accessibleFocusRing,
			focusRingClass,
			colorOverrides,
			overrideStyles: styles,
			portalMountPoint,
			vars: theme.vars,
		}),
		[
			accessibleFocusRing,
			colorOverrides,
			focusRingClass,
			portalMountPoint,
			styles,
			theme,
		],
	);

	useBodyLevelTheming(theme, noBodyLevelTheming, accessibleFocusRing);
	usePortalMountPointCheck(portalMountPoint);

	const resolvedLocale = resolveLocale(locale);

	return (
		<OverdriveContext.Provider value={themeValues}>
			<RuntimeTokensContext.Provider value={runtimeTokens}>
				<ReactAriaI18nProvider locale={resolvedLocale}>
					<div
						className={clsx(theme.themeRef, focusRingClass)}
						style={styles}
						data-od-component="provider"
					>
						{children}
					</div>
				</ReactAriaI18nProvider>
			</RuntimeTokensContext.Provider>
		</OverdriveContext.Provider>
	);
};

export const OverdriveProvider = React.memo<ProviderProps>(
	(props) => <Provider {...props} />,
	(prevProps, nextProps) => {
		return isEqual(prevProps, nextProps);
	},
);
