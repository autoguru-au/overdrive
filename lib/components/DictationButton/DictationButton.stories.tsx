import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, fireEvent, fn } from 'storybook/test';

import { Box } from '../Box/Box';
import { FlexInline } from '../Flex/FlexInline';

import {
	DictationButton,
	type DictationButtonProps,
	type DictationButtonState,
} from './DictationButton';

const GUIDE = `
The microphone toggle for dictating into a text field. It shows where dictation
is up to and reports a press. It does not listen to anything itself: the caller
owns speech recognition, the microphone permission and the language, and moves
the button through its states.

## States

| \`state\` | Shows | Exposed as |
| --- | --- | --- |
| \`idle\` | microphone | \`aria-pressed="false"\` |
| \`listening\` | stop, filled, with a pulsing ring | \`aria-pressed="true"\` |
| \`processing\` | spinner | \`aria-busy="true"\` |
| \`unavailable\` | crossed-out microphone, dimmed | \`aria-disabled="true"\`, still focusable |

The button is the same fixed square in every state, so nothing beside it moves
when the state changes. Under \`prefers-reduced-motion\` the ring is not shown and
the spinner holds still.

## Naming it

The button has no visible text, and holds no copy of its own. Pass the
translated accessible name for the current state as \`label\`.

\`aria-pressed\` already tells a screen reader whether listening is on, so keep
one name for \`idle\` and \`listening\` (the thing being switched) instead of
flipping it to the next action. For \`processing\` say what is happening, and for
\`unavailable\` say why.

Screen readers do not reliably announce a name that changes while the button has
focus. When dictation ends somewhere the user has to know about, such as becoming
unavailable, also announce it in a live region of your own.

## Unavailable or disabled

Use \`state="unavailable"\` when dictation itself cannot run, such as no browser
support or a refused microphone permission. The button stays in the tab order so
its label can explain why, and it reports no presses.

Use \`isDisabled\` when the field around it is disabled. That is the ordinary
native \`disabled\`: out of the tab order, nothing to explain, and nothing moving.
`;

type StateLabels = Record<DictationButtonState, string>;

interface StoryArgs extends DictationButtonProps {
	/**
	 * Story only: the accessible name for each state, for the stories that move
	 * the button through its states.
	 */
	labels?: StateLabels;
}

const ENGLISH: StateLabels = {
	idle: 'Dictation',
	listening: 'Dictation',
	processing: 'Turning your speech into text',
	unavailable: 'Dictation is unavailable: microphone access is blocked',
};

const GERMAN: StateLabels = {
	idle: 'Spracheingabe für Ihre Nachricht an den Fuhrparkassistenten',
	listening: 'Spracheingabe für Ihre Nachricht an den Fuhrparkassistenten',
	processing: 'Ihre Spracheingabe wird gerade in Text umgewandelt',
	unavailable:
		'Spracheingabe nicht verfügbar: Der Zugriff auf das Mikrofon wurde in den Browsereinstellungen blockiert',
};

const JAPANESE: StateLabels = {
	idle: 'フリートアシスタントへのメッセージを音声で入力',
	listening: 'フリートアシスタントへのメッセージを音声で入力',
	processing: '音声をテキストに変換しています',
	unavailable:
		'音声入力は利用できません。ブラウザーの設定でマイクへのアクセスがブロックされています',
};

/** The order the stateful stories walk through, one press at a time. */
const NEXT_STATE: Record<DictationButtonState, DictationButtonState> = {
	idle: 'listening',
	listening: 'processing',
	processing: 'unavailable',
	unavailable: 'unavailable',
};

const STATES = ['idle', 'listening', 'processing', 'unavailable'] as const;
const AFTER_IDLE = ['listening', 'processing', 'unavailable'] as const;

/**
 * Chromatic takes these stories with reduced motion on, so the result does not
 * depend on how it pauses a looping animation.
 */
const STILL_IN_CHROMATIC = { chromatic: { prefersReducedMotion: 'reduce' } };

/** Behaviour stories: off the docs page, and one theme is enough in Chromatic. */
const TEST_STORY_TAGS = ['!autodocs', 'skip-themes'];

const NAME = 'aria-label';
const PRESSED = 'aria-pressed';
const BUSY = 'aria-busy';
const DISABLED = 'aria-disabled';

/**
 * Stands in for the caller: holds the state and advances it on every press.
 */
const Stateful = ({
	labels,
	label,
	onPress,
	state: initialState,
	...rest
}: StoryArgs) => {
	const [state, setState] = useState(initialState);

	return (
		<DictationButton
			{...rest}
			state={state}
			label={labels?.[state] ?? label}
			onPress={() => {
				onPress();
				setState(NEXT_STATE[state]);
			}}
		/>
	);
};

const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/**
 * The listening ring's animation: the only one that runs on the button's
 * `::after`. The icon cross-fades are left out.
 */
const ringAnimations = (button: Element) =>
	button
		.getAnimations({ subtree: true })
		.filter(
			(animation) =>
				(animation.effect as KeyframeEffect | null)?.pseudoElement ===
				'::after',
		);

/** Freezes the ring close to its final frame, where it is largest. */
const holdRingNearEnd = (button: Element) => {
	const ring = ringAnimations(button);

	for (const animation of ring) {
		const duration = animation.effect?.getComputedTiming().duration;
		if (typeof duration !== 'number') continue;
		animation.pause();
		animation.currentTime = duration * 0.9;
	}

	return ring;
};

const meta = {
	title: 'Components/DictationButton',
	component: DictationButton,
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		state: 'idle',
		label: ENGLISH.idle,
		size: 'medium',
		isDisabled: false,
		onPress: fn(),
	},
	argTypes: {
		state: {
			control: 'select',
			options: STATES,
		},
		size: {
			control: 'inline-radio',
			options: ['small', 'medium', 'large'],
		},
		onPress: { table: { category: 'Events' } },
		labels: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<StoryArgs>;

/** Ready to start. An unpressed toggle. */
export const Standard: Story = {};

/**
 * Capturing speech. The button reads as pressed, the icon becomes stop, and a
 * ring pulses outside the box. The ring is not shown under
 * `prefers-reduced-motion`.
 */
export const Listening: Story = {
	args: { state: 'listening', label: ENGLISH.listening },
	parameters: STILL_IN_CHROMATIC,
};

/**
 * Speech captured and being turned into text. The button is marked busy and
 * still reports a press, which the caller can treat as cancel or ignore.
 */
export const Processing: Story = {
	args: { state: 'processing', label: ENGLISH.processing },
	parameters: STILL_IN_CHROMATIC,
};

/**
 * Dictation cannot run here. The button stays focusable so the label can say
 * why, and it reports no presses.
 */
export const Unavailable: Story = {
	args: { state: 'unavailable', label: ENGLISH.unavailable },
};

/**
 * Natively disabled, as part of a disabled field, in whichever state it was
 * left. Out of the tab order, and nothing moves.
 */
export const Disabled: Story = {
	args: { isDisabled: true, labels: ENGLISH },
	render: ({ labels, label, ...args }) => (
		<FlexInline gap="3" justify="center">
			{STATES.map((state) => (
				<DictationButton
					key={state}
					{...args}
					state={state}
					label={labels?.[state] ?? label}
				/>
			))}
		</FlexInline>
	),
	play: async ({ args, canvas, userEvent, step }) => {
		const buttons = canvas.getAllByRole('button');

		await step('is natively disabled in every state', async () => {
			for (const button of buttons) {
				await expect(button).toBeDisabled();
			}
		});

		await step('reports no presses, real or scripted', async () => {
			for (const button of buttons) {
				await userEvent.click(button);
				await fireEvent.click(button);
				button.click();
			}
			await expect(args.onPress).not.toHaveBeenCalled();
		});

		await step('is out of the tab order', async () => {
			await userEvent.tab();
			for (const button of buttons) {
				await expect(button).not.toHaveFocus();
			}
		});

		await step('neither the ring nor the spinner moves', async () => {
			const moving = buttons
				.flatMap((button) => button.getAnimations({ subtree: true }))
				.filter((animation) => animation instanceof CSSAnimation);
			await expect(moving).toHaveLength(0);
		});
	},
};

/** The three sizes, each a fixed square. */
export const Sizes: Story = {
	render: (args) => (
		<FlexInline gap="3" justify="center">
			{(['small', 'medium', 'large'] as const).map((size) => (
				<DictationButton key={size} {...args} size={size} />
			))}
		</FlexInline>
	),
};

/**
 * Behaviour coverage. Kept off the docs page but left in the sidebar, so you can
 * watch the steps run in the Interactions panel.
 */
export const InteractionTest: Story = {
	tags: TEST_STORY_TAGS,
	args: { labels: ENGLISH },
	render: (args) => <Stateful {...args} />,
	play: async ({ args, canvas, userEvent, step }) => {
		const button = canvas.getAllByRole('button')[0];

		await step('starts idle, as an unpressed toggle', async () => {
			await expect(button).toHaveAccessibleName(ENGLISH.idle);
			await expect(button).toHaveAttribute(PRESSED, 'false');
			await expect(button).not.toHaveAttribute(BUSY);
			await expect(button).not.toHaveAttribute(DISABLED);
		});

		await step(
			'a click starts listening and reads as pressed',
			async () => {
				await userEvent.click(button);
				await expect(args.onPress).toHaveBeenCalledTimes(1);
				await expect(button).toHaveAttribute(PRESSED, 'true');
				await expect(button).toHaveAccessibleName(ENGLISH.listening);
			},
		);

		await step('Enter moves on to processing and keeps focus', async () => {
			button.focus();
			await userEvent.keyboard('{Enter}');
			await expect(args.onPress).toHaveBeenCalledTimes(2);
			await expect(button).toHaveAttribute(BUSY, 'true');
			await expect(button).toHaveAttribute(PRESSED, 'false');
			await expect(button).toHaveAccessibleName(ENGLISH.processing);
			await expect(button).toHaveFocus();
		});

		await step('Space is still reported while processing', async () => {
			await userEvent.keyboard(' ');
			await expect(args.onPress).toHaveBeenCalledTimes(3);
		});

		await step('unavailable explains itself and keeps focus', async () => {
			await expect(button).toHaveAttribute(DISABLED, 'true');
			await expect(button).not.toBeDisabled();
			await expect(button).not.toHaveAttribute(BUSY);
			await expect(button).toHaveAccessibleName(ENGLISH.unavailable);
			await expect(button).toHaveFocus();
		});

		await step('unavailable reports no presses', async () => {
			await userEvent.click(button);
			await userEvent.keyboard('{Enter}');
			await userEvent.keyboard(' ');
			await expect(args.onPress).toHaveBeenCalledTimes(3);
		});

		await step('unavailable stays in the tab order', async () => {
			button.blur();
			await userEvent.tab();
			await expect(button).toHaveFocus();
		});
	},
};

/**
 * Zero layout shift. The button sits flush inside a scroll container, the worst
 * place for the listening ring to spill. Its box must not move or resize across
 * the four states, and the ring must not give the container anything to scroll
 * to.
 */
export const ZeroLayoutShift: Story = {
	tags: TEST_STORY_TAGS,
	args: { labels: ENGLISH },
	render: (args) => (
		<Box display="inline-flex" overflow="auto">
			<Stateful {...args} />
		</Box>
	),
	play: async ({ canvas, userEvent, step }) => {
		const button = canvas.getAllByRole('button')[0];
		const scroller = button.parentElement as HTMLElement;
		const initial = boxOf(button);

		await step('is a square', async () => {
			await expect(initial.width).toBeGreaterThan(0);
			await expect(initial.width).toBe(initial.height);
		});

		for (const state of AFTER_IDLE) {
			await step(`keeps its box when ${state}`, async () => {
				await userEvent.click(button);
				await expect(button).toHaveAttribute('data-state', state);
				await expect(boxOf(button)).toEqual(initial);
			});

			if (state !== 'listening') continue;

			await step(
				'the listening ring adds no scrollable overflow',
				async () => {
					const ring = holdRingNearEnd(button);
					const reducedMotion = globalThis.matchMedia(
						'(prefers-reduced-motion: reduce)',
					).matches;

					// One pulse when motion is allowed; no ring at all when it is not.
					await expect(ring).toHaveLength(reducedMotion ? 0 : 1);
					await expect(scroller.scrollWidth).toBe(
						scroller.clientWidth,
					);
					await expect(scroller.scrollHeight).toBe(
						scroller.clientHeight,
					);
					await expect(boxOf(button)).toEqual(initial);
				},
			);
		}
	},
};

const playLongCopy: Story['play'] = async ({
	args,
	canvas,
	userEvent,
	step,
}) => {
	const labels = args.labels as StateLabels;
	const button = canvas.getAllByRole('button')[0];
	const initial = boxOf(button);

	await step('takes the whole idle name', async () => {
		await expect(button).toHaveAttribute(NAME, labels.idle);
		await expect(initial.width).toBe(initial.height);
	});

	for (const state of AFTER_IDLE) {
		await step(
			`takes the whole ${state} name in the same box`,
			async () => {
				await userEvent.click(button);
				await expect(button).toHaveAttribute(NAME, labels[state]);
				await expect(boxOf(button)).toEqual(initial);
			},
		);
	}
};

/**
 * Long German names. The name is never drawn, so its length cannot wrap,
 * truncate or resize anything: the button is the same square in every state.
 */
export const LongCopyGerman: Story = {
	tags: TEST_STORY_TAGS,
	args: { labels: GERMAN, label: GERMAN.idle },
	render: (args) => <Stateful {...args} />,
	play: playLongCopy,
};

/** The same check with Japanese names. */
export const LongCopyJapanese: Story = {
	tags: TEST_STORY_TAGS,
	args: { labels: JAPANESE, label: JAPANESE.idle },
	render: (args) => <Stateful {...args} />,
	play: playLongCopy,
};
