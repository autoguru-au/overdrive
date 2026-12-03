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
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { COPIED_STATE_DURATION, CopyButton } from './CopyButton';

const GUIDE = `
\`CopyButton\` writes a string to the clipboard and confirms it without moving
anything around it.

- **No built-in text.** \`label\` and \`copiedLabel\` are required and arrive
  translated. Say what is copied — "Copy API key", not a bare "Copy" — so
  several copy buttons on one page can be told apart.
- **Two variants.** \`icon\` is an icon-only button for a place beside a value.
  Its label is its accessible name and shows in a tooltip on hover and
  keyboard focus. \`text\` shows the label beside the icon, for a button that
  stands on its own.
- **One box, two states.** The \`icon\` variant swaps the icon inside a fixed
  square. The \`text\` variant reserves the width of the longer of its two
  labels, so the button is the same size before and after. Keep
  \`copiedLabel\` short, and no longer than \`label\`, so the button at rest
  is no wider than its label needs.
- **A label shows in full.** It never wraps. In a container too narrow for it,
  it ends in an ellipsis and shows in full in a tooltip. Where there is no
  room for a label at all, use the \`icon\` variant.
- **Confirmed three ways.** The icon becomes a green tick in a circle, \`copiedLabel\` shows
  in the tooltip or in place of the label, and the confirmation goes through a
  polite live region that is always mounted. The button reverts after two
  seconds and stays pressable throughout.
- **With or without a border.** An \`icon\` button has no border, so it can sit
  at the end of a row beside the value it copies. Pass \`minimal={false}\`
  where it stands beside a field, as \`CopyField\` does.
- **Failure is yours to surface.** A denied or unavailable clipboard calls
  \`onCopy(false)\`; raise a toast or an alert with your own message. Writing
  needs a secure context (\`https:\` or \`localhost\`).
`;

const INLINE_RADIO = 'inline-radio';
const COPIED_ATTRIBUTE = 'data-copied';
const TOOLTIP = 'tooltip';
const FAILED_MESSAGE =
	'The link could not be copied. Select it and copy it yourself.';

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
	title: 'Components/Copy Button',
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
		minimal: { control: 'boolean' },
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
 * Room around the buttons for a tooltip, which opens over its button where
 * there is space for it.
 */
const withRoomForTooltip: NonNullable<Story['decorators']> = [
	(Story) => (
		<Box paddingTop="9" paddingX="5">
			<Story />
		</Box>
	),
];

/** Story-only: buttons in a row, centred on one another. */
const Row = ({ children }: { children: React.ReactNode }) => (
	<Box alignItems="center" display="flex" flexWrap="wrap" gap="4">
		{children}
	</Box>
);

/**
 * The default `icon` variant, with the required props only: an icon-only
 * button in a fixed square, named by `label` for assistive technology and in
 * its tooltip.
 */
export const Standard: Story = {};

/** Story-only: reference values of the kind a copy button sits beside. */
const DETAILS = [
	{ name: 'Fleet ID', value: 'FLT-204-881' },
	{ name: 'Account number', value: '4410 2298 0031' },
	{ name: 'Booking reference', value: 'BK-2026-11-30-000482' },
	{ name: 'Share link', value: 'fleet.example.com/r/8f3b2c1d' },
];

/**
 * Where it is met most: an `icon` button at the end of each row of a list of
 * reference values. The button has no border, so a column of them does not
 * weigh on the list, and each one says in its name what it copies.
 */
export const BesideAValue: Story = {
	args: { size: 'small' },
	render: (args) => (
		<Box
			backgroundColor="default"
			borderColor="default"
			borderRadius="md"
			borderStyle="solid"
			borderWidth="1"
			maxWidth="small"
		>
			<Stack dividers space="none">
				{DETAILS.map(({ name, value }) => (
					<Box
						key={name}
						alignItems="center"
						display="flex"
						gap="3"
						justifyContent="spaceBetween"
						paddingLeft="5"
						paddingRight="2"
						paddingY="2"
					>
						<Stack space="none">
							<Text color="secondary" size="2">
								{name}
							</Text>
							<Text breakWord color="primary" size="3">
								{value}
							</Text>
						</Stack>
						<CopyButton
							{...args}
							label={`Copy ${name.toLowerCase()}`}
							value={value}
						/>
					</Box>
				))}
			</Stack>
		</Box>
	),
};

/**
 * The `text` variant shows `label` beside the icon, and `copiedLabel` in its
 * place once the copy succeeds.
 */
export const TextVariant: Story = {
	args: { variant: 'text', label: 'Copy link' },
};

/**
 * With and without a border. An `icon` button has none unless `minimal` is
 * `false`; a `text` button has one unless `minimal` is `true`.
 */
export const WithAndWithoutBorder: Story = {
	render: (args) => (
		<Row>
			<CopyButton {...args} />
			<CopyButton {...args} minimal={false} />
			<CopyButton {...args} variant="text" />
			<CopyButton {...args} minimal variant="text" />
		</Row>
	),
};

/** Both variants at both sizes. */
export const Sizes: Story = {
	render: (args) => (
		<Row>
			<CopyButton {...args} size="small" />
			<CopyButton {...args} size="medium" />
			<CopyButton {...args} size="small" variant="text" />
			<CopyButton {...args} size="medium" variant="text" />
		</Row>
	),
};

/**
 * After a successful copy the icon becomes a green tick in a circle, the `icon` variant
 * shows `copiedLabel` in its tooltip, the `text` variant shows it in place of
 * its label, and the confirmation is announced. The button reverts after two
 * seconds; this story presses both buttons and holds that first revert, so
 * the state stays on show. Press a button again to see it revert.
 */
export const Copied: Story = {
	decorators: withRoomForTooltip,
	render: (args) => (
		<Row>
			<CopyButton {...args} />
			<CopyButton {...args} label="Copy link" variant="text" />
		</Row>
	),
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
 * Loads every declared font face. A tooltip is placed once, when it opens, so
 * a face that first loads after that leaves it off centre.
 */
const loadFonts = () => {
	const faces: FontFace[] = [];
	// The repo's DOM types have no iterable FontFaceSet.
	document.fonts.forEach((face) => faces.push(face));
	// Settled, so a face that fails to load can't stop the story.
	return Promise.allSettled(faces.map((face) => face.load()));
};

/**
 * Waits until the tooltip has held its place for two frames in a row, so a
 * snapshot never catches it while it moves.
 */
const tooltipAtRest = async (tooltip: HTMLElement) => {
	const placeOf = () => JSON.stringify(tooltip.getBoundingClientRect());
	await new Promise(requestAnimationFrame);
	let current = placeOf();
	let previous: string;
	let frames = 0;
	do {
		if (frames > 120) throw new Error('The tooltip did not come to rest');
		await new Promise(requestAnimationFrame);
		frames += 1;
		previous = current;
		current = placeOf();
	} while (current !== previous);
};

/**
 * Keyboard focus on the `icon` variant: the focus ring, and the tooltip that
 * shows the button's name to someone who cannot hover.
 */
export const Focused: Story = {
	decorators: withRoomForTooltip,
	play: async ({ args, canvasElement }) => {
		const button = within(canvasElement).getAllByRole('button')[0];

		// Load every face first, so the tooltip is placed with its final font.
		await loadFonts();
		await userEvent.tab();
		await expect(button).toHaveFocus();

		const tooltips = await within(
			canvasElement.ownerDocument.body,
		).findAllByRole(TOOLTIP);
		await expect(tooltips[0]).toHaveTextContent(args.label);
		await tooltipAtRest(tooltips[0]);
	},
};

/**
 * A label too long for its container ends in an ellipsis, and shows in full in
 * a tooltip on hover and keyboard focus. Here the button is held to a narrow
 * column and focused.
 */
export const TruncatedLabel: Story = {
	args: {
		variant: 'text',
		label: 'Copy the public share link for this report',
	},
	decorators: [
		(Story) => (
			<Box paddingTop="9">
				{/* Story-only: a column too narrow for the label. */}
				<div style={{ maxInlineSize: '15rem' }}>
					<Story />
				</div>
			</Box>
		),
	],
	play: async ({ args, canvasElement }) => {
		const button = within(canvasElement).getAllByRole('button')[0];

		// Load every face first, so the tooltip is placed with its final font.
		await loadFonts();
		await userEvent.tab();
		await expect(button).toHaveFocus();

		const tooltips = await within(
			canvasElement.ownerDocument.body,
		).findAllByRole(TOOLTIP);
		await expect(tooltips[0]).toHaveTextContent(args.label);
		await tooltipAtRest(tooltips[0]);
	},
};

/**
 * When the clipboard refuses the write, the button stays as it was and calls
 * `onCopy(false)`. The message is the caller's to show: here the story raises
 * an `Alert` of its own. On this page the write succeeds, so there is nothing
 * to see unless the browser blocks the clipboard.
 */
export const ReportingAFailedCopy: Story = {
	args: { variant: 'text', label: 'Copy link' },
	render: function FailedCopy(args) {
		const [hasFailed, setHasFailed] = useState(false);

		return (
			<Box maxWidth="small">
				<Stack space="3">
					<CopyButton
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
			</Box>
		);
	},
	play: withClipboard(rejectedWriteText, async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const button = canvas.getAllByRole('button')[0];

		// fireEvent, so the snapshot draws no focus ring.
		fireEvent.click(button);

		await waitFor(() => expect(args.onCopy).toHaveBeenCalledWith(false));
		await expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
		await expect(canvas.getAllByRole('status')[0]).toBeEmptyDOMElement();

		const messages = await canvas.findAllByText(FAILED_MESSAGE);
		await expect(messages[0]).toBeVisible();
	}),
};

/**
 * German labels, which run long. The label never wraps; in a column too
 * narrow for it — the narrow Chromatic viewport — the button narrows to fit
 * and the label ends in an ellipsis. The confirmation is short, so it shows
 * in full wherever the label has room for a few words.
 */
export const LongCopyInGerman: Story = {
	args: {
		variant: 'text',
		label: 'In die Zwischenablage kopieren',
		copiedLabel: 'Kopiert',
	},
};

/** Japanese labels: the two are of a length, so the button fits both. */
export const LongCopyInJapanese: Story = {
	args: {
		variant: 'text',
		label: '共有リンクをコピー',
		copiedLabel: 'コピーしました',
	},
};

/**
 * Persian, set right to left. The icon leads from the right and the label
 * follows it.
 */
export const RightToLeft: Story = {
	args: { label: 'کپی لینک', copiedLabel: 'کپی شد' },
	render: (args) => (
		<div dir="rtl">
			<Row>
				<CopyButton {...args} />
				<CopyButton {...args} variant="text" />
			</Row>
		</div>
	),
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
		<Row>
			<CopyButton {...args} variant="icon" />
			<CopyButton {...args} variant="text" />
			<CopyButton {...args} size="small" variant="text" />
		</Row>
	),
	decorators: withRoomForTooltip,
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
			// The two states cross-fade, so the swap takes a moment.
			await waitFor(() => expect(copiedLabel).toBeVisible());
			await waitFor(() => expect(idleLabel).not.toBeVisible());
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
			await waitFor(() => expect(idleLabel).toBeVisible());
			await waitFor(() => expect(copiedLabel).not.toBeVisible());
		});
	}),
};
