import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { action } from 'storybook/actions';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Box } from '../Box/Box';

import { SimplePagination } from './SimplePagination';

const meta = {
	title: 'Components/Simple Pagination',
	component: SimplePagination,
	decorators: [
		(Story) => (
			<Box
				style={{
					height: '100vh',
					width: '100vw',
					maxHeight: '120px',
				}}
				display="flex"
				alignItems="center"
				justifyContent="center"
			>
				<Story />
			</Box>
		),
	],
} satisfies Meta<typeof SimplePagination>;

export default meta;

type Story = StoryObj<typeof SimplePagination>;

const germanLabels = {
	label: 'Seitennavigation',
	next: 'Nächste Seite',
	prev: 'Vorherige Seite',
};

const japaneseLabels = {
	label: 'ページナビゲーション',
	next: '次のページ',
	prev: '前のページ',
};

/** Width and height of an element's box, for comparing two instances. */
const boxSize = (element: HTMLElement) => {
	const { width, height } = element.getBoundingClientRect();

	return { width, height };
};

export const MiddlePage: Story = {
	args: {
		hasNext: true,
		hasPrevious: true,
		onChange: action('onChange'),
	},
};

export const FirstPage: Story = {
	args: {
		hasNext: true,
		hasPrevious: false,
		onChange: action('onChange'),
	},
};

export const LastPage: Story = {
	args: {
		hasNext: false,
		hasPrevious: true,
		onChange: action('onChange'),
	},
};

/**
 * `lang` replaces every label the component owns: the name of the navigation
 * landmark and of both buttons. None of them is visible text, so the story
 * looks like `MiddlePage`.
 */
export const TranslatedLabels: Story = {
	args: {
		hasNext: true,
		hasPrevious: true,
		onChange: action('onChange'),
		lang: germanLabels,
	},
};

/**
 * The first pagination keeps the English defaults and the second takes its
 * labels from `lang`, so the two boxes can be compared.
 */
export const TranslatedLabelsInteractionTest: Story = {
	args: {
		hasNext: true,
		hasPrevious: true,
		onChange: fn(),
		lang: japaneseLabels,
	},
	// Out of Chromatic and theme runs: `TranslatedLabels` already snapshots the
	// translated labels, and this play function checks names and box sizes,
	// which no theme changes.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="6">
			<SimplePagination {...args} lang={undefined} />
			<SimplePagination {...args} />
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const [reference, translated] = canvas.getAllByRole('navigation');
		const initialBox = boxSize(translated);

		await step('every label reaches the accessibility tree', async () => {
			await expect(
				canvas.getAllByRole('navigation', {
					name: japaneseLabels.label,
				})[0],
			).toBe(translated);
			await expect(
				within(translated).getAllByRole('button', {
					name: japaneseLabels.prev,
				})[0],
			).toBeVisible();
			await expect(
				within(translated).getAllByRole('button', {
					name: japaneseLabels.next,
				})[0],
			).toBeVisible();
		});

		await step('the defaults hold without lang', async () => {
			await expect(
				canvas.getAllByRole('navigation', { name: 'pagination' })[0],
			).toBe(reference);
			await expect(
				within(reference).getAllByRole('button', {
					name: 'previous page',
				})[0],
			).toBeVisible();
			await expect(
				within(reference).getAllByRole('button', {
					name: 'next page',
				})[0],
			).toBeVisible();
		});

		await step('the translated buttons change the page', async () => {
			await userEvent.click(
				within(translated).getAllByRole('button', {
					name: japaneseLabels.next,
				})[0],
			);
			await expect(args.onChange).toHaveBeenLastCalledWith('next');

			await userEvent.click(
				within(translated).getAllByRole('button', {
					name: japaneseLabels.prev,
				})[0],
			);
			await expect(args.onChange).toHaveBeenLastCalledWith('previous');
		});

		await step('translated labels leave the box unchanged', async () => {
			await expect(boxSize(translated)).toEqual(initialBox);
			await expect(boxSize(translated)).toEqual(boxSize(reference));
		});
	},
};
