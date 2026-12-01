import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import {
	expect,
	fireEvent,
	fn,
	userEvent,
	waitFor,
	within,
} from 'storybook/test';

import { FlexInline } from '../Flex/FlexInline';

import { COPIED_STATE_DURATION, CopyButton } from './CopyButton';

const GUIDE = `
\`CopyButton\` writes a string to the clipboard and confirms it without moving
anything around it.

- **No built-in text.** \`label\` and \`copiedLabel\` are required and arrive
  translated. Say what is copied — "Copy API key", not a bare "Copy" — so
  several copy buttons on one page can be told apart.
- **One box, two states.** The \`icon\` variant swaps the icon inside a fixed
  square. The \`text\` variant reserves the width of the longer of its two
  labels, so the button is the same size before and after. A label never
  wraps: where there is no room for it, it truncates.
- **Announced, not just shown.** The confirmation goes through a polite live
  region that is always mounted. The button reverts after two seconds and stays
  pressable throughout.
- **Failure is yours to surface.** A denied or unavailable clipboard calls
  \`onCopy(false)\`; raise a toast or an alert with your own message. Writing
  needs a secure context (\`https:\` or \`localhost\`).
`;

const INLINE_RADIO = 'inline-radio';
const COPIED_ATTRIBUTE = 'data-copied';

const VALUE = 'example-copy-value-1234';

/**
 * Longer than the revert delay, so a `waitFor` outlasts the copied state.
 */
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
const rejectedWriteText = fn(async () => {
	throw denied();
});

const rootOf = (button: HTMLElement) => {
	const root = button.closest('[data-od-component="copy-button"]');
	if (!(root instanceof HTMLElement))
		throw new Error('copy button root not found');

	return root;
};

/** The box of an element, rounded so sub-pixel noise does not read as a shift. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return [x, y, width, height].map((edge) => Math.round(edge * 100) / 100);
};

const meta = {
	title: 'Components/CopyButton',
	component: CopyButton,
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		value: VALUE,
		label: 'Copy API key',
		copiedLabel: 'Copied',
		onCopy: fn(),
	},
	argTypes: {
		variant: {
			control: INLINE_RADIO,
			options: ['icon', 'text'],
		},
		size: {
			control: INLINE_RADIO,
			options: ['small', 'medium'],
		},
	},
} satisfies Meta<typeof CopyButton>;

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

/**
 * The default `icon` variant: an icon-only button in a fixed square, named by
 * `label` for assistive technology.
 */
export const Standard: Story = {};

/**
 * The `text` variant shows `label` beside the icon, and `copiedLabel` in its
 * place once the copy succeeds.
 */
export const Text: Story = {
	args: { variant: 'text', label: 'Copy link' },
};

/** Both variants at both sizes. */
export const Sizes: Story = {
	render: (args) => (
		<FlexInline align="center" gap="4">
			<CopyButton {...args} size="small" />
			<CopyButton {...args} size="medium" />
			<CopyButton {...args} size="small" variant="text" />
			<CopyButton {...args} size="medium" variant="text" />
		</FlexInline>
	),
};

/**
 * After a successful copy the icon becomes a tick, the `text` variant shows
 * `copiedLabel`, and the confirmation is announced. The button reverts after
 * two seconds; this story presses every button and holds that first revert, so
 * the state stays on show. Press a button again to see it revert.
 */
export const Copied: Story = {
	...Sizes,
	play: withClipboard(writeText, async ({ canvasElement }) => {
		const buttons = within(canvasElement).getAllByRole('button');
		const revertTimers = holdRevertTimers(buttons.length);

		try {
			// fireEvent, not userEvent: userEvent focuses each button it
			// presses, so the snapshot would draw a focus ring on the last one.
			for (const button of buttons) fireEvent.click(button);

			// Every revert held, and every button drawn in its copied state.
			await waitFor(() => {
				expect(revertTimers.held()).toBe(buttons.length);

				for (const button of buttons) {
					expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
				}
			});
		} finally {
			revertTimers.release();
		}
	}),
};

/**
 * When the clipboard refuses the write, the button stays as it was and calls
 * `onCopy(false)`. The message is the caller's to show — a toast, usually.
 */
export const Failed: Story = {
	args: { variant: 'text', label: 'Copy link' },
	// Looks the same as `Text`: nothing new to snapshot.
	parameters: { chromatic: { disableSnapshot: true } },
	play: withClipboard(rejectedWriteText, async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const button = canvas.getAllByRole('button')[0];

		await userEvent.click(button);

		await waitFor(() => expect(args.onCopy).toHaveBeenCalledWith(false));
		await expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
		await expect(canvas.getAllByRole('status')[0]).toBeEmptyDOMElement();
	}),
};

/**
 * German labels: the idle label is the longer of the two, so it sets the
 * width. The label never wraps; in a column too narrow for it — the narrow
 * Chromatic viewport — the button narrows to fit and the label truncates.
 */
export const LongCopyGerman: Story = {
	args: {
		variant: 'text',
		label: 'In die Zwischenablage kopieren',
		copiedLabel: 'In die Zwischenablage kopiert',
	},
};

/**
 * Japanese labels: here the copied label is the longer of the two, and the
 * button reserves its width from the start.
 */
export const LongCopyJapanese: Story = {
	args: {
		variant: 'text',
		label: 'リンクをコピー',
		copiedLabel: 'クリップボードにコピーしました',
	},
};

/**
 * A regression guard, not a usage example. It records the box of each button
 * at rest, copies, and asserts the box is the same while the confirmation is on
 * show and again once the button has reverted — for both variants, with a
 * copied label longer than the idle one.
 */
export const ZeroLayoutShift: Story = {
	args: {
		label: 'Copy',
		copiedLabel: 'Copied to clipboard',
	},
	render: (args) => (
		<FlexInline align="center" gap="4">
			<CopyButton {...args} variant="icon" />
			<CopyButton {...args} variant="text" />
			<CopyButton {...args} size="small" variant="text" />
		</FlexInline>
	),
	tags: ['!autodocs', 'skip-themes'],
	// A test, not a look: the play function copies and reverts, so a
	// snapshot would catch it mid-run.
	parameters: { chromatic: { disableSnapshot: true } },
	play: withClipboard(writeText, async ({ args, canvasElement, step }) => {
		// A font that swaps in mid-test would read as a shift.
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const buttons = canvas.getAllByRole('button');
		const roots = buttons.map((button) => rootOf(button));
		const atRest = roots.map((root) => boxOf(root));
		const buttonsAtRest = buttons.map((button) => boxOf(button));

		await step('the box holds while the copy is confirmed', async () => {
			for (const button of buttons) {
				await userEvent.click(button);
			}

			await waitFor(() => {
				for (const root of roots) {
					expect(root).toHaveAttribute(COPIED_ATTRIBUTE);
				}
			});

			await expect(roots.map((root) => boxOf(root))).toEqual(atRest);
			await expect(buttons.map((button) => boxOf(button))).toEqual(
				buttonsAtRest,
			);
		});

		await step('the box holds once the button reverts', async () => {
			await waitFor(
				() => {
					for (const root of roots) {
						expect(root).not.toHaveAttribute(COPIED_ATTRIBUTE);
					}
				},
				{ timeout: REVERT_TIMEOUT },
			);

			await expect(roots.map((root) => boxOf(root))).toEqual(atRest);
			await expect(buttons.map((button) => boxOf(button))).toEqual(
				buttonsAtRest,
			);
		});

		await step('the box holds when the copy fails', async () => {
			for (const button of buttons) {
				writeText.mockRejectedValueOnce(denied());
				await userEvent.click(button);
			}

			// One success for each button earlier, and now one failure each.
			await waitFor(() =>
				expect(args.onCopy).toHaveBeenCalledTimes(buttons.length * 2),
			);

			for (const [index, root] of roots.entries()) {
				await expect(args.onCopy).toHaveBeenNthCalledWith(
					buttons.length + index + 1,
					false,
				);
				await expect(root).not.toHaveAttribute(COPIED_ATTRIBUTE);
			}

			await expect(roots.map((root) => boxOf(root))).toEqual(atRest);
			await expect(buttons.map((button) => boxOf(button))).toEqual(
				buttonsAtRest,
			);
		});
	}),
};

export const InteractionTest: Story = {
	args: { variant: 'text', label: 'Copy link', copiedLabel: 'Link copied' },
	tags: ['!autodocs', 'skip-themes'],
	// A test, not a look: the play function copies and reverts, so a
	// snapshot would catch it mid-run.
	parameters: { chromatic: { disableSnapshot: true } },
	play: withClipboard(writeText, async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const button = canvas.getAllByRole('button', { name: args.label })[0];
		const status = canvas.getAllByRole('status')[0];
		const idleLabel = within(button).getByText(args.label);
		const copiedLabel = within(button).getByText(args.copiedLabel);

		await step('starts idle, with the live region mounted', async () => {
			await expect(button).toHaveAttribute('type', 'button');
			await expect(status).toBeEmptyDOMElement();
			await expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			await expect(idleLabel).toBeVisible();
			await expect(copiedLabel).not.toBeVisible();
		});

		await step('copies from the keyboard', async () => {
			await userEvent.tab();
			await expect(button).toHaveFocus();
			await expect(writeText).not.toHaveBeenCalled();
			await userEvent.keyboard('{Enter}');

			await waitFor(() =>
				expect(writeText).toHaveBeenLastCalledWith(args.value),
			);
			await waitFor(() => expect(args.onCopy).toHaveBeenCalledWith(true));
		});

		await step('confirms visibly and to assistive technology', async () => {
			await waitFor(() =>
				expect(status).toHaveTextContent(args.copiedLabel),
			);
			await expect(button).toHaveAccessibleName(args.copiedLabel);
			await expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
			await expect(copiedLabel).toBeVisible();
			await expect(idleLabel).not.toBeVisible();
		});

		await step('stays focused and pressable while confirming', async () => {
			await expect(button).toHaveFocus();
			await expect(button).toBeEnabled();

			await userEvent.keyboard(' ');
			await waitFor(() => expect(writeText).toHaveBeenCalledTimes(2));
		});

		await step('reverts on its own', async () => {
			await waitFor(
				() => expect(button).toHaveAccessibleName(args.label),
				{ timeout: REVERT_TIMEOUT },
			);
			await expect(status).toBeEmptyDOMElement();
			await expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
			await expect(idleLabel).toBeVisible();
			await expect(copiedLabel).not.toBeVisible();
		});
	}),
};
