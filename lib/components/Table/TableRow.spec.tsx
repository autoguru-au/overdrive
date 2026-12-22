import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Table } from './Table';
import { TableCell } from './TableCell';
import { TableHeadCell } from './TableHeadCell';
import { TableRow } from './TableRow';
import { TableRowGroup } from './TableRowGroup';

interface Payment {
	id: string;
	reference: string;
	children: Array<{ id: string; supplier: string }>;
}

const PAYMENTS: Payment[] = [
	{
		id: 'a',
		reference: 'Alpha',
		children: [
			{ id: 'a1', supplier: 'Bridgestone' },
			{ id: 'a2', supplier: 'Bob Jane' },
		],
	},
	{
		id: 'b',
		reference: 'Bravo',
		children: [{ id: 'b1', supplier: 'Tyrepower' }],
	},
];

const RollUp = ({
	descending = false,
	onMenu,
	onRowClick,
	onChange,
}: {
	descending?: boolean;
	onMenu?: () => void;
	onRowClick?: (event: React.MouseEvent<HTMLTableRowElement>) => void;
	onChange?: (expanded: boolean) => void;
}) => {
	const [open, setOpen] = useState<Record<string, boolean>>({});
	const rows = descending ? [...PAYMENTS].reverse() : PAYMENTS;

	return (
		<Table columnTemplate="auto 1fr auto">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell aria-label="Expand" />
					<TableHeadCell>Reference</TableHeadCell>
					<TableHeadCell>Actions</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				{rows.map((payment) => (
					<TableRow
						key={payment.id}
						expandable
						expanded={open[payment.id]}
						onClick={onRowClick}
						onExpandedChange={(expanded) => {
							onChange?.(expanded);
							setOpen((prev) => ({
								...prev,
								[payment.id]: expanded,
							}));
						}}
						expandLabel={`Payments in ${payment.reference}`}
						childRows={payment.children.map((child) => (
							<TableRow key={child.id}>
								<TableCell>{child.supplier}</TableCell>
								<TableCell />
							</TableRow>
						))}
					>
						<TableCell>{payment.reference}</TableCell>
						<TableCell>
							<button type="button" onClick={onMenu}>
								{`Menu ${payment.reference}`}
							</button>
						</TableCell>
					</TableRow>
				))}
			</TableRowGroup>
		</Table>
	);
};

const toggle = (reference: string) =>
	screen.getByRole('button', { name: `Payments in ${reference}` });

describe('<TableRow /> expansion', () => {
	it('reaches the toggle with Tab and toggles it with Enter and Space', async () => {
		const user = userEvent.setup();
		render(<RollUp />);

		await user.tab();
		expect(toggle('Alpha')).toHaveFocus();
		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'false');

		await user.keyboard('{Enter}');
		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'true');

		await user.keyboard(' ');
		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'false');
	});

	it('leaves collapsed children out of the accessibility tree', () => {
		render(<RollUp />);

		expect(screen.queryByText('Bridgestone')).toBeNull();
		expect(toggle('Alpha')).not.toHaveAttribute('aria-controls');
	});

	it('points the toggle at the child rows', async () => {
		const user = userEvent.setup();
		render(<RollUp />);

		await user.click(toggle('Alpha'));

		const ids = toggle('Alpha').getAttribute('aria-controls')!.split(' ');
		expect(ids).toHaveLength(2);

		const [first, second] = ids.map(
			(id) => document.querySelector<HTMLElement>(`[id="${id}"]`)!,
		);
		expect(within(first).getByText('Bridgestone')).toBeInTheDocument();
		expect(first).toHaveAttribute('data-child');
		expect(first).not.toHaveAttribute('aria-level');
		expect(within(second).getByText('Bob Jane')).toBeInTheDocument();
	});

	it('keeps two parents open at the same time', async () => {
		const user = userEvent.setup();
		render(<RollUp />);

		await user.click(toggle('Alpha'));
		await user.click(toggle('Bravo'));

		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'true');
		expect(toggle('Bravo')).toHaveAttribute('aria-expanded', 'true');
		expect(screen.getByText('Bridgestone')).toBeInTheDocument();
		expect(screen.getByText('Tyrepower')).toBeInTheDocument();
	});

	it('toggles when the row itself is clicked', async () => {
		const user = userEvent.setup();
		render(<RollUp />);

		await user.click(screen.getByText('Alpha'));

		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'true');
	});

	it('calls onExpandedChange once per click', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		render(<RollUp onChange={onChange} />);

		await user.click(toggle('Alpha'));
		await user.keyboard('{Enter}');

		expect(onChange).toHaveBeenCalledTimes(2);
		expect(onChange).toHaveBeenNthCalledWith(1, true);
		expect(onChange).toHaveBeenNthCalledWith(2, false);
	});

	it('does not toggle from a row click the consumer prevents', async () => {
		const user = userEvent.setup();
		render(<RollUp onRowClick={(event) => event.preventDefault()} />);

		await user.click(screen.getByText('Alpha'));
		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'false');

		await user.click(toggle('Alpha'));
		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'true');
	});

	it('does not toggle the parent when a child row is clicked', async () => {
		const user = userEvent.setup();
		render(<RollUp />);

		await user.click(toggle('Alpha'));
		await user.click(screen.getByText('Bridgestone'));

		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'true');
	});

	it('does not toggle when a control inside the row is used', async () => {
		const user = userEvent.setup();
		const onMenu = vi.fn();
		render(<RollUp onMenu={onMenu} />);

		await user.click(screen.getByRole('button', { name: 'Menu Alpha' }));

		expect(onMenu).toHaveBeenCalledOnce();
		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'false');
	});

	it('keeps child rows under their parent when the parents are re-sorted', async () => {
		const user = userEvent.setup();
		const { rerender } = render(<RollUp />);

		await user.click(toggle('Alpha'));
		rerender(<RollUp descending />);

		const rows = screen.getAllByRole('row').map((row) => row.textContent);
		expect(rows.indexOf('Bridgestone')).toBe(
			rows.findIndex((text) => text?.startsWith('Alpha')) + 1,
		);
	});

	it('never nests deeper than one level', () => {
		render(
			<Table columnTemplate="auto 1fr">
				<TableRowGroup>
					<TableRow
						expandable
						expanded
						expandLabel="Children"
						childRows={[
							<TableRow
								key="child"
								expandable
								expanded
								expandLabel="Grandchildren"
							>
								<TableCell>Child</TableCell>
							</TableRow>,
						]}
					>
						<TableCell>Parent</TableCell>
					</TableRow>
				</TableRowGroup>
			</Table>,
		);

		expect(screen.getAllByRole('button')).toHaveLength(1);
		const child = screen.getByText('Child').closest('tr')!;
		expect(child).not.toHaveAttribute('data-expandable');
		expect(child.querySelectorAll('td')).toHaveLength(2);
	});

	it('does not treat a table inside a child row as child rows', () => {
		render(
			<Table columnTemplate="auto 1fr">
				<TableRowGroup>
					<TableRow
						expandable
						expanded
						expandLabel="Children"
						childRows={[
							<TableRow key="child">
								<TableCell>
									<Table columnTemplate="1fr">
										<TableRowGroup>
											<TableRow testId="inner">
												<TableCell>Inner</TableCell>
											</TableRow>
										</TableRowGroup>
									</Table>
								</TableCell>
							</TableRow>,
						]}
					>
						<TableCell>Parent</TableCell>
					</TableRow>
				</TableRowGroup>
			</Table>,
		);

		const inner = screen.getByTestId('inner');
		expect(inner).not.toHaveAttribute('data-child');
		expect(inner).not.toHaveAttribute('id');
		expect(inner.querySelectorAll('td')).toHaveLength(1);
	});

	it('shows expandedContent in one full-width row only while expanded', async () => {
		const user = userEvent.setup();
		const Detail = () => {
			const [open, setOpen] = useState(false);
			return (
				<Table columnTemplate="auto 1fr 1fr">
					<TableRowGroup>
						<TableRow
							expandable
							expanded={open}
							onExpandedChange={setOpen}
							expandLabel="Details"
							expandedContent={
								<label>
									Note
									<input type="text" />
								</label>
							}
						>
							<TableCell>Parent</TableCell>
							<TableCell>Amount</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>
			);
		};
		render(<Detail />);
		const button = screen.getByRole('button', { name: 'Details' });

		expect(screen.queryByRole('textbox')).toBeNull();
		expect(button).not.toHaveAttribute('aria-controls');

		await user.click(button);
		const row = document.querySelector<HTMLElement>(
			`[id="${button.getAttribute('aria-controls')}"]`,
		)!;
		expect(row).toHaveAttribute('role', 'row');
		expect(within(row).getAllByRole('gridcell')).toHaveLength(1);

		await user.type(screen.getByRole('textbox', { name: 'Note' }), 'Hi');
		await user.click(screen.getByText('Note'));
		expect(button).toHaveAttribute('aria-expanded', 'true');
		expect(screen.getByRole('textbox')).toHaveValue('Hi');

		await user.click(button);
		expect(screen.queryByRole('textbox')).toBeNull();
	});

	it('points the toggle at both child rows and expandedContent', () => {
		render(
			<Table columnTemplate="auto 1fr">
				<TableRowGroup>
					<TableRow
						expandable
						expanded
						expandLabel="Details"
						childRows={[
							<TableRow key="c">
								<TableCell>Child</TableCell>
							</TableRow>,
						]}
						expandedContent="Summary"
					>
						<TableCell>Parent</TableCell>
					</TableRow>
				</TableRowGroup>
			</Table>,
		);

		const ids = screen
			.getByRole('button', { name: 'Details' })
			.getAttribute('aria-controls')!
			.split(' ');
		expect(ids).toHaveLength(2);
		const rows = screen.getAllByRole('row');
		expect(rows.at(-1)).toHaveTextContent('Summary');
		expect(rows.at(-1)!.id).toBe(ids[1]);
	});

	it('reserves an empty leading cell when expandable is false', () => {
		render(
			<Table columnTemplate="auto 1fr">
				<TableRowGroup>
					<TableRow expandable={false}>
						<TableCell>Plain</TableCell>
					</TableRow>
				</TableRowGroup>
			</Table>,
		);

		const row = screen.getByRole('row');
		expect(row.querySelectorAll('td')).toHaveLength(2);
		expect(within(row).queryByRole('button')).toBeNull();
	});

	it('renders no leading cell when expandable is omitted', () => {
		render(
			<Table columnTemplate="1fr">
				<TableRowGroup>
					<TableRow>
						<TableCell>Plain</TableCell>
					</TableRow>
				</TableRowGroup>
			</Table>,
		);

		const row = screen.getByRole('row');
		expect(row.querySelectorAll('td')).toHaveLength(1);
		expect(row).not.toHaveAttribute('data-expandable');
	});
});
