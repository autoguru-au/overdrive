import { fireEvent, render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';

import { StandardModal } from './StandardModal';

describe('<StandardModal />', () => {
	const testTitle = 'Hello World!';
	const testBodyText =
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt tempor. Suspendisse potenti. Praesent faucibus posuere risus, at congue mauris porttitor ut. Donec sit amet elit vitae purus dictum aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum dui sapien, porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus, pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat eros a volutpat.';

	it('should not throw', () =>
		expect(() => render(<StandardModal />)).not.toThrow());

	it('should match snapshot without title and body', () => {
		expect(render(<StandardModal isOpen />).baseElement).toMatchSnapshot();
	});

	it('should match snapshot with title and body', () => {
		expect(
			render(
				<StandardModal isOpen title={testTitle}>
					<p>{testBodyText}</p>
				</StandardModal>,
			).baseElement,
		).toMatchSnapshot();
	});

	// A dialog is not a page: a header, main or footer inside it adds a second
	// banner, main or contentinfo landmark to the page behind, and an article
	// may not take the dialog role.
	it('should render the dialog as a div with no page landmarks inside', () => {
		const { getByRole } = render(
			<StandardModal
				isOpen
				title={testTitle}
				footer={<button>Save</button>}
			>
				<p>{testBodyText}</p>
			</StandardModal>,
		);
		const dialog = getByRole('dialog', { name: testTitle });

		expect(dialog.tagName).toBe('DIV');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog.querySelector('header, main, footer, [role]')).toBeNull();
	});

	it('should call the onRequestClose callback when modals close button is clicked', () => {
		const mockCloseReq = vi.fn();

		const { getByLabelText } = render(
			<StandardModal
				isOpen
				title={testTitle}
				onRequestClose={mockCloseReq}
			>
				<p>{testBodyText}</p>
			</StandardModal>,
		);

		fireEvent.click(getByLabelText('close'));

		expect(mockCloseReq).toHaveBeenCalledTimes(1);
	});

	describe('lang', () => {
		it('should name the close button "close" by default', () => {
			const { getByRole } = render(
				<StandardModal isOpen title={testTitle} />,
			);

			expect(getByRole('button', { name: 'close' })).toBeInTheDocument();
		});

		it('should name the close button from lang', async () => {
			const user = userEvent.setup();
			const mockCloseReq = vi.fn();

			const { getByRole, queryByRole } = render(
				<StandardModal
					isOpen
					title={testTitle}
					lang={{ close: 'Schließen' }}
					onRequestClose={mockCloseReq}
				/>,
			);

			expect(
				queryByRole('button', { name: 'close' }),
			).not.toBeInTheDocument();

			await user.click(getByRole('button', { name: 'Schließen' }));

			expect(mockCloseReq).toHaveBeenCalledWith('button');
		});

		it('should fall back to the default for a label lang leaves out', () => {
			const { getByRole } = render(
				<StandardModal isOpen title={testTitle} lang={{}} />,
			);

			expect(getByRole('button', { name: 'close' })).toBeInTheDocument();
		});
	});

	describe('footer slot', () => {
		it('does not render a footer when the prop is omitted', () => {
			const { getByText } = render(
				<StandardModal isOpen title={testTitle}>
					<p>body</p>
				</StandardModal>,
			);

			expect(
				getByText('body').parentElement.nextElementSibling,
			).toBeNull();
		});

		it('renders the footer node below the body when provided', () => {
			const { getByText } = render(
				<StandardModal
					isOpen
					title={testTitle}
					footer={<button>Save</button>}
				>
					<p>body</p>
				</StandardModal>,
			);

			expect(
				getByText('body').parentElement.nextElementSibling,
			).toContainElement(getByText('Save'));
		});

		it('does not fire onRequestClose("backdrop") when a footer button is clicked, even after the backdrop has been unlocked', () => {
			const onRequestClose = vi.fn();
			const onSave = vi.fn();

			const { getByText, baseElement } = render(
				<StandardModal
					isOpen
					title={testTitle}
					onRequestClose={onRequestClose}
					footer={<button onClick={onSave}>Save</button>}
				>
					<p>body</p>
				</StandardModal>,
			);

			// Unlock the modal by mousing down directly on the backdrop container,
			// so `locked` no longer short-circuits the backdrop handler. This makes
			// the test actually exercise the `event.target !== event.currentTarget`
			// guard rather than passing for the wrong reason.
			//
			// Modal renders via a Portal, so we query from `baseElement` (document
			// body) rather than the render `container`. The dialog's
			// parent is the backdrop container with the mousedown handler.
			const dialog = baseElement.querySelector('[role="dialog"]');
			expect(dialog).not.toBeNull();
			const backdrop = dialog.parentElement;
			fireEvent.mouseDown(backdrop);

			fireEvent.click(getByText('Save'));

			expect(onSave).toHaveBeenCalledTimes(1);
			expect(onRequestClose).not.toHaveBeenCalled();
		});
	});
	// Guards the explicit prop forwarding: StandardModal destructures every prop
	// it passes down, so a dropped `closeOnEscapeKeyDown` would leave the base
	// Modal suite green while this wrapper silently ignored the opt-out.
	describe('closeOnEscapeKeyDown', () => {
		it('should close on Escape by default', async () => {
			const user = userEvent.setup();
			const onRequestClose = vi.fn();

			render(
				<StandardModal
					isOpen
					title={testTitle}
					onRequestClose={onRequestClose}
				>
					<p>{testBodyText}</p>
				</StandardModal>,
			);

			await user.keyboard('{Escape}');

			expect(onRequestClose).toHaveBeenCalledWith('escapeKeyDown');
		});

		it('should forward the opt-out to Modal', async () => {
			const user = userEvent.setup();
			const onRequestClose = vi.fn();

			render(
				<StandardModal
					isOpen
					closeOnEscapeKeyDown={false}
					title={testTitle}
					onRequestClose={onRequestClose}
				>
					<p>{testBodyText}</p>
				</StandardModal>,
			);

			await user.keyboard('{Escape}');

			expect(onRequestClose).not.toHaveBeenCalled();
		});
	});
	describe('focus', () => {
		const Harness = ({ children }) => {
			const [isOpen, setIsOpen] = React.useState(false);

			return (
				<>
					<button type="button" onClick={() => setIsOpen(true)}>
						Open
					</button>
					<StandardModal
						isOpen={isOpen}
						title={testTitle}
						onRequestClose={() => setIsOpen(false)}
					>
						{children}
					</StandardModal>
				</>
			);
		};

		it('should move focus to the first focusable element on open', async () => {
			const user = userEvent.setup();
			const { getByRole, findByRole } = render(
				<Harness>
					<p>{testBodyText}</p>
				</Harness>,
			);

			await user.click(getByRole('button', { name: 'Open' }));
			const closeButton = await findByRole('button', { name: 'close' });

			await waitFor(() => expect(closeButton).toHaveFocus());
		});

		it('should move focus to an element marked data-autofocus', async () => {
			const user = userEvent.setup();
			const { getByRole, findByRole } = render(
				<Harness>
					<input aria-label="Name" />
					<input aria-label="Email" data-autofocus />
				</Harness>,
			);

			await user.click(getByRole('button', { name: 'Open' }));
			const email = await findByRole('textbox', { name: 'Email' });

			await waitFor(() => expect(email).toHaveFocus());
		});

		it('should keep focus on an element with autoFocus', async () => {
			const user = userEvent.setup();
			const { getByRole, findByRole } = render(
				<Harness>
					<input aria-label="Name" />
					<input aria-label="Email" autoFocus />
				</Harness>,
			);

			await user.click(getByRole('button', { name: 'Open' }));
			const email = await findByRole('textbox', { name: 'Email' });

			await waitFor(() => expect(email).toHaveFocus());
		});

		it('should return focus to the trigger on close', async () => {
			const user = userEvent.setup();
			const { getByRole, findByRole, queryByRole } = render(
				<Harness>
					<p>{testBodyText}</p>
				</Harness>,
			);
			const trigger = getByRole('button', { name: 'Open' });

			await user.click(trigger);
			const closeButton = await findByRole('button', { name: 'close' });
			await waitFor(() => expect(closeButton).toHaveFocus());

			await user.click(closeButton);

			await waitFor(() =>
				expect(queryByRole('dialog')).not.toBeInTheDocument(),
			);
			await waitFor(() => expect(trigger).toHaveFocus());
		});

		it('should return focus to the trigger when closed with Escape', async () => {
			const user = userEvent.setup();
			const { getByRole, findByRole, queryByRole } = render(
				<Harness>
					<p>{testBodyText}</p>
				</Harness>,
			);
			const trigger = getByRole('button', { name: 'Open' });

			await user.click(trigger);
			await waitFor(async () =>
				expect(
					await findByRole('button', { name: 'close' }),
				).toHaveFocus(),
			);

			await user.keyboard('{Escape}');

			await waitFor(() =>
				expect(queryByRole('dialog')).not.toBeInTheDocument(),
			);
			await waitFor(() => expect(trigger).toHaveFocus());
		});
		it('should keep focus inside the dialog when reopened while closing', async () => {
			const { findAllByRole, getAllByRole, rerender } = render(
				<StandardModal isOpen title={testTitle}>
					<p>{testBodyText}</p>
				</StandardModal>,
			);
			const [closeButton] = await findAllByRole('button', {
				name: 'close',
			});
			await waitFor(() => expect(closeButton).toHaveFocus());

			// Close, then reopen in the same tick: the 300 ms close transition
			// is still running, so the dialog never unmounts.
			rerender(
				<StandardModal isOpen={false} title={testTitle}>
					<p>{testBodyText}</p>
				</StandardModal>,
			);
			rerender(
				<StandardModal isOpen title={testTitle}>
					<p>{testBodyText}</p>
				</StandardModal>,
			);

			const [dialog] = getAllByRole('dialog');
			expect(dialog).toContainElement(document.activeElement);
			expect(closeButton).toHaveFocus();
		});
	});
});
