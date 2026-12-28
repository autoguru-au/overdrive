import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { playwright } from '@vitest/browser-playwright';
import { configDefaults, defineConfig } from 'vitest/config';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// `Features.DirSelector` from `lightningcss`, which isn't a direct dependency.
const LIGHTNING_CSS_DIR_SELECTOR = 4;

export default defineConfig({
	plugins: [vanillaExtractPlugin()],
	css: {
		lightningcss: {
			// Otherwise minifying turns `:dir(rtl)` into a list of `:lang()`
			// checks, which ignore the `dir` attribute.
			exclude: LIGHTNING_CSS_DIR_SELECTOR,
		},
	},
	optimizeDeps: {
		include: [
			'@vanilla-extract/sprinkles/createRuntimeSprinkles',
			'@vanilla-extract/recipes/createRuntimeFn',
			'@vitest/coverage-v8/browser',
		],
	},
	test: {
		coverage: {
			provider: 'v8',
			include: [
				'lib/**/*.{ts,tsx}',
				'!**/*stories*.{ts,tsx}',
				'!**/*.css.ts',
				'!lib/components/**/{index,default}.ts',
			],
			exclude: [...configDefaults.exclude],
			reporter: ['lcov', 'json', 'text'],
			reportsDirectory: 'coverage',
		},
		projects: [
			{
				extends: true,
				plugins: [
					// The plugin will run tests for the stories defined in your Storybook config
					// See options at: https://storybook.js.org/docs/writing-tests/test-addon#storybooktest
					storybookTest({
						configDir: path.join(dirname, '.storybook'),
						tags: {
							include: ['test'],
							exclude: ['beta', 'skip'],
						},
					}),
				],
				test: {
					name: 'storybook',
					browser: {
						enabled: true,
						headless: true,
						provider: playwright(),
						// Vitest defaults to 414px, below the 1024px `desktop`
						// breakpoint, which puts every story on its mobile branch.
						instances: [
							{
								browser: 'chromium',
								viewport: { width: 1280, height: 900 },
							},
						],
					},
				},
			},
			{
				extends: true,
				test: {
					environment: 'jsdom',
					globals: true,
					name: 'unit-tests',
					// Bun runs these against the built compiled entry.
					exclude: [...configDefaults.exclude, 'test/bun/**'],
					setupFiles: ['lib/test/vitest.setup.ts'],
				},
			},
		],
	},
});
