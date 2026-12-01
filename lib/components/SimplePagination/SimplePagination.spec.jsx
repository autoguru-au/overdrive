import { fireEvent, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';

import { EChangeDirection, SimplePagination } from './SimplePagination';

describe('<SimplePagination />', () => {
	it('should not throw', () =>
		expect(() => render(<SimplePagination />)).not.toThrow());

	it('should not throw when onChange callback is undefined', () => {
		const { getByLabelText } = render(
			<SimplePagination hasPrevious hasNext />,
		);

		expect(() => {
			fireEvent.click(getByLabelText('previous page'));
		}).not.toThrow();
	});

	it('should match snapshot for hasNext', () => {
		expect(
			render(<SimplePagination hasNext />).container.firstChild,
		).toMatchSnapshot();
	});

	it('should match snapshot for hasPrevious', () => {
		expect(
			render(<SimplePagination hasPrevious />).container.firstChild,
		).toMatchSnapshot();
	});

	it('should match snapshot for hasNext and hasPrevious', () => {
		expect(
			render(<SimplePagination hasPrevious hasNext />).container
				.firstChild,
		).toMatchSnapshot();
	});

	describe('lang', () => {
		it('should keep the English labels by default', () => {
			const { getByRole } = render(
				<SimplePagination hasPrevious hasNext />,
			);

			expect(
				getByRole('navigation', { name: 'pagination' }),
			).toBeInTheDocument();
			expect(
				getByRole('button', { name: 'previous page' }),
			).toBeInTheDocument();
			expect(
				getByRole('button', { name: 'next page' }),
			).toBeInTheDocument();
		});

		it('should take every label from lang', async () => {
			const user = userEvent.setup();
			const spyedCallback = vi.fn();

			const { getByRole } = render(
				<SimplePagination
					hasPrevious
					hasNext
					lang={{
						label: 'Seitennavigation',
						next: 'Nächste Seite',
						prev: 'Vorherige Seite',
					}}
					onChange={spyedCallback}
				/>,
			);

			expect(
				getByRole('navigation', { name: 'Seitennavigation' }),
			).toBeInTheDocument();

			await user.click(getByRole('button', { name: 'Vorherige Seite' }));
			await user.click(getByRole('button', { name: 'Nächste Seite' }));

			expect(spyedCallback.mock.calls).toEqual([
				[EChangeDirection.Previous],
				[EChangeDirection.Next],
			]);
		});

		it('should fall back to the default for a label lang leaves out', () => {
			const { getByRole } = render(
				<SimplePagination
					hasPrevious
					hasNext
					lang={{ next: '次のページ' }}
				/>,
			);

			expect(
				getByRole('navigation', { name: 'pagination' }),
			).toBeInTheDocument();
			expect(
				getByRole('button', { name: 'previous page' }),
			).toBeInTheDocument();
			expect(
				getByRole('button', { name: '次のページ' }),
			).toBeInTheDocument();
		});
	});

	it('should fire change with the correct change direction for next button click', () => {
		const spyedCallback = vi.fn();

		const { getByLabelText } = render(
			<SimplePagination hasPrevious hasNext onChange={spyedCallback} />,
		);

		fireEvent.click(getByLabelText('next page'));

		expect(spyedCallback).toHaveBeenCalledWith(EChangeDirection.Next);
	});

	it('should not fire change for next direction if hasNext is disabled but clicked', () => {
		const spyedCallback = vi.fn();

		const { getByLabelText } = render(
			<SimplePagination hasPrevious onChange={spyedCallback} />,
		);

		fireEvent.click(getByLabelText('next page'));

		expect(spyedCallback).not.toHaveBeenCalledWith(EChangeDirection.Next);
	});

	it('should fire change with the correct change direction for previous button click', () => {
		const spyedCallback = vi.fn();

		const { getByLabelText } = render(
			<SimplePagination hasPrevious hasNext onChange={spyedCallback} />,
		);

		fireEvent.click(getByLabelText('previous page'));

		expect(spyedCallback).toHaveBeenCalledWith(EChangeDirection.Previous);
	});

	it('should not fire change for previous direction if hasPrevious is disabled but clicked', () => {
		const spyedCallback = vi.fn();

		const { getByLabelText } = render(
			<SimplePagination hasNext onChange={spyedCallback} />,
		);

		fireEvent.click(getByLabelText('previous page'));

		expect(spyedCallback).not.toHaveBeenCalledWith(
			EChangeDirection.Previous,
		);
	});
});
