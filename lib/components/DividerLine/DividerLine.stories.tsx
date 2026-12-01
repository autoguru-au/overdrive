import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { valueArrays } from '../../styles/sprinkles.css';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Field } from '../Field/Field';
import { FlexInline } from '../Flex/FlexInline';
import { FlexStack } from '../Flex/FlexStack';
import { Heading } from '../Heading/Heading';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';

import { DividerLine, type DividerLineProps } from './DividerLine';

const sizeOptions: ComponentProps<typeof DividerLine>['size'][] = [1, 2, 3];

const colours: ReadonlyArray<ComponentProps<typeof DividerLine>['colour']> = [
	'primary',
	'secondary',
	'danger',
	'information',
	'warning',
	'success',
	'neutral',
	'shine',
] as const;

/**
 * The established stories size themselves to their content inside this grid.
 * It is applied per story, not on the meta, so the labelled stories below get
 * the full width of the canvas, which is how a labelled divider is used.
 */
const withContentSizedGrid: Decorator = (story) => (
	<div
		style={{
			display: 'grid',
			gridAutoFlow: 'row dense',
			gridGap: '10px',
		}}
	>
		<div
			style={{
				display: 'grid',
				gap: '10px',
				gridTemplateColumns:
					'repeat(auto-fit, minmax(10px, max-content))',
			}}
		>
			{story()}
		</div>
	</div>
);

const meta = {
	title: 'Primitives/Divider Line',
	component: DividerLine,
	argTypes: {
		space: {
			options: valueArrays.spaceWithNone,
			defaultValue: 1,
			control: {
				type: 'select',
			},
		},
		colour: {
			options: [...colours, 'gray300'],
			defaultValue: 1,
			control: {
				type: 'select',
			},
		},
		size: {
			options: sizeOptions,
			defaultValue: 1,
			control: {
				type: 'select',
			},
		},
		label: { control: 'text' },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
	parameters: {
		// axe violations fail these stories' tests instead of only being listed
		a11y: { test: 'error' },
	},
} satisfies Meta<typeof DividerLine>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {
	args: {
		space: '5',
		size: 3,
		colour: 'primary',
	},
	decorators: [withContentSizedGrid],
	render: (args) => (
		<Box>
			<Heading as="h2" size="7">
				Title 1
			</Heading>
			<DividerLine {...args} />
			<Heading as="h2" size="7">
				Title 1
			</Heading>
		</Box>
	),
};

export const Vertical: Story = {
	args: {
		...Standard.args,
		isVertical: true,
	},
	decorators: [withContentSizedGrid],
	render: (args) => (
		<FlexInline justify="stretch">
			<Heading as="h2" size="7">
				Title 1
			</Heading>
			<DividerLine {...args} />
			<Heading as="h2" size="7">
				Title 1
			</Heading>
		</FlexInline>
	),
};

export const StandardAllColours: Story = {
	args: {
		...Standard.args,
	},
	decorators: [withContentSizedGrid],
	render: (args) => (
		<Box>
			{colours.map((colour) => (
				<React.Fragment key={colour}>
					<Heading as="h2" size="7">
						Title
					</Heading>
					<DividerLine {...args} colour={colour} />
				</React.Fragment>
			))}
		</Box>
	),
};

/** The root of a labelled divider: the element that holds the label and both rules. */
const dividerOf = (labelElement: HTMLElement) =>
	labelElement.parentElement as HTMLElement;

const boxOf = (element: HTMLElement) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/** A block standing in for the content a divider separates. It carries no copy. */
const Placeholder = () => <Box backgroundColor="soft" size="12" />;

/**
 * A reading measure. A labelled divider belongs to a column of content, such
 * as a form or a list, so the labelled stories sit in one. It is also narrow
 * enough that the long copy further down wraps at any viewport.
 */
const inAMeasure: Decorator = (story) => <Box maxWidth="small">{story()}</Box>;

/** Marks a story's copy as German, so the browser can hyphenate it. */
const inGerman: Decorator = (story) => <div lang="de">{story()}</div>;

/** Marks a story's copy as Japanese. */
const inJapanese: Decorator = (story) => <div lang="ja">{story()}</div>;

/**
 * `label` places text in the middle of the divider with a rule on either side.
 * It is set as a `Badge` sets its label: small, uppercase and lightly tracked.
 * The label is plain text to assistive technology and the rules are hidden
 * from it; the divider itself takes no role, the same as without a label.
 * The rules share the free space equally and follow `size`. With no `colour`
 * they take the theme's border colour, so they match the borders around them.
 *
 * A label can be any node. Translation libraries often return an element
 * instead of a string, and it sits between the rules the same way.
 */
export const WithLabel: Story = {
	args: {
		space: '5',
		size: 1,
		label: 'or',
	},
	decorators: [inAMeasure],
};

/**
 * Where a labelled divider earns its place: between two ways to do the same
 * thing. The label says what the second way is, so the fields below it need
 * no heading of their own.
 */
export const InAForm: Story = {
	args: {
		...WithLabel.args,
		label: 'or use a password',
	},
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
					Sign in
				</Heading>
				<Button isFullWidth>Continue with Google</Button>
			</FlexStack>
			<DividerLine {...args} />
			<FlexStack gap="4">
				<Field label="Email address" htmlFor="sign-in-email">
					<TextInput
						id="sign-in-email"
						name="email"
						type="email"
						placeholder=""
						notch={false}
					/>
				</Field>
				<Field label="Password" htmlFor="sign-in-password">
					<TextInput
						id="sign-in-password"
						name="password"
						type="password"
						placeholder=""
						notch={false}
					/>
				</Field>
				<Button isFullWidth>Sign in</Button>
			</FlexStack>
		</Box>
	),
};

const ACTIVITY: Array<{ day: string; entries: Array<[string, string]> }> = [
	{
		day: 'Today',
		entries: [
			['Invoice INV-2041 approved', '9:42 am'],
			['Booking confirmed with Northside Tyres', '8:15 am'],
		],
	},
	{
		day: 'Yesterday',
		entries: [
			['Quote requested for a logbook service', '4:30 pm'],
			['Vehicle added to the fleet', '11:05 am'],
			['Driver assigned to the vehicle', '10:48 am'],
		],
	},
];

/**
 * The densest everyday use: a short label that groups the rows beneath it,
 * such as the days of an activity list. The label is quiet enough to sit
 * between rows of body text without reading as a heading.
 */
export const InAList: Story = {
	args: {
		...WithLabel.args,
		space: 'none',
	},
	decorators: [inAMeasure],
	render: (args) => (
		<FlexStack gap="8">
			{ACTIVITY.map(({ day, entries }) => (
				// the label names its group for assistive technology too
				<FlexStack
					key={day}
					gap="3"
					role="group"
					aria-labelledby={`activity-${day}`}
				>
					<DividerLine
						{...args}
						label={<span id={`activity-${day}`}>{day}</span>}
					/>
					<FlexStack gap="3">
						{entries.map(([entry, time]) => (
							<Box
								key={entry}
								display="flex"
								justifyContent="spaceBetween"
								alignItems="baseline"
								gap="4"
							>
								<Text size="3" color="primary">
									{entry}
								</Text>
								<Text size="3" wrap="nowrap">
									{time}
								</Text>
							</Box>
						))}
					</FlexStack>
				</FlexStack>
			))}
		</FlexStack>
	),
};

/** One of two choices that sit side by side. */
const Choice = ({ heading, detail }: { heading: string; detail: string }) => (
	<Box flexGrow="1" width="full" paddingY="2">
		<FlexStack gap="1">
			<Text weight="semiBold" color="primary">
				{heading}
			</Text>
			<Text size="3">{detail}</Text>
		</FlexStack>
	</Box>
);

/**
 * A vertical divider stacks rule, label, rule between two things that sit
 * side by side. It takes the height of the row it sits in, so the row has to
 * stretch its items, as it does for a vertical divider with no label. Keep
 * the label to a word.
 */
export const VerticalWithLabel: Story = {
	args: {
		...WithLabel.args,
		isVertical: true,
		space: '3',
		label: 'or',
	},
	decorators: [inAMeasure],
	render: (args) => (
		<Box display="flex">
			<Choice heading="Pick-up" detail="From the workshop" />
			<DividerLine {...args} />
			<Choice heading="Delivery" detail="To your door" />
		</Box>
	),
};

/**
 * The rules take `colour` and the label keeps the secondary text colour.
 * Pick a rule colour that shows on the surface.
 */
export const WithLabelAndColour: Story = {
	args: {
		...WithLabel.args,
		colour: 'primary',
	},
	decorators: [inAMeasure],
};

/**
 * The label's line box sets the height of a labelled divider, so every `size`
 * of rule sits centred on the label and none of them changes the space the
 * divider takes.
 */
export const WithLabelAllSizes: Story = {
	args: {
		...WithLabel.args,
	},
	decorators: [inAMeasure],
	render: (args) => (
		<Box>
			{sizeOptions.map((size) => (
				<DividerLine {...args} key={size} size={size} />
			))}
		</Box>
	),
};

const expectLabelToWrapBetweenRules: Story['play'] = async ({
	args,
	canvasElement,
	step,
}) => {
	const canvas = within(canvasElement);
	const label = canvas.getAllByText(args.label as string)[0];
	const divider = dividerOf(label);
	const before = divider.children[0];
	const after = divider.children[2];

	await step('The label wraps onto more than one line', async () => {
		const lineHeight = Number.parseFloat(
			getComputedStyle(label).lineHeight,
		);
		await expect(label.getBoundingClientRect().height).toBeGreaterThan(
			lineHeight * 1.5,
		);
	});

	await step('Nothing overflows the label or the divider', async () => {
		await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
		await expect(divider.scrollWidth).toBeLessThanOrEqual(
			divider.clientWidth,
		);
	});

	await step('Both rules keep an equal, visible length', async () => {
		const minimum = Number.parseFloat(
			getComputedStyle(before).minInlineSize,
		);
		const { width } = before.getBoundingClientRect();
		await expect(minimum).toBeGreaterThan(0);
		await expect(width).toBeGreaterThanOrEqual(minimum);
		// equal to within the browser's sub-pixel layout rounding
		await expect(after.getBoundingClientRect().width).toBeCloseTo(width, 0);
	});
};

/**
 * A few words read best. A label too long for one line still shows in full:
 * it wraps between the rules, taking at most 70% of the divider so both rules
 * keep some length.
 */
export const LongLabel: Story = {
	args: {
		...WithLabel.args,
		label: 'or sign in with the email address and password on your account',
	},
	decorators: [inAMeasure],
	play: expectLabelToWrapBetweenRules,
};

/**
 * Translated copy is often much longer than the English, and wraps the same
 * way. German is the long-word case: on a narrow screen its
 * compound word is too long for a line and breaks at a syllable, with a
 * hyphen, instead of pushing the rules out.
 */
export const LongLabelGerman: Story = {
	args: {
		...WithLabel.args,
		label: 'oder melden Sie sich mit Ihrer Kraftfahrzeughaftpflichtversicherungsnummer und Ihrem Passwort an',
	},
	decorators: [inGerman, inAMeasure],
	play: expectLabelToWrapBetweenRules,
};

/** Japanese has no spaces to break at, and wraps between any two characters. */
export const LongLabelJapanese: Story = {
	args: {
		...WithLabel.args,
		label: 'または、ご登録済みのメールアドレスとパスワードを使用してサインインしてください。パスワードをお忘れの場合は、管理者に連絡して再設定の手続きを行ってください',
	},
	decorators: [inJapanese, inAMeasure],
	play: expectLabelToWrapBetweenRules,
};

/**
 * A divider is not interactive, so the test covers what it exposes: the label
 * as text, the rules hidden from assistive technology, no role with or without
 * a label, and nothing that takes keyboard focus. A divider has no role to
 * query by, so the labelled one is found by its text and the bare one by its
 * place after it.
 */
export const InteractionTest: Story = {
	// Test-only: the docs page shows the stories above, and nothing checked
	// here depends on the theme.
	tags: ['test', '!autodocs', 'skip-themes'],
	args: {
		...WithLabel.args,
		testId: 'divider',
	},
	render: (args) => (
		<Box>
			<DividerLine {...args} />
			<DividerLine {...args} label="" />
			<DividerLine
				{...args}
				label={(function* () {
					yield args.label;
				})()}
			/>
			<DividerLine {...args} label={<span>{args.label}</span>} />
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const label = canvas.getAllByText(args.label as string)[0];
		const divider = dividerOf(label);
		const bareDivider = divider.nextElementSibling as HTMLElement;

		await step('The label is shown between two rules', async () => {
			await expect(label).toBeVisible();
			await expect(divider.children).toHaveLength(3);
			await expect(divider.children[1]).toBe(label);
		});

		await step('An empty label draws the bare rule', async () => {
			await expect(bareDivider.children).toHaveLength(0);
		});

		await step(
			'A generator label is read once per render, for the check and the text',
			async () => {
				const iterableDivider =
					bareDivider.nextElementSibling as HTMLElement;
				await expect(iterableDivider.children).toHaveLength(3);
				await expect(iterableDivider.children[1]).toHaveTextContent(
					args.label as string,
				);
			},
		);

		await step('An element label sits between the rules too', async () => {
			const elementDivider = bareDivider.nextElementSibling!
				.nextElementSibling as HTMLElement;
			await expect(elementDivider.children).toHaveLength(3);
			await expect(elementDivider.children[1]).toHaveTextContent(
				args.label as string,
			);
		});

		await step('Both dividers carry the test id', async () => {
			for (const element of [divider, bareDivider]) {
				await expect(element).toHaveAttribute(
					'data-testid',
					args.testId,
				);
			}
		});

		await step(
			'The rules are hidden from assistive technology',
			async () => {
				await expect(divider.children[0]).toHaveAttribute(
					'aria-hidden',
					'true',
				);
				await expect(divider.children[2]).toHaveAttribute(
					'aria-hidden',
					'true',
				);
			},
		);

		await step(
			'The divider takes no role, with or without a label',
			async () => {
				for (const element of [divider, bareDivider]) {
					await expect(element).not.toHaveAttribute('role');
				}
				// Queried from the canvas so the divider roots count too: an
				// `<hr>` root would take the implicit separator role.
				await expect(canvas.queryAllByRole('separator')).toHaveLength(
					0,
				);
			},
		);

		await step('Nothing in a divider takes keyboard focus', async () => {
			await userEvent.tab();
			const focused = canvasElement.ownerDocument
				.activeElement as HTMLElement;
			for (const element of [divider, bareDivider]) {
				await expect(element).not.toHaveAttribute('tabindex');
				await expect(element.querySelector('[tabindex]')).toBeNull();
				await expect(element).not.toContainElement(focused);
				await expect(element).not.toBe(focused);
			}
		});
	},
};

type ZeroLayoutShiftArgs = DividerLineProps & {
	/** A second label that fits on one line, to swap in for `label` */
	alternativeLabel: string;
	/** Name of the button that moves the divider to its next state */
	nextStateLabel: string;
};

/**
 * The changes a labelled divider goes through while it stays on screen: a
 * thicker rule, another colour, and other copy on the same number of lines.
 */
const ZeroLayoutShiftStates = ({
	alternativeLabel,
	nextStateLabel,
	...args
}: ZeroLayoutShiftArgs) => {
	const states: DividerLineProps[] = [
		args,
		{ ...args, size: 2 },
		{ ...args, size: 3, colour: 'primary' },
		{ ...args, label: alternativeLabel },
	];
	const [index, setIndex] = useState(0);

	return (
		<Box>
			<DividerLine {...states[index % states.length]} />
			<Placeholder />
			<Button onClick={() => setIndex(index + 1)} withDoubleClicks>
				{nextStateLabel}
			</Button>
		</Box>
	);
};

/**
 * Zero layout shift. The label's line box, not the rule, sets the height of a
 * labelled divider, so changing `size`, `colour` or copy that stays on the
 * same number of lines moves nothing. The test drives the divider through
 * each state, checks the state took effect, then checks that the divider's
 * own box and the block after it are exactly where they were. The labels are
 * short so they stay on one line at any width.
 */
export const ZeroLayoutShift: StoryObj<ZeroLayoutShiftArgs> = {
	// Test-only: the docs page shows the stories above, and nothing checked
	// here depends on the theme.
	tags: ['test', '!autodocs', 'skip-themes'],
	args: {
		...WithLabel.args,
		label: 'or',
		alternativeLabel: 'oder',
		nextStateLabel: 'Next state',
	},
	render: (args) => <ZeroLayoutShiftStates {...args} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const next = canvas.getAllByRole('button', {
			name: args.nextStateLabel,
		})[0];
		// React keeps these elements across the states, so they are read once
		const label = canvas.getAllByText(args.label as string)[0];
		const divider = dividerOf(label);
		const rule = divider.children[0] as HTMLElement;
		const thickness = () => rule.getBoundingClientRect().height;
		const ruleColour = () => getComputedStyle(rule).backgroundColor;

		// the block after the divider: its box does not depend on a web font
		const after = divider.nextElementSibling as HTMLElement;

		const dividerBox = boxOf(divider);
		const afterBox = boxOf(after);
		const firstColour = ruleColour();
		await expect(thickness()).toBe(1);

		const states: [name: string, hasTakenEffect: () => Promise<void>][] = [
			[
				'A thicker rule',
				async () => {
					await expect(thickness()).toBe(2);
				},
			],
			[
				'The thickest rule in another colour',
				async () => {
					await expect(thickness()).toBe(3);
					await expect(ruleColour()).not.toBe(firstColour);
				},
			],
			[
				'Other copy on one line',
				async () => {
					await expect(label).toHaveTextContent(
						args.alternativeLabel,
					);
				},
			],
			[
				'Back to the first state',
				async () => {
					await expect(label).toHaveTextContent(args.label as string);
					await expect(thickness()).toBe(1);
					await expect(ruleColour()).toBe(firstColour);
				},
			],
		];

		for (const [name, hasTakenEffect] of states) {
			await step(`${name} moves nothing`, async () => {
				await userEvent.click(next);
				await waitFor(hasTakenEffect);
				await expect(divider).toBeVisible();
				await expect(boxOf(divider)).toEqual(dividerBox);
				await expect(boxOf(after)).toEqual(afterBox);
			});
		}
	},
};
