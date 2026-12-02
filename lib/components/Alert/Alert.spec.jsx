import { fireEvent, render } from '@testing-library/react';
import * as React from 'react';

import { sprinkles } from '../../styles';

import { Alert } from './Alert';
import {
	actionSlotBesideClose,
	detailBody,
	detailBodyOnCopyBaseline,
} from './Alert.css';

describe('<Alert />', () => {
	it('should not throw', () => {
		expect(() => render(<Alert />)).not.toThrow();
	});

	it('should match the snapshot', () => {
		expect(
			render(<Alert onRequestClose={vi.fn()} />).container.firstChild,
		).toMatchSnapshot();
	});

	it.each([
		['danger', 'alertForeground'],
		['information', 'infoForeground'],
		['success', 'successForeground'],
		['warning', 'warningForeground'],
	])('should apply the %s foreground colour token', (intent, colour) => {
		const { getByRole } = render(<Alert intent={intent} />);

		expect(getByRole('alert')).toHaveClass(sprinkles({ color: colour }));
	});

	it('should fire callback when X is clicked', () => {
		const closeHandler = vi.fn();

		const { getByLabelText } = render(
			<Alert onRequestClose={closeHandler} />,
		);

		fireEvent.click(getByLabelText('close'));

		expect(closeHandler).toHaveBeenCalledTimes(1);
	});

	describe('detail appearance with an action and a close control', () => {
		const action = <button type="button">Resend invoice</button>;

		it('should render the action before the close control', () => {
			const { getAllByRole } = render(
				<Alert
					action={action}
					appearance="detail"
					closeLabel="Dismiss"
					onRequestClose={vi.fn()}
				>
					Invoice not sent
				</Alert>,
			);

			expect(
				getAllByRole('button').map((button) => button.textContent),
			).toEqual(['Resend invoice', '']);
			expect(getAllByRole('button')[1]).toHaveAccessibleName('Dismiss');
		});

		it('should give the action the room under the close control only when there is one', () => {
			const { getByRole, rerender } = render(
				<Alert action={action} appearance="detail">
					Invoice not sent
				</Alert>,
			);
			const slotOf = () =>
				getByRole('button', { name: 'Resend invoice' }).parentElement;

			expect(slotOf()).not.toHaveClass(actionSlotBesideClose);

			rerender(
				<Alert
					action={action}
					appearance="detail"
					onRequestClose={vi.fn()}
				>
					Invoice not sent
				</Alert>,
			);

			expect(slotOf()).toHaveClass(actionSlotBesideClose);
		});
	});

	describe('detail appearance with an action', () => {
		const action = <button type="button">Undo</button>;
		const bodyOf = (container) => container.querySelector(`.${detailBody}`);

		it('should set the icon and the close control on the copy when there is no title', () => {
			const { container } = render(
				<Alert
					action={action}
					appearance="detail"
					onRequestClose={vi.fn()}
				>
					Invoice archived
				</Alert>,
			);

			expect(bodyOf(container)).toHaveClass(detailBodyOnCopyBaseline);
		});

		it.each([
			['a title', { action, title: 'Invoice archived' }],
			['no action', { onRequestClose: vi.fn() }],
		])('should leave them at the top with %s', (_, props) => {
			const { container } = render(
				<Alert appearance="detail" {...props}>
					Invoice archived
				</Alert>,
			);

			expect(bodyOf(container)).not.toHaveClass(detailBodyOnCopyBaseline);
		});
	});
});
