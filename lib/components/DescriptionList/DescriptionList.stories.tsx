import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode, useState } from 'react';
import { expect } from 'storybook/test';

import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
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
  beside, in a term column of fixed width. An item too narrow for both puts
  the value beneath.
- **\`columns\`** — the most columns of items. The list drops to fewer when its
  container is too narrow, following the container rather than the viewport.
  It needs a width to follow: in a flex row, let the list grow.
- **\`size\`** — \`small\` for dense panels and side sheets.

**Copy.** The component holds no text. Pass terms already translated and
values already formatted with \`Intl\` — the stories below format their numbers
and dates that way.

**Nothing moves.** In the \`inline\` layout a long or translated term wraps
inside its own column instead of pushing the values along. Every value
reserves one line at the list's size, so a one-line value that loads late
moves nothing around it. Give a value with nothing to show a translated
placeholder, such as "Not recorded", rather than leaving it empty.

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
 * values line up down the list and stay put whatever the terms say. Narrow
 * the canvas until an item has no room for both, and each value drops
 * beneath its term.
 */
export const Inline: Story = {
	args: { layout: 'inline' },
};

/**
 * Up to two columns, filled row by row. Narrow the canvas and the list drops
 * to one column on its own.
 */
export const TwoColumns: Story = {
	args: { columns: 2 },
};

/** Up to three columns — two, then one, as the container narrows. */
export const ThreeColumns: Story = {
	args: { columns: 3 },
};

/**
 * Columns work in the `inline` layout too. Each column keeps its own fixed
 * term column, and the list needs more room before it adds a column.
 */
export const InlineTwoColumns: Story = {
	args: { layout: 'inline', columns: 2 },
};

/** A smaller type scale and tighter rows, for dense panels and side sheets. */
export const Small: Story = {
	args: { size: 'small' },
};

/** `small` in the `inline` layout. The term column keeps its width. */
export const InlineSmall: Story = {
	args: { layout: 'inline', size: 'small' },
};

/**
 * A value is any content: emphasised text, a link, several lines. A value
 * with nothing to show gets a translated placeholder rather than an empty
 * cell.
 */
export const RichValues: Story = {
	args: {
		layout: 'inline',
		children: items([
			{ term: 'Registration', value: '1ABC 234' },
			{
				term: 'Status',
				value: (
					<Text color="primary" weight="semiBold">
						Active
					</Text>
				),
			},
			{
				term: 'Assigned driver',
				value: (
					<TextLink href="#driver" variant="primary">
						Priya Natarajan
					</TextLink>
				),
			},
			{
				term: 'Garaged at',
				value: (
					<Stack space="none">
						<Text color="primary">12 Depot Road</Text>
						<Text color="primary">Eagle Farm QLD 4009</Text>
					</Stack>
				),
			},
			{ term: 'Fleet number', value: 'Not recorded' },
		]),
	},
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
 * A word wider than the cell has to break somewhere. The first term carries
 * soft hyphens (`&shy;`, U+00AD) in its translation, so it breaks at a
 * syllable with a hyphen. The second has none, so it breaks wherever the line
 * runs out — still inside its cell, but less kind to read. Put soft hyphens
 * in long translated terms.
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
 * The widths come from the base theme's space scale, where the term width
 * is space step 12 (96), the gap beside a term step 4 (16) and the column
 * gap step 6 (24). A stacked item is at least a term wide, so three columns
 * need 3 × 96 + 2 × 24 = 336 and two need 2 × 96 + 24 = 216. An inline item
 * is at least 2 × 96 + 16 = 208 wide, so three columns need
 * 3 × 208 + 2 × 24 = 672 and two need 2 × 208 + 24 = 440. Below 208 an
 * inline item has no room for a value as wide as its term, and the value
 * drops beneath. A theme that changes those steps changes these numbers.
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
		<Stack space="6">
			<DescriptionList {...args} layout="stacked" />
			<DescriptionList {...args} layout="inline" />
		</Stack>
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
				await at(stacked, 336, 3);
			});

			await step('two, then one, as the container narrows', async () => {
				await at(stacked, 335, 2);
				await at(stacked, 216, 2);
				await at(stacked, 215, 1);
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
					await at(inline, 672, 3);
					const fullWidth = termWidth();

					for (const [width, columns] of [
						[671, 2],
						[440, 2],
						[439, 1],
						[208, 1],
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
					await at(inline, 207, 1);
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

/** Each term fits one line of the term column. */
const LOADED: Pair[] = [
	{ term: 'Registration', value: '1ABC 234' },
	{ term: 'Odometer', value: formatDistance(EN, ODOMETER_KM) },
	{ term: 'Service due', value: formatDate(EN, SERVICE_DUE) },
	{ term: 'Fuel type', value: 'Diesel' },
];

/** The same four pairs at each stage, so only the copy changes. */
const STAGE_PAIRS: Record<Stage, Pair[]> = {
	loading: LOADED.map(({ term }) => ({ term, value: null })),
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
 * - **Loading to loaded** — the values arrive. Each `dd` reserved its line, so
 *   both lists keep exactly the same box.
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
				<DescriptionList {...args} layout="inline">
					{stageItems(stage)}
				</DescriptionList>
				<DescriptionList {...args} columns={2} layout="stacked">
					{stageItems(stage)}
				</DescriptionList>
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
