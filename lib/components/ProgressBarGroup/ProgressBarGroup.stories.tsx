import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useId } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { FlexStack } from '../Flex/FlexStack';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import {
	ProgressBarGroup,
	type ProgressBarGroupProps,
} from './ProgressBarGroup';

type Story = StoryObj<typeof ProgressBarGroup>;

export default {
	title: 'Components/Progress Bar Group',
	component: ProgressBarGroup,
} satisfies Meta<typeof ProgressBarGroup>;

const values = [48, 16, 24, 0, 3];
const prefixLabels = ['5 star', '4 star', '3 star', '2 star', '1 star'];
const numberFormat = new Intl.NumberFormat('en-AU');
const suffixLabels = values.map((item) => numberFormat.format(item));

export const Standard: Story = {
	args: {
		values: values,
		prefixLabels,
		suffixLabels,
	},
};

export const PrefixLabelsOnly: Story = {
	args: {
		values,
		prefixLabels,
	},
};

export const BarsOnly: Story = {
	args: {
		values,
	},
};

export const SuffixLabelsOnly: Story = {
	args: {
		values,
		suffixLabels,
	},
};

/**
 * Long German and Japanese row labels wrap within their column, so the bars
 * keep room. Chromatic also takes this story at its narrowest viewport.
 */
export const LongCopy: Story = {
	args: {
		values: [62, 23, 15],
		prefixLabels: [
			'Fahrzeugwartung und Reparaturen',
			'車両整備と修理の費用',
			'Kraftfahrzeughaftpflichtversicherung',
		],
		suffixLabels: [0.62, 0.23, 0.15].map((share) =>
			new Intl.NumberFormat('de-DE', { style: 'percent' }).format(share),
		),
	},
};

interface BarListArgs extends ProgressBarGroupProps {
	/** Names the bar list and captions the table. */
	caption: string;
	/** The text of the disclosure that shows the table. */
	tableToggleLabel: string;
	/** The header of the column of row labels. */
	labelHeader: string;
	/** The header of the column of values. */
	valueHeader: string;
}

/**
 * The bar list with a data table alternative. The bars show the shape of the
 * data at a glance; the table, behind a native disclosure, gives the same
 * numbers with row and column headers for screen reader and keyboard users.
 * Format the values with `Intl.NumberFormat` and pass them as `suffixLabels`.
 */
const BarListWithTable = ({
	caption,
	tableToggleLabel,
	labelHeader,
	valueHeader,
	...group
}: BarListArgs) => {
	const captionId = useId();
	const rowLabels = group.prefixLabels ?? [];
	const valueLabels = group.suffixLabels ?? [];

	return (
		<FlexStack gap="4">
			<Box
				as="figure"
				display="flex"
				flexDirection="column"
				gap="3"
				margin="none"
				aria-labelledby={captionId}
			>
				<Box as="figcaption" id={captionId}>
					<Text weight="bold">{caption}</Text>
				</Box>
				<ProgressBarGroup {...group} />
			</Box>
			<Box as="details">
				<summary>
					<Text>{tableToggleLabel}</Text>
				</summary>
				<Box as="table" marginTop="2">
					<caption>
						<VisuallyHidden>{caption}</VisuallyHidden>
					</caption>
					<thead>
						<tr>
							<Box
								as="th"
								scope="col"
								textAlign="left"
								paddingRight="4"
							>
								<Text size="3" weight="bold">
									{labelHeader}
								</Text>
							</Box>
							<Box as="th" scope="col" textAlign="right">
								<Text size="3" weight="bold">
									{valueHeader}
								</Text>
							</Box>
						</tr>
					</thead>
					<tbody>
						{rowLabels.map((rowLabel, idx) => (
							<tr key={rowLabel}>
								<Box
									as="th"
									scope="row"
									textAlign="left"
									paddingRight="4"
								>
									<Text size="3">{rowLabel}</Text>
								</Box>
								<Box as="td" textAlign="right">
									<Text size="3">{valueLabels[idx]}</Text>
								</Box>
							</tr>
						))}
					</tbody>
				</Box>
			</Box>
		</FlexStack>
	);
};

export const BarListWithTableAlternative: StoryObj<typeof BarListWithTable> = {
	tags: ['test', 'skip-themes'],
	args: {
		caption: 'Reviews by rating',
		tableToggleLabel: 'Show as a table',
		labelHeader: 'Rating',
		valueHeader: 'Reviews',
		values,
		prefixLabels,
		suffixLabels,
	},
	render: (args) => <BarListWithTable {...args} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step(
			'the bar list is a figure named by its caption',
			async () => {
				await expect(
					canvas.getAllByRole('figure', { name: args.caption })[0],
				).toBeVisible();
			},
		);

		await step(
			'the table starts hidden behind the disclosure',
			async () => {
				await expect(canvas.getAllByRole('table')[0]).not.toBeVisible();
			},
		);

		await step('opening the disclosure shows the table', async () => {
			await userEvent.click(
				canvas.getAllByText(args.tableToggleLabel)[0],
			);
			const table = canvas.getAllByRole('table', {
				name: args.caption,
			})[0];
			const rows = within(table);
			await expect(table).toBeVisible();
			await expect(
				rows.getAllByRole('columnheader', { name: args.valueHeader }),
			).toHaveLength(1);
			await expect(rows.getAllByRole('rowheader')).toHaveLength(
				args.values.length,
			);
			await expect(
				rows.getAllByRole('row', {
					name: `${args.prefixLabels?.[0]} ${args.suffixLabels?.[0]}`,
				}),
			).toHaveLength(1);
		});
	},
};
