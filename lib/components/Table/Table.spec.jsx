import { fireEvent, render, within } from '@testing-library/react';
import * as React from 'react';
import { useState } from 'react';

import { arrayRingLookup } from '../../utils';

import { Table } from './Table';
import { TableCell } from './TableCell';
import { TableHeadCell } from './TableHeadCell';
import { TableRow } from './TableRow';
import { TableRowGroup } from './TableRowGroup';
import { useTableContext } from './context';

describe('<Table />', () => {
	describe('when pure table', () => {
		it('should render children', () => {
			const { getByTestId } = render(
				<Table columnTemplate="">
					<div data-testid="child" />
				</Table>,
			);

			expect(getByTestId('child')).not.toBeNull();
		});

		it('should set a default padding', () => {
			const Child = ({ cb }) => {
				cb(useTableContext());
				return null;
			};

			let ctx;
			render(
				<Table columnTemplate="">
					<Child
						cb={(c) => {
							ctx = c;
						}}
					/>
				</Table>,
			);

			expect(ctx).toHaveProperty('padding');
		});
	});

	describe('when <TableCell />', () => {
		it('should render a text node', () => {
			const { getByText } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableCell>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByText('test child').tagName).toEqual('SPAN');
		});

		it('should render a custom component', () => {
			const { getByTestId, container } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableCell>
								<div data-testid="custo-child" />
							</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(container.querySelectorAll('span')).toHaveLength(0);
			expect(getByTestId('custo-child')).not.toBeNull();
		});

		it('should have data-hover attribute by default', () => {
			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableCell>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByRole('gridcell')).toHaveAttribute('data-hover');
		});

		it('should not have data-hover attribute when hover is false', () => {
			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableCell hover={false}>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByRole('gridcell')).not.toHaveAttribute('data-hover');
		});

		it('should inherit hover={false} from TableRow', () => {
			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow hover={false}>
							<TableCell>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByRole('gridcell')).not.toHaveAttribute('data-hover');
		});

		it('should allow TableCell hover={true} to override TableRow hover={false}', () => {
			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow hover={false}>
							<TableCell hover>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByRole('gridcell')).toHaveAttribute('data-hover');
		});
	});

	describe('when <TableHeadCell />', () => {
		it('should render a text node', () => {
			const { getByText } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableHeadCell>test child</TableHeadCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByText('test child').tagName).toEqual('SPAN');
		});

		it('should render an icon when sorted', () => {
			const { container } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableHeadCell sort="asc">test child</TableHeadCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(container.querySelectorAll('svg')).toHaveLength(1);
		});

		it('should trigger a sort callback', () => {
			const spyedCallback = vi.fn();

			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableHeadCell sort="asc" onSort={spyedCallback} />
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			const ariaSorter = getByRole('columnheader');

			fireEvent.click(ariaSorter);

			expect(spyedCallback).toHaveBeenCalledTimes(1);
		});

		describe('sort icon position', () => {
			const renderHeadCell = (props) => {
				const { container } = render(
					<Table columnTemplate="">
						<TableRowGroup>
							<TableRow>
								<TableHeadCell {...props}>Cost</TableHeadCell>
							</TableRow>
						</TableRowGroup>
					</Table>,
				);

				const { getByRole, getByText } = within(container);

				return {
					header: getByRole('columnheader'),
					label: getByText('Cost'),
					icons: container.querySelectorAll('svg'),
				};
			};

			const iconComesAfter = (label, icon) =>
				Boolean(
					label.compareDocumentPosition(icon) &
						Node.DOCUMENT_POSITION_FOLLOWING,
				);

			it.each([
				['left', true],
				['center', true],
				['right', false],
			])(
				'should follow the alignment when unset and align is %s',
				(align, expectedAfter) => {
					const { label, icons } = renderHeadCell({
						align,
						sort: 'asc',
					});

					expect(icons).toHaveLength(1);
					expect(iconComesAfter(label, icons[0])).toBe(expectedAfter);
				},
			);

			it.each(['left', 'center', 'right'])(
				'should render the icon after the label when "end" and align is %s',
				(align) => {
					const { label, icons } = renderHeadCell({
						align,
						sort: 'asc',
						sortIconPosition: 'end',
					});

					expect(icons).toHaveLength(1);
					expect(iconComesAfter(label, icons[0])).toBe(true);
				},
			);

			it.each(['left', 'center', 'right'])(
				'should render the icon before the label when "start" and align is %s',
				(align) => {
					const { label, icons } = renderHeadCell({
						align,
						sort: 'asc',
						sortIconPosition: 'start',
					});

					expect(icons).toHaveLength(1);
					expect(iconComesAfter(label, icons[0])).toBe(false);
				},
			);

			it('should keep a right-aligned cell right-aligned when "end"', () => {
				const defaultCell = renderHeadCell({
					align: 'right',
					sort: 'asc',
				});
				const endCell = renderHeadCell({
					align: 'right',
					sort: 'asc',
					sortIconPosition: 'end',
				});

				expect(endCell.header.className).toEqual(
					defaultCell.header.className,
				);
				expect(endCell.label.className).toEqual(
					defaultCell.label.className,
				);
				expect(endCell.label.parentElement.className).toEqual(
					defaultCell.label.parentElement.className,
				);
			});

			it.each(['start', 'end'])(
				'should keep the sort button and aria-sort when "%s"',
				(sortIconPosition) => {
					const spyedCallback = vi.fn();

					const { header } = renderHeadCell({
						align: 'right',
						sort: 'desc',
						sortIconPosition,
						onSort: spyedCallback,
					});
					const button = header.querySelector('button');

					expect(header).toHaveAttribute('aria-sort', 'descending');
					expect(button).toHaveAttribute('type', 'button');

					fireEvent.click(button);

					expect(spyedCallback).toHaveBeenCalledTimes(1);
				},
			);

			it('should not render an icon when the header is not sortable', () => {
				const { icons } = renderHeadCell({
					align: 'right',
					sortIconPosition: 'end',
				});

				expect(icons).toHaveLength(0);
			});
		});
	});

	describe('when <TableRow />', () => {
		it('should allow row clicking', () => {
			const spyedCallback = vi.fn();

			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow onClick={spyedCallback}>test</TableRow>
					</TableRowGroup>
				</Table>,
			);

			const row = getByRole('row');

			fireEvent.click(row);

			expect(spyedCallback).toHaveBeenCalledTimes(1);
		});

		it('should have data-hover attribute by default', () => {
			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableCell>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByRole('row')).toHaveAttribute('data-hover');
		});

		it('should not have data-hover attribute when hover is false', () => {
			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow hover={false}>
							<TableCell>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByRole('row')).not.toHaveAttribute('data-hover');
		});

		it.each([
			[true, 'true'],
			[false, 'false'],
		])(
			'should mirror selected={%s} to aria-selected',
			(selected, expected) => {
				const { getByRole } = render(
					<Table columnTemplate="">
						<TableRowGroup>
							<TableRow selected={selected}>
								<TableCell>test child</TableCell>
							</TableRow>
						</TableRowGroup>
					</Table>,
				);

				expect(getByRole('row')).toHaveAttribute(
					'aria-selected',
					expected,
				);
			},
		);

		it('should set data-selected only when selected', () => {
			const { getAllByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow selected>
							<TableCell>selected</TableCell>
						</TableRow>
						<TableRow selected={false}>
							<TableCell>not selected</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			const [selectedRow, plainRow] = getAllByRole('row');
			expect(selectedRow).toHaveAttribute('data-selected');
			expect(plainRow).not.toHaveAttribute('data-selected');
		});

		it('should leave aria-selected off a row that cannot be selected', () => {
			const { getByRole } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableCell>test child</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(getByRole('row')).not.toHaveAttribute('aria-selected');
		});
	});

	describe('when implemented', () => {
		it('should match snapshot', () => {
			const { container } = render(
				<Table columnTemplate="">
					<TableRowGroup>
						<TableRow>
							<TableHeadCell>col 1</TableHeadCell>
							<TableHeadCell sort="asc">col 2</TableHeadCell>
						</TableRow>
					</TableRowGroup>
					<TableRowGroup>
						<TableRow>
							<TableCell>row 1, col 1</TableCell>
							<TableCell>row 1, col 2</TableCell>
						</TableRow>
						<TableRow>
							<TableCell>row 2, col 1</TableCell>
							<TableCell>row 2, col 2</TableCell>
						</TableRow>
					</TableRowGroup>
				</Table>,
			);

			expect(container.firstChild).toMatchSnapshot();
		});
	});

	describe('when sorting', () => {
		const sortFlow = ['asc', 'desc', 'none'];
		const sortFlowRingLookup = arrayRingLookup(sortFlow);

		const makeSortedCell = (defaultsort = 'none') => {
			const Impl = () => {
				const [sort, setsort] = useState(defaultsort);

				return (
					<Table columnTemplate="">
						<TableHeadCell
							sort={sort}
							onSort={() =>
								setsort((prev) =>
									sortFlowRingLookup(
										sortFlow.lastIndexOf(prev) + 1,
									),
								)
							}
						>
							col 1
						</TableHeadCell>
					</Table>
				);
			};

			return Impl;
		};

		it('should sort default none->asc->desc->none', () => {
			const TestCmp = makeSortedCell('none');

			const { getAllByRole } = render(<TestCmp />);

			const sortItem = getAllByRole('columnheader').find((item) =>
				item.getAttribute('aria-sort'),
			);

			expect(sortItem).toHaveAttribute('aria-sort', 'none');

			fireEvent.click(sortItem);

			expect(sortItem).toHaveAttribute('aria-sort', 'ascending');
			expect(sortItem).toHaveTextContent('col 1');

			fireEvent.click(sortItem);

			expect(sortItem).toHaveAttribute('aria-sort', 'descending');

			fireEvent.click(sortItem);

			expect(sortItem).toHaveAttribute('aria-sort', 'none');
		});
	});
});
