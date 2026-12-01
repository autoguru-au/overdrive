import { CarIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps } from 'react';
import { action } from 'storybook/actions';
import { expect, fn, waitFor, within } from 'storybook/test';

import { argTypesExampleIcons } from '../../stories/shared/argTypes';
import { DateInput } from '../DateInput/DateInput';
import { FlexStack } from '../Flex/FlexStack';

import { AutoSuggest } from './AutoSuggest';

const mockSuggestions = [
	'Alfa Romeo',
	'Aston Martin',
	'Bentley',
	'BMW',
	'Bugatti',
	'Ferrari',
	'Jaguar',
	'Koenigsegg',
	'Lamborghini',
	'Lotus',
	'Maserati',
	'McLaren',
	'Pontiac',
	'Porsche',
].map((item) => ({ text: item, payload: item }));

const attachOptions: Record<
	string,
	ComponentProps<typeof DateInput>['attach']
> = {
	NONE: 'NONE',
	TOP: 'TOP',
	RIGHT: 'RIGHT',
	LEFT: 'LEFT',
	BOTTOM: 'BOTTOM',
	ALL: 'ALL',
};

const meta: Meta<typeof AutoSuggest> = {
	title: 'Forms & Input Fields/Auto Suggest',
	component: AutoSuggest,
	decorators: [
		(Story) => (
			<div style={{ minHeight: '420px' }}>
				<Story />
			</div>
		),
	],
	args: {
		value: mockSuggestions[3],
		suggestions: mockSuggestions,
		disabled: void 0,
		name: 'text',
		placeholder: 'Pick an exotic car brand',
		isValid: void 0,
		isTouched: void 0,
		isLoading: void 0,
		isFocused: void 0,
		reserveHintSpace: void 0,
		hintText: '',
		notch: true,
		prefixIcon: CarIcon,
		onReset: () => action('onReset')(),
		onChange: (thing) => action('onChange')(thing),
		onEnter: (thing) => action('onEnter')(thing),
		onFocus: (thing) => action('onFocus')(thing),
		onBlur: (thing) => action('onBlur')(thing),
	},
	argTypes: {
		value: {
			options: {
				// @ts-expect-error injecting additional option for story
				unselected: null,
				...Object.fromEntries(
					mockSuggestions.map((item) => [item.text, item]),
				),
			},
			defaultValue: null,
			control: {
				type: 'select',
			},
		},
		attach: {
			defaultValue: 'NONE',
			description: 'Input attach',
			options: Object.values(attachOptions),
			control: {
				type: 'select',
			},
		},
		fieldIcon: {
			defaultValue: null,
			description: 'Input field Icon',
			...argTypesExampleIcons,
		},
		prefixIcon: {
			defaultValue: null,
			description: 'Input prefix Icon',
			...argTypesExampleIcons,
		},
		wrapperRef: {
			control: {
				disable: true,
			},
		},
		ref: {
			control: {
				disable: true,
			},
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Additional examples of shared input field states and variants can be seen in
 * [Text Input](/docs/forms-input-fields-text-input--docs)
 */
export const Standard: Story = {};

export const LargeSize: Story = {
	args: {
		size: 'large',
	},
};

export const SmallSize: Story = {
	args: {
		size: 'small',
	},
};

export const Loading: Story = {
	args: {
		isLoading: true,
	},
};

/**
 * Axe cover for the collapsed combobox, where the listbox is not in the DOM.
 */
export const A11yClosedList: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: {
		a11y: { test: 'error' },
		chromatic: { disableSnapshot: true },
	},
};

/**
 * Axe cover for the open suggestion list. The flyout renders through a `Portal`
 * and only above the `desktop` breakpoint, so queries go through
 * `document.body` and the browser project runs at a desktop viewport.
 */
export const A11yOpenList: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: {
		a11y: { test: 'error' },
		chromatic: { disableSnapshot: true },
	},
	play: async ({ canvasElement, userEvent }) => {
		const input = within(canvasElement).getByRole('searchbox');

		await userEvent.click(input);

		const portal = within(document.body);

		await waitFor(async () => {
			await expect(portal.getByRole('listbox')).toBeVisible();
		});

		await expect(portal.getAllByRole('option').length).toBeGreaterThan(0);
	},
};

const germanLabels = {
	clear: 'Eingabe löschen',
	close: 'Vollbildansicht schließen',
};

const japaneseLabels = {
	clear: '入力内容をクリア',
	close: '全画面表示を閉じる',
};

/** Width and height of an element's box, for comparing two instances. */
const boxSize = (element: HTMLElement) => {
	const { width, height } = element.getBoundingClientRect();

	return { width, height };
};

/**
 * `lang` replaces the two labels the component owns: `clear` names the button
 * that empties a focused field, and `close` names the button that closes the
 * full-screen view on small screens. Neither is visible text. The story
 * focuses the field so the clear button is on screen; below the `desktop`
 * breakpoint the close button joins it.
 */
export const TranslatedLabels: Story = {
	args: {
		lang: germanLabels,
		placeholder: 'Automarke auswählen',
	},
	play: async ({ canvasElement, userEvent }) => {
		const [input] = within(canvasElement).getAllByRole('searchbox');

		await userEvent.click(input);

		const [clear] = await within(document.body).findAllByRole('button', {
			name: germanLabels.clear,
		});

		await expect(clear).toBeVisible();
	},
};

/**
 * The first field keeps the English defaults and the second takes its labels
 * from `lang`, so the two boxes can be compared. The `close` label only
 * renders below the `desktop` breakpoint and is covered by the unit spec.
 */
export const TranslatedLabelsInteractionTest: Story = {
	args: {
		lang: japaneseLabels,
		onChange: fn(),
	},
	// Out of Chromatic and theme runs: `TranslatedLabels` already snapshots the
	// translated labels, and this play function checks names and box sizes,
	// which no theme changes.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	render: (args) => (
		<FlexStack gap="6">
			<AutoSuggest {...args} name="reference" lang={undefined} />
			<AutoSuggest {...args} />
		</FlexStack>
	),
	play: async ({ args, canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const [reference, translated] = canvas.getAllByRole('combobox');
		const [referenceInput, translatedInput] =
			canvas.getAllByRole('searchbox');
		let translatedBox = boxSize(translated);

		await step('the clear button takes its name from lang', async () => {
			await userEvent.click(translatedInput);

			const [clear] = await within(translated).findAllByRole('button', {
				name: japaneseLabels.clear,
			});

			await expect(clear).toBeVisible();

			translatedBox = boxSize(translated);
		});

		await step('the default holds without lang', async () => {
			await userEvent.click(referenceInput);

			const [clear] = await within(reference).findAllByRole('button', {
				name: 'clear',
			});

			await expect(clear).toBeVisible();
		});

		await step('a translated label leaves the box unchanged', async () => {
			await expect(translatedBox).toEqual(boxSize(reference));
		});

		await step(
			'the translated clear button empties the field',
			async () => {
				await userEvent.click(translatedInput);

				const [clear] = await within(translated).findAllByRole(
					'button',
					{
						name: japaneseLabels.clear,
					},
				);

				await userEvent.click(clear);

				await expect(args.onChange).toHaveBeenLastCalledWith({
					text: '',
					payload: undefined,
				});
			},
		);
	},
};
