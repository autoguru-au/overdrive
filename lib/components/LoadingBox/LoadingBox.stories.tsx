import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode } from 'react';
import { expect, within } from 'storybook/test';

import { boxArgTypes } from '../../stories/shared/argTypes-box';
import { Box } from '../Box';
import { Column, Columns } from '../Columns';
import { Heading } from '../Heading';
import { Stack } from '../Stack';
import { Text } from '../Text';

import { LoadingBox } from './LoadingBox';
import * as styles from './LoadingBox.css';

export default {
	title: 'Primitives/Indicators/Loading Box',
	component: LoadingBox,
	decorators: [
		(story) => (
			<Box width="full" maxWidth="small">
				{story()}
			</Box>
		),
	],
	// The blink makes a capture differ from one run to the next, so only the
	// still stories below opt back in
	parameters: { chromatic: { disable: true } },
	argTypes: boxArgTypes,
} satisfies Meta<typeof LoadingBox>;

type Story = StoryObj<typeof LoadingBox>;

const BOX = '[data-od-component="loading-box"]';

// `Array.from`, not a spread: the DOM collections are not iterable in this
// project's TypeScript lib, so a spread fails typecheck.
const listOf = <T,>(items: ArrayLike<T>) =>
	// eslint-disable-next-line unicorn/prefer-spread
	Array.from(items);
const widthOf = (element: Element) => element.getBoundingClientRect().width;
/** The height of a text line's bar as a share of its font size. */
const barShare = (line: Element) => {
	const { fontSize, height, paddingBottom, paddingTop } =
		getComputedStyle(line);
	return (
		(Number.parseFloat(height) -
			Number.parseFloat(paddingTop) -
			Number.parseFloat(paddingBottom)) /
		Number.parseFloat(fontSize)
	);
};
const heightOf = (element: Element) => element.getBoundingClientRect().height;

/** Still, so its capture is the same on every run. */
const still = {
	args: { blinking: false },
	parameters: { chromatic: { disable: false } },
} satisfies Story;

const Caption = ({ children }: { children: ReactNode }) => (
	<Text as="span" color="secondary" display="block" size="2">
		{children}
	</Text>
);

/**
 * The copy the list loads, and the width of the bar that stands in for each
 * piece: a fixed space token, so a bar is the same size in a narrow row and a
 * wide one. The copy stays short enough to keep to one line at 320 px with a
 * classic scrollbar beside it: a title that wraps makes the loaded list taller
 * than the loading one.
 */
const services = [
	{
		title: 'Logbook',
		vehicle: 'Hilux · 1AB 2CD',
		price: '$289.00',
		titleBar: '10',
		vehicleBar: '11',
	},
	{
		title: 'Brake pads',
		vehicle: 'Ranger · 4EF 5GH',
		price: '$412.50',
		titleBar: '11',
		vehicleBar: '10',
	},
	{
		title: 'Alignment',
		vehicle: 'Corolla · 7IJ 8KL',
		price: '$95.00',
		titleBar: '11',
		vehicleBar: '10',
	},
	{
		title: 'Battery',
		vehicle: 'Camry · 0MN 1OP',
		price: '$45.00',
		titleBar: '10',
		vehicleBar: '9',
	},
] as const;

const ServiceList = ({ children }: { children: ReactNode }) => (
	<Box
		borderColor="default"
		borderRadius="md"
		borderWidth="1"
		paddingX="4"
		paddingY="3"
	>
		<Stack dividers space="3">
			{children}
		</Stack>
	</Box>
);

const ServiceRow = ({
	children,
	price,
}: {
	children: ReactNode;
	price: ReactNode;
}) => (
	<Columns noWrap align="center" space="4">
		<Column grow>
			<Box width="full">{children}</Box>
		</Column>
		<Column noShrink>{price}</Column>
	</Columns>
);

/** Every style rule for `className` inside a reduced-motion media query. */
const reducedMotionRules = (className: string) => {
	const found: CSSStyleRule[] = [];
	const visit = (rules: CSSRuleList, reduced: boolean) => {
		for (const rule of listOf(rules)) {
			if (rule instanceof CSSStyleRule) {
				if (reduced && rule.selectorText.includes(`.${className}`))
					found.push(rule);
			} else if (rule instanceof CSSGroupingRule) {
				visit(
					rule.cssRules,
					reduced ||
						(rule instanceof CSSMediaRule &&
							rule.conditionText.includes(
								'prefers-reduced-motion',
							)),
				);
			}
		}
	};
	for (const sheet of listOf(document.styleSheets))
		visit(sheet.cssRules, false);
	return found;
};

/**
 * A bar that fills its row and blinks while the content loads. The blink stops
 * for people who ask their system for less motion.
 */
export const Standard: Story = {
	args: {},
};

/** The same bar, held still. */
export const BlinkingOff: Story = {
	args: {
		blinking: false,
	},
};

/**
 * Each bar takes a width between 40% and 60% of its row, picked afresh each
 * time it renders, so a column of single bars does not look ruled.
 */
export const RandomWidth: Story = {
	args: {
		randomWidth: true,
	},
	render: (args) => (
		<Stack space="2">
			<LoadingBox {...args} />
			<LoadingBox {...args} />
			<LoadingBox {...args} />
			<LoadingBox {...args} />
		</Stack>
	),
};

/**
 * `textLine` makes the bar one line of the surrounding text tall, so the
 * loaded text takes its place and nothing moves. A heading that holds only a
 * placeholder is empty to a screen reader, so that placeholder carries the
 * status label.
 */
export const TextLine: Story = {
	...still,
	args: {
		...still.args,
		textLine: true,
	},
	render: (args) => (
		<Columns noWrap space="5">
			<Column width="1/2">
				<div data-testid="loading">
					<Stack space="2">
						<Caption>Loading</Caption>
						<Box width="11">
							<Heading as="h3">
								<LoadingBox
									{...args}
									statusLabel="Loading service"
								/>
							</Heading>
						</Box>
						<Box width="12">
							<Text as="p">
								<LoadingBox {...args} />
							</Text>
						</Box>
					</Stack>
				</div>
			</Column>
			<Column width="1/2">
				{/* Short copy, so it keeps to one line in half of 320 px */}
				<div data-testid="loaded">
					<Stack space="2">
						<Caption>Loaded</Caption>
						<Heading as="h3">Service</Heading>
						<Text as="p">Due Friday</Text>
					</Stack>
				</div>
			</Column>
		</Columns>
	),
	play: async ({ canvasElement, step }) => {
		// The first copy: the visual run renders the story once per theme
		const canvas = within(canvasElement);
		const loading = canvas.getAllByTestId('loading')[0];
		const loaded = canvas.getAllByTestId('loaded')[0];
		const heading = within(loading).getAllByRole('heading')[0];

		await step('Only the heading placeholder is labelled', async () => {
			const regions = within(loading).getAllByRole('status');
			await expect(regions).toHaveLength(1);
			await expect(heading).toHaveTextContent('Loading service');
		});

		await step('Each placeholder renders inside its text', async () => {
			await expect(heading.querySelector(BOX)).toBeVisible();
			await expect(
				loading.querySelector('p')!.querySelector(BOX),
			).toBeVisible();
		});

		await step(
			'Is exactly as tall as one line of the loaded text',
			async () => {
				await expect(heightOf(heading.querySelector(BOX)!)).toBe(
					heightOf(within(loaded).getAllByRole('heading')[0]),
				);
				await expect(heightOf(loading.querySelector(`p ${BOX}`)!)).toBe(
					heightOf(loaded.querySelector('p')!),
				);
			},
		);
	},
};

/**
 * `lines` stacks bars the way a paragraph stacks lines, and the last one ends
 * short.
 */
export const Lines: Story = {
	args: {
		lines: 3,
	},
	play: async ({ canvasElement, step }) => {
		const box = canvasElement.querySelector(BOX)!;

		await step('Renders one placeholder per line', async () => {
			await expect(box.children).toHaveLength(3);
		});
	},
};

/**
 * With `textLine`, the stack is exactly as tall as that many lines of the
 * text around it.
 */
export const LinesInText: Story = {
	args: {
		lines: 2,
		textLine: true,
	},
	render: (args) => (
		<Stack space="4">
			<Text as="p">
				<LoadingBox {...args} />
			</Text>
			<Text as="p">
				Due in 14 days
				<br />
				Booked with Hilltop Motors
			</Text>
		</Stack>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const box = canvasElement.querySelector(BOX)!;

		await step(
			'Renders two placeholder lines inside the text',
			async () => {
				await expect(box.children).toHaveLength(2);
				await expect(canvas.queryAllByRole('status')).toHaveLength(0);
			},
		);

		await step(
			'Is exactly as tall as two lines of the loaded text',
			async () => {
				const loaded = canvasElement.querySelectorAll('p')[1];
				await expect(heightOf(box)).toBe(heightOf(loaded));
			},
		);
	},
};

/**
 * The border radius reaches each line, not the wrapper around them, and a
 * line of text keeps its rounded ends. The flat red theme squares its small
 * radii, so there only the pill stays round.
 */
export const RoundedLines: Story = {
	...still,
	args: { ...still.args, borderRadius: 'xsmall', lines: 3 },
	render: (args) => (
		<Stack space="5">
			<Stack space="2">
				<Caption>Stacked lines</Caption>
				<LoadingBox {...args} />
			</Stack>
			<Stack space="2">
				<Caption>Lines of text</Caption>
				<Text as="p">
					<LoadingBox {...args} textLine />
				</Text>
			</Stack>
			<Stack space="2">
				<Caption>Lines of text, pill</Caption>
				<Text as="p">
					<LoadingBox {...args} textLine borderRadius="pill" />
				</Text>
			</Stack>
		</Stack>
	),
	play: async ({ canvasElement, globals, step }) => {
		const [stacked, inText, pill] = listOf(
			canvasElement.querySelectorAll<HTMLElement>(BOX),
		);
		const squareTheme = globals.theme === 'flatRedTheme';

		await step('Each line is rounded, the wrapper is not', async () => {
			await expect(getComputedStyle(stacked).borderRadius).toBe('0px');
			for (const line of listOf(stacked.children))
				await expect(
					getComputedStyle(line).borderRadius === '0px',
				).toBe(squareTheme);
		});

		await step(
			'A line of text is clipped to a rounded bar, where a border radius would paint square',
			async () => {
				for (const line of listOf(inText.children)) {
					const { borderRadius, clipPath } = getComputedStyle(line);
					await expect(borderRadius).toBe('0px');
					await expect(clipPath.includes('round')).toBe(!squareTheme);
				}
				for (const line of listOf(pill.children))
					await expect(getComputedStyle(line).clipPath).toContain(
						'round',
					);
			},
		);
	},
};

/**
 * `statusLabel` adds hidden text and makes the box a `status` region, so
 * someone using a screen reader hears what is loading when they reach it. A
 * region that mounts with its text already in place is not reliably announced
 * on its own, so treat the label as text read in place. Label one placeholder
 * per loading region.
 */
export const WithLabel: Story = {
	args: {
		statusLabel: 'Loading quotes',
	},
	render: (args) => (
		<Stack space="2">
			{/* Hidden from screen readers, which read the label itself */}
			<div aria-hidden>
				<Caption>Read by screen readers: {args.statusLabel}</Caption>
			</div>
			<LoadingBox {...args} />
		</Stack>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('Announces the label as a status region', async () => {
			const status = canvas.getAllByRole('status')[0];
			await expect(status).toHaveTextContent('Loading quotes');
		});
	},
};

/**
 * The densest use: a list that loads row by row. Each placeholder sits in the
 * `Text` the loaded copy will use, so the loading list is exactly as tall as
 * the loaded one. A `Box` with a width token sizes each bar, and the bars take
 * a small radius to sit with the card. One placeholder carries the status
 * label for the whole list.
 */
export const InAList: Story = {
	...still,
	args: { ...still.args, borderRadius: 'xsmall', textLine: true },
	render: (args) => (
		<Stack space="6">
			<Stack space="2">
				<Caption>Loading</Caption>
				<div data-testid="loading">
					<ServiceList>
						{services.map((service, index) => (
							<ServiceRow
								key={service.title}
								price={
									<Box width="10">
										<Text as="p">
											<LoadingBox {...args} />
										</Text>
									</Box>
								}
							>
								<Box width={service.titleBar}>
									<Text as="p" strong>
										<LoadingBox
											{...args}
											statusLabel={
												index === 0
													? 'Loading services'
													: undefined
											}
										/>
									</Text>
								</Box>
								<Box width={service.vehicleBar}>
									<Text as="p" size="2">
										<LoadingBox {...args} />
									</Text>
								</Box>
							</ServiceRow>
						))}
					</ServiceList>
				</div>
			</Stack>
			<Stack space="2">
				<Caption>Loaded</Caption>
				<div data-testid="loaded">
					<ServiceList>
						{services.map((service) => (
							<ServiceRow
								key={service.title}
								price={<Text as="p">{service.price}</Text>}
							>
								<Text as="p" strong>
									{service.title}
								</Text>
								<Text as="p" color="secondary" size="2">
									{service.vehicle}
								</Text>
							</ServiceRow>
						))}
					</ServiceList>
				</div>
			</Stack>
		</Stack>
	),
	play: async ({ canvasElement, step }) => {
		// The first copy: the visual run renders the story once per theme
		const canvas = within(canvasElement);
		const loading = canvas.getAllByTestId('loading')[0];
		const loaded = canvas.getAllByTestId('loaded')[0];

		await step(
			'The loading list is exactly as tall as the loaded list',
			async () => {
				await expect(heightOf(loading)).toBe(heightOf(loaded));
			},
		);

		await step('One status region names the whole list', async () => {
			const regions = within(loading).getAllByRole('status');
			await expect(regions).toHaveLength(1);
			await expect(regions[0]).toHaveTextContent('Loading services');
		});
	},
};

/**
 * The extremes. Eight lines is more than a placeholder needs: three or four
 * read as a paragraph. The bar keeps most of the height of the letters in
 * the smallest text and in the largest.
 */
export const LineCountsAndTextSizes: Story = {
	...still,
	args: { ...still.args, textLine: true },
	render: (args) => (
		<Stack space="5">
			<Stack space="2">
				<Caption>Eight lines</Caption>
				<Text as="p">
					<LoadingBox {...args} lines={8} />
				</Text>
			</Stack>
			<Stack space="2">
				<Caption>Two lines of the smallest text</Caption>
				<Text as="p" size="1">
					<LoadingBox {...args} lines={2} />
				</Text>
			</Stack>
			<Stack space="2">
				<Caption>Two lines of the largest text</Caption>
				<Text as="p" size="9">
					<LoadingBox {...args} lines={2} />
				</Text>
			</Stack>
		</Stack>
	),
	play: async ({ canvasElement, step }) => {
		const [long, small, large] = listOf(
			canvasElement.querySelectorAll<HTMLElement>(BOX),
		);

		await step('Renders every line asked for', async () => {
			await expect(long.children).toHaveLength(8);
			await expect(small.children).toHaveLength(2);
		});

		await step('Only the last line of a stack ends short', async () => {
			for (const stack of [long, small]) {
				const lines = listOf(stack.children);
				const last = lines.pop()!;
				await expect(widthOf(stack)).toBeGreaterThan(0);
				for (const line of lines)
					await expect(widthOf(line)).toBe(widthOf(stack));
				await expect(widthOf(last)).toBeLessThan(widthOf(stack));
			}
		});

		await step('Lines stack with no gap between them', async () => {
			for (const stack of [long, small]) {
				await expect(Math.round(heightOf(stack))).toBe(
					Math.round(
						heightOf(stack.children[0]) * stack.children.length,
					),
				);
			}
		});

		await step('The bar in the smallest text is no hairline', async () => {
			await expect(barShare(small.children[0])).toBeGreaterThanOrEqual(
				0.75,
			);
		});

		await step('The bar in the largest text is no slab', async () => {
			await expect(large.children).toHaveLength(2);
			await expect(barShare(large.children[0])).toBeLessThanOrEqual(0.9);
		});
	},
};

export const ReducedMotionInteractionTest: Story = {
	name: 'Interaction Test: reduced motion',
	// Test fixture: checks the stylesheet, shows nothing Standard does not
	tags: ['test', '!autodocs', 'skip-themes'],
	play: async ({ canvasElement, step }) => {
		const box = canvasElement.querySelector<HTMLElement>(BOX)!;

		await step(
			'The blink is switched off for people who ask for less motion',
			async () => {
				const rules = reducedMotionRules(styles.blinking.split(' ')[0]);
				await expect(rules.length).toBeGreaterThan(0);
				for (const rule of rules)
					await expect(rule.style.animationName).toBe('none');
			},
		);

		await step('The placeholder follows this browser', async () => {
			const reduced = globalThis.matchMedia(
				'(prefers-reduced-motion: reduce)',
			).matches;
			const { animationName, opacity } = getComputedStyle(box);
			await expect(animationName === 'none').toBe(reduced);
			if (reduced) await expect(opacity).toBe('1');
		});
	},
};
