import { MicrophoneIcon, PaperPlaneRightIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, fn, within, userEvent } from 'storybook/test';

import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';

import { SearchBar, type SearchBarProps } from './SearchBar';

const meta: Meta<typeof SearchBar> = {
	title: 'Forms & Input Fields/Search Bar',
	component: SearchBar,
	args: {
		placeholder: 'Search for tasks',
		onChange: fn(),
		lang: {
			label: 'Search for tasks',
			clear: 'clear search',
		},
		maxLength: 25,
		isDisabled: false,
		testId: 'demo-search-bar',
	},
	tags: ['beta'],
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

const testPhrase = 'Test search phrase';

export const TaskSearch: Story = {
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];

		await step('Initial state', async () => {
			await expect(field).toHaveAccessibleName(
				args.placeholder ?? args.label,
			);
		});

		field.focus(); // react-aria seems to need this event to register interactions
		await step('Enter text into the search field', async () => {
			await userEvent.type(field, testPhrase);
			await expect(args.onChange).toBeCalledWith(testPhrase);
			await expect(field).toHaveValue(testPhrase);
			await expect(field).toHaveFocus();
		});

		await step('Clearing the search field', async () => {
			await expect(canvas.getAllByRole('button')[0]).toBeVisible();
			await userEvent.keyboard('{Esc}');
			await expect(field).toHaveValue('');
		});
		field.blur();
	},
};

/**
 * Sample copy for the end slot stories. The bar owns none of it: the
 * placeholder and the clear label arrive through `placeholder` and `lang`,
 * and each control in the slot carries its own accessible name.
 */
const COPY = {
	clear: 'Clear your question',
	dictate: 'Dictate your question',
	placeholder: 'Ask about your fleet',
	send: 'Send your question',
} as const;

const onDictate = fn();
const onSend = fn();

interface EndControlsProps {
	/** Accessible name of the dictation button; leave out to draw no button */
	dictateLabel?: string;
	/** Accessible name of the send button; leave out to draw no button */
	sendLabel?: string;
	/** Disables both buttons, as the caller must when the bar is disabled */
	disabled?: boolean;
}

/**
 * What a caller passes as `endSlot`: ordinary Overdrive buttons, each named
 * by the caller. Two default-size buttons fill the room the slot reserves.
 */
const EndControls = ({
	dictateLabel,
	sendLabel,
	disabled = false,
}: EndControlsProps) => (
	<>
		{dictateLabel && (
			<Button
				aria-label={dictateLabel}
				disabled={disabled}
				minimal
				onClick={onDictate}
				rounded
			>
				<Icon icon={MicrophoneIcon} />
			</Button>
		)}
		{sendLabel && (
			<Button
				aria-label={sendLabel}
				disabled={disabled}
				onClick={onSend}
				rounded
				variant="primary"
			>
				<Icon icon={PaperPlaneRightIcon} />
			</Button>
		)}
	</>
);

const endSlotArgs = {
	lang: { label: COPY.placeholder, clear: COPY.clear },
	maxLength: undefined,
	placeholder: COPY.placeholder,
} satisfies Partial<SearchBarProps>;

/**
 * `endSlot` puts the caller's controls at the end of the bar, after the input
 * and its clear button: here a dictation button and a send button. They come
 * after the input in the tab order, and a press on one stays with it rather
 * than moving focus to the input.
 */
export const WithEndSlot: Story = {
	args: {
		...endSlotArgs,
		endSlot: (
			<EndControls dictateLabel={COPY.dictate} sendLabel={COPY.send} />
		),
	},
};

/**
 * The slot keeps room for two controls. With one, the room for the other
 * stays, so the input is exactly as wide as in `WithEndSlot`.
 */
export const EndSlotWithOneControl: Story = {
	args: {
		...endSlotArgs,
		endSlot: <EndControls sendLabel={COPY.send} />,
	},
};

/**
 * Pass `null` to hold the slot's room while there is nothing to show yet, for
 * example until the page knows whether the browser can dictate. The controls
 * can then arrive without the input changing width. Leaving the prop out
 * instead gives a bar with no slot at all, as in `TaskSearch`.
 */
export const EndSlotReserved: Story = {
	args: {
		...endSlotArgs,
		endSlot: null,
	},
};

/**
 * `isDisabled` disables the input only. The caller disables the controls it
 * passes in, which lets a control such as "stop" stay live when it has to.
 */
export const EndSlotDisabled: Story = {
	args: {
		...endSlotArgs,
		endSlot: (
			<EndControls
				dictateLabel={COPY.dictate}
				disabled
				sendLabel={COPY.send}
			/>
		),
		isDisabled: true,
	},
};

const COPY_DE = {
	clear: 'Suchanfrage zurücksetzen',
	dictate: 'Frage per Spracheingabe diktieren',
	placeholder:
		'Fahrzeuge, Rechnungen, Werkstatttermine und Fahrerinnen und Fahrer durchsuchen',
	send: 'Frage zur Fuhrparkverwaltung absenden',
} as const;

const COPY_JA = {
	clear: '検索キーワードをクリアする',
	dictate: '音声入力で質問を入力する',
	placeholder:
		'車両、請求書、整備の予約、ドライバーの情報をまとめて検索できます',
	send: '車両管理についての質問を送信する',
} as const;

/**
 * German and Japanese copy, all of it passed in through args. A placeholder
 * longer than the input is clipped inside the input: it does not wrap, grow
 * the bar or push the slot. The long accessible names of the controls take
 * no room. The play function checks the bar at the width the story is drawn
 * at, which under Chromatic includes 320 px.
 */
const holdsItsShape: Story['play'] = async ({ args, canvasElement }) => {
	const canvas = within(canvasElement);
	const field = canvas.getAllByRole('searchbox', {
		name: args.placeholder,
	})[0];
	const { bar, slot } = partsOf(field);
	const { borderBlockEndWidth, borderBlockStartWidth } =
		getComputedStyle(bar);

	// one line tall: the bar is its fixed-height input and its borders, so
	// nothing wrapped and nothing in the slot grew it
	await expect(boxOf(bar).height).toBe(
		boxOf(field).height +
			Number.parseFloat(borderBlockStartWidth) +
			Number.parseFloat(borderBlockEndWidth),
	);
	// and nothing spills out of it
	await expect(bar.scrollWidth).toBeLessThanOrEqual(bar.clientWidth);
	await expect(boxOf(slot).x + boxOf(slot).width).toBeLessThan(
		boxOf(bar).x + boxOf(bar).width,
	);
	await expect(boxOf(field).width).toBeGreaterThan(0);
	for (const control of within(slot).getAllByRole('button')) {
		await expect(control).toBeVisible();
	}
};

const longCopyArgs = (copy: typeof COPY_DE | typeof COPY_JA) =>
	({
		...endSlotArgs,
		endSlot: (
			<EndControls dictateLabel={copy.dictate} sendLabel={copy.send} />
		),
		lang: { label: copy.placeholder, clear: copy.clear },
		placeholder: copy.placeholder,
	}) satisfies Partial<SearchBarProps>;

/** Runs under `yarn test:a11y`, which skips `beta` stories. */
const LONG_COPY_TAGS = ['!beta'];

export const EndSlotLongCopyGerman: Story = {
	args: longCopyArgs(COPY_DE),
	play: holdsItsShape,
	tags: LONG_COPY_TAGS,
};

export const EndSlotLongCopyJapanese: Story = {
	args: longCopyArgs(COPY_JA),
	play: holdsItsShape,
	tags: LONG_COPY_TAGS,
};

/**
 * Stories below are regression guards rather than usage examples. They drop
 * the component's `beta` tag so that `yarn test:a11y` runs them (it skips
 * `beta` stories), stay out of the docs page, and render once rather than
 * once per theme.
 */
const TEST_ONLY_TAGS = ['!beta', '!autodocs', 'skip-themes'];

type Rect = Pick<DOMRect, 'x' | 'y' | 'width' | 'height'>;

const boxOf = (element: Element): Rect => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/** The bar, its field (input and clear button) and its end slot. */
const partsOf = (field: HTMLElement) => {
	const fieldWrapper = field.parentElement as HTMLElement;
	const bar = fieldWrapper.parentElement as HTMLElement;
	const slot = bar.lastElementChild as HTMLElement;

	return { bar, fieldWrapper, slot };
};

export const EndSlotInteractionTest: Story = {
	args: {
		...endSlotArgs,
		endSlot: <EndControls sendLabel={COPY.send} />,
		onSubmit: fn(),
	},
	tags: TEST_ONLY_TAGS,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];
		const send = canvas.getAllByRole('button', { name: COPY.send })[0];
		const { bar, slot } = partsOf(field);

		onSend.mockClear();
		(args.onChange as ReturnType<typeof fn>).mockClear();

		await step('The slot sits at the end of the bar', async () => {
			await expect(slot).toContainElement(send);
			await expect(slot).not.toContainElement(field);
			await expect(boxOf(slot).x).toBeGreaterThanOrEqual(
				boxOf(field).x + boxOf(field).width,
			);
		});

		await step('Tab moves from the input to the control', async () => {
			field.focus();
			await userEvent.tab();
			await expect(send).toHaveFocus();
			await expect(getComputedStyle(send).outlineStyle).toBe('solid');
			await userEvent.tab({ shift: true });
			await expect(field).toHaveFocus();
		});

		await step("Only the bar shows the input's focus ring", async () => {
			await expect(bar).toHaveAttribute('data-focus-visible');
			await expect(getComputedStyle(send).outlineStyle).toBe('none');
		});

		await step(
			'A press on the control stays with the control',
			async () => {
				await userEvent.click(send);
				await expect(onSend).toHaveBeenCalledTimes(1);
				await expect(send).toHaveFocus();
				await expect(field).not.toHaveFocus();
			},
		);

		await step('The keyboard works the control too', async () => {
			await userEvent.keyboard('{Enter}');
			await expect(onSend).toHaveBeenCalledTimes(2);
			await expect(send).toHaveFocus();
		});

		await step(
			'A press on the empty part of the slot leaves focus on the control',
			async () => {
				// this is also where a second press on a Button lands while its
				// double-click guard has turned off its pointer events
				await userEvent.click(slot);
				await expect(send).toHaveFocus();
				await expect(field).not.toHaveFocus();
			},
		);

		await step(
			'A press on the empty part of the slot leaves the input focused',
			async () => {
				field.focus();
				await userEvent.click(slot);
				await expect(field).toHaveFocus();
			},
		);

		await step('The rest of the bar focuses the input', async () => {
			send.focus();
			await userEvent.click(bar);
			await expect(field).toHaveFocus();
		});

		await step('Typing and Enter still reach the search', async () => {
			await userEvent.type(field, testPhrase);
			await expect(args.onChange).toBeCalledWith(testPhrase);
			await userEvent.keyboard('{Enter}');
			await expect(args.onSubmit).toBeCalledWith(testPhrase);
			await expect(onSend).toHaveBeenCalledTimes(2);
			await userEvent.keyboard('{Esc}');
			await expect(field).toHaveValue('');
		});
		field.blur();
	},
};

interface SlotState {
	label: string;
	props: Pick<SearchBarProps, 'endSlot' | 'isDisabled'>;
}

const LAYOUT_STATES: SlotState[] = [
	{ label: 'slot reserved and empty', props: { endSlot: null } },
	{
		label: 'one control',
		props: { endSlot: <EndControls sendLabel={COPY.send} /> },
	},
	{
		label: 'two controls',
		props: {
			endSlot: (
				<EndControls
					dictateLabel={COPY.dictate}
					sendLabel={COPY.send}
				/>
			),
		},
	},
	{
		label: 'two controls, bar disabled',
		props: {
			endSlot: (
				<EndControls
					dictateLabel={COPY.dictate}
					disabled
					sendLabel={COPY.send}
				/>
			),
			isDisabled: true,
		},
	},
	{ label: 'slot empty again', props: { endSlot: false } },
];

const NEXT_STATE_LABEL = 'Next state';

/** Draws one bar and a button that steps its end slot through `states`. */
const StateStepper = ({
	args,
	states,
}: {
	args: SearchBarProps;
	states: SlotState[];
}) => {
	const [index, setIndex] = useState(0);
	const { label, props } = states[index];

	return (
		<Stack space="4">
			<SearchBar {...args} {...props} />
			<Button
				onClick={() =>
					setIndex((current) => (current + 1) % states.length)
				}
				size="small"
				withDoubleClicks
			>
				{NEXT_STATE_LABEL}
			</Button>
			<p>{label}</p>
		</Stack>
	);
};

/**
 * The play function records the box of the bar, of the field, of the input
 * and of the slot, then fills, empties and disables the slot and asserts
 * that none of the four has moved or resized. It then types into the input
 * and asserts the bar, the field and the slot still hold; the input itself is
 * left out of that last check because it has always shared the field with the
 * clear button, which appears once there is a value.
 *
 * It runs under `yarn test:a11y` (`--project=storybook`, real Chromium).
 * jsdom has neither layout nor stylesheets, so no unit test can reach this.
 */
export const EndSlotZeroLayoutShift: Story = {
	args: { ...endSlotArgs },
	tags: TEST_ONLY_TAGS,
	render: (args) => <StateStepper args={args} states={LAYOUT_STATES} />,
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];
		const { bar, fieldWrapper } = partsOf(field);
		const boxes = () => {
			const { slot } = partsOf(field);

			return [bar, fieldWrapper, slot, field].map((part) => boxOf(part));
		};

		const initial = boxes();

		await step('starts with the slot in place and empty', async () => {
			await expect(partsOf(field).slot).toBeEmptyDOMElement();
			await expect(initial[2].width).toBeGreaterThan(0);
		});

		for (const { label } of LAYOUT_STATES.slice(1)) {
			await step(`holds its box: ${label}`, async () => {
				await userEvent.click(next);
				await expect(canvas.getAllByText(label)[0]).toBeVisible();

				await expect(boxes()).toEqual(initial);
			});
		}

		await step('holds its box while the input has a value', async () => {
			await userEvent.type(field, testPhrase);
			await expect(field).toHaveValue(testPhrase);

			await expect(boxes().slice(0, 3)).toEqual(initial.slice(0, 3));
		});

		await userEvent.keyboard('{Esc}');
		field.blur();
	},
};
