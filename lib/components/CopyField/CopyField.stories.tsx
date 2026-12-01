import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	expect,
	fireEvent,
	fn,
	userEvent,
	waitFor,
	within,
} from 'storybook/test';

import { COPIED_STATE_DURATION } from '../CopyButton/CopyButton';

import { CopyField } from './CopyField';

const GUIDE = `
\`CopyField\` is a labelled, read-only value with a copy button — an API key, a
share link, a reference number.

- **A real input.** The value sits in a read-only \`input\` named by the label,
  so it can be focused, selected and copied from the keyboard as well as with
  the button.
- **No built-in text.** \`label\`, \`copyLabel\` and \`copiedLabel\` arrive
  translated. Make \`copyLabel\` say what is copied.
- **One fixed height.** A value too long for the field truncates rather than
  wraps, and confirming the copy moves nothing.
- **Failure is yours to surface.** A denied or unavailable clipboard calls
  \`onCopy(false)\`; raise a toast or an alert with your own message.
`;

// Made up, and not named like a credential: a secret scanner reads a key-like
// name beside a random-looking string as a leaked key.
const SAMPLE_VALUE = 'example-copy-value-1234';
const API_KEY_LABEL = 'API key';

/** Longer than the revert delay, so a `waitFor` outlasts the copied state. */
const REVERT_TIMEOUT = COPIED_STATE_DURATION * 2;

/**
 * Swaps the clipboard, so a play function neither depends on the browser
 * granting clipboard permission nor writes to the clipboard of whoever is
 * looking at the story. Returns the function that puts the real one back.
 *
 * The play functions below use the direct `userEvent` API on purpose:
 * `userEvent.setup()` attaches a clipboard stub of its own, which would
 * replace this one.
 */
const stubClipboard = (writeText: (text: string) => Promise<void>) => {
	const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

	Object.defineProperty(navigator, 'clipboard', {
		configurable: true,
		value: { writeText },
	});

	return () => {
		if (original) {
			Object.defineProperty(navigator, 'clipboard', original);
		} else {
			Reflect.deleteProperty(navigator, 'clipboard');
		}
	};
};

const writeText = fn(async () => {});
const denied = () =>
	new DOMException('Write permission denied.', 'NotAllowedError');

const rootOf = (input: HTMLElement) => {
	const root = input.closest('[data-od-component="copy-field"]');
	if (!(root instanceof HTMLElement))
		throw new Error('copy field root not found');

	return root;
};

/** The box of an element, rounded so sub-pixel noise does not read as a shift. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return [x, y, width, height].map((edge) => Math.round(edge * 100) / 100);
};

const meta = {
	title: 'Components/CopyField',
	component: CopyField,
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		label: API_KEY_LABEL,
		value: SAMPLE_VALUE,
		copyLabel: 'Copy API key',
		copiedLabel: 'Copied',
		onCopy: fn(),
	},
	argTypes: {
		label: { control: 'text' },
	},
} satisfies Meta<typeof CopyField>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Runs a play function against a stubbed clipboard. The stub lasts only as long
 * as the play function — not the story — so a story on the docs page, where
 * play functions do not run, always uses the real clipboard.
 */
const withClipboard =
	(
		clipboardWriteText: (text: string) => Promise<void>,
		play: NonNullable<Story['play']>,
	): NonNullable<Story['play']> =>
	async (context) => {
		const restore = stubClipboard(clipboardWriteText);

		try {
			await play(context);
		} finally {
			restore();
		}
	};

/**
 * Swallows the next `count` revert timers, so a story can leave the copied
 * state on show for its snapshot instead of racing the two seconds. It matches
 * on the delay alone, so keep anything else that waits exactly that long — a
 * `waitFor` with that timeout, say — out of the hold.
 */
const holdRevertTimers = (count: number) => {
	const original = globalThis.setTimeout;
	let held = 0;

	globalThis.setTimeout = ((...timer: Parameters<typeof setTimeout>) => {
		if (timer[1] !== COPIED_STATE_DURATION || held === count)
			return original(...timer);

		held += 1;

		return 0;
	}) as typeof setTimeout;

	return {
		held: () => held,
		release: () => {
			globalThis.setTimeout = original;
		},
	};
};

export const Standard: Story = {
	args: {
		label: 'Share link',
		value: 'https://fleet.example.com/reports/2026-11/utilisation',
		copyLabel: 'Copy share link',
	},
};

/**
 * `isMonospace` sets the value in the theme's monospace family, for keys,
 * tokens and ids that are read character by character.
 */
export const Monospace: Story = {
	args: { isMonospace: true },
};

/**
 * `isMasked` hides the value behind the browser's password masking. The copy
 * button still writes the real value, and there is no reveal control.
 */
export const Masked: Story = {
	args: { isMasked: true, isMonospace: true },
	play: withClipboard(writeText, async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		// A password input has no `textbox` role: reach it by its label.
		const input = canvas.getAllByLabelText(API_KEY_LABEL)[0];
		const status = canvas.getAllByRole('status')[0];

		await expect(input).toHaveAttribute('type', 'password');
		await expect(input).toHaveAttribute('readonly');

		await userEvent.click(canvas.getAllByRole('button')[0]);
		await waitFor(() => expect(status).not.toBeEmptyDOMElement());
		await expect(writeText).toHaveBeenLastCalledWith(args.value);

		// Back at rest before the snapshot.
		await waitFor(() => expect(status).toBeEmptyDOMElement(), {
			timeout: REVERT_TIMEOUT,
		});
	}),
};

/**
 * After a successful copy the button shows a tick and the confirmation is
 * announced. It reverts after two seconds; this story presses the button and
 * holds that first revert, so the state stays on show. Press the button again
 * to see it revert.
 */
export const Copied: Story = {
	args: { isMonospace: true },
	play: withClipboard(writeText, async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const buttons = canvas.getAllByRole('button');
		const revertTimers = holdRevertTimers(buttons.length);

		try {
			// fireEvent, not userEvent: userEvent focuses each button it
			// presses, so the snapshot would draw a focus ring on the last one.
			for (const button of buttons) fireEvent.click(button);

			// Every revert held, and every confirmation drawn.
			await waitFor(() => {
				expect(revertTimers.held()).toBe(buttons.length);

				for (const status of canvas.getAllByRole('status')) {
					expect(status).not.toBeEmptyDOMElement();
				}
			});
		} finally {
			revertTimers.release();
		}
	}),
};

/**
 * German copy. In a phone-width column — the narrow Chromatic viewport — the
 * label wraps onto more lines and the value truncates inside the field, which
 * keeps its height.
 */
export const LongCopyGerman: Story = {
	args: {
		label: 'Öffentlicher Freigabelink für den monatlichen Fuhrparkauslastungsbericht',
		value: 'https://fleet.example.com/de/berichte/2026-11/fuhrparkauslastung?freigabe=8f3b2c1d9e7a4f60',
		copyLabel: 'Freigabelink in die Zwischenablage kopieren',
		copiedLabel: 'In die Zwischenablage kopiert',
	},
};

/**
 * Japanese copy. In a phone-width column the label wraps without spaces to
 * break on, and the value truncates inside the field.
 */
export const LongCopyJapanese: Story = {
	args: {
		label: '月次車両稼働率レポートを社外の関係者と共有するための公開リンク',
		value: 'https://fleet.example.com/ja/reports/2026-11/utilisation?share=8f3b2c1d9e7a4f60',
		copyLabel: '共有リンクをクリップボードにコピー',
		copiedLabel: 'クリップボードにコピーしました',
	},
};

/**
 * A regression guard, not a usage example. It records the box of the field,
 * its input and its button at rest, copies, and asserts all three are unchanged
 * while the confirmation is on show and again once the button has reverted.
 */
export const ZeroLayoutShift: Story = {
	...LongCopyGerman,
	tags: ['!autodocs', 'skip-themes'],
	// Looks the same as `LongCopyGerman`, and the play function copies and
	// reverts, so a snapshot would add nothing stable.
	parameters: { chromatic: { disableSnapshot: true } },
	play: withClipboard(writeText, async ({ args, canvasElement, step }) => {
		// A font that swaps in mid-test would read as a shift.
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const input = canvas.getAllByRole('textbox')[0];
		const button = canvas.getAllByRole('button')[0];
		const status = canvas.getAllByRole('status')[0];
		const measured = [rootOf(input), input, button];
		const atRest = measured.map((element) => boxOf(element));

		await step('the box holds while the copy is confirmed', async () => {
			await userEvent.click(button);
			await waitFor(() => expect(status).not.toBeEmptyDOMElement());

			await expect(measured.map((element) => boxOf(element))).toEqual(
				atRest,
			);
		});

		await step('the box holds once the button reverts', async () => {
			await waitFor(() => expect(status).toBeEmptyDOMElement(), {
				timeout: REVERT_TIMEOUT,
			});

			await expect(measured.map((element) => boxOf(element))).toEqual(
				atRest,
			);
		});

		await step('the box holds when the copy fails', async () => {
			writeText.mockRejectedValueOnce(denied());
			await userEvent.click(button);
			await waitFor(() =>
				expect(args.onCopy).toHaveBeenLastCalledWith(false),
			);

			await expect(measured.map((element) => boxOf(element))).toEqual(
				atRest,
			);
		});
	}),
};

export const InteractionTest: Story = {
	args: { isMonospace: true },
	tags: ['!autodocs', 'skip-themes'],
	// A test, not a look: the play function copies and reverts, so a
	// snapshot would catch it mid-run.
	parameters: { chromatic: { disableSnapshot: true } },
	play: withClipboard(writeText, async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const input = canvas.getAllByRole('textbox', {
			name: API_KEY_LABEL,
		})[0];
		const button = canvas.getAllByRole('button', {
			name: args.copyLabel,
		})[0];
		const status = canvas.getAllByRole('status')[0];

		await step('the label names a read-only input', async () => {
			await expect(input).toHaveValue(args.value);
			await expect(input).toHaveAttribute('readonly');
			await expect(status).toBeEmptyDOMElement();
		});

		await step('clicking the label focuses the input', async () => {
			await userEvent.click(canvas.getAllByText(API_KEY_LABEL)[0]);
			await expect(input).toHaveFocus();
		});

		await step('the value can be selected from the keyboard', async () => {
			await userEvent.keyboard('{Control>}a{/Control}');

			const { selectionStart, selectionEnd } = input as HTMLInputElement;
			await expect([selectionStart, selectionEnd]).toEqual([
				0,
				args.value.length,
			]);
		});

		await step('the copy button is the next tab stop', async () => {
			await userEvent.tab();
			await expect(button).toHaveFocus();
			await expect(writeText).not.toHaveBeenCalled();
		});

		await step('copies and confirms from the keyboard', async () => {
			await userEvent.keyboard('{Enter}');

			await waitFor(() =>
				expect(writeText).toHaveBeenLastCalledWith(args.value),
			);
			await waitFor(() =>
				expect(status).toHaveTextContent(args.copiedLabel),
			);
			await expect(args.onCopy).toHaveBeenCalledWith(true);
			await expect(button).toHaveFocus();
		});

		await step('reverts on its own', async () => {
			await waitFor(() => expect(status).toBeEmptyDOMElement(), {
				timeout: REVERT_TIMEOUT,
			});
		});
	}),
};
