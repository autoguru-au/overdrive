import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import {
	expect,
	fireEvent,
	fn,
	userEvent,
	waitFor,
	within,
} from 'storybook/test';

import { Alert } from '../Alert/Alert';
import { Box } from '../Box/Box';
import { COPIED_STATE_DURATION } from '../CopyButton/CopyButton';
import { Field } from '../Field/Field';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';

import { CopyField } from './CopyField';

const GUIDE = `
\`CopyField\` is a labelled, read-only value with a copy button — an API key, a
share link, a reference number.

- **One control.** The label, and an optional \`description\`, are drawn by
  \`Field\`, so they match the form controls around them. The copy button is
  exactly as tall as the input and has a border of its own, so the two read
  as a pair.
- **Read, not typed.** The value sits in a read-only \`input\` named by the
  label, so it can be focused, selected and copied from the keyboard as well
  as with the button. The input is tinted, which sets it apart from a field
  that can be typed in.
- **Masked for secrets.** \`isMasked\` shows a fixed row of dots, so neither the
  value nor its length is on show. The button still copies the real value.
- **No built-in text.** \`label\`, \`copyLabel\` and \`copiedLabel\` arrive
  translated. Make \`copyLabel\` say what is copied: it names the button and
  shows in its tooltip.
- **One fixed height.** A value too long for the field ends in an ellipsis
  rather than wrapping, and confirming the copy moves nothing.
- **Confirmed three ways.** The button's icon becomes a green tick in a circle, its tooltip
  shows \`copiedLabel\`, and the confirmation is announced.
- **Failure is yours to surface.** A denied or unavailable clipboard calls
  \`onCopy(false)\`; raise a toast or an alert with your own message.
`;

// Made up, and not named like a credential: a secret scanner reads a key-like
// name beside a random-looking string as a leaked key.
const SAMPLE_VALUE = 'example-copy-value-1234';
const API_KEY_LABEL = 'API key';
const TOOLTIP = 'tooltip';
const FAILED_MESSAGE =
	'The key could not be copied. Allow clipboard access and try again.';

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
	title: 'Forms & Input Fields/Copy Field',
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
		description: { control: 'text' },
	},
	decorators: [
		// A field is as wide as its column: here, a form's. The page's
		// direction is set outside the column, so the column itself moves.
		(Story, { parameters }) => (
			<div dir={parameters.direction}>
				<Box maxWidth="small">
					<Story />
				</Box>
			</div>
		),
	],
} satisfies Meta<typeof CopyField>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Room for the tooltip, which opens over the button where it can. */
const withRoomForTooltip: NonNullable<Story['decorators']> = [
	(Story) => (
		<Box paddingTop="6">
			<Story />
		</Box>
	),
];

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
 * The required props only: a label, a value, and the two strings the copy
 * button needs.
 */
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
 * A short line of help between the label and the field, drawn by `Field` and
 * read with the input.
 */
export const WithADescription: Story = {
	args: {
		label: 'Share link',
		description: 'Anyone with this link can view the report.',
		value: 'https://fleet.example.com/r/8f3b2c1d',
		copyLabel: 'Copy share link',
	},
};

/**
 * `isMasked` shows a fixed row of dots in place of the value, so neither the
 * value nor its length is on show. The copy button still writes the real
 * value, and there is no reveal control.
 */
export const Masked: Story = {
	args: { isMasked: true },
	play: async ({ args, canvasElement }) => {
		// A password input has no `textbox` role: reach it by its label.
		const input = within(canvasElement).getAllByLabelText(API_KEY_LABEL)[0];

		await expect(input).toHaveAttribute('type', 'password');
		await expect(input).toHaveAttribute('readonly');
		// The value itself is never put in the input.
		await expect(input).not.toHaveValue(args.value);
	},
};

/**
 * After a successful copy the button shows a green tick in a circle, its tooltip shows
 * `copiedLabel`, and the confirmation is announced. It reverts after two
 * seconds; this story presses the button and holds that first revert, so the
 * state stays on show. Press the button again to see it revert.
 */
export const Copied: Story = {
	args: { isMonospace: true },
	decorators: withRoomForTooltip,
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
 * Keyboard focus on the copy button: the focus ring, and the tooltip that
 * shows the button's name to someone who cannot hover. The input is the tab
 * stop before it.
 */
export const Focused: Story = {
	decorators: withRoomForTooltip,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const button = canvas.getAllByRole('button')[0];

		await userEvent.tab();
		await expect(canvas.getAllByRole('textbox')[0]).toHaveFocus();
		await userEvent.tab();
		await expect(button).toHaveFocus();

		const tooltips = await within(
			canvasElement.ownerDocument.body,
		).findAllByRole(TOOLTIP);
		await expect(tooltips[0]).toHaveTextContent(args.copyLabel);
	},
};

/**
 * When the clipboard refuses the write, the field stays as it was and calls
 * `onCopy(false)`. The message is the caller's to show: here the story raises
 * an `Alert` of its own under the field. On this page the write succeeds, so
 * there is nothing to see unless the browser blocks the clipboard.
 */
export const ReportingAFailedCopy: Story = {
	render: function FailedCopy(args) {
		const [hasFailed, setHasFailed] = useState(false);

		return (
			<Stack space="3">
				<CopyField
					{...args}
					onCopy={(ok) => {
						setHasFailed(!ok);
						args.onCopy?.(ok);
					}}
				/>
				{hasFailed ? (
					<Alert inline intent="danger">
						{FAILED_MESSAGE}
					</Alert>
				) : null}
			</Stack>
		);
	},
	play: withClipboard(writeText, async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		writeText.mockRejectedValueOnce(denied());
		// fireEvent, so the snapshot draws no focus ring and no tooltip.
		fireEvent.click(canvas.getAllByRole('button')[0]);

		await waitFor(() => expect(args.onCopy).toHaveBeenCalledWith(false));
		await expect(canvas.getAllByRole('status')[0]).toBeEmptyDOMElement();

		const messages = await canvas.findAllByText(FAILED_MESSAGE);
		await expect(messages[0]).toBeVisible();
	}),
};

/**
 * Where it is met: a settings panel, among ordinary form controls. The label,
 * the input and its height are those of the editable field above it, and each
 * copy button names what it copies.
 */
export const InASettingsPanel: Story = {
	render: (args) => (
		<Box
			backgroundColor="default"
			borderColor="default"
			borderRadius="md"
			borderStyle="solid"
			borderWidth="1"
			maxWidth="small"
			padding="5"
		>
			<Stack space="5">
				<Stack space="1">
					<Heading as="h2" size="4">
						API access
					</Heading>
					<Text as="p" color="secondary" size="3">
						Use these details to connect your booking system.
					</Text>
				</Stack>
				<Field htmlFor="integration-name" label="Integration name">
					<TextInput
						id="integration-name"
						name="integrationName"
						notch={false}
						placeholder=""
						value="Workshop bookings"
						onChange={() => {}}
					/>
				</Field>
				<CopyField
					{...args}
					copyLabel="Copy account ID"
					isMonospace
					label="Account ID"
					value="acct-204-881-0031"
				/>
				<CopyField
					{...args}
					copyLabel="Copy API key"
					description="Keep it secret. Anyone who has it can make bookings."
					isMasked
					label="API key"
				/>
				<CopyField
					{...args}
					copyLabel="Copy webhook address"
					label="Webhook address"
					value="https://fleet.example.com/hooks/bookings/2026/workshop-bookings"
				/>
			</Stack>
		</Box>
	),
};

/**
 * German copy. In a phone-width column — the narrow Chromatic viewport — the
 * label wraps onto more lines and the value ends in an ellipsis inside the
 * field, which keeps its height.
 */
export const LongCopyInGerman: Story = {
	args: {
		label: 'Öffentlicher Freigabelink für den monatlichen Fuhrparkauslastungsbericht',
		value: 'https://fleet.example.com/de/berichte/2026-11/fuhrparkauslastung?freigabe=8f3b2c1d9e7a4f60',
		copyLabel: 'Freigabelink in die Zwischenablage kopieren',
		copiedLabel: 'In die Zwischenablage kopiert',
	},
};

/**
 * Japanese copy. In a phone-width column the label wraps without spaces to
 * break on, and the value ends in an ellipsis inside the field.
 */
export const LongCopyInJapanese: Story = {
	args: {
		label: '月次車両稼働率レポートを社外の関係者と共有するための公開リンク',
		value: 'https://fleet.example.com/ja/reports/2026-11/utilisation?share=8f3b2c1d9e7a4f60',
		copyLabel: '共有リンクをクリップボードにコピー',
		copiedLabel: 'クリップボードにコピーしました',
	},
};

/**
 * Persian, set right to left. The label starts from the right and the button
 * sits on the left. The value sets its own direction: a web address still
 * reads left to right, with its start in view and the ellipsis at its end.
 */
export const RightToLeft: Story = {
	args: {
		label: 'لینک اشتراک‌گذاری',
		value: 'https://fleet.example.com/reports/2026-11/utilisation?share=8f3b2c1d9e7a4f60',
		copyLabel: 'کپی لینک اشتراک‌گذاری',
		copiedLabel: 'کپی شد',
	},
	parameters: { direction: 'rtl' },
};

/**
 * A regression guard, not a usage example. It records the box of the field,
 * its input and its button at rest, copies, and asserts all three are unchanged
 * while the confirmation is on show and again once the button has reverted.
 */
export const ZeroLayoutShift: Story = {
	...LongCopyInGerman,
	tags: ['!autodocs', 'skip-themes'],
	// Looks the same as `LongCopyInGerman`, and the play function copies and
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

/** A regression guard: a masked field copies its real value, not its dots. */
export const MaskedCopyTest: Story = {
	args: { isMasked: true },
	tags: ['!autodocs', 'skip-themes'],
	// A test, not a look: it looks the same as `Masked`.
	parameters: { chromatic: { disableSnapshot: true } },
	play: withClipboard(writeText, async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const status = canvas.getAllByRole('status')[0];

		fireEvent.click(canvas.getAllByRole('button')[0]);
		await waitFor(() => expect(status).not.toBeEmptyDOMElement());
		await expect(writeText).toHaveBeenLastCalledWith(args.value);

		await waitFor(() => expect(status).toBeEmptyDOMElement(), {
			timeout: REVERT_TIMEOUT,
		});
	}),
};
