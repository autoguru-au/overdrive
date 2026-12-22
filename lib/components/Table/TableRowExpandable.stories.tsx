import { Meta, type StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Badge } from '../Badge/Badge';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { FlexStack } from '../Flex/FlexStack';
import { SearchBar } from '../SearchBar/SearchBar';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import { Table } from './Table';
import { TableCell } from './TableCell';
import { TableHeadCell } from './TableHeadCell';
import { TableRow } from './TableRow';
import { TableRowGroup } from './TableRowGroup';

const meta: Meta<typeof TableRow> = {
	title: 'Components/Table/Expandable Rows',
	component: TableRow,
	parameters: {
		docs: {
			description: {
				component: [
					'Roll-up tables: a parent `TableRow` that expands to show child rows, free content, or both.',
					'',
					"Pass `expandable`, `expanded` and `onExpandedChange` to make the row a controlled disclosure, like `TableHeadCell`'s `sort` and `onSort`. Keep the open state in a map keyed by row id, so it survives sorting and filtering. `childRows` takes an array of `TableRow` elements; `expandedContent` takes any node and shows it in one full-width row.",
				].join('\n'),
			},
		},
	},
};

export default meta;

type Story = StoryObj<typeof TableRow>;

interface RollUpChild {
	id: string;
	supplier: string;
	location: string;
	amount: string;
}

interface RollUpPayment {
	id: string;
	reference: string;
	description: string;
	amount: string;
	children: RollUpChild[];
}

const ROLL_UP: RollUpPayment[] = [
	{
		id: 'p1',
		reference: '1HGCM82605069',
		description: '3 bookings collected',
		amount: '$165.00',
		children: [
			{
				id: 'p1-1',
				supplier: 'Bridgestone',
				location: 'Albion Park Rail NSW',
				amount: '$55.00',
			},
			{
				id: 'p1-2',
				supplier: 'Bob Jane T-Marts',
				location: 'Wollongong NSW',
				amount: '$55.00',
			},
			{
				id: 'p1-3',
				supplier: 'Tyrepower',
				location: 'Shellharbour NSW',
				amount: '$55.00',
			},
		],
	},
	{
		id: 'p2',
		reference: '2FMDK3GC4BBA',
		description: '2 bookings collected',
		amount: '$110.00',
		children: [
			{
				id: 'p2-1',
				supplier: 'Midas',
				location: 'Fortitude Valley QLD',
				amount: '$55.00',
			},
			{
				id: 'p2-2',
				supplier: 'Ultra Tune',
				location: 'Newstead QLD',
				amount: '$55.00',
			},
		],
	},
	{
		id: 'p3',
		reference: '3VWFE21C04M',
		description: '1 booking collected',
		amount: '$55.00',
		children: [],
	},
];

const matchesSearch = (payment: RollUpPayment, search: string) => {
	const needle = search.trim().toLowerCase();
	if (!needle) return true;
	return [
		payment.reference,
		payment.description,
		...payment.children.flatMap((child) => [
			child.supplier,
			child.location,
		]),
	].some((field) => field.toLowerCase().includes(needle));
};

interface RollUpTableProps {
	initiallyOpen?: string[];
	withSearch?: boolean;
}

const RollUpTable = ({
	initiallyOpen = [],
	withSearch = false,
}: RollUpTableProps) => {
	const [open, setOpen] = useState<Record<string, boolean>>(() =>
		Object.fromEntries(initiallyOpen.map((id) => [id, true])),
	);
	const [search, setSearch] = useState('');
	const payments = ROLL_UP.filter((payment) =>
		matchesSearch(payment, search),
	);

	return (
		<FlexStack gap="4">
			{withSearch ? (
				<SearchBar
					placeholder="Search payments and suppliers"
					onChange={setSearch}
				/>
			) : null}
			<Table columnTemplate="auto 1fr 2fr auto auto">
				<TableRowGroup>
					<TableRow>
						<TableHeadCell>
							<VisuallyHidden>Expand</VisuallyHidden>
						</TableHeadCell>
						<TableHeadCell>Reference</TableHeadCell>
						<TableHeadCell>Description</TableHeadCell>
						<TableHeadCell align="right">Amount</TableHeadCell>
						<TableHeadCell>Actions</TableHeadCell>
					</TableRow>
				</TableRowGroup>
				<TableRowGroup>
					{payments.map((payment) => (
						<TableRow
							key={payment.id}
							expandable={payment.children.length > 0}
							expanded={open[payment.id]}
							onExpandedChange={(expanded) =>
								setOpen((prev) => ({
									...prev,
									[payment.id]: expanded,
								}))
							}
							expandLabel={`Bookings in ${payment.reference}`}
							childRows={payment.children.map((child) => (
								<TableRow key={child.id}>
									<TableCell />
									<TableCell>
										<FlexStack gap="1">
											<Text size="3" strong>
												{child.supplier}
											</Text>
											<Text size="2" color="secondary">
												{child.location}
											</Text>
										</FlexStack>
									</TableCell>
									<TableCell align="right">
										{child.amount}
									</TableCell>
									<TableCell />
								</TableRow>
							))}
						>
							<TableCell>
								<Text size="3" strong>
									{payment.reference}
								</Text>
							</TableCell>
							<TableCell>{payment.description}</TableCell>
							<TableCell align="right">
								{payment.amount}
							</TableCell>
							<TableCell>
								<Button
									size="small"
									variant="secondary"
									minimal
									aria-label={`Download ${payment.reference}`}
								>
									Download
								</Button>
							</TableCell>
						</TableRow>
					))}
				</TableRowGroup>
			</Table>
		</FlexStack>
	);
};

const rollUpParameters = { a11y: { test: 'error' } };

/**
 * Roll-up rows, collapsed. `expandable` adds a leading cell with a disclosure
 * button; the row itself toggles too. The leading cell is an extra column, so
 * the table gives it a track in `columnTemplate` and the header row a
 * `TableHeadCell` holding a visually hidden label. A payment with no children
 * passes `expandable={false}`, which keeps the leading cell empty so its
 * columns still line up.
 *
 * A click on a button or link inside the row, such as Download here, does
 * not toggle the row.
 */
export const Collapsed: Story = {
	parameters: rollUpParameters,
	render: () => <RollUpTable />,
};

/**
 * One parent expanded. Its child rows follow it, rest on
 * `background.emphasisLight` and take their own hover. The parent takes
 * `background.emphasisInactive`. Child rows get an empty leading cell, so
 * their columns line up with the parent's.
 */
export const Expanded: Story = {
	parameters: rollUpParameters,
	render: () => <RollUpTable initiallyOpen={['p1']} />,
};

/**
 * Several parents stay open at once: the open state is a map keyed by row
 * id, not a single value, so opening one never closes another.
 */
export const TwoOpen: Story = {
	parameters: rollUpParameters,
	render: () => <RollUpTable initiallyOpen={['p1', 'p2']} />,
};

/**
 * Search matches child fields but returns the parent. Filter the parents
 * with a predicate that also reads their children, and render the children
 * through `childRows` unchanged. Because the open state is keyed by row id,
 * an open parent stays open while the search narrows and widens.
 *
 * Try "Midas": the second payment stays, and opening it shows the match.
 */
export const SearchReturnsParent: Story = {
	parameters: rollUpParameters,
	render: () => <RollUpTable withSearch />,
};

/**
 * Interaction test: the disclosure button is reachable by Tab, flips
 * `aria-expanded` on Enter, Space and a row click, and adds and removes the
 * child rows from the accessibility tree.
 */
export const InteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { ...rollUpParameters, chromatic: { disable: true } },
	render: () => <RollUpTable />,
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const toggle = () =>
			canvas.getAllByRole('button', {
				name: `Bookings in ${ROLL_UP[0].reference}`,
			})[0];
		const childText = ROLL_UP[0].children[0].supplier;

		await step('Tab reaches the toggle, collapsed', async () => {
			await userEvent.tab();
			await expect(toggle()).toHaveFocus();
			await expect(toggle()).toHaveAttribute('aria-expanded', 'false');
			await expect(canvas.queryByText(childText)).toBeNull();
		});

		await step('Enter expands and adds the children', async () => {
			await userEvent.keyboard('{Enter}');
			await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
			await expect(canvas.getByText(childText)).toBeVisible();
		});

		await step('Space collapses and removes the children', async () => {
			await userEvent.keyboard(' ');
			await expect(toggle()).toHaveAttribute('aria-expanded', 'false');
			await expect(canvas.queryByText(childText)).toBeNull();
		});

		await step('A row click expands it', async () => {
			await userEvent.click(canvas.getByText(ROLL_UP[0].description));
			await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
		});

		await step('Download does not toggle the row', async () => {
			await userEvent.click(
				canvas.getAllByRole('button', {
					name: `Download ${ROLL_UP[0].reference}`,
				})[0],
			);
			await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
		});
	},
};

const Detail = ({ label, value }: { label: string; value: string }) => (
	<FlexInline gap="2">
		<Text size="3" color="secondary">
			{label}
		</Text>
		<Text size="3" strong>
			{value}
		</Text>
	</FlexInline>
);

const paymentContent = (payment: RollUpPayment) => {
	switch (payment.id) {
		case 'p1': {
			return (
				<FlexStack gap="3">
					<Text size="3" color="secondary">
						Add a note for the fleet manager about this payment.
					</Text>
					<TextInput
						name={`note-${payment.id}`}
						placeholder={`Note for ${payment.reference}`}
					/>
					<Box>
						<Button size="small" variant="secondary">
							Save note
						</Button>
					</Box>
				</FlexStack>
			);
		}
		case 'p2': {
			return (
				<Box
					backgroundColor="default"
					borderColor="default"
					borderRadius="md"
					borderWidth="1"
					padding="4"
				>
					<FlexStack gap="2">
						<FlexInline gap="2" align="center">
							<Text size="3" strong>
								Payment summary
							</Text>
							<Badge label="Settled" colour="green" />
						</FlexInline>
						<Detail label="Paid by" value="Northline Freight" />
						<Detail
							label="Method"
							value="Credit card ending 4920"
						/>
						<Detail label="Settled on" value="Mon 9 Nov, 4:32 pm" />
					</FlexStack>
				</Box>
			);
		}
		default: {
			return (
				<Text size="3" color="secondary">
					{`${payment.description} at one supplier, so there is nothing to roll up. The full invoice is in the Download menu.`}
				</Text>
			);
		}
	}
};

const PaymentNoteTable = ({ allOpen = false }: { allOpen?: boolean }) => {
	const [open, setOpen] = useState<Record<string, boolean>>(() =>
		allOpen
			? Object.fromEntries(ROLL_UP.map((payment) => [payment.id, true]))
			: {},
	);

	return (
		<Table columnTemplate="auto 1fr 2fr auto">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>
						<VisuallyHidden>Expand</VisuallyHidden>
					</TableHeadCell>
					<TableHeadCell>Reference</TableHeadCell>
					<TableHeadCell>Description</TableHeadCell>
					<TableHeadCell align="right">Amount</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				{ROLL_UP.map((payment) => (
					<TableRow
						key={payment.id}
						expandable
						expanded={open[payment.id]}
						onExpandedChange={(expanded) =>
							setOpen((prev) => ({
								...prev,
								[payment.id]: expanded,
							}))
						}
						expandLabel={`Details of ${payment.reference}`}
						expandedContent={paymentContent(payment)}
					>
						<TableCell>
							<Text size="3" strong>
								{payment.reference}
							</Text>
						</TableCell>
						<TableCell>{payment.description}</TableCell>
						<TableCell align="right">{payment.amount}</TableCell>
					</TableRow>
				))}
			</TableRowGroup>
		</Table>
	);
};

/**
 * Free content instead of child rows. `expandedContent` takes any node and
 * shows it in one full-width row under the parent while it is expanded. Each
 * row here passes something different: a form, a summary card and a plain
 * description. Its single cell spans every column
 * and gets the table's cell padding. A click or typing inside it never
 * toggles the row.
 */
export const WithContent: Story = {
	parameters: {
		a11y: {
			test: 'error',
			config: { rules: [{ id: 'color-contrast', enabled: false }] },
		},
	},
	render: () => <PaymentNoteTable allOpen />,
};

/**
 * Interaction test: `expandedContent` mounts only while expanded, sits in a
 * full-width row the toggle's `aria-controls` points at, and a click or
 * typing inside it leaves the row open.
 */
export const WithContentInteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { ...rollUpParameters, chromatic: { disable: true } },
	render: () => <PaymentNoteTable />,
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const payment = ROLL_UP[0];
		const toggle = () =>
			canvas.getAllByRole('button', {
				name: `Details of ${payment.reference}`,
			})[0];
		const note = () =>
			canvas.queryAllByRole('textbox', {
				name: `Note for ${payment.reference}`,
			})[0] ?? null;

		await step('Collapsed, the content is not rendered', async () => {
			await expect(toggle()).toHaveAttribute('aria-expanded', 'false');
			await expect(note()).toBeNull();
		});

		await step(
			'Expanding shows the content in a full-width row',
			async () => {
				await userEvent.click(toggle());
				await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
				const row = canvasElement.querySelector<HTMLElement>(
					`[id="${toggle().getAttribute('aria-controls')}"]`,
				)!;
				await expect(row).toHaveAttribute('role', 'row');
				const cell = within(row).getAllByRole('gridcell')[0];
				const grid = canvas.getAllByRole('grid')[0];
				await expect(cell.getBoundingClientRect().width).toBeCloseTo(
					grid.getBoundingClientRect().width,
					0,
				);
			},
		);

		await step('Typing and clicking inside keep the row open', async () => {
			await userEvent.type(note()!, 'Checked with supplier');
			await expect(note()).toHaveValue('Checked with supplier');
			await userEvent.click(
				canvas.getAllByRole('button', { name: 'Save note' })[0],
			);
			await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
		});

		await step('Collapsing removes the content', async () => {
			await userEvent.click(toggle());
			await expect(note()).toBeNull();
		});
	},
};
