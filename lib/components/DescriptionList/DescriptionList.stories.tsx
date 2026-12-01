import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode, useState } from 'react';
import { expect } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { Heading } from '../Heading/Heading';
import { LoadingBox } from '../LoadingBox/LoadingBox';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';
import { TextLink } from '../TextLink/TextLink';

import { DescriptionList } from './DescriptionList';
import { DescriptionListItem } from './DescriptionListItem';

const GUIDE = `
\`DescriptionList\` shows the details of one thing — a vehicle, a booking, an
account — as terms and their values. It renders a native \`dl\`, and each
\`DescriptionListItem\` a \`div\` holding one \`dt\` and one \`dd\`, so assistive
technology announces every value with its term.

- **\`layout\`** — \`stacked\` puts the value beneath its term; \`inline\` puts it
  beside, on the same baseline, in a term column of fixed width. The column
  holds a term of two or three words on one line. An item too narrow for both
  puts the value beneath. Where most terms are longer than the column, as in
  some languages, use \`stacked\`.
- **\`columns\`** — the most columns of items. The list drops to fewer when its
  container is too narrow, following the container rather than the viewport.
  It needs a width to follow: in a flex row, let the list grow. Give the list
  a container no wider than a card or a reading column, so the columns stay
  close and a long value does not run the width of the page.
- **\`size\`** — \`small\` for dense panels and side sheets. It narrows the term
  column with the type.

**Copy.** The component holds no text. Pass terms already translated and
values already formatted with \`Intl\` — the stories below format their numbers
and dates that way.

**Nothing moves.** In the \`inline\` layout a long or translated term wraps
inside its own column instead of pushing the values along. Every value
reserves one line at the list's size, so a one-line value that loads late
moves nothing around it. While a value loads, give it a \`LoadingBox\` with
\`textLine\`, in a box about as wide as a value, and give one of them a
\`statusLabel\` so the loading state is announced. Give a value with nothing
to show a translated placeholder, such as "Not recorded", in secondary text,
so it does not read as data.

**Rich values.** A plain string takes the list's type size and colour. A
\`Text\` or \`TextLink\` inside a value sets its own, so give it the size that
matches the list.

Reach for a table instead when several things share the same set of terms.
`;

interface Pair {
	term: string;
	value: ReactNode;
}

/** Renders pairs as the list's children — how every story passes its copy. */
const items = (pairs: Pair[]) =>
	pairs.map(({ term, value }) => (
		<DescriptionListItem key={term} term={term}>
			{value}
		</DescriptionListItem>
	));

/** The instants the stories format. UTC, so a snapshot reads the same anywhere. */
const SERVICE_DUE = new Date(Date.UTC(2027, 1, 14));
const INSURED_UNTIL = new Date(Date.UTC(2027, 11, 31));
const LAST_SERVICED = new Date(Date.UTC(2026, 7, 14));
const ODOMETER_KM = 48_210;

const formatDate = (locale: string, date: Date) =>
	new Intl.DateTimeFormat(locale, {
		dateStyle: 'long',
		timeZone: 'UTC',
	}).format(date);

const formatDistance = (locale: string, kilometres: number) =>
	new Intl.NumberFormat(locale, {
		style: 'unit',
		unit: 'kilometer',
	}).format(kilometres);

const EN = 'en-AU';
const DE = 'de-DE';
const JA = 'ja-JP';

const VEHICLE: Pair[] = [
	{ term: 'Registration', value: '1ABC 234' },
	{ term: 'Make and model', value: 'Toyota HiLux SR5' },
	{ term: 'Odometer', value: formatDistance(EN, ODOMETER_KM) },
	{ term: 'Next service due', value: formatDate(EN, SERVICE_DUE) },
	{ term: 'Fuel type', value: 'Diesel' },
	{ term: 'Assigned driver', value: 'Priya Natarajan' },
];

const VEHICLE_DE: Pair[] = [
	{
		// Soft hyphens (U+00AD) mark where this compound may break.
		term: 'Fahrzeug\u00ADidentifikations\u00ADnummer',
		value: 'WVWZZZ1JZXW000001',
	},
	{
		term: 'Kraftfahrzeughaftpflichtversicherung',
		value: formatDate(DE, INSURED_UNTIL),
	},
	{
		term: 'Kilometerstand bei der letzten Inspektion',
		value: formatDistance(DE, ODOMETER_KM),
	},
	{
		term: 'Nächste Hauptuntersuchung',
		value: formatDate(DE, SERVICE_DUE),
	},
	{
		term: 'Zugewiesene Fahrerin',
		value: 'Annegret Schwarzenberger-Hohenstein',
	},
];

const VEHICLE_JA: Pair[] = [
	{ term: '自動車登録番号', value: '品川 300 あ 12-34' },
	{
		term: '自動車損害賠償責任保険の有効期限',
		value: formatDate(JA, INSURED_UNTIL),
	},
	{
		term: '前回の定期点検時の走行距離',
		value: formatDistance(JA, ODOMETER_KM),
	},
	{ term: '次回の定期点検予定日', value: formatDate(JA, SERVICE_DUE) },
	{
		term: '担当ドライバー',
		value: '佐藤 花子(東京営業所 車両管理グループ)',
	},
];

const INLINE_RADIO = 'inline-radio';

/**
 * A list wants a bounded width, so its columns stay close. These hold the
 * column stories to a card's width and to a page column's.
 */
const inACardWidth: Decorator = (story) => (
	<Box maxWidth="small">{story()}</Box>
);
const inAPageColumn: Decorator = (story) => (
	<Box maxWidth="medium">{story()}</Box>
);
const TEST_TAGS = ['test', '!autodocs', 'skip-themes'];

const meta = {
	title: 'Content/Description List',
	component: DescriptionList,
	subcomponents: { DescriptionListItem },
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		layout: 'stacked',
		columns: 1,
		size: 'standard',
		children: items(VEHICLE),
	},
	argTypes: {
		layout: { control: INLINE_RADIO, options: ['stacked', 'inline'] },
		columns: { control: INLINE_RADIO, options: [1, 2, 3] },
		size: { control: INLINE_RADIO, options: ['standard', 'small'] },
		children: { control: false },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof DescriptionList>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The default: each value beneath its term, in one column. */
export const Standard: Story = {};

/**
 * Each value beside its term. The term column has a fixed width, so the
 * values line up down the list and stay put whatever the terms say. Where an
 * item has no room for the term and a value wide enough for a date or an
 * identifier, as on a narrow phone, each value drops beneath its term.
 */
export const Inline: Story = {
	args: { layout: 'inline' },
};

/**
 * Up to two columns, filled row by row. Narrow the canvas and the list drops
 * to one column on its own, before a column gets too narrow to hold a date
 * or a name on one line. On a phone it is one column.
 */
export const TwoColumns: Story = {
	args: { columns: 2 },
	decorators: [inACardWidth],
};

/** Up to three columns — two, then one, as the container narrows. */
export const ThreeColumns: Story = {
	args: { columns: 3 },
	decorators: [inAPageColumn],
};

/**
 * Columns work in the `inline` layout too. Each column keeps its own fixed
 * term column, and the list needs more room before it adds a column.
 */
export const InlineTwoColumns: Story = {
	args: { layout: 'inline', columns: 2 },
	decorators: [inAPageColumn],
};

/** A smaller type scale and tighter rows, for dense panels and side sheets. */
export const Small: Story = {
	args: { size: 'small' },
};

/**
 * `small` in the `inline` layout. The term column narrows with the type, and
 * still holds the same terms on one line.
 */
export const InlineSmall: Story = {
	args: { layout: 'inline', size: 'small' },
};

/**
 * A value is any content: emphasised text, a link, several lines. A value
 * with nothing to show gets a translated placeholder in secondary text
 * rather than an empty cell, so it is not mistaken for data. Each `Text` and
 * `TextLink` is given the list's value size, `4` here and `3` in a `small`
 * list, as it does not take it from the list.
 */
export const RichValues: Story = {
	args: {
		layout: 'inline',
		children: items([
			{ term: 'Registration', value: '1ABC 234' },
			{
				term: 'Status',
				value: (
					<Text color="primary" size="4" weight="semiBold">
						Active
					</Text>
				),
			},
			{
				term: 'Assigned driver',
				value: (
					<TextLink
						href="#driver"
						size="4"
						variant="primary"
						weight="normal"
					>
						Priya Natarajan
					</TextLink>
				),
			},
			{
				term: 'Garaged at',
				value: (
					<Stack space="none">
						<Text color="primary" size="4">
							12 Depot Road
						</Text>
						<Text color="primary" size="4">
							Eagle Farm QLD 4009
						</Text>
					</Stack>
				),
			},
			{
				term: 'Fleet number',
				value: (
					<Text color="secondary" size="4">
						Not recorded
					</Text>
				),
			},
		]),
	},
};

/**
 * While values load, each holds a `LoadingBox` one line of the list's type
 * tall and about as wide as a value. Every term is already where it will be
 * and the list is already the height it will be, so nothing moves when the
 * values arrive. One placeholder carries the `statusLabel` that announces
 * the loading state.
 */
export const Loading: Story = {
	args: {
		layout: 'inline',
		children: items(
			VEHICLE.map(({ term }, index) => ({
				term,
				value: (
					<Box width="12">
						<LoadingBox
							textLine
							statusLabel={
								index === 0
									? 'Loading vehicle details'
									: undefined
							}
						/>
					</Box>
				),
			})),
		),
	},
	decorators: [
		(Story) => (
			<Box maxWidth="small">
				<Story />
			</Box>
		),
	],
	play: async ({ canvasElement, step }) => {
		await fontsReady(canvasElement);

		await step('a loading value is one line tall', async () => {
			for (const value of valuesOf(firstList(canvasElement))) {
				await expect(
					Math.round(value.getBoundingClientRect().height),
				).toBe(
					Math.round(
						Number.parseFloat(getComputedStyle(value).lineHeight),
					),
				);
			}
		});
	},
};

/**
 * The least a list can hold: one pair. It needs no heading, divider or frame
 * of its own to read as a term and its value.
 */
export const MinimalContent: Story = {
	args: {
		children: items([{ term: 'Registration', value: '1ABC 234' }]),
	},
};

/**
 * A details card, the most common home for the list: a heading, then the
 * pairs in up to two columns. The card supplies the frame and the heading;
 * the list supplies only the pairs.
 */
export const InACard: Story = {
	args: { columns: 2 },
	render: (args) => (
		<Box
			maxWidth="small"
			padding="5"
			borderColor="default"
			borderWidth="1"
			borderRadius="md"
			backgroundColor="default"
		>
			<Stack space="5">
				<Heading as="h3" size="5">
					Vehicle details
				</Heading>
				<DescriptionList {...args} />
			</Stack>
		</Box>
	),
};

const RECORD_VEHICLE: Pair[] = [
	{ term: 'Registration', value: '1ABC 234' },
	{ term: 'VIN', value: 'MR0HA3CD500123456' },
	{ term: 'Make and model', value: 'Toyota HiLux SR5' },
	{ term: 'Year', value: '2024' },
	{ term: 'Body type', value: 'Dual cab utility' },
	{ term: 'Fuel type', value: 'Diesel' },
];

const RECORD_SERVICE: Pair[] = [
	{ term: 'Odometer', value: formatDistance(EN, ODOMETER_KM) },
	{ term: 'Last serviced', value: formatDate(EN, LAST_SERVICED) },
	{ term: 'Next service due', value: formatDate(EN, SERVICE_DUE) },
	{ term: 'Service interval', value: formatDistance(EN, 10_000) },
	{ term: 'Insured until', value: formatDate(EN, INSURED_UNTIL) },
	{
		term: 'Preferred workshop',
		// A `Text` sets its own size, so it is given the list's.
		value: (
			<Text color="secondary" size="3">
				Not recorded
			</Text>
		),
	},
];

/**
 * The densest realistic use: a full vehicle record at `small`, in up to
 * three columns, as two lists under their own headings. Each list is one
 * group of related pairs. Group with headings and separate lists rather
 * than with one long list.
 */
export const DenseRecord: Story = {
	args: { size: 'small', columns: 3 },
	render: (args) => (
		<Box maxWidth="small">
			<Stack space="6">
				<Stack space="2">
					<Heading as="h3" size="4">
						Vehicle
					</Heading>
					<DescriptionList {...args}>
						{items(RECORD_VEHICLE)}
					</DescriptionList>
				</Stack>
				<Stack space="2">
					<Heading as="h3" size="4">
						Servicing and cover
					</Heading>
					<DescriptionList {...args}>
						{items(RECORD_SERVICE)}
					</DescriptionList>
				</Stack>
			</Stack>
		</Box>
	),
};

/** The first list the canvas holds. A decorator may render more than one. */
const firstList = (canvasElement: HTMLElement) => {
	const list = canvasElement.querySelector('dl');
	if (!list) throw new Error('no description list in the canvas');

	return list;
};

/* eslint-disable unicorn/prefer-spread -- tsconfig's `lib` has no
   `dom.iterable`, so spreading a NodeList fails typecheck. */
const termsOf = (list: Element) => Array.from(list.querySelectorAll('dt'));
const valuesOf = (list: Element) => Array.from(list.querySelectorAll('dd'));
/* eslint-enable unicorn/prefer-spread */

/** Fonts change every measurement, so read geometry only once they are in. */
const fontsReady = (element: HTMLElement) => element.ownerDocument.fonts.ready;

/** The inline-start edge of each element, to the nearest pixel. */
const inlineStarts = (elements: Element[]) =>
	elements.map((element) => Math.round(element.getBoundingClientRect().left));

/**
 * What holding a long term in its own column means, measured: no term or
 * value is wider than its cell, no term reaches its value — the value starts
 * after the term ends, or beneath it in a narrow item — every value starts
 * at the same place, and the list does not scroll sideways.
 */
const expectTermsWrapInTheirColumn = async (list: HTMLElement) => {
	const terms = termsOf(list);
	const values = valuesOf(list);

	for (const [index, term] of terms.entries()) {
		await expect(term.scrollWidth).toBeLessThanOrEqual(term.clientWidth);
		await expect(values[index].scrollWidth).toBeLessThanOrEqual(
			values[index].clientWidth,
		);

		const termBox = term.getBoundingClientRect();
		const valueBox = values[index].getBoundingClientRect();
		const beside = Math.round(valueBox.left) >= Math.round(termBox.right);
		const beneath = Math.round(valueBox.top) >= Math.round(termBox.bottom);
		await expect(beside || beneath).toBe(true);
	}

	await expect(new Set(inlineStarts(values)).size).toBe(1);
	await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
};

/**
 * German builds long compound words, and these terms are longer than the term
 * column. Each wraps inside its own cell and the values stay in line.
 *
 * A word wider than the cell has to break somewhere. The story marks its
 * copy as German (`lang="de"`), as a page in that language is, so a browser
 * with a German dictionary breaks each long term at a syllable, with a
 * hyphen. The first term also carries soft hyphens (`&shy;`, U+00AD) in its
 * translation, which do the same where the browser has no dictionary.
 * Without either, a long word breaks wherever the line runs out: still
 * inside its cell, but less kind to read.
 */
export const LongCopyGerman: Story = {
	args: { layout: 'inline', children: items(VEHICLE_DE) },
	decorators: [
		(Story) => (
			<div lang="de">
				<Story />
			</div>
		),
	],
	play: async ({ canvasElement, step }) => {
		await fontsReady(canvasElement);

		await step('long terms wrap in their own column', async () => {
			await expectTermsWrapInTheirColumn(firstList(canvasElement));
		});
	},
};

/**
 * Japanese has no spaces to break at, so a long term wraps between
 * characters — again inside its own cell.
 */
export const LongCopyJapanese: Story = {
	args: { layout: 'inline', children: items(VEHICLE_JA) },
	decorators: [
		(Story) => (
			<div lang="ja">
				<Story />
			</div>
		),
	],
	play: async ({ canvasElement, step }) => {
		await fontsReady(canvasElement);

		await step('long terms wrap in their own column', async () => {
			await expectTermsWrapInTheirColumn(firstList(canvasElement));
		});
	},
};

/** How many columns of items the list is laid out in right now. */
const columnCount = (list: Element) =>
	new Set(
		inlineStarts(
			// eslint-disable-next-line unicorn/prefer-spread -- as above
			Array.from(list.children),
		),
	).size;

/** The nearest element that holds both lists — the one to resize. */
const sharedContainer = (first: Element, second: Element) => {
	let container = first.parentElement!;
	while (!container.contains(second)) container = container.parentElement!;

	return container;
};

/**
 * A regression guard for `columns`, not a usage example. It narrows the
 * lists' container and counts the columns: never more than asked for, fewer
 * as the room runs out, one in a container too narrow for two, and never a
 * sideways scroll.
 *
 * The widths come from the base theme's space scale. At `standard` the term
 * width is space steps 12 and 7 together (96 + 32 = 128), the narrowest
 * value two of step 12 (192), the gap beside a term step 4 (16) and the
 * column gap step 6 (24). A stacked item is at least a value wide, so three
 * columns need 3 × 192 + 2 × 24 = 624 and two need 2 × 192 + 24 = 408. An
 * inline item is at least 128 + 16 + 192 = 336 wide, so three columns need
 * 3 × 336 + 2 × 24 = 1056 and two need 2 × 336 + 24 = 696. Below 336 an
 * inline item has no room for the narrowest value beside its term, and the
 * value drops beneath. A theme that changes those steps changes these numbers.
 *
 * The copy is the long German set, so every width is also tried with words
 * wider than their cells. The story sets its own widths, so one Chromatic
 * viewport is enough.
 */
export const ResponsiveColumnsTest: Story = {
	tags: TEST_TAGS,
	args: { columns: 3, children: items(VEHICLE_DE) },
	parameters: { chromatic: { viewports: [1024] } },
	render: (args) => (
		<div lang="de">
			<Stack space="6">
				<DescriptionList {...args} layout="stacked" />
				<DescriptionList {...args} layout="inline" />
			</Stack>
		</div>
	),
	play: async ({ canvasElement, step }) => {
		await fontsReady(canvasElement);

		// eslint-disable-next-line unicorn/prefer-spread -- as above
		const [stacked, inline] = Array.from(
			canvasElement.querySelectorAll('dl'),
		);
		const container = sharedContainer(stacked, inline);
		const restore = container.style.inlineSize;
		const at = async (list: Element, width: number, columns: number) => {
			container.style.inlineSize = `${width}px`;
			await expect(columnCount(list)).toBe(columns);
			await expect(list.scrollWidth).toBeLessThanOrEqual(
				list.clientWidth,
			);
		};
		const termWidth = () =>
			Math.round(termsOf(inline)[0].getBoundingClientRect().width);
		/** Whether the first inline value ends where its item ends. */
		const valueFillsItem = () =>
			Math.round(valuesOf(inline)[0].getBoundingClientRect().right) ===
			Math.round(inline.children[0].getBoundingClientRect().right);
		/** Whether the first inline value starts after the end of its term. */
		const valueIsBeside = () =>
			Math.round(valuesOf(inline)[0].getBoundingClientRect().left) >=
			Math.round(termsOf(inline)[0].getBoundingClientRect().right);

		try {
			await step('three columns while each keeps its width', async () => {
				await at(stacked, 1000, 3);
				await at(stacked, 1001, 3);
				await at(stacked, 777, 3);
				await at(stacked, 624, 3);
			});

			await step('two, then one, as the container narrows', async () => {
				await at(stacked, 623, 2);
				await at(stacked, 408, 2);
				await at(stacked, 407, 1);
				await at(stacked, 160, 1);
			});

			await step(
				'one column in a container narrower than a term',
				async () => {
					await at(stacked, 80, 1);
					await at(inline, 80, 1);
				},
			);

			await step(
				'the inline term column is the same width throughout',
				async () => {
					await at(inline, 1056, 3);
					const fullWidth = termWidth();

					for (const [width, columns] of [
						[1055, 2],
						[696, 2],
						[695, 1],
						[336, 1],
					]) {
						await at(inline, width, columns);
						await expect(termWidth()).toBe(fullWidth);
						await expect(valueIsBeside()).toBe(true);
						await expect(valueFillsItem()).toBe(true);
					}
				},
			);

			await step(
				'an inline value drops beneath its term in a narrow item',
				async () => {
					await at(inline, 335, 1);
					await expect(valueIsBeside()).toBe(false);
					await expect(valueFillsItem()).toBe(true);
					await expect(inlineStarts(valuesOf(inline))).toEqual(
						inlineStarts(termsOf(inline)),
					);
				},
			);

			await step(
				'a list as wide as its content has room for both',
				async () => {
					container.style.inlineSize = 'max-content';
					await expect(valueIsBeside()).toBe(true);
				},
			);
		} finally {
			container.style.inlineSize = restore;
		}
	},
};

type Stage = 'loading' | 'loaded' | 'translated' | 'longTerms';

const STAGE_LABELS: Record<Stage, string> = {
	loading: 'Loading',
	loaded: 'Loaded',
	translated: 'Translated',
	longTerms: 'Long terms',
};

const STAGES = Object.keys(STAGE_LABELS) as Stage[];
const GERMAN_STAGES = new Set<Stage>(['translated', 'longTerms']);

/** Each term fits one line of the term column. */
const LOADED: Pair[] = [
	{ term: 'Registration', value: '1ABC 234' },
	{ term: 'Odometer', value: formatDistance(EN, ODOMETER_KM) },
	{ term: 'Service due', value: formatDate(EN, SERVICE_DUE) },
	{ term: 'Fuel type', value: 'Diesel' },
];

/** The same four pairs at each stage, so only the copy changes. */
const STAGE_PAIRS: Record<Stage, Pair[]> = {
	loading: LOADED.map(({ term }) => ({
		term,
		value: (
			<Box width="12">
				<LoadingBox textLine />
			</Box>
		),
	})),
	loaded: LOADED,
	translated: [
		{ term: 'Kennzeichen', value: 'B AG 1234' },
		{ term: 'Laufleistung', value: formatDistance(DE, ODOMETER_KM) },
		{ term: 'Inspektion', value: formatDate(DE, SERVICE_DUE) },
		{ term: 'Kraftstoff', value: 'Diesel' },
	],
	longTerms: [
		{
			term: 'Amtliches Fahrzeugkennzeichen',
			// Long enough to wrap, so this item is taller than its neighbour.
			value: 'B AG 1234, zugelassen in Berlin-Mitte, Stellplatz 4 im Betriebshof Nord, Halle 2, Reihe C, neben der Waschanlage',
		},
		{
			term: 'Kilometerstand bei der letzten Inspektion',
			value: formatDistance(DE, ODOMETER_KM),
		},
		{
			term: 'Nächste Hauptuntersuchung',
			value: formatDate(DE, SERVICE_DUE),
		},
		{ term: 'Kraftstoffart', value: 'Diesel' },
	],
};

/**
 * Items are keyed by position here, not by term, so React keeps the same
 * elements across stages and the story measures a change of copy — not a
 * remount.
 */
const stageItems = (stage: Stage) =>
	STAGE_PAIRS[stage].map(({ term, value }, index) => (
		// eslint-disable-next-line react/no-array-index-key -- see above
		<DescriptionListItem key={index} term={term}>
			{value}
		</DescriptionListItem>
	));

/** Wide enough that every one-line term and value below stays on one line. */
const MEASURING_WIDTH = 640;

const box = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/** The block gap between each term and its value, to the nearest pixel. */
const termValueGaps = (list: Element) => {
	const values = valuesOf(list);

	return termsOf(list).map((term, index) =>
		Math.round(
			values[index].getBoundingClientRect().top -
				term.getBoundingClientRect().bottom,
		),
	);
};

/**
 * The zero-layout-shift guard. It drives one inline and one stacked list
 * through the states a details panel really passes through, and measures.
 *
 * - **Loading to loaded** — each value holds a `LoadingBox`, then the values
 *   arrive. Each `dd` reserved its line and gave its term a baseline, so both
 *   lists keep exactly the same box.
 * - **Translated** — the terms change language and still fit one line. Both
 *   lists keep the same box, and in the inline list every value starts where
 *   it did.
 * - **Long terms** — terms longer than the term column, and one value long
 *   enough to wrap. The terms wrap inside their own cells: the inline list
 *   grows taller, as any text that wraps must, but it is no wider and no
 *   value has moved sideways. In the stacked list the item beside the
 *   wrapped value is stretched to its height, and its value still sits
 *   directly under its term.
 */
export const ZeroLayoutShift: Story = {
	tags: TEST_TAGS,
	// The story measures at its own width, so one viewport is enough.
	parameters: { chromatic: { viewports: [1024] } },
	render: (args) => {
		const [stage, setStage] = useState<Stage>('loading');

		return (
			<Stack space="6">
				<FlexInline gap="2">
					{STAGES.map((name) => (
						<Button
							key={name}
							size="small"
							onClick={() => setStage(name)}
						>
							{STAGE_LABELS[name]}
						</Button>
					))}
				</FlexInline>
				{/* The last two stages are German copy, marked as German. */}
				<div lang={GERMAN_STAGES.has(stage) ? 'de' : undefined}>
					<Stack space="6">
						<DescriptionList {...args} layout="inline">
							{stageItems(stage)}
						</DescriptionList>
						<DescriptionList {...args} columns={2} layout="stacked">
							{stageItems(stage)}
						</DescriptionList>
					</Stack>
				</div>
			</Stack>
		);
	},
	play: async ({ canvas, canvasElement, step, userEvent }) => {
		await fontsReady(canvasElement);

		// eslint-disable-next-line unicorn/prefer-spread -- as above
		const [inline, stacked] = Array.from(
			canvasElement.querySelectorAll('dl'),
		);

		// Measure at one known width, whatever viewport the story is opened
		// at: in a phone-width canvas the translated terms would wrap, and a
		// term that wraps is content growing, not the layout shifting.
		const container = sharedContainer(inline, stacked);
		const restore = container.style.inlineSize;
		container.style.inlineSize = `${MEASURING_WIDTH}px`;

		const show = (name: Stage) =>
			userEvent.click(
				canvas.getAllByRole('button', { name: STAGE_LABELS[name] })[0],
			);

		try {
			const stackedBox = box(stacked);
			const inlineBox = box(inline);
			const valueStarts = inlineStarts(valuesOf(inline));
			const stackedGaps = termValueGaps(stacked);

			await step(
				'values load into the lines reserved for them',
				async () => {
					await show('loaded');
					await expect(valuesOf(inline)[0]).toHaveTextContent(
						'1ABC 234',
					);
					await expect(box(stacked)).toEqual(stackedBox);
					await expect(box(inline)).toEqual(inlineBox);
				},
			);

			await step('translated terms move nothing', async () => {
				await show('translated');
				await expect(termsOf(inline)[0]).toHaveTextContent(
					'Kennzeichen',
				);
				await expect(box(stacked)).toEqual(stackedBox);
				await expect(box(inline)).toEqual(inlineBox);
				await expect(inlineStarts(valuesOf(inline))).toEqual(
					valueStarts,
				);
			});

			await step('a long term wraps in its own cell', async () => {
				await show('longTerms');
				await expectTermsWrapInTheirColumn(inline);

				const grown = box(inline);
				await expect(grown.x).toBe(inlineBox.x);
				await expect(grown.y).toBe(inlineBox.y);
				await expect(grown.width).toBe(inlineBox.width);
				await expect(grown.height).toBeGreaterThan(inlineBox.height);
				await expect(inlineStarts(valuesOf(inline))).toEqual(
					valueStarts,
				);
			});

			await step(
				'a value stays under its term beside a taller item',
				async () => {
					await expect(box(stacked).height).toBeGreaterThan(
						stackedBox.height,
					);
					await expect(termValueGaps(stacked)).toEqual(stackedGaps);
				},
			);
		} finally {
			container.style.inlineSize = restore;
		}
	},
};

/**
 * Behaviour coverage. Kept off the docs page but left in the sidebar, so you
 * can watch the steps run in the Interactions panel.
 */
export const InteractionTest: Story = {
	...RichValues,
	tags: TEST_TAGS,
	// The same picture as `RichValues`, so one viewport is enough.
	parameters: { chromatic: { viewports: [1024] } },
	play: async ({ canvas, step, userEvent }) => {
		const terms = canvas.getAllByRole('term');
		const definitions = canvas.getAllByRole('definition');

		await step('announces every value with its term', async () => {
			await expect(terms).toHaveLength(5);
			await expect(definitions).toHaveLength(5);
			await expect(terms[0]).toHaveTextContent('Registration');
			await expect(definitions[0]).toHaveTextContent('1ABC 234');
		});

		await step('renders valid description list markup', async () => {
			const list = terms[0].closest('dl');
			await expect(list).not.toBeNull();

			for (const [index, term] of terms.entries()) {
				const group = term.parentElement!;
				await expect(term.tagName).toBe('DT');
				await expect(group.tagName).toBe('DIV');
				await expect(group.parentElement).toBe(list);
				await expect(group.children).toHaveLength(2);
				await expect(term.nextElementSibling).toBe(definitions[index]);
				await expect(definitions[index].tagName).toBe('DD');
			}
		});

		await step('adds nothing to the tab order of its own', async () => {
			const link = canvas.getAllByRole('link', {
				name: 'Priya Natarajan',
			})[0];

			await userEvent.tab();
			await expect(link).toHaveFocus();
		});
	},
};
