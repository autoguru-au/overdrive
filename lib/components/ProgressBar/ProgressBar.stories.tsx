import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useId } from 'react';
import { expect, within } from 'storybook/test';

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

interface InteractionArgs {
	/** The `aria-label` of the bar at 42.6%. */
	uploadLabel: string;
	/** The visible label of the bar given 15, which clamps to 100%. */
	invoicesLabel: string;
	/** The `aria-label` of the bar given -1, which clamps to 0%. */
	queuedLabel: string;
	/** The `aria-label` of the bar given `NaN`, which has no `aria-valuenow`. */
	unknownLabel: string;
}

export const InteractionTest: StoryObj<InteractionArgs> = {
	tags: ['test', '!autodocs', 'skip-themes'],
	args: {
		uploadLabel: UPLOAD_LABEL,
		invoicesLabel: 'Invoices processed',
		queuedLabel: 'Files queued',
		unknownLabel: 'Size unknown',
	},
	render: ({ uploadLabel, invoicesLabel, queuedLabel, unknownLabel }) => (
		<FlexStack gap="4">
			<ProgressBar value={0.3} testId="decorative-bar" />
			<ProgressBar value={0.426} aria-label={uploadLabel} />
			<LabelledBar value={15} label={invoicesLabel} />
			<ProgressBar value={-1} aria-label={queuedLabel} />
			<ProgressBar value={Number.NaN} aria-label={unknownLabel} />
		</FlexStack>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const bars = canvas.getAllByRole(PROGRESSBAR);

		await step('a bar without a label has no role', async () => {
			await expect(bars).toHaveLength(4);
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

		await step('NaN is indeterminate', async () => {
			const bar = canvas.getAllByRole(PROGRESSBAR, {
				name: args.unknownLabel,
			})[0];
			await expect(bar).not.toHaveAttribute('aria-valuenow');
		});
	},
};
