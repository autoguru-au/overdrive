import { isAbsolute } from 'node:path';

import { vanillaExtractPlugin } from '@vanilla-extract/rollup-plugin';
import { defineConfig, type Plugin, type RolldownOptions } from 'rolldown';

/**
 * Builds the precompiled entry, `@autoguru/overdrive/compiled`.
 *
 * Every `.css.ts` file is evaluated here, at Overdrive's build time, so the JS
 * in `dist/compiled` only holds class name strings and the CSS lands in plain
 * stylesheets. Consumers then need no vanilla-extract plugin. Modules are
 * preserved so consumers can still tree-shake the JS.
 */

const outDir = 'dist/compiled';

const shared = {
	// Neutral keeps `process.env.NODE_ENV` for the consumer to replace, as the
	// Babel build does; the browser platform would inline it.
	platform: 'neutral',
	// Leave every package import to the consumer, as the Babel build does.
	// The plugin's virtual CSS imports look bare, so it must resolve them.
	external: (id) =>
		!id.startsWith('.') &&
		!id.startsWith('\0') &&
		!isAbsolute(id) &&
		!id.includes('.vanilla.css'),
	transform: { jsx: 'react-jsx' },
} satisfies RolldownOptions;

const vanillaExtract = (cssFileName: string) =>
	vanillaExtractPlugin({
		identifiers: 'short',
		extract: { name: cssFileName, sourcemap: false },
	});

/** The global stylesheets have no JS exports, so keep only their CSS. */
const dropChunks: Plugin = {
	name: 'drop-chunks',
	generateBundle(_options, bundle) {
		for (const [fileName, output] of Object.entries(bundle)) {
			if (output.type === 'chunk') delete bundle[fileName];
		}
	},
};

/** Opt-in global stylesheets, as `styles/global/*.css` are today. */
const globalStylesheet = (name: string): RolldownOptions => ({
	...shared,
	input: `lib/styles/global/${name}.css.ts`,
	plugins: [vanillaExtract(`${name}.css`), dropChunks],
	output: { dir: outDir, assetFileNames: '[name][extname]' },
});

export default defineConfig([
	{
		...shared,
		input: ['lib/index.ts', 'lib/themes/index.ts'],
		plugins: [vanillaExtract('styles.css')],
		output: {
			dir: outDir,
			format: 'esm',
			preserveModules: true,
			preserveModulesRoot: 'lib',
			entryFileNames: '[name].js',
			assetFileNames: '[name][extname]',
		},
	},
	globalStylesheet('reset'),
	globalStylesheet('fonts'),
]);
