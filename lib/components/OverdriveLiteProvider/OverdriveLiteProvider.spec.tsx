import { readFileSync } from 'node:fs';
import path from 'node:path';

import type * as TestingLibrary from '@testing-library/react';
import React, { type ReactNode } from 'react';
import { useLocale } from 'react-aria';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import baseTheme from '../../themes/base';
import flatRedTheme from '../../themes/flat_red';
import { overdriveTokens } from '../../themes/theme.css';
import { Alert } from '../Alert';
import { Badge } from '../Badge';
import { Box } from '../Box';
import { Button } from '../Button';
import { CheckBox } from '../CheckBox';
import { Columns, Column } from '../Columns';
import { DateInput } from '../DateInput';
import { Heading } from '../Heading';
import {
	makeColorOverrideStyles,
	OverdriveProvider,
	useTheme,
	type ProviderProps,
	useRuntimeTokens,
} from '../OverdriveProvider';
import { Portal } from '../Portal';
import { Switch } from '../Switch';
import { Text } from '../Text';
import { TextLink } from '../TextLink';

import { OverdriveLiteProvider } from './OverdriveLiteProvider';

// The suite's setup wraps `render` in an OverdriveProvider; these tests need
// each provider on its own.
const { render, cleanup } = await vi.importActual<typeof TestingLibrary>(
	'@testing-library/react',
);

afterEach(() => {
	cleanup();
});

const brand: NonNullable<ProviderProps['colorOverrides']> = {
	primaryBackground: '#6d39a8',
	primaryForeground: '#ffffff',
	linkColor: '#6d39a8',
};

/** A spread of components that read the theme, its tokens and the locale. */
const Fixture = () => (
	<Box padding="4" backgroundColor="gray900">
		<Heading as="h2">Heading</Heading>
		<Text colour="primary">Primary text</Text>
		<TextLink href="#link">A link</TextLink>
		<Button variant="primary">Primary</Button>
		<Button variant="primary" outlined>
			Outlined
		</Button>
		<Badge label="Badge" colour="green" />
		<Alert intent="success">Saved</Alert>
		<CheckBox checked value="checked" onChange={() => {}}>
			Checked
		</CheckBox>
		<Switch isSelected>Switch</Switch>
		<Columns columns={2} space="3">
			<Column>One</Column>
			<Column>Two</Column>
		</Columns>
		<DateInput name="date" placeholder="Date" value="2026-12-01" />
	</Box>
);

const markup = (ui: ReactNode) => renderToStaticMarkup(<>{ui}</>);

describe('<OverdriveLiteProvider />', () => {
	describe('renders components exactly as <OverdriveProvider> does', () => {
		it('with the base theme', () => {
			const lite = markup(
				<OverdriveLiteProvider>
					<Fixture />
				</OverdriveLiteProvider>,
			);

			expect(lite).toContain(`class="${baseTheme.themeRef}"`);
			expect(lite).toBe(
				markup(
					<OverdriveProvider>
						<Fixture />
					</OverdriveProvider>,
				),
			);
		});

		it('with another theme and a locale', () => {
			expect(
				markup(
					<OverdriveLiteProvider theme={flatRedTheme} locale="de-DE">
						<Fixture />
					</OverdriveLiteProvider>,
				),
			).toBe(
				markup(
					<OverdriveProvider theme={flatRedTheme} locale="de-DE">
						<Fixture />
					</OverdriveProvider>,
				),
			);
		});

		it('with brand colours resolved ahead of time', () => {
			const lite = markup(
				<OverdriveLiteProvider
					colorOverrideStyles={makeColorOverrideStyles(brand)}
				>
					<Fixture />
				</OverdriveLiteProvider>,
			);

			expect(lite).toContain('--od-color-brand-solid:#6d39a8');
			expect(lite).toBe(
				markup(
					<OverdriveProvider colorOverrides={brand}>
						<Fixture />
					</OverdriveProvider>,
				),
			);
		});

		it('with brand colours on another theme', () => {
			expect(
				markup(
					<OverdriveLiteProvider
						theme={flatRedTheme}
						colorOverrideStyles={makeColorOverrideStyles(
							brand,
							flatRedTheme.tokens,
						)}
					>
						<Fixture />
					</OverdriveLiteProvider>,
				),
			).toBe(
				markup(
					<OverdriveProvider
						theme={flatRedTheme}
						colorOverrides={brand}
					>
						<Fixture />
					</OverdriveProvider>,
				),
			);
		});
	});

	it('supplies the same theme context', () => {
		let seen: ReturnType<typeof useTheme> | undefined;
		const Probe = () => {
			seen = useTheme();
			return null;
		};
		const portalMountPoint = { current: null };

		render(
			<OverdriveProvider portalMountPoint={portalMountPoint}>
				<Probe />
			</OverdriveProvider>,
		);
		const full = seen!;

		render(
			<OverdriveLiteProvider portalMountPoint={portalMountPoint}>
				<Probe />
			</OverdriveLiteProvider>,
		);

		expect(seen).toEqual({ ...full, colorOverrides: undefined });
		expect(seen?.vars).toBe(overdriveTokens);
	});

	it('supplies the breakpoints the responsive hooks read', () => {
		const breakpoints = {
			mobile: '0px',
			tablet: '1px',
			desktop: '2px',
			largeDesktop: '3px',
		};
		let seen: unknown;
		const Probe = () => {
			seen = useRuntimeTokens().breakpoints;
			return null;
		};

		render(
			<OverdriveLiteProvider breakpoints={breakpoints}>
				<Probe />
			</OverdriveLiteProvider>,
		);

		expect(seen).toBe(breakpoints);
	});

	it('passes the locale to React Aria', () => {
		const LocaleDisplay = () => <span>{useLocale().locale}</span>;

		const { container } = render(
			<OverdriveLiteProvider locale="en-AU">
				<LocaleDisplay />
			</OverdriveLiteProvider>,
		);

		expect(container).toHaveTextContent('en-AU');
	});

	it('carries the theme class and brand colours onto portals', () => {
		const styles = makeColorOverrideStyles(brand);
		render(
			<OverdriveLiteProvider colorOverrideStyles={styles}>
				<Portal>
					<span data-testid="portal-child" />
				</Portal>
			</OverdriveLiteProvider>,
		);

		const wrapper = document.body.querySelector(
			'[data-testid="portal-child"]',
		)?.parentElement;

		expect(wrapper).toHaveClass(baseTheme.themeRef);
		expect(wrapper?.getAttribute('style')).toContain(
			'--od-color-brand-solid: #6d39a8',
		);
	});

	it('themes the body unless told not to', () => {
		const { unmount } = render(<OverdriveLiteProvider />);
		expect(document.body).toHaveClass(baseTheme.themeRef);
		unmount();
		expect(document.body).not.toHaveClass(baseTheme.themeRef);

		render(<OverdriveLiteProvider noBodyLevelTheming />);
		expect(document.body).not.toHaveClass(baseTheme.themeRef);
	});
});

/*
 * The point of the lite provider is what it does not import. Walk its runtime
 * import graph and fail if it reaches the colour library or the theme's token
 * values. `.css.ts` files are evaluated by vanilla-extract at build time and
 * ship only class names and CSS, so the walk stops at them.
 */
describe('<OverdriveLiteProvider /> import graph', () => {
	const libRoot = path.resolve(
		path.dirname(new URL(import.meta.url).pathname),
		'../..',
	);
	// `[^'";]*` stops at the end of a statement, so a match never runs on.
	const importPattern =
		/^(import|export)(\s+type)?\b([^'";]*)['"]([^'"]+)['"]/gm;

	const resolveFile = (from: string, specifier: string) => {
		const base = path.resolve(path.dirname(from), specifier);
		for (const candidate of [
			`${base}.ts`,
			`${base}.tsx`,
			path.join(base, 'index.ts'),
			path.join(base, 'index.tsx'),
		]) {
			try {
				readFileSync(candidate);
				return candidate;
			} catch {
				// try the next candidate
			}
		}
		throw new Error(`Cannot resolve ${specifier} from ${from}`);
	};

	const walk = (entry: string) => {
		const files = new Set<string>();
		const packages = new Set<string>();
		const visit = (file: string) => {
			if (files.has(file)) return;
			files.add(file);
			if (file.endsWith('.css.ts')) return;
			for (const [, keyword, typeOnly, clause, specifier] of readFileSync(
				file,
				'utf8',
			).matchAll(importPattern)) {
				if (typeOnly) continue;
				// an `export const x = '…'` is a value, not a re-export
				if (keyword === 'export' && !/\bfrom\s*$/.test(clause))
					continue;
				if (specifier.startsWith('.'))
					visit(resolveFile(file, specifier));
				else packages.add(specifier);
			}
		};
		visit(entry);
		return {
			files: [...files].map((file) => file.slice(libRoot.length + 1)),
			packages: [...packages],
		};
	};

	const { files, packages } = walk(
		path.join(libRoot, 'components/OverdriveLiteProvider/index.ts'),
	);

	it('does not reach the colour library', () => {
		expect(packages.filter((name) => name.startsWith('colord'))).toEqual(
			[],
		);
		expect(files).not.toContain('themes/helpers.ts');
		expect(files).not.toContain(
			'components/OverdriveProvider/useColorOverrides.ts',
		);
	});

	it('does not reach the theme token values or the full provider', () => {
		expect(files).not.toContain('themes/base/tokens.ts');
		expect(files).not.toContain('themes/base/index.ts');
		expect(files).not.toContain(
			'components/OverdriveProvider/OverdriveProvider.tsx',
		);
	});
});
