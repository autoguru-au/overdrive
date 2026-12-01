import { fireEvent, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';

import { Pagination } from './Pagination';

describe('<Pagination />', () => {
	it('should not throw', () =>
		expect(() => render(<Pagination />)).not.toThrow());

	it('should match snapshot for loading phase', () => {
		expect(render(<Pagination />).container.firstChild).toMatchSnapshot();
	});

	it('should return 10 pages for 100 items and page size of 10', () => {
		expect(
			render(
				<Pagination total={100} activePage={1} pageSize={10} />,
			).container.querySelector(':nth-last-child(2)'),
		).toHaveTextContent('10');
	});

	it('should return 11 pages for 101 items and page size of 10', () => {
		expect(
			render(
				<Pagination total={101} activePage={1} pageSize={10} />,
			).container.querySelector(':nth-last-child(2)'),
		).toHaveTextContent('11');
	});

	it('should show ... in 4th bubble for 101 items and page size of 10', () => {
		expect(
			render(
				<Pagination total={101} activePage={1} pageSize={10} />,
			).container.querySelector(':nth-of-type(5)'),
		).toHaveTextContent('...');
	});

	it('should show ... in 2nd bubble for 101 items and page size of 10', () => {
		expect(
			render(
				<Pagination total={101} activePage={9} pageSize={10} />,
			).container.querySelector(':nth-of-type(3)'),
		).toHaveTextContent('...');
	});

	it('should show all pages if number of pages equals number of displayed pages', () => {
		const { container } = render(
			<Pagination total={50} activePage={1} pageSize={10} />,
		);

		expect(container.querySelector(':nth-of-type(2)')).toHaveTextContent(
			'1',
		);

		expect(container.querySelector(':nth-of-type(3)')).toHaveTextContent(
			'2',
		);

		expect(container.querySelector(':nth-of-type(4)')).toHaveTextContent(
			'3',
		);

		expect(container.querySelector(':nth-of-type(5)')).toHaveTextContent(
			'4',
		);

		expect(container.querySelector(':nth-of-type(6)')).toHaveTextContent(
			'5',
		);
	});

	it('should show all pages if active page falls within pages num minus displayed pages num/+1', () => {
		expect(
			render(
				<Pagination total={95} activePage={6} pageSize={10} />,
			).container.querySelector(':nth-of-type(2)'),
		).toHaveTextContent('6');

		expect(
			render(
				<Pagination total={95} activePage={7} pageSize={10} />,
			).container.querySelector(':nth-of-type(2)'),
		).toHaveTextContent('6');
	});

	describe('lang', () => {
		it('should keep the English labels by default', () => {
			const { getByLabelText, getByRole } = render(
				<Pagination total={95} activePage={7} pageSize={10} />,
			);

			expect(getByLabelText('pagination').tagName).toBe('SPAN');
			expect(
				getByRole('button', { name: 'navigate back' }),
			).toBeInTheDocument();
			expect(
				getByRole('button', { name: 'navigate forward' }),
			).toBeInTheDocument();
		});

		it('should take every label from lang', async () => {
			const user = userEvent.setup();
			const spyedCallback = vi.fn();

			const { getByLabelText, getByRole } = render(
				<Pagination
					total={95}
					activePage={7}
					pageSize={10}
					lang={{
						label: 'Seitennavigation',
						next: 'Eine Seite vor',
						prev: 'Eine Seite zurück',
					}}
					onChange={spyedCallback}
				/>,
			);

			expect(getByLabelText('Seitennavigation').tagName).toBe('SPAN');

			await user.click(
				getByRole('button', { name: 'Eine Seite zurück' }),
			);
			await user.click(getByRole('button', { name: 'Eine Seite vor' }));

			expect(spyedCallback.mock.calls).toEqual([
				[{ pageNumber: 6 }],
				[{ pageNumber: 8 }],
			]);
		});

		it('should fall back to the default for a label lang leaves out', () => {
			const { getByLabelText, getByRole } = render(
				<Pagination
					total={95}
					activePage={7}
					pageSize={10}
					lang={{ next: '次のページへ' }}
				/>,
			);

			expect(getByLabelText('pagination').tagName).toBe('SPAN');
			expect(
				getByRole('button', { name: 'navigate back' }),
			).toBeInTheDocument();
			expect(
				getByRole('button', { name: '次のページへ' }),
			).toBeInTheDocument();
		});
	});

	describe('with an onChange handler', () => {
		it('should have a default onChange handler', () => {
			const { getByText } = render(
				<Pagination total={95} activePage={7} pageSize={10} />,
			);

			// This test works, and is validated with code coverage.
			expect(() => {
				fireEvent.click(getByText('6'));
			}).not.toThrow();
		});

		it('should fire with the correct pageNumber', () => {
			const spyedCallback = vi.fn();

			const { getByText } = render(
				<Pagination
					total={95}
					activePage={7}
					pageSize={10}
					onChange={spyedCallback}
				/>,
			);

			fireEvent.click(getByText('6'));

			expect(spyedCallback).toHaveBeenCalledWith({ pageNumber: 6 });
		});
	});
});
