import clsx from 'clsx';
import { isEqual } from 'es-toolkit';
import React, { useContext, useMemo } from 'react';
import { I18nProvider as ReactAriaI18nProvider } from 'react-aria';

import { resolveFocusRingClass } from '../../styles/focusRing';
import type baseTheme from '../../themes/base';
import { baseThemeClassName } from '../../themes/base/theme.css';
import { makeRuntimeTokens } from '../../themes/makeTheme';
import { overdriveTokens } from '../../themes/theme.css';
import {
	OverdriveContext,
	resolveLocale,
	RuntimeTokensContext,
	useBodyLevelTheming,
	usePortalMountPointCheck,
	type ProviderContext,
} from '../OverdriveProvider/OverdriveContext';
import type { ProviderProps } from '../OverdriveProvider/OverdriveProvider';

/** A theme without its resolved token values, which only colour maths needs. */
type LiteTheme = Pick<typeof baseTheme, 'name' | 'themeRef' | 'vars'>;

/**
 * The base theme as the lite provider needs it: a class name and the contract
 * of `var(--od-…)` references. Its token values already ship as static CSS.
 */
const liteBaseTheme: LiteTheme = {
	name: 'baseTheme',
	themeRef: baseThemeClassName,
	vars: overdriveTokens,
};

const noOverrideStyles: ProviderContext['overrideStyles'] = {};

export interface OverdriveLiteProviderProps
	extends Pick<
		ProviderProps,
		| 'accessibleFocusRing'
		| 'breakpoints'
		| 'children'
		| 'locale'
		| 'noBodyLevelTheming'
		| 'portalMountPoint'
	> {
	/**
	 * The theme to apply. Only its `name`, `themeRef` and `vars` are read, so
	 * any Overdrive theme fits. Defaults to the base theme without importing its
	 * token values.
	 */
	theme?: LiteTheme;
	/**
	 * Brand colour overrides resolved ahead of time with
	 * `makeColorOverrideStyles`, at build time or on the server. Applied as
	 * inline custom properties on the provider and on portals, as
	 * `<OverdriveProvider colorOverrides>` does.
	 *
	 * @example
	 * // brand.css.ts — evaluated by vanilla-extract at build time
	 * export const brandStyles = makeColorOverrideStyles({
	 *   primaryBackground: '#6d39a8',
	 * });
	 */
	colorOverrideStyles?: ProviderContext['overrideStyles'];
}

const LiteProvider = ({
	accessibleFocusRing = false,
	breakpoints,
	children,
	colorOverrideStyles = noOverrideStyles,
	locale,
	noBodyLevelTheming = false,
	portalMountPoint,
	theme = liteBaseTheme,
}: OverdriveLiteProviderProps) => {
	const runtimeTokens = useMemo(
		() => makeRuntimeTokens(breakpoints),
		[breakpoints],
	);
	const parent = useContext(OverdriveContext);
	const focusRingClass = resolveFocusRingClass(
		accessibleFocusRing,
		parent?.focusRingClass,
	);
	const themeValues = useMemo<ProviderContext>(
		() => ({
			themeClass: theme.themeRef,
			themeName: theme.name,
			accessibleFocusRing,
			focusRingClass,
			// Only resolved styles reach this provider, never the raw overrides.
			colorOverrides: undefined,
			overrideStyles: colorOverrideStyles,
			portalMountPoint,
			vars: theme.vars,
		}),
		[
			accessibleFocusRing,
			colorOverrideStyles,
			focusRingClass,
			portalMountPoint,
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
						style={colorOverrideStyles}
						data-od-component="provider"
					>
						{children}
					</div>
				</ReactAriaI18nProvider>
			</RuntimeTokensContext.Provider>
		</OverdriveContext.Provider>
	);
};

/**
 * A lighter `<OverdriveProvider>` for apps that do not brand colours at
 * runtime. It supplies the same contexts, theme class and markup, so every
 * component renders identically under it, but it imports neither the theme's
 * token values nor the colour library behind `colorOverrides`: theme colours
 * come from the static CSS variables the theme already ships.
 *
 * Use it when the app's colours are fixed when it is built. Keep
 * `<OverdriveProvider>` when brand colours arrive at runtime, for example per
 * tenant from an API. Fixed brand colours can still be resolved at build time
 * with `makeColorOverrideStyles` and passed as `colorOverrideStyles`.
 *
 * `useTheme().colorOverrides` is always `undefined` under it, so
 * `ThemeOverrideDebugger` reports the theme's own colours, not a brand passed
 * as `colorOverrideStyles`.
 */
export const OverdriveLiteProvider = React.memo<OverdriveLiteProviderProps>(
	(props) => <LiteProvider {...props} />,
	// Deep equality, as `<OverdriveProvider>` does, so a parent re-render with
	// equal props does not re-render every theme and breakpoint consumer.
	(prevProps, nextProps) => isEqual(prevProps, nextProps),
);

OverdriveLiteProvider.displayName = 'OverdriveLiteProvider';
