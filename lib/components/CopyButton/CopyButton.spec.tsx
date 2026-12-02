import { act, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { createRoot } from 'react-dom/client';

import { OverdriveProvider } from '../OverdriveProvider/OverdriveProvider';

import { COPIED_STATE_DURATION, CopyButton } from './CopyButton';

/**
 * Installed before this file's imports run, so it sees any clipboard access
 * made while the component module — and everything it pulls in — is evaluated.
 */
const clipboardAccess = vi.hoisted(() => {
	const getter = vi.fn();

	Object.defineProperty(navigator, 'clipboard', {
		configurable: true,
		get: getter,
	});

	return getter;
});

const clipboardReadsAtImport = clipboardAccess.mock.calls.length;

const VALUE = 'example-copy-value-1234';
const LABEL = 'Copy API key';
const COPIED_LABEL = 'Copied';
const COPIED_ATTRIBUTE = 'data-copied';
const ARIA_HIDDEN = 'aria-hidden';
const TOOLTIP = 'tooltip';

const setClipboard = (clipboard: unknown) =>
	Object.defineProperty(navigator, 'clipboard', {
		configurable: true,
		value: clipboard,
	});

/** Presses the button and lets the clipboard promise settle. */
const press = async (button: HTMLElement) => {
	await act(async () => {
		// fireEvent, not userEvent: `userEvent.click`, even the direct API with
		// no delay, hangs under this file's fake timers: a revert-timer test
		// times out.
		fireEvent.click(button);
		for (let tick = 0; tick < 5; tick++) await Promise.resolve();
	});
};

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

const rootOf = (button: HTMLElement) =>
	button.closest('[data-od-component="copy-button"]');

describe('<CopyButton />', () => {
	const writeText = vi.fn<(text: string) => Promise<void>>();

	beforeEach(() => {
		writeText.mockReset();
		writeText.mockImplementation(async () => {});
		setClipboard({ writeText });
	});

	afterEach(() => {
		vi.useRealTimers();
		vi.unstubAllGlobals();
		Reflect.deleteProperty(navigator, 'clipboard');
	});

	describe('clipboard access', () => {
		it('does not touch the clipboard at import', () => {
			expect(clipboardReadsAtImport).toBe(0);
		});

		it('does not touch the clipboard until it is pressed', async () => {
			const getter = vi.fn(() => ({ writeText }));
			Object.defineProperty(navigator, 'clipboard', {
				configurable: true,
				get: getter,
			});

			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			expect(getter).not.toHaveBeenCalled();

			await press(screen.getByRole('button', { name: LABEL }));

			expect(getter).toHaveBeenCalledTimes(1);
		});

		it('imports and renders on the server, where there is no navigator', async () => {
			// eslint-disable-next-line unicorn/no-useless-undefined -- the value is the point: a server has no navigator
			vi.stubGlobal('navigator', undefined);
			// Evaluates the component's modules afresh, with no navigator to
			// reach for.
			vi.resetModules();
			const { renderToString } = await import('react-dom/server');
			const { CopyButton: ServerCopyButton } = await import(
				'./CopyButton'
			);
			// The icon variant holds a tooltip, and a tooltip is drawn in a
			// portal, which needs the provider as every Overdrive portal does.
			const { OverdriveProvider: ServerProvider } = await import(
				'../OverdriveProvider/OverdriveProvider'
			);

			const html = renderToString(
				<ServerProvider>
					<ServerCopyButton
						value={VALUE}
						label={LABEL}
						copiedLabel={COPIED_LABEL}
					/>
				</ServerProvider>,
			);

			expect(html).toContain('data-od-component="copy-button"');
			expect(html).toContain('role="status"');
			expect(html).not.toContain(COPIED_ATTRIBUTE);
		});
	});

	describe('a successful copy', () => {
		it('writes the value and reports success', async () => {
			const onCopy = vi.fn();

			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			await press(screen.getByRole('button', { name: LABEL }));

			expect(writeText).toHaveBeenCalledExactlyOnceWith(VALUE);
			expect(onCopy).toHaveBeenCalledExactlyOnceWith(true);
		});

		it('announces the confirmation through the mounted live region', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const status = screen.getByRole('status');
			const button = screen.getByRole('button', { name: LABEL });

			// Mounted and empty before anything is copied, and outside the
			// button.
			expect(status).toBeEmptyDOMElement();
			expect(button).not.toContainElement(status);

			await press(button);

			expect(screen.getByRole('status')).toBe(status);
			expect(status).toHaveTextContent(COPIED_LABEL);
			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
		});

		it('keeps the name of the icon variant while confirming', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);

			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
			expect(button).toHaveAccessibleName(LABEL);
			expect(button).toBeEnabled();
		});

		it('swaps the visible label of the text variant, keeping both mounted', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					variant="text"
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			const idle = screen.getByText(LABEL);
			// Taken before copying: afterwards the live region holds the
			// same text.
			const copied = screen.getByText(COPIED_LABEL);

			expect(copied).toHaveAttribute(ARIA_HIDDEN, 'true');
			expect(idle).not.toHaveAttribute(ARIA_HIDDEN);

			await press(button);

			// Both labels stay in the button, which is what reserves the
			// width of the longer one; only the exposed one changes.
			expect(button).toContainElement(idle);
			expect(button).toContainElement(copied);
			expect(idle).toHaveAttribute(ARIA_HIDDEN, 'true');
			expect(copied).not.toHaveAttribute(ARIA_HIDDEN);
			expect(button).toHaveAccessibleName(COPIED_LABEL);
		});

		it('makes a repeat announcement differ from the last', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			const status = screen.getByRole('status');

			await press(button);
			const first = status.textContent;
			await press(button);
			const second = status.textContent;

			expect(first).not.toBe(second);
			expect(first?.trim()).toBe(COPIED_LABEL);
			expect(second?.trim()).toBe(COPIED_LABEL);
		});
	});

	describe('a failed copy', () => {
		it('reports a rejected write and shows no confirmation', async () => {
			writeText.mockRejectedValue(
				new DOMException('Write permission denied.', 'NotAllowedError'),
			);
			const onCopy = vi.fn();

			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);

			expect(onCopy).toHaveBeenCalledExactlyOnceWith(false);
			expect(screen.getByRole('status')).toBeEmptyDOMElement();
			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
		});

		it('reports failure when there is no clipboard', async () => {
			// What an insecure context looks like: the property is there, empty.
			setClipboard(void 0);
			const onCopy = vi.fn();

			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			await press(screen.getByRole('button', { name: LABEL }));

			expect(onCopy).toHaveBeenCalledExactlyOnceWith(false);
			expect(screen.getByRole('status')).toBeEmptyDOMElement();
		});

		it('clears a confirmation still on show', async () => {
			const onCopy = vi.fn();

			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);
			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);

			writeText.mockRejectedValue(new Error('denied'));
			await press(button);

			expect(onCopy).toHaveBeenLastCalledWith(false);
			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			expect(screen.getByRole('status')).toBeEmptyDOMElement();
		});
	});

	describe('a value that changes', () => {
		const OTHER_VALUE = 'example-copy-value-5678';

		it('drops a confirmation on show, which was for the old value', async () => {
			const { rerender } = render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);
			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);

			rerender(
				<CopyButton
					value={OTHER_VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			expect(screen.getByRole('status')).toBeEmptyDOMElement();
		});

		it('does not bring the confirmation back when the old value returns', async () => {
			const tree = (value: string) => (
				<CopyButton
					value={value}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>
			);
			const { rerender } = render(tree(VALUE));

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);

			rerender(tree(OTHER_VALUE));
			rerender(tree(VALUE));

			// Nothing was pressed, so nothing is announced.
			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			expect(screen.getByRole('status')).toBeEmptyDOMElement();
		});

		it('does not confirm the new value when the write was for the old one', async () => {
			const resolveWrite: Array<() => void> = [];
			writeText.mockImplementationOnce(
				() =>
					new Promise<void>((resolve) => {
						resolveWrite.push(resolve);
					}),
			);
			const onCopy = vi.fn();

			const { rerender } = render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);

			rerender(
				<CopyButton
					value={OTHER_VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			await act(async () => {
				resolveWrite[0]();
				for (let tick = 0; tick < 5; tick++) await Promise.resolve();
			});

			// The old value did reach the clipboard, and the caller hears so.
			expect(writeText).toHaveBeenCalledExactlyOnceWith(VALUE);
			expect(onCopy).toHaveBeenCalledExactlyOnceWith(true);
			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			expect(screen.getByRole('status')).toBeEmptyDOMElement();
		});
	});

	describe('a confirmation that is never shown', () => {
		it('does not make the next confirmation repeat the last announced one', async () => {
			const OTHER_VALUE = 'example-copy-value-5678';
			const { rerender } = render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			const status = screen.getByRole('status');

			await press(button);
			const announced = status.textContent;

			const resolveWrite: Array<() => void> = [];
			writeText.mockImplementationOnce(
				() =>
					new Promise<void>((resolve) => {
						resolveWrite.push(resolve);
					}),
			);
			await press(button);

			rerender(
				<CopyButton
					value={OTHER_VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			await act(async () => {
				resolveWrite[0]();
				for (let tick = 0; tick < 5; tick++) await Promise.resolve();
			});
			expect(status).toBeEmptyDOMElement();

			await press(button);

			expect(status.textContent?.trim()).toBe(COPIED_LABEL);
			expect(status.textContent).not.toBe(announced);
		});
	});

	describe('a button hidden while confirming', () => {
		it('comes back at rest', async () => {
			const tree = (mode: 'visible' | 'hidden') => (
				<React.Activity mode={mode}>
					<CopyButton
						value={VALUE}
						label={LABEL}
						copiedLabel={COPIED_LABEL}
					/>
				</React.Activity>
			);

			const { rerender } = render(tree('visible'));

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);
			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);

			rerender(tree('hidden'));
			rerender(tree('visible'));

			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			expect(screen.getByRole('status')).toBeEmptyDOMElement();
		});
	});

	describe('overlapping presses', () => {
		it('lets the later press decide when an earlier write settles last', async () => {
			const rejectFirst: Array<(reason: Error) => void> = [];
			writeText.mockImplementationOnce(
				() =>
					new Promise<void>((_resolve, reject) => {
						rejectFirst.push(reject);
					}),
			);
			const onCopy = vi.fn();

			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			// The first write stays pending; the second succeeds.
			await press(button);
			await press(button);
			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);

			await act(async () => {
				rejectFirst[0](new Error('denied'));
				for (let tick = 0; tick < 5; tick++) await Promise.resolve();
			});

			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
			expect(screen.getByRole('status')).toHaveTextContent(COPIED_LABEL);
			expect(onCopy).toHaveBeenCalledExactlyOnceWith(true);
		});
	});

	describe('a press straight after mount', () => {
		it('is confirmed, even before the effects of the mount have run', async () => {
			// Not through `render`: that flushes effects before it returns,
			// which a production build does not.
			vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', false);
			const container = document.createElement('div');
			document.body.append(container);
			const root = createRoot(container);

			// Presses in the same task as the commit that adds the button.
			const pressed: HTMLElement[] = [];
			const observer = new MutationObserver(() => {
				const button = container.querySelector('button');
				if (!button) return;

				observer.disconnect();
				button.click();
				pressed.push(button);
			});
			observer.observe(container, { childList: true, subtree: true });

			root.render(
				<OverdriveProvider>
					<CopyButton
						value={VALUE}
						label={LABEL}
						copiedLabel={COPIED_LABEL}
					/>
				</OverdriveProvider>,
			);

			try {
				await vi.waitFor(() => {
					expect(pressed).toHaveLength(1);
					expect(rootOf(pressed[0])).toHaveAttribute(
						COPIED_ATTRIBUTE,
					);
				});
			} finally {
				observer.disconnect();
				root.unmount();
				container.remove();
			}
		});
	});

	describe('a write that outlives the button', () => {
		it('still reports the outcome after the button unmounts, and starts no timer', async () => {
			vi.useFakeTimers();
			const resolveWrite: Array<() => void> = [];
			writeText.mockImplementationOnce(
				() =>
					new Promise<void>((resolve) => {
						resolveWrite.push(resolve);
					}),
			);
			const onCopy = vi.fn();

			const { unmount } = render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					onCopy={onCopy}
				/>,
			);

			// A copy button in a menu that closes on press, say.
			await press(screen.getByRole('button', { name: LABEL }));
			unmount();
			expect(onCopy).not.toHaveBeenCalled();

			await act(async () => {
				resolveWrite[0]();
				for (let tick = 0; tick < 5; tick++) await Promise.resolve();
			});

			expect(onCopy).toHaveBeenCalledExactlyOnceWith(true);
			expect(vi.getTimerCount()).toBe(0);
		});
	});

	describe('the tooltip of the icon variant', () => {
		beforeEach(() => {
			vi.useFakeTimers();
		});

		it('shows the name while the button is focused, and not as a description', () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			expect(screen.queryByRole(TOOLTIP)).not.toBeInTheDocument();

			fireEvent.focus(button);
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(LABEL);
			// The tooltip repeats the name, so it must not be read twice.
			expect(button).not.toHaveAttribute('aria-describedby');

			fireEvent.blur(button);
			expect(screen.queryByRole(TOOLTIP)).not.toBeInTheDocument();
		});

		it('shows the confirmation while it is on show, pointed at or not', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			// Pressed without hover or focus, as a tap in Safari is.
			await press(button);
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(COPIED_LABEL);

			advance(COPIED_STATE_DURATION);
			expect(screen.queryByRole(TOOLTIP)).not.toBeInTheDocument();
		});

		it('goes back to the name when the confirmation ends under focus', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			fireEvent.focus(button);
			await press(button);
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(COPIED_LABEL);

			advance(COPIED_STATE_DURATION);
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(LABEL);
		});

		it('is not drawn for the text variant, whose label is on show', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
					variant="text"
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			fireEvent.focus(button);
			expect(screen.queryByRole(TOOLTIP)).not.toBeInTheDocument();

			await press(button);
			expect(screen.queryByRole(TOOLTIP)).not.toBeInTheDocument();
		});
	});

	describe('the revert timer', () => {
		beforeEach(() => {
			vi.useFakeTimers();
		});

		it('reverts after the fixed delay, and not before', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			const status = screen.getByRole('status');
			await press(button);

			advance(COPIED_STATE_DURATION - 1);
			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
			expect(status).toHaveTextContent(COPIED_LABEL);

			advance(1);
			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			expect(status).toBeEmptyDOMElement();
		});

		it('restarts the delay on a repeat press', async () => {
			render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			const button = screen.getByRole('button', { name: LABEL });
			await press(button);

			advance(COPIED_STATE_DURATION - 500);
			await press(button);

			// Past the first press's deadline, inside the second's.
			advance(COPIED_STATE_DURATION - 500);
			expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);

			advance(500);
			expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
		});

		it('leaves no timer behind when it unmounts while confirming', async () => {
			const { unmount } = render(
				<CopyButton
					value={VALUE}
					label={LABEL}
					copiedLabel={COPIED_LABEL}
				/>,
			);

			await press(screen.getByRole('button', { name: LABEL }));
			expect(vi.getTimerCount()).toBe(1);

			unmount();

			expect(vi.getTimerCount()).toBe(0);
		});
	});
});
