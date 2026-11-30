import { isAbsolute } from 'node:path';

import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { build } from 'vite';

/**
 * Builds the precompiled entry, `@autoguru/overdrive/compiled`.
 *
 * Every `.css.ts` file is evaluated here, at Overdrive's build time, so the JS
 * in `dist/compiled` only holds class name strings and the CSS lands in plain
 * stylesheets. Consumers then need no vanilla-extract plugin. Modules are
 * preserved so consumers can still tree-shake the JS.
 */

const outDir = 'dist/compiled';

/** Leave every package import to the consumer, as the Babel build does. */
const external = (id) =>
	!id.startsWith('.') &&
	!id.startsWith('\0') &&
	!isAbsolute(id) &&
	!id.includes('.vanilla.css');

/** The global stylesheets have no JS exports, so keep only their CSS. */
const dropChunks = {
	name: 'drop-chunks',
	// After Vite's CSS plugin, which reads the chunks to emit the stylesheet.
	enforce: 'post',
	generateBundle(_options, bundle) {
		for (const [fileName, output] of Object.entries(bundle)) {
			if (output.type === 'chunk') delete bundle[fileName];
		}
	},
};

/**
 * Vite leaves a `/* empty css *\/` comment where a module imported a stylesheet,
 * and places it in a racy order. Strip it so the output is reproducible.
 */
const stripEmptyCssComments = {
	name: 'strip-empty-css-comments',
	// After Vite's CSS plugin, which writes the comments in generateBundle.
	enforce: 'post',
	generateBundle(_options, bundle) {
		for (const output of Object.values(bundle)) {
			if (output.type === 'chunk') {
				output.code = output.code.replaceAll(
					/^\/\* empty css\s*\*\/\n?/gm,
					'',
				);
			}
		}
	},
};

const buildCompiled = ({ entry, cssFileName, emptyOutDir, plugins = [] }) =>
	build({
		configFile: false,
		logLevel: 'warn',
		publicDir: false,
		plugins: [
			vanillaExtractPlugin({ identifiers: 'short' }),
			stripEmptyCssComments,
			...plugins,
		],
		// The Babel build uses the automatic runtime; tsconfig's `jsx` is classic.
		esbuild: { jsx: 'automatic' },
		build: {
			outDir,
			emptyOutDir,
			// One stylesheet per build, so the layer order stays first in it.
			cssCodeSplit: false,
			minify: false,
			// Leave syntax lowering to the consumer's bundler.
			target: 'esnext',
			lib: { entry, formats: ['es'], cssFileName },
			rollupOptions: {
				external,
				output: {
					preserveModules: true,
					preserveModulesRoot: 'lib',
					entryFileNames: '[name].js',
				},
			},
		},
	});

await buildCompiled({
	entry: [
		'lib/index.ts',
		'lib/themes/index.ts',
		// Public deep-import indexes whose exports the main entry leaves out.
		'lib/components/index.ts',
		'lib/styles/index.ts',
		'lib/utils/index.ts',
	],
	cssFileName: 'styles',
	emptyOutDir: true,
});

// Opt-in global stylesheets, as `styles/global/*.css` are today.
for (const name of ['reset', 'fonts']) {
	await buildCompiled({
		entry: `lib/styles/global/${name}.css.ts`,
		cssFileName: name,
		emptyOutDir: false,
		plugins: [dropChunks],
	});
}
