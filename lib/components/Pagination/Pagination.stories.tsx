import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { action } from 'storybook/actions';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Box } from '../Box/Box';

import { Pagination } from './Pagination';

export default {
	title: 'Components/Pagination',
	component: Pagination,
} satisfies Meta<typeof Pagination>;

type Story = StoryObj<typeof Pagination>;

const germanLabels = {
	label: 'Seitennavigation',
	next: 'Eine Seite vorwärts blättern',
	prev: 'Eine Seite zurück blättern',
};

const japaneseLabels = {
	label: 'ページナビゲーション',
	next: '次のページへ進む',
	prev: '前のページへ戻る',
};

/** Width and height of an element's box, for comparing two instances. */
const boxSize = (element: HTMLElement) => {
	const { width, height } = element.getBoundingClientRect();

	return { width, height };
};

const renderPagination = (args: any) => (
	<Box
		alignItems="center"
		display="flex"
		justifyContent="center"
		paddingY="6"
		style={{
			maxHeight: '350px',
		}}
		width="full"
	>
		<Pagination {...args} />
	</Box>
);

export const Standard: Story = {
	args: {
		activePage: 5,
		total: 100,
		pageSize: 10,
		numPagesDisplayed: 5,
		loading: false,
		onChange: action('onChange'),
	},
	render: renderPagination,
};

export const Loading: Story = {
	args: {
		activePage: 5,
		total: 100,
		pageSize: 10,
		numPagesDisplayed: 5,
		loading: true,
		onChange: action('onChange'),
	},
	render: renderPagination,
};

export const AllPagesFit: Story = {
	args: {
		activePage: 1,
		total: 45,
		pageSize: 10,
		numPagesDisplayed: 5,
		loading: false,
		onChange: action('onChange'),
	},
	render: renderPagination,
};

export const JumpForwardStart: Story = {
	args: {
		activePage: 1,
		total: 638,
		pageSize: 10,
		numPagesDisplayed: 5,
		loading: false,
		onChange: action('onChange'),
	},
	render: renderPagination,
};

/**
 * `lang` replaces every label the component owns: the label on the root
 * element and the names of both arrow buttons. None of them is visible text, so the story
 * looks like `Standard`.
 */
export const TranslatedLabels: Story = {
	args: {
		activePage: 5,
		total: 100,
		pageSize: 10,
		numPagesDisplayed: 5,
		loading: false,
		onChange: action('onChange'),
		lang: germanLabels,
	},
	render: renderPagination,
};

/**
 * The first pagination keeps the English defaults and the second takes its
 * labels from `lang`, so the two boxes can be compared.
 */
export const TranslatedLabelsInteractionTest: Story = {
	args: {
		activePage: 5,
		total: 100,
		pageSize: 10,
		numPagesDisplayed: 5,
		loading: false,
		onChange: fn(),
		lang: japaneseLabels,
	},
	// Out of Chromatic and theme runs: `TranslatedLabels` already snapshots the
	// translated labels, and this play function checks names and box sizes,
	// which no theme changes.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	render: (args) => (
		<Box
			alignItems="center"
			display="flex"
			flexDirection="column"
			paddingY="6"
			width="full"
		>
			<Pagination {...args} lang={undefined} />
			<Pagination {...args} />
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const reference = canvas.getAllByLabelText('pagination')[0];
		const translated = canvas.getAllByLabelText(japaneseLabels.label)[0];
		const initialBox = boxSize(translated);

		await step('every label reaches the accessibility tree', async () => {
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
				within(reference).getAllByRole('button', {
					name: 'navigate back',
				})[0],
			).toBeVisible();
			await expect(
				within(reference).getAllByRole('button', {
					name: 'navigate forward',
				})[0],
			).toBeVisible();
		});

		await step('the translated buttons change the page', async () => {
			await userEvent.click(
				within(translated).getAllByRole('button', {
					name: japaneseLabels.next,
				})[0],
			);
			await expect(args.onChange).toHaveBeenLastCalledWith({
				pageNumber: 6,
			});

			await userEvent.click(
				within(translated).getAllByRole('button', {
					name: japaneseLabels.prev,
				})[0],
			);
			await expect(args.onChange).toHaveBeenLastCalledWith({
				pageNumber: 4,
			});
		});

		await step('translated labels leave the box unchanged', async () => {
			await expect(boxSize(translated)).toEqual(initialBox);
			await expect(boxSize(translated)).toEqual(boxSize(reference));
		});
	},
};
