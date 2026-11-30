import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useId, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../Button/Button';
import { FlexStack } from '../Flex/FlexStack';
import { Text } from '../Text/Text';

import { ProgressBar } from './ProgressBar';

export default {
	title: 'Primitives/Indicators/Progress Bar',
	component: ProgressBar,
} satisfies Meta<typeof ProgressBar>;

type Story = StoryObj<typeof ProgressBar>;

const UPLOAD_LABEL = 'Upload progress';
const PROGRESSBAR = 'progressbar';

/** A visible label above the bar, wired to the bar through `aria-labelledby`. */
const LabelledBar = ({
	label,
	...props
}: React.ComponentProps<typeof ProgressBar> & { label: string }) => {
	const labelId = useId();
	return (
		<FlexStack gap="1">
			<Text id={labelId} size="3">
				{label}
			</Text>
			<ProgressBar aria-labelledby={labelId} {...props} />
		</FlexStack>
	);
};

export const Standard: Story = {
	args: {},
};

export const WithValue: Story = {
	args: {
		value: 0.3,
	},
};

export const AllColours: Story = {
	render: (args) => (
		<FlexStack gap="2">
			<ProgressBar value={0.5} colour="green" {...args} />
			<ProgressBar value={0.4} colour="blue" {...args} />
			<ProgressBar value={0.1} colour="neutral" {...args} />
			<ProgressBar value={15} colour="red" {...args} />
			<ProgressBar value={0.156} colour="yellow" {...args} />
		</FlexStack>
	),
	args: {},
};

/** Empty, part way and complete. */
export const AllValues: Story = {
	render: (args) => (
		<FlexStack gap="2">
			<ProgressBar {...args} value={0} />
			<ProgressBar {...args} value={0.25} />
			<ProgressBar {...args} value={0.5} />
			<ProgressBar {...args} value={1} />
		</FlexStack>
	),
	args: {},
};

/**
 * Pass `aria-label` (or `aria-labelledby`) to expose the bar to assistive
 * technology as `role="progressbar"` with its value as a percent. Without
 * a label the bar stays decorative, as it always was.
 */
export const WithAccessibleLabel: Story = {
	args: {
		value: 0.6,
		'aria-label': UPLOAD_LABEL,
	},
};

/** A visible label named through `aria-labelledby`. */
export const WithVisibleLabel: StoryObj<typeof LabelledBar> = {
	args: {
		value: 0.45,
		label: 'Invoices processed',
	},
	render: (args) => <LabelledBar {...args} />,
};

interface LongCopyArgs {
	/** A long German label. */
	germanLabel: string;
	/** A long Japanese label. */
	japaneseLabel: string;
	/** The value of both bars. */
	value: number;
}

/**
 * Long German and Japanese labels wrap above the bar, and the bar keeps its
 * height. Chromatic also takes this story at its narrowest viewport.
 */
export const LongCopy: StoryObj<LongCopyArgs> = {
	args: {
		germanLabel:
			'Fahrzeugwartungsrechnungen werden verarbeitet und mit den Lieferantendatensätzen abgeglichen',
		japaneseLabel:
			'車両整備の請求書を処理し、仕入先の記録と照合しています。しばらくお待ちください',
		value: 0.7,
	},
	render: ({ germanLabel, japaneseLabel, value }) => (
		<FlexStack gap="4">
			<LabelledBar value={value} label={germanLabel} />
			<LabelledBar value={value} label={japaneseLabel} />
		</FlexStack>
	),
};

interface StepperArgs {
	/** The values the button steps through, as fractions from 0 to 1. */
	values: number[];
	/** The accessible name of the bar. */
	label: string;
	/** The text of the button that moves to the next value. */
	nextLabel: string;
}

const ProgressStepper = ({ values, label, nextLabel }: StepperArgs) => {
	const [index, setIndex] = useState(0);
	return (
		<FlexStack gap="4">
			<ProgressBar aria-label={label} value={values[index]} />
			<Button
				size="small"
				withDoubleClicks
				onClick={() =>
					setIndex((current) => (current + 1) % values.length)
				}
			>
				{nextLabel}
			</Button>
		</FlexStack>
	);
};

/** The layout boxes of the bar, its fill and the button below it. */
const layoutOf = (bar: HTMLElement, button: HTMLElement) => {
	const fill = bar.firstElementChild as HTMLElement;
	const { top, left, width, height } = bar.getBoundingClientRect();
	const below = button.getBoundingClientRect();
	return {
		bar: { top, left, width, height },
		// Offsets ignore transforms, so these change only if the fill's own
		// size or position changes, as it did when it animated `width`.
		fill: {
			offsetLeft: fill.offsetLeft,
			offsetWidth: fill.offsetWidth,
			offsetHeight: fill.offsetHeight,
		},
		button: { top: below.top, left: below.left },
	};
};

/**
 * The bar keeps the same box at every value: the fill moves with
 * `transform`, and only when the reader has not asked for reduced motion.
 */
export const ZeroLayoutShift: StoryObj<typeof ProgressStepper> = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { pauseAnimationAtEnd: true } },
	args: {
		values: [0, 0.25, 0.5, 1],
		label: UPLOAD_LABEL,
		nextLabel: 'Next value',
	},
	render: (args) => <ProgressStepper {...args} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const bar = canvas.getAllByRole(PROGRESSBAR)[0];
		const button = canvas.getAllByRole('button', {
			name: args.nextLabel,
		})[0];
		const first = layoutOf(bar, button);

		for (const value of args.values.slice(1)) {
			const percent = String(Math.round(value * 100));
			await step(`nothing moves at ${percent}%`, async () => {
				await userEvent.click(button);
				await expect(bar).toHaveAttribute('aria-valuenow', percent);
				await expect(layoutOf(bar, button)).toEqual(first);
			});
		}
	},
};

interface InteractionArgs {
	/** The `aria-label` of the bar at 42.6%. */
	uploadLabel: string;
	/** The visible label of the bar given 15, which clamps to 100%. */
	invoicesLabel: string;
	/** The `aria-label` of the bar given -1, which clamps to 0%. */
	queuedLabel: string;
	/** The `aria-label` of the bar given `NaN`, which counts as 0%. */
	unknownLabel: string;
	/** The `aria-label` of the bar given 0.004, which shows 1%. */
	startedLabel: string;
}

export const InteractionTest: StoryObj<InteractionArgs> = {
	tags: ['test', '!autodocs', 'skip-themes'],
	args: {
		uploadLabel: UPLOAD_LABEL,
		invoicesLabel: 'Invoices processed',
		queuedLabel: 'Files queued',
		unknownLabel: 'Size unknown',
		startedLabel: 'Download started',
	},
	render: ({
		uploadLabel,
		invoicesLabel,
		queuedLabel,
		unknownLabel,
		startedLabel,
	}) => (
		<FlexStack gap="4">
			<ProgressBar value={0.3} testId="decorative-bar" />
			<ProgressBar value={0.426} aria-label={uploadLabel} />
			<LabelledBar value={15} label={invoicesLabel} />
			<ProgressBar value={-1} aria-label={queuedLabel} />
			<ProgressBar value={Number.NaN} aria-label={unknownLabel} />
			<ProgressBar value={0.004} aria-label={startedLabel} />
		</FlexStack>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const bars = canvas.getAllByRole(PROGRESSBAR);

		await step('a bar without a label has no role', async () => {
			await expect(bars).toHaveLength(5);
			const decorative = canvasElement.querySelector(
				'[data-testid="decorative-bar"]',
			);
			await expect(decorative).not.toHaveAttribute('role');
			await expect(decorative).not.toHaveAttribute('aria-valuenow');
		});

		await step(
			'aria-label names the bar and exposes its value',
			async () => {
				const bar = canvas.getAllByRole(PROGRESSBAR, {
					name: args.uploadLabel,
				})[0];
				await expect(bar).toHaveAttribute('aria-valuemin', '0');
				await expect(bar).toHaveAttribute('aria-valuemax', '100');
				await expect(bar).toHaveAttribute('aria-valuenow', '43');
			},
		);

		await step(
			'aria-labelledby names the bar from visible text',
			async () => {
				const bar = canvas.getAllByRole(PROGRESSBAR, {
					name: args.invoicesLabel,
				})[0];
				await expect(bar).toHaveAttribute('aria-valuenow', '100');
			},
		);

		await step('values below 0 are clamped', async () => {
			const bar = canvas.getAllByRole(PROGRESSBAR, {
				name: args.queuedLabel,
			})[0];
			await expect(bar).toHaveAttribute('aria-valuenow', '0');
		});

		await step('NaN counts as 0', async () => {
			const bar = canvas.getAllByRole(PROGRESSBAR, {
				name: args.unknownLabel,
			})[0];
			await expect(bar).toHaveAttribute('aria-valuenow', '0');
		});

		await step('a started task shows at least 1%', async () => {
			const bar = canvas.getAllByRole(PROGRESSBAR, {
				name: args.startedLabel,
			})[0];
			await expect(bar).toHaveAttribute('aria-valuenow', '1');
		});
	},
};
