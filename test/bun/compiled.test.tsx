/**
 * Proves the precompiled entry works in a bundler and test runner with no
 * vanilla-extract plugin. Run with `bun test ./test/bun` after
 * `yarn build:compiled` (Bun has no vanilla-extract plugin, which is the point).
 */
import { describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import React from 'react';
import { renderToString } from 'react-dom/server';

import {
	Badge,
	Box,
	Button,
	OverdriveProvider,
	Text,
} from '@autoguru/overdrive/compiled';
import {
	flatRedTheme,
	neutralTheme,
} from '@autoguru/overdrive/compiled/themes';

const entryPath = Bun.resolveSync(
	'@autoguru/overdrive/compiled',
	import.meta.dir,
);
const cssPath = Bun.resolveSync(
	'@autoguru/overdrive/compiled/styles.css',
	import.meta.dir,
);
const css = readFileSync(cssPath, 'utf8');

const escapeRegExp = (value: string) =>
	value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);

/** Declaration blocks of the rules whose selector names the class. */
const rulesFor = (className: string) => {
	const selector = new RegExp(`\\.${escapeRegExp(className)}(?![\\w-])`);
	return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
		.filter(([, selectors]) => selector.test(selectors))
		.map(([, , declarations]) => declarations);
};

/** The tag, od component and class list of every element with classes. */
const elementsIn = (html: string) =>
	[...html.matchAll(/<(\w+)([^>]*)>/g)]
		.map(([, tag, attributes]) => ({
			tag,
			component: /data-od-component="([^"]*)"/.exec(attributes)?.[1],
			classNames: (/class="([^"]*)"/.exec(attributes)?.[1] ?? '')
				.split(/\s+/)
				.filter(Boolean),
		}))
		.filter(({ classNames }) => classNames.length > 0);

describe('@autoguru/overdrive/compiled', () => {
	test('renders on the server with class names that the emitted CSS styles', () => {
		const html = renderToString(
			<OverdriveProvider>
				<Box padding="4" display="flex" odComponent="probe">
					<Text>Hello</Text>
					<Button variant="primary">Go</Button>
					<Badge label="New" colour="green" />
				</Box>
			</OverdriveProvider>,
		);
		const elements = elementsIn(html);
		const declarationsOf = (component: string) =>
			elements
				.filter((element) =>
					[element.component, element.tag].includes(component),
				)
				.flatMap(({ classNames }) => classNames.flatMap(rulesFor))
				.join('\n');

		// vanilla-extract names empty styles too (e.g. Badge's `colour`
		// variants, styled only through compound variants), so not every class
		// has a rule, but every styled element must have at least one.
		expect(elements.length).toBeGreaterThan(4);
		expect(
			elements.filter(({ classNames }) =>
				classNames.every(
					(className) => rulesFor(className).length === 0,
				),
			),
		).toEqual([]);

		// Sprinkles (Box style props)
		expect(declarationsOf('probe')).toMatch(/display:\s*flex/);
		expect(declarationsOf('probe')).toMatch(
			/padding[\w-]*:\s*var\(--od-space-4\)/,
		);
		// Recipe base and variant (Badge)
		expect(declarationsOf('badge')).toMatch(/text-transform:\s*uppercase/);
		expect(declarationsOf('badge')).toContain(
			'--od-typography-size-2-font-size',
		);
		// Recipe with compound variants (primary Button, matched by its tag)
		expect(declarationsOf('button')).toContain('--od-');
	});

	test('keeps the layer order ahead of every layered rule', () => {
		const order = '@layer ag, reset, theme, styleprops, component, util;';
		const firstOrder = css.indexOf(order);
		expect(firstOrder).toBeGreaterThanOrEqual(0);
		const firstLayerBlock = css.search(/@layer [\w.]+\s*\{/);
		expect(firstLayerBlock).toBeGreaterThan(firstOrder);
	});

	test('defines the global od- token variables', () => {
		expect(css).toMatch(/:root[^{]*\{[^}]*--od-color-gamut-gray-900:/);
	});

	test('styles every theme class it exports', () => {
		for (const theme of [flatRedTheme, neutralTheme]) {
			const html = renderToString(
				<OverdriveProvider theme={theme}>
					<Text>Themed</Text>
				</OverdriveProvider>,
			);
			expect(html).toContain(`class="${theme.themeRef}"`);
			expect(rulesFor(theme.themeRef).join('\n')).toContain('--od-');
		}
	});

	test('ships the opt-in global reset and fonts stylesheets', () => {
		const stylesheet = (name: string) =>
			readFileSync(
				Bun.resolveSync(
					`@autoguru/overdrive/compiled/${name}`,
					import.meta.dir,
				),
				'utf8',
			);
		expect(stylesheet('reset.css')).toMatch(/@layer reset\s*\{[^]*body/);
		expect(stylesheet('fonts.css')).toContain('@font-face');
	});

	test('applies colorOverrides as inline od- variables', () => {
		const html = renderToString(
			<OverdriveProvider
				colorOverrides={{ primaryBackground: '#FF0000' }}
			>
				<Button variant="primary">Brand</Button>
			</OverdriveProvider>,
		);
		expect(html).toMatch(/style="[^"]*--od-[^:"]+:#FF0000/i);
	});

	test('ships no runtime style() calls from @vanilla-extract/css', () => {
		const dir = dirname(entryPath);
		const offenders = readdirSync(dir, {
			recursive: true,
			encoding: 'utf8',
		})
			.filter((file) => file.endsWith('.js'))
			.filter((file) =>
				/from\s*['"]@vanilla-extract\/css['"]/.test(
					readFileSync(join(dir, file), 'utf8'),
				),
			);
		expect(offenders).toEqual([]);
	});

	test('bundles with Bun.build and no plugins', async () => {
		const result = await Bun.build({
			entrypoints: [join(import.meta.dir, 'fixture/entry.tsx')],
			target: 'browser',
			throw: false,
		});
		expect(result.logs.filter((log) => log.level === 'error')).toEqual([]);
		expect(result.success).toBe(true);

		const outputs = await Promise.all(
			result.outputs.map(async (output) => ({
				kind: output.path.endsWith('.css') ? 'css' : 'js',
				text: await output.text(),
			})),
		);
		const bundledCss = outputs.find((output) => output.kind === 'css');
		expect(bundledCss?.text).toContain('--od-');
		const js = outputs.find((output) => output.kind === 'js')?.text ?? '';
		// vanilla-extract's runtime adapter injects styles through these.
		expect(js).not.toContain('setFileScope');
		expect(js).not.toContain('injectStyles');
	});
});
