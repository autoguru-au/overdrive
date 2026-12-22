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
}: {
	descending?: boolean;
	onMenu?: () => void;
}) => {
	const [open, setOpen] = useState<Record<string, boolean>>({});
	const rows = descending ? [...PAYMENTS].reverse() : PAYMENTS;

	return (
		<Table columnTemplate="auto 1fr auto">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell />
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
						onExpandedChange={(expanded) =>
							setOpen((prev) => ({
								...prev,
								[payment.id]: expanded,
							}))
						}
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
							<button
								type="button"
								onClick={(event) => {
									event.stopPropagation();
									onMenu?.();
								}}
							>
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

	it('points the toggle at the child rows and marks their level and position', async () => {
		const user = userEvent.setup();
		render(<RollUp />);

		await user.click(toggle('Alpha'));

		const ids = toggle('Alpha').getAttribute('aria-controls')!.split(' ');
		expect(ids).toHaveLength(2);

		const [first, second] = ids.map(
			(id) => document.querySelector<HTMLElement>(`[id="${id}"]`)!,
		);
		expect(within(first).getByText('Bridgestone')).toBeInTheDocument();
		expect(first).toHaveAttribute('aria-level', '2');
		expect(first).toHaveAttribute('aria-posinset', '1');
		expect(first).toHaveAttribute('aria-setsize', '2');
		expect(first).toHaveAttribute('data-child');
		expect(second).toHaveAttribute('aria-posinset', '2');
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

	it('does not toggle when a control inside the row stops the click', async () => {
		const user = userEvent.setup();
		const onMenu = vi.fn();
		render(<RollUp onMenu={onMenu} />);

		await user.click(screen.getByRole('button', { name: 'Menu Alpha' }));

		expect(onMenu).toHaveBeenCalledOnce();
		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'false');
	});

	it('keeps a row open when the parents are re-sorted', async () => {
		const user = userEvent.setup();
		const { rerender } = render(<RollUp />);

		await user.click(toggle('Alpha'));
		rerender(<RollUp descending />);

		expect(toggle('Alpha')).toHaveAttribute('aria-expanded', 'true');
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
						childRows={[
							<TableRow key="child" expandable expanded>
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
		expect(row).toHaveAttribute('aria-level', '1');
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
		expect(row).not.toHaveAttribute('aria-level');
	});
});
