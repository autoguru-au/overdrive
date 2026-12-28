import type { Preview } from '@storybook/react-vite';

import { isChromatic } from '../lib/stories/helpers/isChromatic';
import '../lib/styles/global/fonts.css';
import '../lib/styles/global/reset.css';
import * as themes from '../lib/themes';

import { withOverdriveTheme } from './overdriveDecorator';

export const globalTypes = {
	theme: {
		name: 'theme',
		description: 'Global theme for components',
		title: 'theme',
		toolbar: {
			icon: 'mirror',
			items: [
				{
					title: 'Base AutoGuru Theme',
					value: themes.baseTheme.name,
				},
				{
					title: 'Flat Red Theme',
					value: themes.flatRedTheme.name,
				},
				{
					title: 'Neutral Theme',
					value: themes.neutralTheme.name,
				},
			],
			showName: true,
			dynamicTitle: true,
		},
	},
	overrideColours: {
		name: 'overrides',
		description: 'Primary background colour override',
		toolbar: {
			icon: 'paintbrush',
			items: ['defaults', 'bright', 'dark'],
			showName: true,
			dynamicTitle: true,
			control: 'color',
		},
	},
};

const preview: Preview = {
	initialGlobals: {
		theme: themes.baseTheme.name,
		overrideColours: 'defaults',
	},
	decorators: [withOverdriveTheme],

	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		chromatic: {
			// Mobile and large table and up
			viewports: [320, 1024],
		},
		options: {
			storySort: {
				order: [
					'Overdrive',
					'Foundation',
					[
						'Palette',
						'Theme Colours',
						'Branding',
						'Borders',
						'Space',
					],
					'Primitives',
					'Layout',
					'Content',
					'Forms & Input Fields',
					'Components',
					[
						'*',
						'Modal',
						'Modal: Minimal',
						'Modal: Standard with Title',
					],
				],
			},
		},
		a11y: {
			// 'todo' - show a11y violations in the test UI only
			// 'error' - fail CI on a11y violations
			// 'off' - skip a11y checks entirely
			test: 'todo',
			config: {
				rules: isChromatic()
					? [
							// The visual run's decorator renders every story once
							// per theme in a single DOM, so any story whose
							// component exposes a landmark (e.g. a nav) always
							// carries same-labelled duplicates there. That
							// duplication is a harness artifact, not a
							// component defect — the rule stays on everywhere
							// else.
							{ id: 'landmark-unique', enabled: false },
						]
					: [],
			},
		},
	},
	tags: ['autodocs'],
};

export default preview;
