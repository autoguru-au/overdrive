import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import type { TextTags } from '../../styles/typography';
import { overdriveTokens } from '../../themes';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';

import { Text, type TextProps } from './Text';

const elements: TextTags[] = ['p', 'label', 'span'];
const Wrapper = ({ children }) => (
	<div style={{ maxWidth: '350px', width: '100%' }}>{children}</div>
);

const meta: Meta<typeof Text> = {
	title: 'Primitives/Text',
	tags: [],
	component: Text,
	decorators: [(Story) => <Wrapper>{Story()}</Wrapper>],
	args: {
		as: 'p',
		size: '4',
		strong: false,
		display: 'inline',
		weight: 'normal',
		color: undefined,
		noWrap: undefined,
		breakWord: undefined,
		transform: undefined,
	},
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Standard: Story = {
	args: {
		children: 'Help people better care for their cars',
		id: 'story-text',
		testId: 'test-text',
	},
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const para = canvas.getAllByRole('paragraph')[0];

		await step('<Text /> renders content and id attributes', async () => {
			await expect(para).toHaveTextContent(args.children as string);
			await expect(para).toHaveAttribute('id', args.id);
			await expect(para).toHaveAttribute('data-testid', args.testId);
		});
	},
};

const longText =
	'To avoid you coming to a halt in the middle of the road, because of a banging, crash of pistons and valves fighting with each other, let investigate what the timing belt is, what it does, and why it costs so much to replace or repair.';

export const AllTypes: Story = {
	args: {
		children: longText,
		display: 'block',
		size: undefined,
		weight: undefined,
		my: '2',
	},
	render: (args) => (
		<>
			{elements.map((as) => (
				<Text {...args} as={as} key={as} />
			))}
		</>
	),
};

export const AllSizes: Story = {
	args: {
		children: longText,
	},
	render: (args) => (
		<>
			{Object.keys(overdriveTokens.typography.size).map((size) => (
				<Text key={size} {...args} size={size as TextProps['size']} />
			))}
		</>
	),
};

export const AllColours: Story = {
	args: {
		children: longText,
	},
	render: ({ children, ...args }) => (
		<>
			{Object.keys(overdriveTokens.typography.colour).map((colour) => (
				<div key={colour} style={{ marginBottom: 8 }}>
					<Text as="p" size="3" strong>
						{colour}
					</Text>
					{/*@ts-expect-error wrong ref type */}
					<Text {...args} as="p" colour={colour}>
						{children}
					</Text>
				</div>
			))}
		</>
	),
};

export const WithLongUnspacedText: Story = {
	args: {
		as: 'label',
		breakWord: true,
		children:
			'Toavoidyoucomingtoahaltinthemiddleoftheroad,becauseofabanging,crashofpistonsandvalvesfightingwitheachother,letinvestigatewhatthetiming belt is, what it does, and why it costs so much to replace or repair.',
	},
};

const families: NonNullable<TextProps['family']>[] = ['sans', 'mono'];
const sampleIdentifiers = 'ABC-123 1FTFW1ET5DFC10312';
const sampleVin = '1FTFW1ET5DFC10312';

/** A font stack without the quotes a browser adds or drops around names */
const fontStack = (value: string) =>
	value
		.split(',')
		.map((name) => name.trim().replaceAll(/["']/g, ''))
		.join(', ');
const fontOf = (element: HTMLElement) =>
	fontStack(getComputedStyle(element).fontFamily);
/** The font stack a theme token resolves to where the element sits */
const tokenFontOf = (element: HTMLElement, token: string) =>
	fontStack(
		getComputedStyle(element).getPropertyValue(
			token.replace(/^var\((.+)\)$/, '$1'),
		),
	);
const figuresOf = (element: HTMLElement) =>
	getComputedStyle(element).fontVariantNumeric;
const heightOf = (element: HTMLElement) =>
	element.getBoundingClientRect().height;

const audFormat = new Intl.NumberFormat('en-AU', {
	currency: 'AUD',
	style: 'currency',
});
const sampleFigures = [1111.11, 8888.88, 4070.19, 9741.5].map((amount) =>
	audFormat.format(amount),
);

/**
 * Both font families. `sans` is the theme's default family: set it to return
 * to the default inside monospace content. Unset, the family is inherited.
 */
export const FontFamilies: Story = {
	args: {
		children: sampleIdentifiers,
		display: 'block',
	},
	render: (args) => (
		<Stack space="2">
			{families.map((family) => (
				<Text key={family} {...args} family={family} />
			))}
		</Stack>
	),
};

interface FiguresArgs extends TextProps {
	/** Figures already formatted by the caller with `Intl.NumberFormat` */
	figures: string[];
}

/**
 * `tabularNums` asks the font for tabular figures, so every digit takes the
 * same width and figures line up in a column. It needs a font that has them
 * (OpenType `tnum`). The AvertaStandard web font of the base theme has none,
 * so there the `sans` column keeps its proportional widths; `mono` lines
 * figures up in every theme.
 */
export const TabularFigures: StoryObj<FiguresArgs> = {
	args: {
		align: 'right',
		display: 'block',
		figures: sampleFigures,
		tabularNums: true,
	},
	render: ({ figures, ...args }) => (
		<Stack space="4">
			{families.map((family) => (
				<Stack key={family} space="1">
					<Text as="p" size="3" strong>
						{family}
					</Text>
					{figures.map((figure) => (
						<Text key={figure} {...args} family={family}>
							{figure}
						</Text>
					))}
				</Stack>
			))}
		</Stack>
	),
};

export const InteractionTest: Story = {
	args: {
		children: sampleVin,
		display: 'block',
	},
	render: ({ children, ...args }) => (
		<Stack space="2">
			<Text {...args}>{children}</Text>
			<Text {...args} family="mono">
				{children}
			</Text>
			<Text {...args} tabularNums>
				{children}
			</Text>
			<Text {...args} family="mono">
				<Text family="sans">{children}</Text>
			</Text>
		</Stack>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const [unset, mono, tabular, monoParent] =
			canvas.getAllByRole('paragraph');
		const nestedSans = within(monoParent).getAllByText(
			args.children as string,
		)[0];
		const { fontFamily, fontFamilyMono } = overdriveTokens.typography;
		await document.fonts.ready;

		await step('unset props inherit the font and figures', async () => {
			await expect(fontOf(unset)).toBe(
				fontOf(unset.parentElement as HTMLElement),
			);
			await expect(figuresOf(unset)).toBe('normal');
		});

		await step('family mono sets the mono font token', async () => {
			await expect(fontOf(mono)).toBe(tokenFontOf(mono, fontFamilyMono));
			await expect(fontOf(mono)).not.toBe(fontOf(unset));
			await expect(figuresOf(mono)).toBe('normal');
		});

		await step('family sans returns to the sans font token', async () => {
			await expect(fontOf(monoParent)).toBe(
				tokenFontOf(monoParent, fontFamilyMono),
			);
			await expect(fontOf(nestedSans)).toBe(
				tokenFontOf(nestedSans, fontFamily),
			);
		});

		await step('tabularNums sets tabular figures only', async () => {
			await expect(figuresOf(tabular)).toBe('tabular-nums');
			await expect(fontOf(tabular)).toBe(fontOf(unset));
		});

		await step('a block keeps its line box in either family', async () => {
			await expect(heightOf(mono)).toBe(heightOf(unset));
			await expect(heightOf(tabular)).toBe(heightOf(unset));
		});
	},
};

interface FigureStepperArgs extends FiguresArgs {
	/** Label of the button that shows the next figure */
	nextLabel: string;
}

const FigureStepper = ({
	figures,
	nextLabel,
	...textProps
}: FigureStepperArgs) => {
	const [index, setIndex] = useState(0);
	return (
		<Stack space="3">
			<Text {...textProps}>{figures[index % figures.length]}</Text>
			<Button
				withDoubleClicks
				onClick={() => setIndex((current) => current + 1)}
			>
				{nextLabel}
			</Button>
		</Stack>
	);
};

/**
 * A monospace figure keeps its width as its digits change, so nothing beside
 * it moves. The figures here have the same number of characters. The play
 * function steps through them and asserts the box of the text is unchanged.
 */
export const ZeroLayoutShift: StoryObj<FigureStepperArgs> = {
	args: {
		display: 'inline-block',
		family: 'mono',
		figures: sampleFigures,
		nextLabel: 'Next figure',
	},
	render: (args) => <FigureStepper {...args} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const figure = canvas.getAllByRole('paragraph')[0];
		const next = canvas.getAllByRole('button', {
			name: args.nextLabel,
		})[0];
		const box = () => {
			const { height, width, x, y } = figure.getBoundingClientRect();
			return { height, width, x, y };
		};
		await document.fonts.ready;
		const initialBox = box();

		await step('renders the first figure', async () => {
			await expect(figure).toHaveTextContent(args.figures[0]);
		});

		for (const nextFigure of args.figures.slice(1)) {
			await step(`keeps its box showing ${nextFigure}`, async () => {
				await userEvent.click(next);
				await expect(figure).toHaveTextContent(nextFigure);
				await expect(box()).toEqual(initialBox);
			});
		}
	},
};

const expectNoInlineOverflow = async (element: HTMLElement) => {
	await expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth);
};

/** Long German copy with a compound word wider than the container. */
export const LongCopyGerman: Story = {
	args: {
		breakWord: true,
		children:
			'Die Fahrzeugidentifizierungsnummer 1FTFW1ET5DFC10312 gehört zum Kraftfahrzeughaftpflichtversicherungsvertrag über 1.234.567,89 € pro Jahr.',
		display: 'block',
		family: 'mono',
		lang: 'de',
		tabularNums: true,
	},
	play: async ({ canvasElement, step }) => {
		const para = within(canvasElement).getAllByRole('paragraph')[0];

		await step('wraps inside its container', async () => {
			await expectNoInlineOverflow(para);
		});
	},
};

/** Long Japanese copy: glyphs the monospace font lacks come from the fallback. */
export const LongCopyJapanese: Story = {
	args: {
		children:
			'車両識別番号 1FTFW1ET5DFC10312 の整備費用は合計 ¥1,234,567 で、次回の点検は走行距離 123,456 km を目安に実施してください。',
		display: 'block',
		family: 'mono',
		lang: 'ja',
		tabularNums: true,
	},
	play: async ({ canvasElement, step }) => {
		const para = within(canvasElement).getAllByRole('paragraph')[0];

		await step('wraps inside its container', async () => {
			await expectNoInlineOverflow(para);
		});
	},
};
