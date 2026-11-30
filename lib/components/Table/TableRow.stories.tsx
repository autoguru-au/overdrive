import { Meta, type StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { DataTable } from '../DataTable/DataTable';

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
				"Opt-in intent accent. Paints an `IntentStripe` along the inline-start edge of the row's first cell and sets `data-intent` on the row. Decorative: put the status it stands for in a cell as text too.",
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
	status: string;
	amount: string;
}

interface IntentTableArgs {
	assetHeading: string;
	statusHeading: string;
	amountHeading: string;
	rows: IntentRow[];
}

const IntentTable = ({
	assetHeading,
	statusHeading,
	amountHeading,
	rows,
}: IntentTableArgs) => (
	<Table columnTemplate="1.4fr 1fr auto">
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
					<TableCell>{row.asset}</TableCell>
					<TableCell>{row.status}</TableCell>
					<TableCell align="right">{row.amount}</TableCell>
				</TableRow>
			))}
		</TableRowGroup>
	</Table>
);

const intentTableArgs: IntentTableArgs = {
	assetHeading: 'Asset',
	statusHeading: 'Status',
	amountHeading: 'Amount',
	rows: [
		{
			id: 'DB40ZI',
			intent: 'danger',
			asset: 'Mitsubishi Triton DB40ZI',
			status: 'Service overdue',
			amount: '$1,284.00',
		},
		{
			id: 'CX72RM',
			intent: 'warning',
			asset: 'Mitsubishi Outlander CX72RM',
			status: 'Service due in 7 days',
			amount: '$642.50',
		},
		{
			id: 'FA18PQ',
			intent: 'information',
			asset: 'Toyota HiLux FA18PQ',
			status: 'Quote requested',
			amount: '$918.25',
		},
		{
			id: 'EK55TW',
			intent: 'success',
			asset: 'Isuzu D-Max EK55TW',
			status: 'Serviced',
			amount: '$455.00',
		},
		{
			id: 'BN31LC',
			asset: 'Ford Ranger BN31LC',
			status: 'No action needed',
			amount: '$0.00',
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
 * `intent` paints an `IntentStripe` along the inline-start edge of the row's
 * first cell, one row per intent and a plain row for comparison. The stripe is
 * decorative, so each row also states its status as text in a cell: colour is
 * never the only signal.
 */
export const Intents: StoryObj<IntentTableArgs> = {
	parameters: intentControls,
	args: intentTableArgs,
	render: (args) => <IntentTable {...args} />,
};

/**
 * Long German and Japanese copy, passed as args, wraps inside its own cells.
 * The stripe stretches with the row and still takes no space of its own.
 */
export const IntentLongCopy: StoryObj<IntentTableArgs> = {
	parameters: intentControls,
	args: {
		assetHeading: 'Fahrzeug',
		statusHeading: 'Wartungsstatus',
		amountHeading: '金額',
		rows: [
			{
				id: 'de-danger',
				intent: 'danger',
				asset: 'Nutzfahrzeugflottenwartungsvereinbarung DB40ZI',
				status: 'Hauptuntersuchung überfällig, Fahrzeug stilllegen',
				amount: '1.284,00 €',
			},
			{
				id: 'ja-warning',
				intent: 'warning',
				asset: '三菱トライトン 業務用車両 DB40ZI',
				status: '定期点検の期限が近づいています。七日以内に予約してください',
				amount: '¥128,400',
			},
			{
				id: 'de-success',
				intent: 'success',
				asset: 'Kraftfahrzeughaftpflichtversicherung CX72RM',
				status: 'Wartung abgeschlossen',
				amount: '642,50 €',
			},
		],
	},
	render: (args) => (
		<Box width="full" maxWidth="small">
			<IntentTable {...args} />
		</Box>
	),
};

/**
 * Interaction Test: the accent sits in the first cell only, at its
 * inline-start edge and full height, paints a distinct colour per intent, is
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
			'the stripe spans the inline-start edge of the first cell',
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
