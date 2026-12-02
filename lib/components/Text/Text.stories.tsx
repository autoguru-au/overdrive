import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import type { TextTags } from '../../styles/typography';
import { overdriveTokens } from '../../themes';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Column } from '../Columns/Column';
import { Columns } from '../Columns/Columns';
import { Stack } from '../Stack/Stack';
import { Table } from '../Table/Table';
import { TableCell } from '../Table/TableCell';
import { TableHeadCell } from '../Table/TableHeadCell';
import { TableRow } from '../Table/TableRow';
import { TableRowGroup } from '../Table/TableRowGroup';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import { Text, type TextProps } from './Text';

const elements: TextTags[] = ['p', 'label', 'span'];
const Wrapper = ({ children }) => (
	<div style={{ maxWidth: '350px', width: '100%' }}>{children}</div>
);

const meta: Meta<typeof Text> = {
	title: 'Primitives/Text',
	tags: [],
	component: Text,
	decorators: [
		// The column is narrow so that long copy wraps. A composition that
		// needs the width of a page opts out with `parameters.wide`.
		(Story, { parameters }) =>
			parameters.wide ? Story() : <Wrapper>{Story()}</Wrapper>,
	],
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
const sampleRegistration = 'XQR482';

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
/** An amount in dollars. A negative one takes a minus sign, not a hyphen. */
const formatAud = (amount: number) =>
	audFormat.format(amount).replace('-', '−');
const sampleFigures = [1111.11, 8888.88, 4070.19, 9741.5].map((amount) =>
	formatAud(amount),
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
		<Stack space="4">
			{families.map((family) => (
				<Stack key={family} space="1">
					<Text as="span" color="secondary" size="2">
						{family}
					</Text>
					<Text {...args} family={family} />
				</Stack>
			))}
		</Stack>
	),
};

const monoSizes = ['2', '3', '4', '5', '6', '7'] as const;
const monoWeights = ['normal', 'bold'] as const;

/**
 * The monospace family at the sizes an identifier is set in. It takes
 * `size`, `weight` and `color` as the default family does. The theme's
 * monospace face has two weights only: `medium` draws as `normal`, and
 * `semiBold` as `bold`.
 */
export const MonospaceSizesAndWeights: Story = {
	args: {
		children: sampleRegistration,
		display: 'block',
		family: 'mono',
	},
	render: (args) => (
		<Stack space="3">
			{monoSizes.map((size) => (
				<Box key={size} display="flex" gap="4">
					{monoWeights.map((weight) => (
						<Box key={weight} flexShrink="0" width="12">
							<Stack space="none">
								<Text as="span" color="secondary" size="2">
									size {size}, {weight}
								</Text>
								<Text {...args} size={size} weight={weight} />
							</Stack>
						</Box>
					))}
				</Box>
			))}
		</Stack>
	),
};

const FLEET = [
	{
		name: 'Toyota HiAce LWB',
		registration: 'XQR482',
		vin: 'JTFHT02P500012345',
		spend: 1284.6,
	},
	{
		name: 'Ford Ranger XLT',
		registration: 'S482BKQ',
		vin: sampleVin,
		spend: 389,
	},
	{
		name: 'Isuzu NPR 45-155',
		registration: 'AG01',
		vin: 'JALFRR90KM7000421',
		spend: 4070.19,
	},
	{
		name: 'Mercedes-Benz Sprinter 419 CDI LWB High Roof',
		registration: '883ZTW',
		vin: 'W1V9076352P190846',
		spend: 11_208.45,
	},
	{
		name: 'Hyundai iLoad',
		registration: '204LMN',
		vin: 'KMFWBX7KLJU912345',
		spend: 0,
	},
	{
		name: 'Mitsubishi Triton GLX',
		registration: '6ZP1TR',
		vin: undefined,
		spend: 237.45,
	},
	{
		name: 'Volkswagen Crafter 35',
		registration: '911VWC',
		vin: 'WV1ZZZSYZK9012345',
		spend: 918.9,
	},
	{
		name: 'Toyota HiLux SR5',
		registration: '3HX77Q',
		vin: 'MR0HA3CD500712345',
		spend: 1111.11,
	},
];

interface IdentifiersArgs extends TextProps {
	/** Names the registration for assistive technology */
	registrationLabel: string;
	/** Names the VIN for assistive technology */
	vinLabel: string;
}

const identifiersArgs = {
	as: 'span',
	color: 'primary',
	family: 'mono',
	registrationLabel: 'Registration',
	vinLabel: 'VIN',
} as const satisfies Partial<IdentifiersArgs>;

/**
 * Where the monospace family earns its place: identifiers that are read
 * character by character and compared with one another. A registration and a
 * VIN keep the same width from row to row, so the eye can run down them. They
 * are set in the colour of the name, not as secondary copy: they are what the
 * row is read for. Each has a visually hidden label, so it is not read out as
 * a bare string.
 */
export const IdentifiersInAList: StoryObj<IdentifiersArgs> = {
	args: {
		...identifiersArgs,
		size: '3',
	},
	parameters: { wide: true },
	render: ({ registrationLabel, vinLabel, ...args }) => (
		<Box
			backgroundColor="default"
			borderColor="default"
			borderRadius="md"
			borderStyle="solid"
			borderWidth="1"
			maxWidth="small"
		>
			<Stack dividers space="none">
				{FLEET.slice(0, 4).map(({ name, registration, vin }) => (
					<Box key={registration} paddingX="4" paddingY="3">
						<Stack space="none">
							<Box
								alignItems="baseline"
								display="flex"
								gap="3"
								justifyContent="spaceBetween"
							>
								<Text
									color="primary"
									size="3"
									weight="semiBold"
								>
									{name}
								</Text>
								{/* Holds its width: a long name wraps beside it. */}
								<Box flexShrink="0">
									<Text {...args} weight="bold">
										<VisuallyHidden as="span">
											{registrationLabel}{' '}
										</VisuallyHidden>
										{registration}
									</Text>
								</Box>
							</Box>
							<Text {...args}>
								<VisuallyHidden as="span">
									{vinLabel}{' '}
								</VisuallyHidden>
								{vin}
							</Text>
						</Stack>
					</Box>
				))}
			</Stack>
		</Box>
	),
};

interface FleetTableArgs extends IdentifiersArgs {
	/** Heading of the vehicle column */
	vehicleHeading: string;
	/** Heading of the registration column */
	registrationHeading: string;
	/** Heading of the spend column */
	spendHeading: string;
	/** Shown in place of the VIN for a vehicle with none on record */
	missingVinLabel: string;
}

/**
 * The densest use: a fleet table at the smallest size a table is set in. The
 * registration and the VIN are in the monospace family, so each keeps its
 * width from row to row. The spend follows the rule for figures: the default
 * family with `tabularNums`, right-aligned. A vehicle with no VIN on record
 * says so in the default family.
 */
export const IdentifiersInATable: StoryObj<FleetTableArgs> = {
	args: {
		...identifiersArgs,
		size: '2',
		vehicleHeading: 'Vehicle',
		registrationHeading: 'Rego',
		spendHeading: 'Spend',
		missingVinLabel: 'No VIN',
	},
	parameters: { wide: true },
	render: ({
		missingVinLabel,
		registrationHeading,
		registrationLabel,
		spendHeading,
		vehicleHeading,
		vinLabel,
		...args
	}) => (
		<Box maxWidth="small">
			<Table columnTemplate="1fr auto auto" padding="2">
				<TableRowGroup>
					<TableRow>
						<TableHeadCell>{vehicleHeading}</TableHeadCell>
						<TableHeadCell>{registrationHeading}</TableHeadCell>
						<TableHeadCell align="right">
							{spendHeading}
						</TableHeadCell>
					</TableRow>
				</TableRowGroup>
				<TableRowGroup>
					{FLEET.map(({ name, registration, spend, vin }) => (
						<TableRow key={registration}>
							<TableCell>
								<Stack space="none">
									<Text
										color="primary"
										display="block"
										size="2"
										weight="semiBold"
									>
										{name}
									</Text>
									{vin ? (
										<Text {...args} display="block">
											<VisuallyHidden as="span">
												{vinLabel}{' '}
											</VisuallyHidden>
											{vin}
										</Text>
									) : (
										<Text
											as="span"
											color="secondary"
											display="block"
											size="2"
										>
											{missingVinLabel}
										</Text>
									)}
								</Stack>
							</TableCell>
							<TableCell>
								<Text {...args} weight="bold">
									<VisuallyHidden as="span">
										{registrationLabel}{' '}
									</VisuallyHidden>
									{registration}
								</Text>
							</TableCell>
							<TableCell align="right">
								<Text
									as="span"
									color="primary"
									size="2"
									tabularNums
								>
									{formatAud(spend)}
								</Text>
							</TableCell>
						</TableRow>
					))}
				</TableRowGroup>
			</Table>
		</Box>
	),
};

interface SentenceArgs extends TextProps {
	/** The copy around the two identifiers, in reading order */
	copy: [string, string, string];
	/** The identifiers set inline, in reading order */
	identifiers: [string, string];
}

/** A paragraph in the default family with two identifiers set inline. */
const Sentence = ({
	breakWord,
	copy,
	identifiers,
	lang,
	...identifierProps
}: SentenceArgs) => (
	<Text as="p" breakWord={breakWord} display="block" lang={lang} size="4">
		{copy[0]}
		<Text {...identifierProps}>{identifiers[0]}</Text>
		{copy[1]}
		<Text {...identifierProps}>{identifiers[1]}</Text>
		{copy[2]}
	</Text>
);

const sentenceArgs = {
	as: 'span',
	// An identifier reads left to right in any sentence, and is never broken
	// across two lines.
	dir: 'ltr',
	family: 'mono',
	wrap: 'nowrap',
	size: undefined,
	weight: undefined,
	identifiers: [sampleVin, sampleRegistration],
} as const satisfies Partial<SentenceArgs>;

/**
 * An identifier set inline in a sentence. It takes the size and colour of
 * the copy around it. `wrap="nowrap"` keeps it on one line, and `dir="ltr"` keeps
 * its characters in order whatever the direction of the sentence. The two
 * families have different metrics, so a line that holds both can stand a
 * little taller than its neighbours.
 */
export const InlineInASentence: StoryObj<SentenceArgs> = {
	args: {
		...sentenceArgs,
		copy: [
			'Check that the VIN ',
			' on the registration papers matches the one stamped on the vehicle, and that the plate ',
			' is fitted front and back, before you hand over the keys.',
		],
	},
	render: (args) => <Sentence {...args} />,
};

const expectNoInlineOverflow = async (element: HTMLElement) => {
	await expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth);
};

const wrapsInsideItsContainer = async ({
	canvasElement,
	step,
}: Pick<
	Parameters<NonNullable<StoryObj<SentenceArgs>['play']>>[0],
	'canvasElement' | 'step'
>) => {
	const para = within(canvasElement).getAllByRole('paragraph')[0];

	await step('wraps inside its container', async () => {
		await expectNoInlineOverflow(para);
	});
};

/**
 * Long German copy around the identifiers. The compound words wrap as words,
 * and `breakWord` lets one wider than the column break rather than overflow.
 * The identifiers are not broken.
 */
export const InlineLongCopyGerman: StoryObj<SentenceArgs> = {
	args: {
		...sentenceArgs,
		breakWord: true,
		copy: [
			'Prüfen Sie, ob die Fahrzeugidentifizierungsnummer ',
			' in der Zulassungsbescheinigung mit der am Fahrzeug eingeschlagenen Nummer übereinstimmt und das Kennzeichen ',
			' vorn und hinten angebracht ist, bevor Sie die Schlüssel übergeben.',
		],
		lang: 'de',
	},
	render: (args) => <Sentence {...args} />,
	play: wrapsInsideItsContainer,
};

/**
 * Long Japanese copy around the identifiers. The copy is set in the default
 * family and only the identifiers in the monospace one.
 */
export const InlineLongCopyJapanese: StoryObj<SentenceArgs> = {
	args: {
		...sentenceArgs,
		copy: [
			'鍵をお渡しする前に、車検証に記載された車台番号 ',
			' が車体に打刻された番号と一致していること、およびナンバープレート ',
			' が前後に取り付けられていることを確認してください。',
		],
		lang: 'ja',
	},
	render: (args) => <Sentence {...args} />,
	play: wrapsInsideItsContainer,
};

/**
 * Right-to-left copy with two identifiers inline. `dir="ltr"` on each
 * isolates it from the sentence. Without it, the digits either side of the
 * hyphen in the second one would swap places.
 */
export const InlineRightToLeft: StoryObj<SentenceArgs> = {
	args: {
		...sentenceArgs,
		copy: [
			'بررسی کنید شماره شاسی ',
			' در کارت خودرو با شماره حک‌شده روی بدنه یکی باشد و پلاک ',
			' پیش از تحویل سوئیچ، جلو و عقب خودرو نصب شده باشد.',
		],
		identifiers: [sampleVin, '482-917'],
		lang: 'fa',
	},
	decorators: [(Story) => <div dir="rtl">{Story()}</div>],
	render: (args) => <Sentence {...args} />,
	play: async ({ args, canvasElement, step }) => {
		await wrapsInsideItsContainer({ canvasElement, step });

		await step('each identifier is isolated, left to right', async () => {
			for (const identifier of args.identifiers) {
				const element =
					within(canvasElement).getAllByText(identifier)[0];
				await expect(getComputedStyle(element).direction).toBe('ltr');
				await expect(getComputedStyle(element).unicodeBidi).toBe(
					'isolate',
				);
			}
		});
	},
};

interface NarrowColumnArgs extends TextProps {
	/** Names the identifier */
	label: string;
}

/**
 * An identifier is shown in full. It is never cut short with an ellipsis. In
 * a column that can be narrower than the identifier, set `breakWord` in place
 * of `wrap="nowrap"`, and it runs onto a second line.
 */
export const IdentifierInANarrowColumn: StoryObj<NarrowColumnArgs> = {
	args: {
		as: 'span',
		breakWord: true,
		children: sampleVin,
		color: 'primary',
		display: 'block',
		family: 'mono',
		label: 'VIN',
		size: '3',
	},
	render: ({ label, ...args }) => (
		<Box
			backgroundColor="default"
			borderColor="default"
			borderRadius="md"
			borderStyle="solid"
			borderWidth="1"
			padding="2"
			width="12"
		>
			<Stack space="none">
				<Text as="span" color="secondary" display="block" size="2">
					{label}
				</Text>
				<Text {...args} />
			</Stack>
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const identifier = within(canvasElement).getAllByText(
			String(args.children),
		)[0];

		await step('runs onto a second line inside its column', async () => {
			await document.fonts.ready;
			await expectNoInlineOverflow(identifier);
			await expect(heightOf(identifier)).toBeGreaterThan(
				Number.parseFloat(getComputedStyle(identifier).lineHeight),
			);
		});

		await step('is not cut short', async () => {
			await expect(getComputedStyle(identifier).textOverflow).not.toBe(
				'ellipsis',
			);
		});
	},
};

interface FiguresArgs extends TextProps {
	/** Figures already formatted by the caller with `Intl.NumberFormat` */
	figures: string[];
}

const figureColumns = [
	{ label: 'sans', family: 'sans', tabularNums: false },
	{ label: 'tabularNums', family: 'sans', tabularNums: true },
	{ label: 'mono', family: 'mono', tabularNums: false },
] as const;

/**
 * `tabularNums` asks the font for tabular figures, so every digit takes the
 * same width and figures line up in a column. It needs a font that has them
 * (OpenType `tnum`). AvertaStandard, the font of the themes shipped today,
 * has none, so the first two columns are the same: the prop has no visible
 * effect there yet.
 *
 * The rule for figures: the default family with `tabularNums`, today and
 * once the font has tabular figures. `family="mono"` lines figures up in
 * every theme, and is kept for figures that are compared digit by digit.
 */
export const TabularFigures: StoryObj<FiguresArgs> = {
	args: {
		align: 'right',
		display: 'block',
		figures: sampleFigures,
	},
	render: ({ figures, ...args }) => (
		<Box display="flex" flexWrap="wrap" gap="4">
			{figureColumns.map(({ family, label, tabularNums }) => (
				<Stack key={label} space="1">
					<Text
						align="right"
						as="span"
						color="secondary"
						display="block"
						size="2"
					>
						{label}
					</Text>
					{figures.map((figure) => (
						<Text
							key={figure}
							{...args}
							family={family}
							tabularNums={tabularNums}
						>
							{figure}
						</Text>
					))}
				</Stack>
			))}
		</Box>
	),
};

const LINE_ITEMS = [
	{ item: 'Logbook service', quantity: 1, amount: 389 },
	{ item: 'Tyres, 205/65 R16', quantity: 4, amount: 1111.6 },
	{ item: 'Brake pads, front', quantity: 2, amount: 237.45 },
	{ item: 'Wiper blades', quantity: 2, amount: 18.9 },
	{ item: 'Fleet discount', quantity: 1, amount: -50 },
];
const LINE_ITEMS_TOTAL = LINE_ITEMS.reduce(
	(sum, { amount }) => sum + amount,
	0,
);

interface FiguresTableArgs extends TextProps {
	/** Heading of the item column */
	itemHeading: string;
	/** Heading of the quantity column */
	quantityHeading: string;
	/** Heading of the amount column */
	amountHeading: string;
	/** Label of the total row */
	totalLabel: string;
}

const FiguresTable = ({
	amountHeading,
	itemHeading,
	quantityHeading,
	totalLabel,
	...amountProps
}: FiguresTableArgs) => (
	<Box maxWidth="small">
		<Table columnTemplate="1fr auto auto">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>{itemHeading}</TableHeadCell>
					<TableHeadCell align="right">
						{quantityHeading}
					</TableHeadCell>
					<TableHeadCell align="right">{amountHeading}</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				{LINE_ITEMS.map(({ amount, item, quantity }) => (
					<TableRow key={item}>
						<TableCell>{item}</TableCell>
						{/* One digit has nothing to line up with. */}
						<TableCell align="right">{quantity}</TableCell>
						<TableCell align="right">
							<Text {...amountProps}>{formatAud(amount)}</Text>
						</TableCell>
					</TableRow>
				))}
				<TableRow>
					<TableCell>
						<Text color="primary" size="3" weight="bold">
							{totalLabel}
						</Text>
					</TableCell>
					<TableCell />
					<TableCell align="right">
						<Text {...amountProps} weight="bold">
							{formatAud(LINE_ITEMS_TOTAL)}
						</Text>
					</TableCell>
				</TableRow>
			</TableRowGroup>
		</Table>
	</Box>
);

const figuresTableArgs = {
	as: 'span',
	// The colour and size a `TableCell` gives its own text.
	color: 'primary',
	size: '3',
	itemHeading: 'Item',
	quantityHeading: 'Qty',
	amountHeading: 'Amount',
	totalLabel: 'Total',
} as const;

/**
 * The rule for figures, in a `Table`: amounts right-aligned in the default
 * family with `tabularNums`. Once the theme's font has tabular figures, every
 * decimal point falls in one line. With the font of today's themes the digits
 * keep their own widths, so the points wander by a few pixels: compare the
 * row of ones with the rows around it.
 */
export const FiguresInATable: StoryObj<FiguresTableArgs> = {
	args: {
		...figuresTableArgs,
		tabularNums: true,
	},
	parameters: { wide: true },
	render: (args) => <FiguresTable {...args} />,
};

/**
 * The exception to the rule for figures: amounts in the monospace family, for
 * figures that are compared digit by digit. They line up in every theme, at a
 * cost: the column is wider and the figures are lighter than the copy beside
 * them. Everywhere else, keep the default family with `tabularNums`.
 */
export const MonospaceFiguresInATable: StoryObj<FiguresTableArgs> = {
	args: {
		...figuresTableArgs,
		family: 'mono',
	},
	parameters: { wide: true },
	render: (args) => <FiguresTable {...args} />,
};

const countFormat = new Intl.NumberFormat('en-AU');
const SUMMARY_FIGURES = [
	{ label: 'Vehicles on the road', value: countFormat.format(1284) },
	{ label: 'Services due this month', value: countFormat.format(71) },
	{ label: 'Spend this month', value: formatAud(48_190.5) },
];

/**
 * Figures at display size, set the way a summary tile sets them. The rule
 * for figures holds: the default family with `tabularNums`. At this size the
 * monospace face reads as typed text, not as a figure.
 */
export const FiguresInASummary: Story = {
	args: {
		as: 'span',
		color: 'primary',
		display: 'block',
		size: '7',
		tabularNums: true,
		weight: 'bold',
	},
	parameters: { wide: true },
	render: (args) => (
		<Columns space="3">
			{SUMMARY_FIGURES.map(({ label, value }) => (
				<Column key={label} width={['full', '1/3']}>
					<Box
						backgroundColor="default"
						borderColor="default"
						borderRadius="md"
						borderStyle="solid"
						borderWidth="1"
						height="full"
						padding="4"
						width="full"
					>
						<Stack space="1">
							<Text as="span" color="secondary" size="3">
								{label}
							</Text>
							<Text {...args}>{value}</Text>
						</Stack>
					</Box>
				</Column>
			))}
		</Columns>
	),
};

export const InteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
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
	tags: ['test', '!autodocs', 'skip-themes'],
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
