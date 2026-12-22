import { Meta, type StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { DataTable } from '../DataTable/DataTable';
import { FlexStack } from '../Flex/FlexStack';
import { Heading } from '../Heading/Heading';
import { SearchBar } from '../SearchBar/SearchBar';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import { Table } from './Table';
import { TableCell } from './TableCell';
import { root as tableCellRoot } from './TableCell.css';
import { TableHeadCell } from './TableHeadCell';
import { TableRow, type TableRowProps } from './TableRow';
import { rowEntering } from './TableRow.css';
import { TableRowGroup } from './TableRowGroup';

const meta: Meta<typeof TableRow> = {
	title: 'Components/Table/TableRow',
	component: TableRow,
	parameters: {
		docs: {
			description: {
				component: [
					'`TableRow` is the row primitive used inside `Table` and `DataTable`.',
					'',
					'It renders as a native `<tr>` with `display: contents`, so the row participates in the parent grid layout without adding a layout box of its own. The row also opts into a staggered entrance animation via the `staggerIndex` prop.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		staggerIndex: {
			control: { type: 'number', min: 0, max: 20, step: 1 },
			description:
				'Opt-in entrance animation. Pass the row index to cascade a slide-up-and-fade across rows (delay = `staggerIndex * 50ms`). Omit to disable.',
			table: {
				type: { summary: 'number' },
				defaultValue: { summary: 'undefined (no animation)' },
			},
		},
		intent: {
			control: 'select',
			options: [undefined, 'danger', 'information', 'success', 'warning'],
			description:
				"Opt-in intent accent. Paints an `IntentStripe` along the left edge of the row's first cell and sets `data-intent` on the row. Decorative: put the status it stands for in a cell as text too.",
			table: {
				type: {
					summary: "'danger' | 'information' | 'success' | 'warning'",
				},
				defaultValue: { summary: 'undefined (no accent)' },
			},
		},
		hover: {
			control: 'boolean',
			description:
				'Controls whether hovering a cell in this row paints the hover background across the whole row. Defaults to `true`. Cells can override it with their own `hover` prop.',
			table: {
				type: { summary: 'boolean' },
				defaultValue: { summary: 'true' },
			},
		},
		onClick: {
			action: 'click',
			description: 'Click handler fired when the row is clicked.',
			table: {
				type: { summary: 'MouseEventHandler<HTMLTableRowElement>' },
			},
		},
		className: {
			control: 'text',
			description: 'Custom className applied to the underlying `<tr>`.',
		},
		style: {
			control: 'object',
			description: 'Inline style applied to the underlying `<tr>`.',
		},
		children: { control: false },
	},
};

export default meta;

type Story = StoryObj<typeof TableRow>;

/**
 * Default, non-animated row. The row renders as a native `<tr>` with
 * `display: contents`, so its cells become direct grid children of the
 * `<table>`.
 */
export const Standard: Story = {
	args: {},
	render: (args) => (
		<Table columnTemplate="auto 1fr auto">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>ID</TableHeadCell>
					<TableHeadCell>Name</TableHeadCell>
					<TableHeadCell align="right">Price</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				<TableRow {...args}>
					<TableCell>100001</TableCell>
					<TableCell>My Auto Service</TableCell>
					<TableCell align="right">$99.00</TableCell>
				</TableRow>
			</TableRowGroup>
		</Table>
	),
};

/**
 * Rows and cells have hover enabled by default (`hover={true}`).
 * Pass `hover={false}` to `TableRow` to switch the hover wash off for the
 * whole row, or to an individual `TableCell` to stop that cell from
 * triggering it. A cell always wins over its row: `hover` on a cell inside a
 * `hover={false}` row paints the wash over just that cell.
 */
export const WithoutHover: Story = {
	args: {
		hover: false,
	},
	render: (args) => (
		<Table columnTemplate="auto 1fr auto">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>ID</TableHeadCell>
					<TableHeadCell>Name</TableHeadCell>
					<TableHeadCell align="right">Price</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				<TableRow {...args}>
					<TableCell>100001 (Row hover=false)</TableCell>
					<TableCell>Disabled row hover</TableCell>
					<TableCell align="right">$99.00</TableCell>
				</TableRow>
				<TableRow>
					<TableCell hover={false}>
						100002 (Cell hover=false)
					</TableCell>
					<TableCell>Cell with hover=true</TableCell>
					<TableCell align="right">$120.00</TableCell>
				</TableRow>
				<TableRow hover={false}>
					<TableCell>100003 (Row hover=false)</TableCell>
					<TableCell hover>
						Cell hover=true (cell-only wash)
					</TableCell>
					<TableCell align="right">$150.00</TableCell>
				</TableRow>
			</TableRowGroup>
		</Table>
	),
};

/**
 * When `staggerIndex` is a number, the row's cells animate in with a
 * staggered slide-up-and-fade. Each row waits `staggerIndex * 50ms`
 * before animating, so mapping over a list and passing the array index
 * produces a cascade.
 *
 * Tune the **staggerIndex** control to see individual rows animate with
 * a different delay. Change the value and re-render the story from the
 * toolbar to replay the animation.
 */
const animatedRows = [100_001, 100_002, 100_003, 100_004, 100_005].map(
	(id) => ({ id }),
);

export const Animated: Story = {
	args: {
		staggerIndex: 0,
	},
	render: (args) => (
		<DataTable columnTemplate="auto 1fr auto" minWidth="500px">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>ID</TableHeadCell>
					<TableHeadCell>Name</TableHeadCell>
					<TableHeadCell align="right">Price</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				{animatedRows.map(({ id }, i) => (
					<TableRow
						key={id}
						staggerIndex={
							typeof args.staggerIndex === 'number'
								? args.staggerIndex + i
								: undefined
						}
					>
						<TableCell>{id}</TableCell>
						<TableCell>Row {i + 1}</TableCell>
						<TableCell align="right">
							${(99 + i * 10).toFixed(2)}
						</TableCell>
					</TableRow>
				))}
			</TableRowGroup>
		</DataTable>
	),
};

const hoverRows = [
	{
		asset: 'Mitsubishi Triton',
		rego: 'DB40ZI',
		year: 2021,
		id: 1_523_036,
		supplier: 'Ultra Tune Beenleigh',
		price: '1,284.00',
	},
	{
		asset: 'Mitsubishi Outlander',
		rego: 'CX72RM',
		year: 2019,
		id: 1_522_939,
		supplier: 'Kmart Tyre & Auto Slacks Creek',
		price: '642.50',
	},
	{
		asset: 'Toyota HiLux',
		rego: 'FA18PQ',
		year: 2022,
		id: 1_522_871,
		supplier: 'Midas Underwood',
		price: '918.25',
	},
];

const gridcells = (row: HTMLElement) =>
	Array.from(row.querySelectorAll<HTMLElement>('[role="gridcell"]'));

const cellAtCentreOf = (cell: HTMLElement) => {
	const { left, top, width, height } = cell.getBoundingClientRect();
	return document
		.elementFromPoint(left + width / 2, top + height / 2)
		?.closest('[role="gridcell"]');
};

/**
 * Regression guard: no cell may cover its neighbours.
 *
 * The wash used to be a `z-index: -1` pseudo-element stretched to
 * `left/right: -1000%`, painted unconditionally on every cell of a hover row.
 * A cell that formed a stacking context trapped it, and it then covered the
 * columns beside it — blanking their text and swallowing their pointer events.
 *
 * Hit-testing is the assertion because it catches the bug without needing a
 * real pointer: the covering element was there whether or not anything was
 * hovered. Hover the right-hand cells by hand to check the wash itself.
 */
export const StaggeredWithHover: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disable: true } },
	render: () => (
		<Table columnTemplate="1.4fr auto auto auto 1.4fr auto">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>Asset</TableHeadCell>
					<TableHeadCell>Rego</TableHeadCell>
					<TableHeadCell>Year</TableHeadCell>
					<TableHeadCell>Booking ID</TableHeadCell>
					<TableHeadCell>Supplier</TableHeadCell>
					<TableHeadCell align="right">Price</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				{hoverRows.map((row, i) => (
					<TableRow key={row.id} staggerIndex={i}>
						<TableCell>{row.asset}</TableCell>
						<TableCell>{row.rego}</TableCell>
						<TableCell>{row.year}</TableCell>
						<TableCell>#{row.id}</TableCell>
						<TableCell>{row.supplier}</TableCell>
						<TableCell align="right">${row.price}</TableCell>
					</TableRow>
				))}
			</TableRowGroup>
		</Table>
	),
	play: async ({ canvasElement, step }) => {
		const rows = Array.from(
			canvasElement.querySelectorAll<HTMLElement>(`.${rowEntering}`),
		);
		const cells = gridcells(rows[0]);
		const lastCell = cells.at(-1)!;

		await step('the entrance animation settles', async () => {
			await expect(rows.length).toBe(hoverRows.length);
			await Promise.all(
				rows
					.flatMap((row) => gridcells(row))
					.flatMap((cell) => cell.getAnimations())
					.map(({ finished }) => finished),
			);
		});

		await step('every cell owns its own area', async () => {
			for (const cell of cells) {
				await expect(cellAtCentreOf(cell)).toBe(cell);
			}
		});

		await step('a sticky cell does not cover its row', async () => {
			lastCell.style.position = 'sticky';
			lastCell.style.right = '0';
			lastCell.style.zIndex = '1';

			for (const cell of cells) {
				await expect(cellAtCentreOf(cell)).toBe(cell);
			}

			lastCell.removeAttribute('style');
		});
	},
};

/**
 * Regression guard: the wash must stay inside the table.
 *
 * It used to be a pseudo-element stretched to `left/right: -1000%`, which
 * inflated the scroll container's `scrollWidth` by thousands of pixels and
 * produced phantom horizontal scroll.
 */
export const HoverStaysWithinTable: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disable: true } },
	render: () => (
		<DataTable columnTemplate="1fr auto auto" aria-label="Containment">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>Supplier</TableHeadCell>
					<TableHeadCell>Rego</TableHeadCell>
					<TableHeadCell align="right">Price</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				{hoverRows.map((row) => (
					<TableRow key={row.id}>
						<TableCell>{row.supplier}</TableCell>
						<TableCell>{row.rego}</TableCell>
						<TableCell align="right">${row.price}</TableCell>
					</TableRow>
				))}
			</TableRowGroup>
		</DataTable>
	),
	play: async ({ canvasElement, step }) => {
		const pane = canvasElement.querySelector<HTMLElement>(
			'[data-od-component="data-table"]',
		)!;

		await step('the wash adds no scrollable overflow', async () => {
			await expect(pane.scrollWidth).toBe(pane.clientWidth);
		});
	},
};

const SELECTED_BACKGROUND = 'rgb(255, 235, 200)';

/*
A stand-in for an MFE's own stylesheet: an ordinary unlayered rule, written the
	way a consuming app writes one. `.selected > td` is (0,1,1), far below the
	(0,6,1) of the row-wide wash selector, so this only wins because the wash
	sits in the `component` layer.
 */
const consumerStylesheet = `
	.selected > td {
		background-color: ${SELECTED_BACKGROUND};
	}
`;

/**
 * Regression guard: a consumer's own cell background outranks the wash.
 *
 * The wash sets `background-color` on the cell itself, replacing whatever the
 * cell already had — the old `::before` painted behind it and never did. A
 * selected or status row styled from an MFE stylesheet would therefore turn
 * gray on hover, because the row-wide selector is (0,6,1) and an ordinary
 * `.selected > td` is (0,1,1).
 *
 * The fix is layer order, not specificity: the wash lives in `component`, and
 * unlayered consumer CSS beats every layer regardless of how specific either
 * side is.
 *
 * The assertion checks the cascade rather than the painted hover state —
 * `userEvent.hover` dispatches pointer events but never triggers CSS `:hover`,
 * so hover paint cannot be read back in a play function. Hover the selected
 * row by hand to see it hold its colour.
 */
export const ConsumerBackgroundBeatsWash: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disable: true } },
	render: () => (
		<>
			<style>{consumerStylesheet}</style>
			<Table columnTemplate="1fr auto auto">
				<TableRowGroup>
					<TableRow>
						<TableHeadCell>Supplier</TableHeadCell>
						<TableHeadCell>Rego</TableHeadCell>
						<TableHeadCell align="right">Price</TableHeadCell>
					</TableRow>
				</TableRowGroup>
				<TableRowGroup>
					{hoverRows.map((row, i) => (
						<TableRow
							key={row.id}
							className={i === 1 ? 'selected' : undefined}
						>
							<TableCell>{row.supplier}</TableCell>
							<TableCell>{row.rego}</TableCell>
							<TableCell align="right">${row.price}</TableCell>
						</TableRow>
					))}
				</TableRowGroup>
			</Table>
		</>
	),
	play: async ({ canvasElement, step }) => {
		const selectedCells = gridcells(
			canvasElement.querySelector<HTMLElement>('tr.selected')!,
		);

		await step('the consumer background applies', async () => {
			for (const cell of selectedCells) {
				await expect(getComputedStyle(cell).backgroundColor).toBe(
					SELECTED_BACKGROUND,
				);
			}
		});

		await step('the wash is confined to the component layer', async () => {
			const layersHoldingTheWash = Array.from(document.styleSheets)
				.flatMap((sheet) => Array.from(sheet.cssRules))
				.filter(
					(rule): rule is CSSLayerBlockRule =>
						rule instanceof CSSLayerBlockRule,
				)
				.filter((layer) =>
					Array.from(layer.cssRules).some(
						(rule) =>
							rule instanceof CSSStyleRule &&
							rule.selectorText.includes(tableCellRoot) &&
							rule.selectorText.includes(':hover'),
					),
				)
				.map((layer) => layer.name);

			await expect(layersHoldingTheWash.length).toBeGreaterThan(0);
			await expect(Array.from(new Set(layersHoldingTheWash))).toEqual([
				'component',
			]);
		});
	},
};

type Intent = NonNullable<TableRowProps['intent']>;

interface IntentRow {
	id: string;
	intent?: Intent;
	asset: string;
	/** A second, quieter line under the asset */
	detail?: string;
	status: string;
	amount: string;
}

interface IntentTableArgs {
	assetHeading: string;
	statusHeading: string;
	amountHeading: string;
	rows: IntentRow[];
}

/* The first and last columns hug their copy and the status takes the rest. */
const HUG_COLUMNS = 'auto minmax(0, 1fr) auto';
/* The first column takes the rest and wraps, for copy too long to hug. */
const WRAP_COLUMNS = 'minmax(0, 1fr) auto auto';

/*
 * `strongStatus` sets the status of a row with an intent in strong text. That
 * is the story's own choice, not something `intent` does.
 */
const IntentTable = ({
	assetHeading,
	statusHeading,
	amountHeading,
	rows,
	columnTemplate = HUG_COLUMNS,
	strongStatus = false,
}: IntentTableArgs & { columnTemplate?: string; strongStatus?: boolean }) => (
	<Table columnTemplate={columnTemplate}>
		<TableRowGroup>
			<TableRow>
				<TableHeadCell>{assetHeading}</TableHeadCell>
				<TableHeadCell>{statusHeading}</TableHeadCell>
				<TableHeadCell align="right">{amountHeading}</TableHeadCell>
			</TableRow>
		</TableRowGroup>
		<TableRowGroup>
			{rows.map((row) => (
				<TableRow key={row.id} intent={row.intent}>
					<TableCell>
						<FlexStack>
							<Text
								as="span"
								breakWord
								color="primary"
								display="block"
								size="3"
							>
								{row.asset}
							</Text>
							{row.detail ? (
								<Text
									as="span"
									color="secondary"
									display="block"
									size="2"
								>
									{row.detail}
								</Text>
							) : null}
						</FlexStack>
					</TableCell>
					<TableCell>
						<Text
							as="span"
							color="primary"
							display="block"
							size="3"
							strong={strongStatus && Boolean(row.intent)}
						>
							{row.status}
						</Text>
					</TableCell>
					<TableCell align="right">{row.amount}</TableCell>
				</TableRow>
			))}
		</TableRowGroup>
	</Table>
);

const intentTableArgs: IntentTableArgs = {
	assetHeading: 'Intent',
	statusHeading: 'Status',
	amountHeading: 'Jobs',
	rows: [
		{
			id: 'danger',
			intent: 'danger',
			asset: 'danger',
			status: 'Overdue',
			amount: '3',
		},
		{
			id: 'warning',
			intent: 'warning',
			asset: 'warning',
			status: 'Due soon',
			amount: '12',
		},
		{
			id: 'information',
			intent: 'information',
			asset: 'information',
			status: 'Quoted',
			amount: '5',
		},
		{
			id: 'success',
			intent: 'success',
			asset: 'success',
			status: 'Serviced',
			amount: '41',
		},
		{
			id: 'none',
			asset: 'none',
			status: 'On track',
			amount: '127',
		},
	],
};

/* The intent stories take table copy as args, not TableRow props. */
const intentControls = {
	controls: {
		include: ['assetHeading', 'statusHeading', 'amountHeading', 'rows'],
	},
};

const INTENT_STRIPE = '[data-od-component="intent-stripe"]';
const DATA_INTENT = 'data-intent';

const firstVisibleStripes = (row: HTMLElement) =>
	Array.from(row.querySelectorAll<HTMLElement>(INTENT_STRIPE)).filter(
		(stripe) => getComputedStyle(stripe).display !== 'none',
	);

/**
 * `intent` paints an `IntentStripe` along the left edge of the row's
 * first cell. Here is one row for each value, named in its first cell, and a
 * plain row for comparison. The stripe is all the prop adds: it is decorative,
 * so each row also states its status as text in a cell, and colour is never
 * the only signal.
 */
export const Intents: StoryObj<IntentTableArgs> = {
	parameters: intentControls,
	args: intentTableArgs,
	render: (args) => (
		<Box width="full" maxWidth="small">
			<IntentTable {...args} />
		</Box>
	),
};

/**
 * How the accent reads in a real table: most rows are plain, and only the
 * ones that need attention carry an intent. Sorted with the most urgent
 * first, the accents gather at the top and the eye lands there before
 * reading a word. The status sits in the next column, one glance away from
 * the accent. This table also sets it in strong text for the rows that need
 * attention: that is the table's own choice, not part of `intent`.
 */
export const IntentSchedule: StoryObj<IntentTableArgs> = {
	parameters: intentControls,
	args: {
		assetHeading: 'Vehicle',
		statusHeading: 'Status',
		amountHeading: 'Due',
		rows: [
			{
				id: 'DB40ZI',
				intent: 'danger',
				asset: 'Triton',
				detail: 'DB40ZI',
				status: 'Overdue',
				amount: '19 Nov',
			},
			{
				id: 'FA18PQ',
				intent: 'warning',
				asset: 'HiLux',
				detail: 'FA18PQ',
				status: 'Due soon',
				amount: '4 Dec',
			},
			{
				id: 'CX72RM',
				intent: 'warning',
				asset: 'Outlander',
				detail: 'CX72RM',
				status: 'Due soon',
				amount: '10 Dec',
			},
			{
				id: 'EK55TW',
				asset: 'D-Max',
				detail: 'EK55TW',
				status: 'On track',
				amount: '14 Jan',
			},
			{
				id: 'BN31LC',
				asset: 'Ranger',
				detail: 'BN31LC',
				status: 'On track',
				amount: '2 Feb',
			},
			{
				id: 'GH07KD',
				asset: 'HiAce',
				detail: 'GH07KD',
				status: 'On track',
				amount: '23 Feb',
			},
			{
				id: 'JT64NV',
				asset: 'Transit',
				detail: 'JT64NV',
				status: 'On track',
				amount: '9 Mar',
			},
		],
	},
	render: (args) => (
		<Box width="full" maxWidth="small">
			<FlexStack gap="4">
				<FlexStack gap="1">
					<Heading as="h3" size="5">
						Service schedule
					</Heading>
					<Text size="3" color="secondary">
						3 of 7 vehicles need attention
					</Text>
				</FlexStack>
				<IntentTable {...args} strongStatus />
			</FlexStack>
		</Box>
	),
};

/**
 * Long German and Japanese copy, passed as args. The first column takes the
 * width that is left, so its copy wraps inside the cell and a word longer than
 * the cell breaks. The stripe stretches with the row and still takes no space
 * of its own. Soft hyphens in the long German words say where they may break.
 */
export const IntentLongCopy: StoryObj<IntentTableArgs> = {
	parameters: intentControls,
	args: {
		assetHeading: 'Fahrzeug',
		statusHeading: 'Status',
		amountHeading: '金額',
		rows: [
			{
				id: 'de-danger',
				intent: 'danger',
				asset: 'Nutz\u00ADfahr\u00ADzeug\u00ADflot\u00ADten\u00ADwar\u00ADtungs\u00ADver\u00ADein\u00ADba\u00ADrung DB40ZI',
				status: 'Überfällig',
				amount: '1.284 €',
			},
			{
				id: 'ja-warning',
				intent: 'warning',
				asset: '三菱トライトン 業務用車両 定期点検の期限間近 DB40ZI',
				status: '期限間近',
				amount: '¥128,400',
			},
			{
				id: 'de-success',
				intent: 'success',
				asset: 'Kraft\u00ADfahr\u00ADzeug\u00ADhaft\u00ADpflicht\u00ADver\u00ADsi\u00ADche\u00ADrung CX72RM',
				status: 'Erledigt',
				amount: '642 €',
			},
		],
	},
	render: (args) => (
		<Box width="full" maxWidth="small">
			<IntentTable {...args} columnTemplate={WRAP_COLUMNS} />
		</Box>
	),
};

/**
 * Interaction Test: the accent sits in the first cell only, at its
 * left edge and full height, paints a distinct colour per intent, is
 * mirrored to `data-intent`, and leaves a plain row untouched.
 */
export const IntentInteractionTest: StoryObj<IntentTableArgs> = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { ...intentControls, chromatic: { disable: true } },
	args: intentTableArgs,
	render: (args) => <IntentTable {...args} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const bodyRows = canvas.getAllByRole('row').slice(1);

		await step('each row mirrors its intent to data-intent', async () => {
			await expect(bodyRows.length).toBe(args.rows.length);
			for (const [index, row] of bodyRows.entries()) {
				const { intent } = args.rows[index];
				await (intent
					? expect(row).toHaveAttribute(DATA_INTENT, intent)
					: expect(row).not.toHaveAttribute(DATA_INTENT));
			}
		});

		await step('only the first cell shows the stripe', async () => {
			for (const [index, row] of bodyRows.entries()) {
				const stripes = firstVisibleStripes(row);
				if (!args.rows[index].intent) {
					await expect(
						row.querySelectorAll(INTENT_STRIPE),
					).toHaveLength(0);
					continue;
				}
				await expect(stripes).toHaveLength(1);
				await expect(stripes[0].parentElement).toBe(
					within(row).getAllByRole('gridcell')[0],
				);
			}
		});

		await step(
			'the stripe spans the left edge of the first cell',
			async () => {
				const row = bodyRows[0];
				const cell = within(row).getAllByRole('gridcell')[0];
				const [stripe] = firstVisibleStripes(row);
				const cellBox = cell.getBoundingClientRect();
				const stripeBox = stripe.getBoundingClientRect();

				// An absolute 100% height fills the padding box, which stops
				// above the cell's bottom border.
				const paddingBoxHeight =
					cellBox.height -
					Number.parseFloat(getComputedStyle(cell).borderBottomWidth);

				await expect(stripeBox.left).toBeCloseTo(cellBox.left, 1);
				await expect(stripeBox.top).toBeCloseTo(cellBox.top, 1);
				await expect(stripeBox.height).toBeCloseTo(paddingBoxHeight, 1);
				await expect(stripeBox.width).toBeGreaterThan(0);
			},
		);

		await step('each intent paints its own colour', async () => {
			const colours = bodyRows
				.filter((_, index) => args.rows[index].intent)
				.map(
					(row) =>
						getComputedStyle(firstVisibleStripes(row)[0])
							.backgroundColor,
				);

			for (const colour of colours) {
				await expect(colour).not.toBe('rgba(0, 0, 0, 0)');
			}
			await expect(new Set(colours).size).toBe(colours.length);
		});
	},
};

interface IntentLayoutArgs extends IntentTableArgs {
	nextIntentLabel: string;
}

const intentCycle: Array<Intent | undefined> = [
	undefined,
	'danger',
	'information',
	'success',
	'warning',
];

const IntentCycler = ({ nextIntentLabel, ...table }: IntentLayoutArgs) => {
	const [step, setStep] = useState(0);
	const intent = intentCycle[step % intentCycle.length];

	return (
		<Box display="flex" flexDirection="column" gap="4">
			<Box>
				<Button
					size="small"
					withDoubleClicks
					onClick={() => setStep((s) => s + 1)}
				>
					{nextIntentLabel}
				</Button>
			</Box>
			<IntentTable
				{...table}
				rows={table.rows.map((row) => ({ ...row, intent }))}
			/>
		</Box>
	);
};

const boxesOf = (elements: HTMLElement[]) =>
	elements.map((element) => {
		const { x, y, width, height } = element.getBoundingClientRect();
		return [x, y, width, height];
	});

/**
 * Zero layout shift: the table, every cell and the text inside it keep the
 * same box while the rows go from no intent through each of the four and back
 * to none.
 */
export const IntentNoLayoutShift: StoryObj<IntentLayoutArgs> = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: {
		controls: {
			include: [...intentControls.controls.include, 'nextIntentLabel'],
		},
		chromatic: { disable: true },
	},
	args: {
		...intentTableArgs,
		rows: intentTableArgs.rows.slice(0, 2),
		nextIntentLabel: 'Next intent',
	},
	render: (args) => <IntentCycler {...args} />,
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const table = canvas.getAllByRole('grid')[0];
		const measured = () => {
			const cells = within(table).getAllByRole('gridcell');
			const texts = cells.flatMap((cell) =>
				Array.from(cell.querySelectorAll<HTMLElement>('span')),
			);
			return boxesOf([table, ...cells, ...texts]);
		};
		const before = measured();

		// Each click moves to the next intent, wrapping back to none at the end.
		for (const intent of [...intentCycle.slice(1), intentCycle[0]]) {
			await step(`${intent ?? 'no intent'} keeps every box`, async () => {
				await userEvent.click(canvas.getAllByRole('button')[0]);
				const rows = within(table).getAllByRole('row').slice(1);
				for (const row of rows) {
					await (intent
						? expect(row).toHaveAttribute(DATA_INTENT, intent)
						: expect(row).not.toHaveAttribute(DATA_INTENT));
				}
				await expect(measured()).toEqual(before);
			});
		}
	},
};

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
export const ExpandableCollapsed: Story = {
	parameters: rollUpParameters,
	render: () => <RollUpTable />,
};

/**
 * One parent expanded. Its child rows follow it, rest on
 * `background.emphasisLight` and take their own hover. The parent takes
 * `background.emphasisInactive`. Child rows get an empty leading cell, so
 * their columns line up with the parent's.
 */
export const ExpandableExpanded: Story = {
	parameters: rollUpParameters,
	render: () => <RollUpTable initiallyOpen={['p1']} />,
};

/**
 * Several parents stay open at once: the open state is a map keyed by row
 * id, not a single value, so opening one never closes another.
 */
export const ExpandableTwoOpen: Story = {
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
export const ExpandableSearchReturnsParent: Story = {
	parameters: rollUpParameters,
	render: () => <RollUpTable withSearch />,
};

/**
 * Interaction test: the disclosure button is reachable by Tab, flips
 * `aria-expanded` on Enter, Space and a row click, and adds and removes the
 * child rows from the accessibility tree.
 */
export const ExpandableInteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { ...rollUpParameters, chromatic: { disable: true } },
	render: () => <RollUpTable />,
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const toggle = () =>
			canvas.getByRole('button', {
				name: `Bookings in ${ROLL_UP[0].reference}`,
			});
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
				canvas.getByRole('button', {
					name: `Download ${ROLL_UP[0].reference}`,
				}),
			);
			await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
		});
	},
};

const PaymentNoteTable = () => {
	const [open, setOpen] = useState<Record<string, boolean>>({});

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
						expandedContent={
							<FlexStack gap="3">
								<Text size="3" color="secondary">
									{`${payment.description} across ${payment.children.length || 1} supplier(s). Add a note for the fleet manager.`}
								</Text>
								<TextInput
									name={`note-${payment.id}`}
									placeholder={`Note for ${payment.reference}`}
								/>
								<Box>
									<Button size="small" variant="primary">
										Save note
									</Button>
								</Box>
							</FlexStack>
						}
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
 * Free content instead of child rows. `expandedContent` takes any node, such
 * as a description, a card or a form, and shows it in one full-width row
 * under the parent while it is expanded. Its single cell spans every column
 * and gets the table's cell padding. A click or typing inside it never
 * toggles the row.
 */
export const ExpandableWithContent: Story = {
	parameters: rollUpParameters,
	render: () => <PaymentNoteTable />,
};

/**
 * Interaction test: `expandedContent` mounts only while expanded, sits in a
 * full-width row the toggle's `aria-controls` points at, and a click or
 * typing inside it leaves the row open.
 */
export const ExpandableContentInteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { ...rollUpParameters, chromatic: { disable: true } },
	render: () => <PaymentNoteTable />,
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const payment = ROLL_UP[0];
		const toggle = () =>
			canvas.getByRole('button', {
				name: `Details of ${payment.reference}`,
			});
		const note = () =>
			canvas.queryByRole('textbox', {
				name: `Note for ${payment.reference}`,
			});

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
				const cell = within(row).getByRole('gridcell');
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
