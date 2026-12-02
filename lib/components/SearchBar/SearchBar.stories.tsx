import { MicrophoneIcon, PaperPlaneRightIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, fn, waitFor, within, userEvent } from 'storybook/test';

import { useResponsiveValue } from '../../hooks/useResponsiveValue/useResponsiveValue';
import { Button, type ButtonProps } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { EAlignment } from '../Positioner/alignment';
import { Stack } from '../Stack/Stack';
import { Tooltip } from '../Tooltip/Tooltip';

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
	placeholder: 'Ask anything',
	question: 'Vehicles due for a service this month',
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
	/** Disables the send button alone, for a bar with nothing to send yet */
	sendDisabled?: boolean;
	/** Size of both buttons; by default small on a phone, medium from a tablet up */
	size?: ControlSize;
}

type ControlSize = NonNullable<ButtonProps['size']>;

/**
 * Compact controls on a phone, where every bar is a narrow one. It goes by
 * the screen, not the bar: a caller that puts the bar in a narrow column on
 * a wider screen passes `size="small"` itself, as `EndSlotInNarrowBar` does.
 */
const RESPONSIVE_CONTROL_SIZE: ControlSize[] = ['small', 'medium'];

/**
 * What a caller passes as `endSlot`: ordinary Overdrive buttons, each named
 * by the caller. Two medium buttons fill the room the slot reserves. In a
 * narrow bar the caller passes small ones, which leave the placeholder room
 * to be read. A button that shows only an icon carries its name as a tooltip
 * as well.
 *
 * With nothing to send, the send button is a disabled secondary button: a
 * disabled primary `Button` fades its fill to a pale tint behind a white
 * icon, which reads as broken rather than "not yet". It turns primary once
 * there is something to send, at the same size, so nothing moves.
 */
const EndControls = ({
	dictateLabel,
	sendLabel,
	disabled = false,
	sendDisabled = disabled,
	size,
}: EndControlsProps) => {
	const responsiveSize = useResponsiveValue<ControlSize>(
		RESPONSIVE_CONTROL_SIZE,
	);
	const controlSize = size ?? responsiveSize ?? 'medium';

	return (
		<>
			{dictateLabel && (
				<Tooltip alignment={EAlignment.TOP} label={dictateLabel}>
					<Button
						aria-label={dictateLabel}
						disabled={disabled}
						minimal
						onClick={onDictate}
						rounded
						size={controlSize}
					>
						<Icon icon={MicrophoneIcon} />
					</Button>
				</Tooltip>
			)}
			{sendLabel && (
				<Tooltip alignment={EAlignment.TOP} label={sendLabel}>
					<Button
						aria-label={sendLabel}
						disabled={sendDisabled}
						onClick={onSend}
						rounded
						size={controlSize}
						variant={sendDisabled ? 'secondary' : 'primary'}
					>
						<Icon icon={PaperPlaneRightIcon} />
					</Button>
				</Tooltip>
			)}
		</>
	);
};

interface AskBarProps extends Pick<EndControlsProps, 'dictateLabel' | 'size'> {
	/** The story's args, passed on to the bar */
	args: SearchBarProps;
	/** Accessible name of the send button */
	sendLabel: string;
}

/**
 * How a caller wires the slot to the input: the bar reports each change, and
 * the send button is live only while there is something to send.
 */
const AskBar = ({ args, dictateLabel, sendLabel, size }: AskBarProps) => {
	const [question, setQuestion] = useState(args.defaultValue ?? '');

	return (
		<SearchBar
			{...args}
			endSlot={
				<EndControls
					dictateLabel={dictateLabel}
					sendDisabled={question === ''}
					sendLabel={sendLabel}
					size={size}
				/>
			}
			onChange={(next) => {
				setQuestion(next);
				args.onChange?.(next);
			}}
		/>
	);
};

/** The width from which a bar with a slot holds room for two controls. */
const ROOMY_BAR_WIDTH = 480;

/** A width well under that, for a bar in a side panel or a narrow column. */
const NARROW_BAR_WIDTH = 320;

/**
 * Stories whose play functions check layout, which jsdom cannot reach, drop
 * the component's `beta` tag so that `bun run test:a11y` runs them; it
 * skips `beta` stories.
 */
const PLAY_TAGS = ['!beta'];

const endSlotArgs = {
	lang: { label: COPY.placeholder, clear: COPY.clear },
	maxLength: undefined,
	placeholder: COPY.placeholder,
} satisfies Partial<SearchBarProps>;

/**
 * `endSlot` puts the caller's controls at the end of the bar, after the input
 * and its clear button: here a dictation button and a send button. They come
 * after the input in the tab order, and a press on one stays with it rather
 * than moving focus to the input. The send button is the caller's, so it is
 * the caller that keeps it disabled until there is a question to send.
 *
 * A bar narrower than 480px gives the slot only the room its controls take
 * and sets its text and its search icon smaller. On a phone the caller passes
 * small buttons, so there the whole placeholder can still be read.
 */
export const WithEndSlot: Story = {
	tags: PLAY_TAGS,
	args: { ...endSlotArgs },
	render: (args) => (
		<AskBar args={args} dictateLabel={COPY.dictate} sendLabel={COPY.send} />
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];
		const send = canvas.getAllByRole('button', { name: COPY.send })[0];
		const { bar, slot } = partsOf(field);
		const isRoomy = boxOf(bar).width >= ROOMY_BAR_WIDTH;

		await step('has nothing to send while it is empty', async () => {
			await expect(send).toBeDisabled();
		});

		await step(
			isRoomy
				? 'sets oversized type in a roomy bar'
				: 'sets smaller type in a narrow bar',
			async () => {
				const fontSize = Number.parseFloat(
					getComputedStyle(field).fontSize,
				);
				const slotFontSize = Number.parseFloat(
					getComputedStyle(slot).fontSize,
				);

				// the slot carries the page's body size: the narrow bar's type
				// stays above it, the roomy bar's is the oversized type
				await expect(fontSize).toBeGreaterThan(slotFontSize);
				await (isRoomy
					? expect(fontSize).toBeGreaterThanOrEqual(30)
					: expect(fontSize).toBeLessThan(30));
			},
		);
	},
};

/**
 * A question beside both controls. The send button is live now that there is
 * something to send. A value longer than the input ends in an ellipsis, as a
 * long placeholder does, and the whole question is still in the field.
 */
export const EndSlotWithValue: Story = {
	...WithEndSlot,
	tags: PLAY_TAGS,
	args: {
		...endSlotArgs,
		defaultValue: COPY.question,
	},
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];

		await step('holds the whole question', async () => {
			await expect(field).toHaveValue(COPY.question);
		});

		await step('can send it', async () => {
			await expect(
				canvas.getAllByRole('button', { name: COPY.send })[0],
			).toBeEnabled();
		});

		await step(
			'ends text longer than the input in an ellipsis',
			async () => {
				await expect(getComputedStyle(field).textOverflow).toBe(
					'ellipsis',
				);
			},
		);
	},
};

/**
 * The fullest the bar gets: a question being edited, with the clear button,
 * the dictation button and the send button all showing. While the input has
 * focus the browser drops the ellipsis, so the question can be read and
 * edited from end to end.
 */
export const EndSlotWithValueFocused: Story = {
	...EndSlotWithValue,
	tags: PLAY_TAGS,
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];

		await step('shows the clear button beside both controls', async () => {
			field.focus();

			// the clear button is the one button the field itself holds
			const clearOf = () =>
				within(partsOf(field).fieldWrapper).getAllByRole('button')[0];
			const dictate = canvas.getAllByRole('button', {
				name: COPY.dictate,
			})[0];

			await waitFor(() => expect(clearOf()).toBeVisible());

			const clear = clearOf();

			await expect(
				boxOf(clear).x + boxOf(clear).width,
			).toBeLessThanOrEqual(boxOf(dictate).x);
		});
	},
};

/**
 * A bar answers to its own width, not to the screen's. In a side panel or a
 * narrow column it is the narrow bar on any screen: the slot is as wide as
 * its two controls, and the type and the search icon are the smaller ones.
 * Two controls leave such a bar room for about ten letters of a question, so
 * a caller short of room can pass one control at a time.
 */
export const EndSlotInNarrowBar: Story = {
	tags: PLAY_TAGS,
	args: { ...endSlotArgs },
	render: (args) => (
		<div style={{ maxWidth: NARROW_BAR_WIDTH, width: '100%' }}>
			<Stack space="4">
				<AskBar
					args={args}
					dictateLabel={COPY.dictate}
					sendLabel={COPY.send}
					size="small"
				/>
				<AskBar
					args={{ ...args, defaultValue: COPY.question }}
					dictateLabel={COPY.dictate}
					sendLabel={COPY.send}
					size="small"
				/>
			</Stack>
		</div>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('sets smaller type on any screen', async () => {
			for (const field of canvas.getAllByRole('searchbox')) {
				await expect(
					boxOf(partsOf(field).bar).width,
				).toBeLessThanOrEqual(NARROW_BAR_WIDTH);
				await expect(
					Number.parseFloat(getComputedStyle(field).fontSize),
				).toBeLessThan(30);
			}
		});

		await step('reads the short placeholder in full', async () => {
			await document.fonts.ready;
			const empty = canvas
				.getAllByRole('searchbox')
				.find((field) => (field as HTMLInputElement).value === '');

			await expect(empty).toBeDefined();
			await expect(placeholderFits(empty as HTMLInputElement)).toBe(true);
		});
	},
};

/**
 * In a bar at least 480px wide the slot keeps room for two controls. With
 * one, the room for the other stays, so the input is exactly as wide as in
 * `WithEndSlot`. A narrower bar gives that room back to the input.
 */
export const EndSlotWithOneControl: Story = {
	args: { ...endSlotArgs },
	render: (args) => <AskBar args={args} sendLabel={COPY.send} />,
};

/**
 * Pass `null` to hold the slot's room while there is nothing to show yet, for
 * example until the page knows whether the browser can dictate. In a bar at
 * least 480px wide the controls can then arrive without the input changing
 * width. Until then the room is part of the bar: a press there focuses the
 * input. Leaving the prop out instead gives a bar with no slot at all, as in
 * `TaskSearch`.
 */
export const EndSlotReserved: Story = {
	tags: PLAY_TAGS,
	args: {
		...endSlotArgs,
		endSlot: null,
	},
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];
		const { slot } = partsOf(field);

		await step('a press on the empty slot focuses the input', async () => {
			const { x, y, width, height } = boxOf(slot);
			const pressed = document.elementFromPoint(
				x + width / 2,
				y + height / 2,
			) as HTMLElement;

			await expect(pressed).not.toBe(slot);
			await userEvent.click(pressed);
			await expect(field).toHaveFocus();
		});
		field.blur();
	},
};

/**
 * `isDisabled` disables the input only. The caller disables the controls it
 * passes in, which lets a control such as "stop" stay live when it has to.
 * The disabled bar takes an inactive fill, and its edge, search icon and
 * placeholder take Overdrive's disabled colours, so it reads as disabled and
 * can still be read.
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
 * Checks the bar at the width the story is drawn at, which under Chromatic
 * includes 320 px.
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
		lang: { label: copy.placeholder, clear: copy.clear },
		placeholder: copy.placeholder,
	}) satisfies Partial<SearchBarProps>;

/** Runs under `bun run test:a11y`, which skips `beta` stories. */
const LONG_COPY_TAGS = ['!beta'];

/**
 * A stress test, not a pattern to copy: German copy far longer than the bar,
 * all of it passed in through args. The placeholder ends in an ellipsis
 * inside the input: it does not wrap, grow the bar or push the slot. The long
 * accessible names of the controls take no room. Keep a real placeholder
 * short.
 */
export const EndSlotLongCopyGerman: Story = {
	args: longCopyArgs(COPY_DE),
	render: (args) => (
		<AskBar
			args={args}
			dictateLabel={COPY_DE.dictate}
			sendLabel={COPY_DE.send}
		/>
	),
	play: holdsItsShape,
	tags: LONG_COPY_TAGS,
};

/**
 * The same stress test in Japanese, where no space offers a place to break.
 * The placeholder still ends in an ellipsis on one line, with at least five
 * characters showing beside two controls on a 320 px screen.
 */
export const EndSlotLongCopyJapanese: Story = {
	args: longCopyArgs(COPY_JA),
	render: (args) => (
		<AskBar
			args={args}
			dictateLabel={COPY_JA.dictate}
			sendLabel={COPY_JA.send}
		/>
	),
	play: holdsItsShape,
	tags: LONG_COPY_TAGS,
};

/**
 * Stories below are regression guards rather than usage examples. They drop
 * the component's `beta` tag so that `bun run test:a11y` runs them (it skips
 * `beta` stories), stay out of the docs page, and render once rather than
 * once per theme.
 */
const TEST_ONLY_TAGS = ['!beta', '!autodocs', 'skip-themes'];

type Rect = Pick<DOMRect, 'x' | 'y' | 'width' | 'height'>;

const boxOf = (element: Element): Rect => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/**
 * Whether an input's placeholder fits on its one line, unclipped. A
 * placeholder does not reach `scrollWidth`, so this measures it in the
 * input's own font against the room inside the input's padding.
 */
const placeholderFits = (input: HTMLInputElement) => {
	const style = getComputedStyle(input);
	const context = document.createElement('canvas').getContext('2d');
	if (!context) return false;
	context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
	const room =
		input.clientWidth -
		Number.parseFloat(style.paddingInlineStart) -
		Number.parseFloat(style.paddingInlineEnd);

	return context.measureText(input.placeholder).width <= room;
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

/**
 * The send button turns from a disabled secondary button into a live primary
 * one as soon as there is a question, and keeps its box while it does.
 */
export const EndSlotSendGoesLiveTest: Story = {
	args: { ...endSlotArgs },
	tags: TEST_ONLY_TAGS,
	render: (args) => (
		<AskBar args={args} dictateLabel={COPY.dictate} sendLabel={COPY.send} />
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const field = canvas.getAllByRole('searchbox')[0];
		const sendOf = () =>
			canvas.getAllByRole('button', { name: COPY.send })[0];
		const { slot } = partsOf(field);
		const before = [boxOf(slot), boxOf(sendOf())];

		await step('has nothing to send while it is empty', async () => {
			await expect(sendOf()).toBeDisabled();
		});

		await step(
			'goes live in the same box once there is a question',
			async () => {
				await userEvent.type(field, testPhrase);
				await expect(sendOf()).toBeEnabled();
				await expect([boxOf(slot), boxOf(sendOf())]).toEqual(before);
			},
		);

		await userEvent.keyboard('{Esc}');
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
 * that none of the four has moved or resized. That is the promise of a bar
 * at least 480px wide; in a narrower one the slot follows its content, so
 * there the check is that the bar itself holds. It then types into the input
 * and asserts the bar, the field and the slot still hold; the input itself is
 * left out of that last check because it has always shared the field with the
 * clear button, which appears once there is a value.
 *
 * It runs under `bun run test:a11y` (`--project=storybook`, real Chromium).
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

		// a narrow bar holds no room back, so there only the bar keeps its box
		const held = boxOf(bar).width >= ROOMY_BAR_WIDTH ? 4 : 1;
		const initial = boxes();

		await step('starts with the slot in place and empty', async () => {
			await expect(partsOf(field).slot).toBeEmptyDOMElement();
			if (held === 4) await expect(initial[2].width).toBeGreaterThan(0);
		});

		for (const { label } of LAYOUT_STATES.slice(1)) {
			await step(`holds its box: ${label}`, async () => {
				await userEvent.click(next);
				await expect(canvas.getAllByText(label)[0]).toBeVisible();

				await expect(boxes().slice(0, held)).toEqual(
					initial.slice(0, held),
				);
			});
		}

		await step('holds its box while the input has a value', async () => {
			await userEvent.type(field, testPhrase);
			await expect(field).toHaveValue(testPhrase);

			await expect(boxes().slice(0, Math.min(held, 3))).toEqual(
				initial.slice(0, Math.min(held, 3)),
			);
		});

		await userEvent.keyboard('{Esc}');
		field.blur();
	},
};
