import { readFileSync } from 'node:fs';
import path from 'node:path';

import type * as TestingLibrary from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import React, { type ReactNode } from 'react';
import { useLocale } from 'react-aria';
import { renderToStaticMarkup } from 'react-dom/server';
import {
	afterAll,
	afterEach,
	beforeAll,
	describe,
	expect,
	it,
	vi,
} from 'vitest';

import { useMedia } from '../../hooks/useMedia/useMedia';
import baseTheme from '../../themes/base';
import flatRedTheme from '../../themes/flat_red';
import { overdriveTokens } from '../../themes/theme.css';
import { Alert } from '../Alert';
import { AutoSuggest } from '../AutoSuggest';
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
import { PopoverTrigger } from '../Popover/PopoverTrigger';
import { Portal } from '../Portal';
import { Switch } from '../Switch';
import { Text } from '../Text';
import { TextLink } from '../TextLink';

import { OverdriveLiteProvider } from './OverdriveLiteProvider';

// The suite's setup wraps `render` in an OverdriveProvider; these tests need
// each provider on its own.
const { act, cleanup, render, screen } = await vi.importActual<
	typeof TestingLibrary
>('@testing-library/react');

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

/*
 * React, React Aria and Overdrive's `useId` each number ids from a
 * process-wide counter, so the same tree mounted twice gets different
 * numbers. Renumber them in order of first appearance.
 */
const normaliseIds = (html: string) => {
	const seen = new Map<string, string>();
	return html.replaceAll(
		/_r_[\da-z]+_|react-aria(?:-description-|\d*-)\d+|\bod-\d+/g,
		(id) => {
			if (!seen.has(id)) seen.set(id, `id${seen.size}`);
			return seen.get(id)!;
		},
	);
};

const settle = () =>
	act(async () => {
		await new Promise((resolve) => setTimeout(resolve, 50));
	});

/** How often a child renders when its provider's parent re-renders with equal props. */
const rendersUnder = (
	Provider: React.ComponentType<
		Pick<ProviderProps, 'breakpoints' | 'children'>
	>,
) => {
	let renders = 0;
	const Probe = () => {
		renders++;
		return null;
	};
	const ui = () => (
		<Provider
			breakpoints={{
				mobile: '0px',
				tablet: '768px',
				desktop: '1024px',
				largeDesktop: '1920px',
			}}
		>
			<Probe />
		</Provider>
	);
	const { rerender } = render(ui());
	rerender(ui());
	cleanup();
	return renders;
};

const bodyAfterUse = async (ui: ReactNode) => {
	const user = userEvent.setup();
	render(ui);
	await settle();
	const mounted = normaliseIds(document.body.outerHTML);

	await user.type(screen.getByRole('combobox').querySelector('input')!, 'a');
	await settle();
	await user.click(screen.getByRole('button', { name: 'Open popover' }));
	await settle();
	const used = normaliseIds(document.body.outerHTML);

	// `unmount` would leave the empty container in the body.
	cleanup();
	const cleanedUp = normaliseIds(document.body.outerHTML);
	return { mounted, used, cleanedUp };
};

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

		it('with the accessible focus ring', () => {
			expect(
				markup(
					<OverdriveLiteProvider accessibleFocusRing>
						<Fixture />
					</OverdriveLiteProvider>,
				),
			).toBe(
				markup(
					<OverdriveProvider accessibleFocusRing>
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

		expect(seen).toStrictEqual(full);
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
					<span>Portalled</span>
				</Portal>
			</OverdriveLiteProvider>,
		);

		const wrapper = screen.getByText('Portalled').parentElement;

		expect(wrapper).toHaveClass(baseTheme.themeRef);
		expect(wrapper?.getAttribute('style')).toContain(
			'--od-color-brand-solid: #6d39a8',
		);
	});

	it('drops a portal mount point that carries inline handlers', () => {
		const error = vi.spyOn(console, 'error').mockImplementation(() => {});
		const unsafe = document.createElement('div');
		unsafe.setAttribute('onclick', 'void 0');
		const portalMountPoint = { current: unsafe };

		render(<OverdriveLiteProvider portalMountPoint={portalMountPoint} />);

		expect(error).toHaveBeenCalledWith(
			'Unsafe portal mount point detected',
		);
		expect(portalMountPoint.current).toBeNull();
		error.mockRestore();
	});

	it('skips a re-render with equal props, as <OverdriveProvider> does', () => {
		expect(rendersUnder(OverdriveLiteProvider)).toBe(1);
		expect(rendersUnder(OverdriveProvider)).toBe(1);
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
 * The static-markup checks above cannot see effects, portals or anything a
 * component reads from the contexts after it mounts. These mount the same tree
 * in jsdom under each provider, interact with it, and compare the whole body.
 */
describe('<OverdriveLiteProvider /> in the browser', () => {
	const MediaProbe = () => {
		const matches = useMedia(['mobile', 'tablet', 'desktop']);
		return <span data-media={matches.join(',')} />;
	};

	const ClientFixture = () => (
		<>
			<Fixture />
			<MediaProbe />
			<Portal>
				<span>In a portal</span>
			</Portal>
			<PopoverTrigger content="Popover content">
				Open popover
			</PopoverTrigger>
			<AutoSuggest
				name="suggest"
				placeholder="Search"
				value={null}
				suggestions={[
					{ text: 'Alpha', payload: 1 },
					{ text: 'Beta', payload: 2 },
				]}
				onChange={() => {}}
			/>
		</>
	);

	beforeAll(async () => {
		vi.stubGlobal('matchMedia', (query: string) => ({
			matches: query === '(min-width: 0px)',
			media: query,
			addEventListener: () => {},
			removeEventListener: () => {},
		}));
		/*
		 * Overdrive's `useId` gives ids to the first tree mounted in a file one
		 * layout effect late (its server hand-off flag). A component that needs
		 * its id on first render, an inline AutoSuggest for one, then sets
		 * `aria-owns` after its other attributes, so attribute order differs
		 * between the first mount and the next whichever provider is used.
		 * Mount once before comparing.
		 */
		await bodyAfterUse(
			<OverdriveProvider>
				<ClientFixture />
			</OverdriveProvider>,
		);
	});

	afterAll(() => {
		vi.unstubAllGlobals();
	});

	it('with the base theme', async () => {
		const full = await bodyAfterUse(
			<OverdriveProvider>
				<ClientFixture />
			</OverdriveProvider>,
		);
		const lite = await bodyAfterUse(
			<OverdriveLiteProvider>
				<ClientFixture />
			</OverdriveLiteProvider>,
		);

		expect(full.used).toContain('Popover content');
		expect(full.used).toContain('In a portal');
		expect(full.used).toContain('aria-label="Alpha"');
		expect(full.used).toContain('data-media="true,false,false"');
		expect(lite).toEqual(full);
	});

	it('with brand colours on another theme and a locale', async () => {
		const full = await bodyAfterUse(
			<OverdriveProvider
				theme={flatRedTheme}
				colorOverrides={brand}
				locale="de-DE"
			>
				<ClientFixture />
			</OverdriveProvider>,
		);
		const lite = await bodyAfterUse(
			<OverdriveLiteProvider
				theme={flatRedTheme}
				colorOverrideStyles={makeColorOverrideStyles(
					brand,
					flatRedTheme.tokens,
				)}
				locale="de-DE"
			>
				<ClientFixture />
			</OverdriveLiteProvider>,
		);

		expect(full.used).toContain(`class="${flatRedTheme.themeRef}"`);
		expect(full.used).toContain('--od-color-brand-solid: #6d39a8');
		expect(lite).toEqual(full);
	});
});

/*
 * The point of the lite provider is what it does not import. Walk its runtime
 * import graph and fail if it reaches the colour library or the theme's token
 * values. `.css.ts` files are evaluated by vanilla-extract at build time and
 * ship only class names and CSS, so the walk stops at them.
 */
// A quote inside a comment would end a clause early and hide its import.
const stripComments = (source: string) =>
	source.replaceAll(/(?:\/\*[\s\S]*?\*\/)|(?:\/\/.*$)/gm, '');

describe('<OverdriveLiteProvider /> import graph', () => {
	const libRoot = path.resolve(
		path.dirname(new URL(import.meta.url).pathname),
		'../..',
	);
	// `[^'";]*` stops at the end of a statement, so a match never runs on.
	const importPattern =
		/^(import|export)(\s+type)?\b([^'";]*)['"]([^'"]+)['"]/gm;
	const dynamicImportPattern = /\bimport\(\s*['"]([^'"]+)['"]\s*\)/g;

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
			const source = stripComments(readFileSync(file, 'utf8'));
			const follow = (specifier: string) => {
				if (specifier.startsWith('.'))
					visit(resolveFile(file, specifier));
				else packages.add(specifier);
			};
			for (const [
				,
				keyword,
				typeOnly,
				clause,
				specifier,
			] of source.matchAll(importPattern)) {
				if (typeOnly) continue;
				// an `export const x = '…'` is a value, not a re-export
				if (keyword === 'export' && !/\bfrom\s*$/.test(clause))
					continue;
				follow(specifier);
			}
			for (const [, specifier] of source.matchAll(dynamicImportPattern))
				follow(specifier);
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
		expect(files).not.toContain('themes/base/colours.ts');
		expect(files).not.toContain(
			'components/OverdriveProvider/OverdriveProvider.tsx',
		);
	});
});
