import { clamp } from '@autoguru/utilities';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { useId } from 'react';
import { expect, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { FlexStack } from '../Flex/FlexStack';
import { Heading } from '../Heading/Heading';
import { Text } from '../Text/Text';

import { ProgressBar } from './ProgressBar';

export default {
	title: 'Primitives/Indicators/Progress Bar',
	component: ProgressBar,
} satisfies Meta<typeof ProgressBar>;

type Story = StoryObj<typeof ProgressBar>;

const UPLOAD_LABEL = 'Upload progress';
const PROGRESSBAR = 'progressbar';

const percentFormat = new Intl.NumberFormat('en-AU', { style: 'percent' });

interface LabelledBarProps extends React.ComponentProps<typeof ProgressBar> {
	/** The visible label. It names the bar through `aria-labelledby`. */
	label: string;
	/** The language of the label, when it is not the page's. */
	lang?: string;
	/** What to say in place of the percent while the value is not known. */
	unknownText?: string;
}

/**
 * The label and its percent share a line above the bar. The label leads, in
 * the stronger colour, and the percent sits opposite it, so the eye reads
 * name, number, then bar. The percent repeats what the bar already exposes,
 * so it is hidden from assistive technology.
 *
 * A bar with no known value has no percent to show, and its empty track
 * looks the same as one that has not started. So it says what is happening
 * in words, where the percent would sit, and those words are left for
 * assistive technology to read.
 */
const LabelledBar = ({
	label,
	lang,
	unknownText,
	value = 0,
	...props
}: LabelledBarProps) => {
	const labelId = useId();
	const isUnknown = Number.isNaN(value);
	return (
		<FlexStack gap="2">
			<Box
				display="flex"
				justifyContent="spaceBetween"
				alignItems="baseline"
				gap="4"
			>
				<Text
					id={labelId}
					lang={lang}
					size="3"
					weight="medium"
					color="primary"
				>
					{label}
				</Text>
				{isUnknown ? (
					<Text size="3" wrap="nowrap">
						{unknownText}
					</Text>
				) : (
					<Text size="3" wrap="nowrap" aria-hidden>
						{percentFormat.format(clamp(value, 0, 1))}
					</Text>
				)}
			</Box>
			<ProgressBar aria-labelledby={labelId} value={value} {...props} />
		</FlexStack>
	);
};

/** A reading measure, so a label and its percent stay within sight of each other. */
const inAMeasure: Decorator = (Story) => (
	<Box maxWidth="small">
		<Story />
	</Box>
);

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

/**
 * A visible label names the bar through `aria-labelledby`, and the percent
 * sits opposite it. Show the number as text whenever the exact value matters:
 * the bar gives the shape, the text gives the figure.
 */
export const WithVisibleLabel: StoryObj<typeof LabelledBar> = {
	decorators: [inAMeasure],
	args: {
		value: 0.45,
		label: 'Invoices processed',
	},
	render: (args) => <LabelledBar {...args} />,
};

/** Empty, part way and complete, each with its label and percent. */
export const AllValues: Story = {
	decorators: [inAMeasure],
	render: (args) => (
		<FlexStack gap="4">
			<LabelledBar {...args} label="Not started" value={0} />
			<LabelledBar {...args} label="Under way" value={0.25} />
			<LabelledBar {...args} label="Halfway" value={0.5} />
			<LabelledBar {...args} label="Complete" value={1} />
		</FlexStack>
	),
	args: {},
};

/**
 * A bar whose value is not known yet: pass `NaN`. It reports no value to
 * assistive technology and shows an empty track, which looks the same as a
 * bar that has not started. So always say what is happening in visible text
 * beside it.
 */
export const UnknownValue: StoryObj<typeof LabelledBar> = {
	decorators: [inAMeasure],
	args: {
		value: Number.NaN,
		label: 'Preparing your export',
		unknownText: 'Calculating…',
	},
	render: (args) => <LabelledBar {...args} />,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const bar = canvas.getAllByRole(PROGRESSBAR, { name: args.label })[0];

		await expect(bar).not.toHaveAttribute('aria-valuenow');
		await expect(
			canvas.getAllByText(args.unknownText as string)[0],
		).toBeVisible();
	},
};

const BUDGETS: Array<{
	label: string;
	used: number;
	colour: React.ComponentProps<typeof ProgressBar>['colour'];
}> = [
	{ label: 'Servicing', used: 0.62, colour: 'green' },
	{ label: 'Tyres', used: 0.89, colour: 'yellow' },
	{ label: 'Repairs', used: 1, colour: 'red' },
];

/**
 * The densest everyday use: a card of labelled bars. Colour carries a second
 * reading here (on track, close to the limit, at the limit), and the percent
 * beside each bar says the same thing as a figure, so nothing depends on
 * colour alone.
 */
export const InACard: Story = {
	render: (args) => (
		<Box
			maxWidth="small"
			padding="5"
			borderColor="default"
			borderWidth="1"
			borderRadius="md"
			backgroundColor="default"
		>
			<FlexStack gap="5">
				<Heading as="h3" size="5">
					Budget used this month
				</Heading>
				<FlexStack gap="4">
					{BUDGETS.map(({ label, used, colour }) => (
						<LabelledBar
							{...args}
							key={label}
							label={label}
							colour={colour}
							value={used}
						/>
					))}
				</FlexStack>
			</FlexStack>
		</Box>
	),
	args: {},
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
 * Long German and Japanese labels wrap above the bar while the percent holds
 * its place on the first line, and the bar keeps its height. Chromatic also
 * takes this story at its narrowest viewport.
 */
export const LongCopy: StoryObj<LongCopyArgs> = {
	decorators: [inAMeasure],
	args: {
		germanLabel:
			'Fahrzeugwartungsrechnungen werden verarbeitet und mit den Lieferantendatensätzen abgeglichen',
		japaneseLabel:
			'車両整備の請求書を処理し、仕入先の記録と照合しています。しばらくお待ちください',
		value: 0.7,
	},
	render: ({ germanLabel, japaneseLabel, value }) => (
		<FlexStack gap="5">
			<LabelledBar value={value} label={germanLabel} lang="de" />
			<LabelledBar value={value} label={japaneseLabel} lang="ja" />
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
	/**
	 * The `aria-label` of the bar given `NaN`, which has no `aria-valuenow`
	 * and shows an empty track.
	 */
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

		await step('NaN has no value and shows an empty track', async () => {
			const bar = canvas.getAllByRole(PROGRESSBAR, {
				name: args.unknownLabel,
			})[0];
			await expect(bar).not.toHaveAttribute('aria-valuenow');
			await expect(
				bar.firstElementChild!.getBoundingClientRect().width,
			).toBe(0);
		});
	},
};
