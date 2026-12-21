import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';

import { MinimalModal } from './MinimalModal';

describe('<MinimalModal />', () => {
	const testBodyText =
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt tempor. Suspendisse potenti. Praesent faucibus posuere risus, at congue mauris porttitor ut. Donec sit amet elit vitae purus dictum aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum dui sapien, porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus, pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat eros a volutpat.';

	it('should not throw', () =>
		expect(() => render(<MinimalModal />)).not.toThrow());

	it('should match snapshot without title and body', () => {
		expect(render(<MinimalModal isOpen />).baseElement).toMatchSnapshot();
	});

	it('should match snapshot with body', () => {
		expect(
			render(
				<MinimalModal isOpen>
					<p>{testBodyText}</p>
				</MinimalModal>,
			).baseElement,
		).toMatchSnapshot();
	});
	it('should render the dialog as a div with no page landmarks inside', () => {
		const { getByRole } = render(
			<MinimalModal isOpen>
				<p>{testBodyText}</p>
			</MinimalModal>,
		);
		const dialog = getByRole('dialog');

		expect(dialog.tagName).toBe('DIV');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog.querySelector('header, main, footer, [role]')).toBeNull();
	});
	// Guards the `...modalProps` spread: the base Modal suite stays green even
	// if this wrapper stops forwarding the prop.
	describe('closeOnEscapeKeyDown', () => {
		it('should close on Escape by default', async () => {
			const user = userEvent.setup();
			const onRequestClose = vi.fn();

			render(
				<MinimalModal isOpen onRequestClose={onRequestClose}>
					<p>{testBodyText}</p>
				</MinimalModal>,
			);

			await user.keyboard('{Escape}');

			expect(onRequestClose).toHaveBeenCalledWith('escapeKeyDown');
		});

		it('should forward the opt-out to Modal', async () => {
			const user = userEvent.setup();
			const onRequestClose = vi.fn();

			render(
				<MinimalModal
					isOpen
					closeOnEscapeKeyDown={false}
					onRequestClose={onRequestClose}
				>
					<p>{testBodyText}</p>
				</MinimalModal>,
			);

			await user.keyboard('{Escape}');

			expect(onRequestClose).not.toHaveBeenCalled();
		});
	});
});
