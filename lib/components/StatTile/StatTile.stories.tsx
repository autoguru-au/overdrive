import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { overdriveTokens } from '../../themes/theme.css';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { LoadingBox } from '../LoadingBox/LoadingBox';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import { StatTile, type StatTileProps } from './StatTile';

const GUIDE = `
\`StatTile\` shows one figure with its name: a count, a total, an average. An
optional unit, a delta against an earlier figure and a caption sit around it.

**Every word and every figure is yours.** The component holds no copy and
formats nothing. Format \`value\` for the user's locale, for example with
\`Intl.NumberFormat\`, and pass translated copy for the rest. The value asks the
font for tabular figures, so its digits share a width wherever the font has
them.

**Direction and meaning are separate.** \`delta.trend\` points the arrow and
\`delta.tone\` picks the colour, because a falling cost is good news. The arrow
is decorative and hidden from assistive technology, so \`delta.text\` must say
which way the figure moved.

**The figure leads.** The value is the largest, heaviest line. Its name sits
quietly above it, the delta follows in colour, and the caption is the smallest
line of all.

**Only what you pass takes room.** A tile with a label and a value alone is a
compact one. Copy too long for its line wraps and the tile grows, rather than
be cut off.

**Tiles in a grid line up.** Put tiles straight into a CSS grid, with nothing
else in it, and each row of tiles shares its four lines. A label that wraps in
one tile lowers the figure in all of them, so the figures stay on one line,
and so do the lines under them where the tiles carry the same lines. Anywhere
else a tile keeps to itself.

**Give the figure room.** A tile half a phone wide fits a figure of about
eight characters, such as \`$186,420\`. Past that, use compact notation
(\`$1.28M\`) or one column. A figure wider than its tile breaks onto a second
line as a last resort.

**Loading moves nothing.** There is no loading prop. Pass a placeholder as
\`value\`, such as a \`LoadingBox\` in an inline-block wrapper, with a text
alternative of its own. Do the same for \`delta.text\` and leave
\`delta.trend\` out, so no arrow claims a direction before it is known. Each
line keeps its height, so the tile stays still when the figures arrive.

**Keep the delta short.** A few words, such as \`Down 4.2%\`, keep it one
line and second to the figure. A delta that wraps to three lines outweighs
the figure it describes.

**Long words.** A word too long for the tile breaks where it has to. For a
long compound, put soft hyphens (\`&shy;\`) at its joins and it breaks there,
with a hyphen.

**A group, or a list item.** By default the tile is a \`div\` exposed as a group
named by its label. For a set of figures, render the tiles as \`li\` inside a
\`ul\` so assistive technology announces how many there are, and give that
\`ul\` \`role="list"\`: Safari stops announcing a list that has no markers.

**Unit placement is a locale matter.** \`unit\` is set after the value, a space
apart. Where a
locale puts it first, or joins the two another way, format both into \`value\`
and leave \`unit\` out.
`;

const INLINE_RADIO = 'inline-radio';
const ROOT_SELECTOR = '[data-od-component="stat-tile"]';

/* The sample figures are formatted the way a consumer would format them. */
const LOCALE = 'en-AU';
const wholeDollars = new Intl.NumberFormat(LOCALE, {
	style: 'currency',
	currency: 'AUD',
	maximumFractionDigits: 0,
});
const dollarsAndCents = new Intl.NumberFormat(LOCALE, {
	style: 'currency',
	currency: 'AUD',
});
const wholeNumber = new Intl.NumberFormat(LOCALE);

const TOTAL_SPEND_LABEL = 'Total spend';
const TOTAL_SPEND_VALUE = wholeDollars.format(186_420);
const PERIOD_CAPTION = 'Last 12 months';
const FIGURES_LABEL = 'Fleet figures';
const JOBS_LABEL = 'Jobs';
const JOBS_VALUE = wholeNumber.format(412);
const AVERAGE_COST_LABEL = 'Average cost per job';
const AVERAGE_COST_VALUE = dollarsAndCents.format(149.4);

const DELTA_DOWN_GOOD: StatTileProps['delta'] = {
	text: 'Down 4.2% on last year',
	trend: 'down',
	tone: 'positive',
};
const DELTA_UP_BAD: StatTileProps['delta'] = {
	text: 'Up 6.8% on last year',
	trend: 'up',
	tone: 'negative',
};
const DELTA_FLAT: StatTileProps['delta'] = {
	text: 'No change on last year',
	trend: 'flat',
};

/**
 * Lays tiles out the way a dashboard does: stacked on a narrow viewport, in
 * equal columns from the desktop breakpoint up. The row stretches its tiles
 * to one height unless `alignItems` says otherwise.
 */
const TileRow = ({
	alignItems = 'stretch',
	children,
}: {
	alignItems?: 'start' | 'stretch';
	children: React.ReactNode;
}) => (
	<Box
		alignItems={alignItems}
		display="grid"
		gap="3"
		gridAutoColumns="1fr"
		gridAutoFlow={['row', 'row', 'column']}
	>
		{children}
	</Box>
);

/**
 * Story fixtures only: they never ship. A single tile sits in a box about as
 * wide as a dashboard column, and long copy in a narrower one, so it has to
 * wrap at every viewport.
 */
const COLUMN = { maxInlineSize: '20rem' } as const;
const NARROW_COLUMN = { maxInlineSize: '16rem' } as const;

const inColumn: Decorator = (Story) => (
	<div style={COLUMN}>
		<Story />
	</div>
);

const inNarrowColumn: Decorator = (Story) => (
	<div style={NARROW_COLUMN}>
		<Story />
	</div>
);

/**
 * A dashboard grid: as many columns as fit, none narrower than a short
 * figure needs. Two columns on a phone.
 */
const DASHBOARD_GRID = {
	display: 'grid',
	gap: overdriveTokens.space['3'],
	gridTemplateColumns: 'repeat(auto-fit, minmax(8.5rem, 1fr))',
} as const;

const LOADING_LABEL = 'Loading';

/**
 * Overdrive's `LoadingBox` in an inline-block wrapper, so it sits in the
 * value line the way a figure does, with any unit beside it. It is as tall as
 * the digits and about as wide as a figure, and no taller, so it does not
 * make that line taller. The box is decorative: the label beside it is what
 * assistive technology reads while the figure loads.
 */
const ValuePlaceholder = ({ label }: { label: string }) => (
	<>
		<Box aria-hidden as="span" display="inline-block" width="12">
			<LoadingBox height="5" />
		</Box>
		<VisuallyHidden as="span">{label}</VisuallyHidden>
	</>
);

/**
 * The delta's placeholder: one bar on the delta's line. It has no text
 * alternative of its own, because the value's placeholder already says the
 * tile is loading.
 */
const DELTA_PLACEHOLDER: StatTileProps['delta'] = {
	text: (
		<Box aria-hidden as="span" display="inline-block" width="11">
			<LoadingBox />
		</Box>
	),
};

const meta = {
	title: 'Content/Stat Tile',
	component: StatTile,
	tags: ['new'],
	parameters: {
		a11y: {
			// Everything here must pass axe, so a violation fails the story
			// test rather than sitting in the panel.
			test: 'error',
		},
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		label: TOTAL_SPEND_LABEL,
		value: TOTAL_SPEND_VALUE,
		delta: DELTA_DOWN_GOOD,
		caption: PERIOD_CAPTION,
	},
	argTypes: {
		as: { control: INLINE_RADIO, options: ['div', 'li'] },
		delta: { control: 'object' },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof StatTile>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The full set: label, value, delta and caption. Spend fell, which is good
 * news, so the arrow points down and the tone is positive.
 */
export const Standard: Story = {
	decorators: [inColumn],
};

/**
 * The least a tile holds: only `label` and `value` are required. The tile is
 * as tall as those two lines, with nothing held open under the figure.
 */
export const LabelAndValue: Story = {
	decorators: [inColumn],
	args: { delta: undefined, caption: undefined },
};

/**
 * `unit` sits after the value on the same baseline, in smaller and quieter
 * type.
 */
export const WithUnit: Story = {
	decorators: [inColumn],
	args: {
		label: 'Distance travelled',
		value: wholeNumber.format(48_210),
		unit: 'km',
		delta: undefined,
	},
};

/**
 * Neither line, the delta alone, the caption alone, and both. Each tile holds
 * only its own lines, and a caption with no delta moves up to sit under the
 * figure. Side by side, the row stretches them to one height and the spare
 * room goes under the last line.
 */
export const OptionalLines: Story = {
	render: (args) => (
		<TileRow>
			<StatTile {...args} caption={undefined} delta={undefined} />
			<StatTile {...args} caption={undefined} />
			<StatTile {...args} delta={undefined} />
			<StatTile {...args} />
		</TileRow>
	),
};

/**
 * A story that draws several tiles takes them as an arg too, so their copy
 * can be changed from the controls like any other. `listLabel` names the list
 * the tiles sit in, where there is one.
 */
type TilesArgs = StatTileProps & {
	tiles: ReadonlyArray<Partial<StatTileProps> & { label: string }>;
	listLabel?: string;
};

type TilesStory = StoryObj<TilesArgs>;

/**
 * `trend` points the arrow and `tone` picks the colour. They are separate
 * because the direction does not say whether a change is welcome: spend that
 * falls is `down` and `positive`, breakdowns that rise are `up` and
 * `negative`. `tone` defaults to `neutral`.
 */
export const TrendAndTone: TilesStory = {
	args: {
		delta: undefined,
		caption: 'Year on year',
		tiles: [
			{
				label: 'Vehicles available',
				value: wholeNumber.format(1248),
				delta: { text: 'Up 3.1%', trend: 'up', tone: 'positive' },
			},
			{
				label: 'Breakdowns',
				value: wholeNumber.format(47),
				delta: { text: 'Up 6.8%', trend: 'up', tone: 'negative' },
			},
			{
				label: TOTAL_SPEND_LABEL,
				value: TOTAL_SPEND_VALUE,
				delta: { text: 'Down 4.2%', trend: 'down', tone: 'positive' },
			},
			{
				label: 'On-time services',
				value: wholeNumber.format(412),
				delta: { text: 'Down 2.4%', trend: 'down', tone: 'negative' },
			},
			{
				label: JOBS_LABEL,
				value: JOBS_VALUE,
				delta: { text: 'Up 1.2%', trend: 'up' },
			},
			{
				label: 'Cost per job',
				value: AVERAGE_COST_VALUE,
				delta: { text: 'No change', trend: 'flat' },
			},
		],
	},
	render: ({ tiles, ...args }) => (
		<TileRow>
			{tiles.map((tile) => (
				<StatTile key={tile.label} {...args} {...tile} />
			))}
		</TileRow>
	),
};

/**
 * While the figures load, placeholders hold the value line and the delta
 * line, and the delta draws no arrow. The label and caption are known up
 * front, so they show. The tile is the same size as the loaded one.
 */
export const Loading: Story = {
	decorators: [inColumn],
	args: {
		value: <ValuePlaceholder label={LOADING_LABEL} />,
		delta: DELTA_PLACEHOLDER,
	},
	argTypes: {
		value: { control: false },
		delta: { control: false },
	},
};

const NOT_AVAILABLE = 'Not available';

const COULD_NOT_LOAD = 'Could not load';

/**
 * A dash for a figure there is none of. It is set as a glyph, in body-copy
 * weight and secondary ink, so it is not taken for a loading bar. The words
 * beside it are what assistive technology reads.
 */
const missingValue = (words: string) => (
	<>
		<Text aria-hidden color="secondary" size="7" weight="normal">
			–
		</Text>
		<VisuallyHidden as="span">{words}</VisuallyHidden>
	</>
);

/**
 * The values at the edges: a zero, a figure below zero, set with a true minus
 * sign, a figure there is no data for, and one that failed to load. The last
 * two show a dash, with a text alternative for it and the reason in the
 * caption. The failure says so in the alert colour, and in words.
 */
export const EdgeValues: TilesStory = {
	args: {
		delta: undefined,
		tiles: [
			{
				label: 'Breakdowns',
				value: wholeNumber.format(0),
				delta: { text: 'No change', trend: 'flat' },
				caption: PERIOD_CAPTION,
			},
			{
				label: 'Budget remaining',
				value: wholeDollars.format(-4210).replace('-', '−'),
				delta: { text: 'Down 12.5%', trend: 'down', tone: 'negative' },
				caption: PERIOD_CAPTION,
			},
			{
				label: AVERAGE_COST_LABEL,
				value: missingValue(NOT_AVAILABLE),
				caption: 'No jobs in this period',
			},
			{
				label: 'On-time services',
				value: missingValue(COULD_NOT_LOAD),
				caption: (
					<Text color="alertText" size="2">
						{COULD_NOT_LOAD}
					</Text>
				),
			},
		],
	},
	argTypes: { value: { control: false } },
	render: ({ tiles, ...args }) => (
		<TileRow>
			{tiles.map((tile) => (
				<StatTile key={tile.label} {...args} {...tile} />
			))}
		</TileRow>
	),
};

/**
 * The densest use: a dashboard grid, two columns on a phone. Short deltas and
 * no captions keep each tile to three lines. The tiles sit straight in the
 * grid, so each row shares its lines: where one label wraps, the figures
 * beside it still line up. The longest figure here, eight characters, is
 * about what a tile half a phone wide holds.
 */
export const InADashboard: TilesStory = {
	args: {
		caption: undefined,
		delta: undefined,
		tiles: [
			{
				label: 'Vehicles',
				value: wholeNumber.format(1248),
				delta: { text: 'Up 3.1%', trend: 'up', tone: 'positive' },
			},
			{
				label: 'On the road',
				value: wholeNumber.format(1173),
				delta: { text: 'Up 1.4%', trend: 'up', tone: 'positive' },
			},
			{
				label: 'In the workshop',
				value: wholeNumber.format(58),
				delta: { text: 'Up 6.8%', trend: 'up', tone: 'negative' },
			},
			{
				label: 'Overdue services',
				value: wholeNumber.format(17),
				delta: { text: 'Down 2.4%', trend: 'down', tone: 'positive' },
			},
			{
				label: JOBS_LABEL,
				value: JOBS_VALUE,
				delta: { text: 'No change', trend: 'flat' },
			},
			{
				label: 'Spend',
				value: TOTAL_SPEND_VALUE,
				delta: { text: 'Down 4.2%', trend: 'down', tone: 'positive' },
			},
		],
	},
	render: ({ tiles, ...args }) => (
		<div style={DASHBOARD_GRID}>
			{tiles.map((tile) => (
				<StatTile key={tile.label} {...args} {...tile} />
			))}
		</div>
	),
};

/** Story fixture only: two tiles, each half a phone wide. */
const HALF_PHONE_GRID = {
	display: 'grid',
	gap: overdriveTokens.space['3'],
	gridTemplateColumns: 'repeat(2, 8.5rem)',
} as const;

/**
 * Tiles half a phone wide, at their fullest. The first holds every line and
 * a unit. The second holds a figure too long for it: ten characters break
 * onto a second line, as a last resort, where about eight fit. The third and
 * fourth are the remedies: compact notation, in millions or in thousands.
 */
export const NarrowTiles: TilesStory = {
	args: {
		tiles: [
			{
				label: 'Distance travelled',
				value: wholeNumber.format(48_210),
				unit: 'km',
				delta: { text: 'Up 3.1%', trend: 'up' },
			},
			{
				label: 'Fleet value',
				value: wholeDollars.format(1_284_650),
				delta: { text: 'Down 4.2%', trend: 'down', tone: 'negative' },
			},
			{
				label: 'Fleet value',
				value: '$1.28M',
				delta: { text: 'Down 4.2%', trend: 'down', tone: 'negative' },
			},
			{
				label: 'Fleet value',
				value: '$1,285k',
				delta: { text: 'Down 4.2%', trend: 'down', tone: 'negative' },
			},
		],
	},
	render: ({ tiles, ...args }) => (
		<div style={HALF_PHONE_GRID}>
			{tiles.map((tile, index) => (
				// eslint-disable-next-line react/no-array-index-key -- a fixed fixture whose labels repeat on purpose.
				<StatTile key={index} {...args} {...tile} />
			))}
		</div>
	),
};

/**
 * A set of figures is a list. With `as="li"` each tile is a plain list item
 * inside the consumer's `ul`, so assistive technology announces the list and
 * how many figures it holds.
 *
 * The list carries `role="list"`. Overdrive's reset removes the markers, and
 * Safari stops announcing a list without markers unless it has the role.
 */
export const AsListItems: TilesStory = {
	args: {
		as: 'li',
		delta: undefined,
		listLabel: FIGURES_LABEL,
		tiles: [
			{ label: TOTAL_SPEND_LABEL, value: TOTAL_SPEND_VALUE },
			{ label: JOBS_LABEL, value: JOBS_VALUE },
			{ label: AVERAGE_COST_LABEL, value: AVERAGE_COST_VALUE },
		],
	},
	render: ({ tiles, listLabel, ...args }) => (
		<Box
			aria-label={listLabel}
			as="ul"
			display="grid"
			gap="3"
			gridAutoColumns="1fr"
			gridAutoFlow={['row', 'row', 'column']}
			role="list"
		>
			{tiles.map((tile) => (
				<StatTile key={tile.label} {...args} {...tile} />
			))}
		</Box>
	),
};

/**
 * Asserts that the tile's copy stays inside it: no box in the tile reaches
 * past the tile's edges, and no box holds text wider than itself.
 */
const expectNoInlineOverflow = async (canvasElement: HTMLElement) => {
	const root = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR);
	await expect(root).not.toBeNull();

	const { left, right } = root!.getBoundingClientRect();

	// eslint-disable-next-line unicorn/prefer-spread -- the TypeScript `lib` here has no `dom.iterable`, so a NodeList cannot be spread.
	for (const element of [root!, ...Array.from(root!.querySelectorAll('*'))]) {
		// A word too long for its box spills out of it without moving the
		// box, so the box's own edges do not show it. Its scroll width does.
		await expect(element.scrollWidth).toBeLessThanOrEqual(
			element.clientWidth,
		);

		const box = element.getBoundingClientRect();
		// Nothing is drawn for a box with no area, and it reports no place.
		if (box.width === 0 && box.height === 0) continue;

		// Sub-pixel layout lands a fraction either side of the edge.
		await expect(box.left).toBeGreaterThanOrEqual(left - 1);
		await expect(box.right).toBeLessThanOrEqual(right + 1);
	}
};

/**
 * German sets long compound words. The label here is one word, wider than
 * the tile, and it breaks inside the tile rather than spill out of it.
 */
export const LongCopyInGerman: Story = {
	decorators: [inNarrowColumn],
	args: {
		// Soft hyphens at the joins of the compound: it breaks there, with a
		// hyphen, rather than wherever the line runs out.
		label: 'Kraftfahrzeug\u00ADhaftpflicht\u00ADversicherungs\u00ADbeitrag',
		value: new Intl.NumberFormat('de-DE', {
			style: 'currency',
			currency: 'EUR',
		}).format(1_284_650),
		delta: {
			text: 'Rückgang um 4,2 % gegenüber dem Vorjahreszeitraum',
			trend: 'down',
			tone: 'positive',
		},
		caption: 'Abrechnungszeitraum: die letzten zwölf Monate',
	},
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		await step('long words wrap inside the tile', async () => {
			await expectNoInlineOverflow(canvasElement);
		});
	},
};

/**
 * Japanese has no spaces to break on. Lines still break between characters
 * and stay inside the tile.
 */
export const LongCopyInJapanese: Story = {
	decorators: [inNarrowColumn],
	args: {
		label: '車両1台あたりの平均整備費用',
		// `ja-JP` formats yen with the full-width sign, which carries blank
		// space on its left: the half-width sign starts on the label's edge.
		value: new Intl.NumberFormat('ja-JP', {
			style: 'currency',
			currency: 'JPY',
		})
			.format(128_465_000)
			.replace('￥', '¥'),
		delta: {
			text: '前年同期と比べて4.2%減少しました',
			trend: 'down',
			tone: 'positive',
		},
		caption: '集計期間：直近12か月（消費税を除く）',
	},
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		await step('lines break inside the tile', async () => {
			await expectNoInlineOverflow(canvasElement);
		});
	},
};

/**
 * In a right-to-left language the tile mirrors: every line starts on the
 * right, the arrow leads the delta from the right, and the unit follows the
 * figure on its left.
 */
export const RightToLeft: Story = {
	decorators: [
		(Story) => (
			<div dir="rtl" lang="fa" style={COLUMN}>
				<Story />
			</div>
		),
	],
	args: {
		label: 'مجموع هزینه‌ها',
		value: wholeNumber.format(186_420),
		unit: 'تومان',
		delta: {
			text: 'کاهش 4.2% نسبت به سال گذشته',
			trend: 'down',
			tone: 'positive',
		},
		caption: '12 ماه گذشته',
	},
};

const MARKED_UP_CENTS = '.40';
const MARKED_UP_LEAD = 'Down';
const MARKED_UP_FIGURE = '4.2%';
const MARKED_UP_TAIL = 'on last year';

/**
 * A figure with its cents set smaller, the way `Intl.NumberFormat`'s
 * `formatToParts` lets a consumer build it.
 */
const MARKED_UP_VALUE = (
	<>
		{wholeDollars.format(186_420)}
		<Text color="secondary" size="4" weight="semiBold">
			{MARKED_UP_CENTS}
		</Text>
	</>
);

/** A delta whose figure is picked out from the words around it. */
const MARKED_UP_DELTA: StatTileProps['delta'] = {
	text: (
		<>
			{MARKED_UP_LEAD} <strong>{MARKED_UP_FIGURE}</strong>{' '}
			{MARKED_UP_TAIL}
		</>
	),
	trend: 'down',
	tone: 'positive',
};

/** The height of one line of the text an element is set in. */
const oneLineOf = (line: Element) =>
	Number.parseFloat(getComputedStyle(line).lineHeight);

/**
 * A regression guard, not a usage example. Every line here is one token with
 * nowhere to break, wider than the column: a compound with no soft hyphens
 * and a figure with no separators. Only the tile's own wrapping keeps them
 * inside it.
 */
export const UnbrokenCopy: Story = {
	tags: ['test', '!autodocs'],
	decorators: [inNarrowColumn],
	args: {
		label: 'Kraftfahrzeughaftpflichtversicherungsbeitrag',
		value: '1284650000000000000000',
		unit: 'Kilometerpauschalbeträge',
		delta: {
			text: 'Vorjahresvergleichszeitraumsveränderung',
			trend: 'down',
			tone: 'negative',
		},
		caption: 'Abrechnungszeitraumsübersichtszusammenfassung',
	},
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		await step(
			'a token with no break point wraps inside the tile',
			async () => {
				await expectNoInlineOverflow(canvasElement);
			},
		);
	},
};

/**
 * The slots take marked-up text as well as plain strings. The pieces stay one
 * run of text: nothing is pulled apart, spaced out or wrapped on its own.
 */
export const MarkedUpCopy: Story = {
	// A fixture for the play function rather than a usage example.
	tags: ['test', '!autodocs'],
	decorators: [inColumn],
	args: {
		value: MARKED_UP_VALUE,
		delta: MARKED_UP_DELTA,
	},
	argTypes: {
		value: { control: false },
		delta: { control: false },
	},
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		const tile = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR)!;
		const value = tile.children[1];
		const delta = tile.children[2];

		await step(
			'the marked-up part of the value stays in its line',
			async () => {
				const cents = within(tile).getAllByText(MARKED_UP_CENTS)[0];

				await expect(getComputedStyle(cents).display).toBe('inline');
				await expect(value.getBoundingClientRect().height).toBe(
					oneLineOf(value),
				);
			},
		);

		await step(
			'the marked-up part of the delta stays in its line',
			async () => {
				const figure = within(tile).getAllByText(MARKED_UP_FIGURE)[0];

				await expect(getComputedStyle(figure).display).toBe('inline');
				await expect(delta.getBoundingClientRect().height).toBe(
					oneLineOf(delta),
				);
			},
		);
	},
};

/**
 * The component's contract, checked in a real browser: a group named by its
 * label, the lines in reading order, a decorative arrow, tabular figures, and
 * a list item that stays a list item. The tile is not interactive, so the
 * keyboard has nothing to stop on.
 *
 * The tabular figures step checks what the component asks of the font. Whether
 * digits then share a width depends on the font having the feature.
 */
export const InteractionTest: TilesStory = {
	tags: ['test', '!autodocs'],
	args: {
		unit: 'AUD',
		listLabel: FIGURES_LABEL,
		tiles: [
			{ label: TOTAL_SPEND_LABEL },
			{ label: JOBS_LABEL, value: JOBS_VALUE, unit: undefined },
		],
	},
	render: ({ tiles, listLabel, ...args }) => (
		<Stack space="5">
			<StatTile {...args} />
			<Box
				aria-label={listLabel}
				as="ul"
				display="grid"
				gap="3"
				role="list"
			>
				{tiles.map((tile) => (
					<StatTile key={tile.label} {...args} {...tile} as="li" />
				))}
			</Box>
		</Stack>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const group = canvas.getAllByRole('group', {
			name: args.label as string,
		})[0];

		await step('the tile is a group named by its label', async () => {
			await expect(group).toHaveAttribute(
				'data-od-component',
				'stat-tile',
			);
			await expect(group.tagName).toBe('DIV');
		});

		await step(
			'label, value, delta and caption read in that order',
			async () => {
				const lines = Array.from(
					group.children,
					(line) => line.textContent,
				);

				await expect(lines).toEqual([
					args.label,
					`${args.value as string} ${args.unit as string}`,
					args.delta?.text,
					args.caption,
				]);
			},
		);

		await step(
			'the trend arrow is hidden from assistive technology',
			async () => {
				const arrow = group.querySelector('svg');

				await expect(arrow).toHaveAttribute('aria-hidden', 'true');
			},
		);

		await step('the value asks for tabular figures', async () => {
			const value = within(group).getAllByText(args.value as string)[0];

			await expect(getComputedStyle(value).fontVariantNumeric).toContain(
				'tabular-nums',
			);
		});

		await step('a list item tile stays a list item', async () => {
			const list = canvas.getAllByRole('list', {
				name: args.listLabel,
			})[0];

			await expect(within(list).getAllByRole('listitem')).toHaveLength(
				args.tiles.length,
			);
			await expect(within(list).queryAllByRole('group')).toHaveLength(0);
		});

		await step('no tile takes keyboard focus', async () => {
			await userEvent.tab();

			// The canvas holds nothing but tiles and the list around them.
			await expect(canvasElement.contains(document.activeElement)).toBe(
				false,
			);
		});
	},
};

/* -------------------------------------------------------------------------
 * Zero layout shift
 * ---------------------------------------------------------------------- */

/**
 * The states the tile is driven through, in order. Each holds the label of
 * the control that selects it and the props it sets on top of the story's.
 */
const VIEWS = {
	bare: { control: 'Loaded', props: {} },
	unit: { control: 'With a unit', props: { unit: 'AUD' } },
	negative: { control: 'With bad news', props: { delta: DELTA_UP_BAD } },
	flat: { control: 'With a flat delta', props: { delta: DELTA_FLAT } },
	loading: {
		control: 'Loading',
		props: {
			value: <ValuePlaceholder label={LOADING_LABEL} />,
			delta: DELTA_PLACEHOLDER,
		},
	},
	loadingUnit: {
		control: 'Loading with a unit',
		props: {
			value: <ValuePlaceholder label={LOADING_LABEL} />,
			unit: 'AUD',
			delta: DELTA_PLACEHOLDER,
		},
	},
	marked: {
		control: 'With marked-up copy',
		props: { value: MARKED_UP_VALUE, delta: MARKED_UP_DELTA },
	},
} as const satisfies Record<
	string,
	{ control: string; props: Partial<StatTileProps> }
>;

type View = keyof typeof VIEWS;

const VIEW_ORDER = Object.keys(VIEWS) as View[];

/** One tile whose optional lines are switched by the controls under it. */
const SwitchableTile = (args: StatTileProps) => {
	const [view, setView] = useState<View>('bare');

	return (
		<Stack space="4">
			<Box maxWidth="small">
				<StatTile {...args} {...VIEWS[view].props} />
			</Box>
			{/* Below the tile, so nothing the controls do can move it. */}
			<FlexInline gap="2">
				{VIEW_ORDER.map((name) => (
					<Button
						key={name}
						onClick={() => setView(name)}
						size="small"
						withDoubleClicks
						variant={name === view ? 'primary' : 'secondary'}
					>
						{VIEWS[name].control}
					</Button>
				))}
			</FlexInline>
		</Stack>
	);
};

/** The box an element occupies, as plain numbers that compare by value. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/**
 * A regression guard, not a usage example. It records the box of the tile, of
 * its label and of its value line, then drives a tile that keeps all four
 * lines through its states: a unit, another delta, a flat delta, a loading
 * value with and without a unit, and marked-up copy. It asserts that none of
 * the three boxes ever changes.
 *
 * It renders once rather than once per theme, because the geometry is read
 * off a single tile, and at the wide Chromatic viewport only: the claim holds
 * while each line of copy fits on one line, which a narrow viewport does not
 * promise.
 */
export const ZeroLayoutShift: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: {
		// Colour contrast inside the controls belongs to `Button` and the
		// theme, not to this component. Every other rule still applies to
		// them, and every rule applies to the tile.
		a11y: {
			config: {
				rules: [
					{
						id: 'color-contrast',
						selector: ':not(button, button *)',
					},
				],
			},
		},
		chromatic: { viewports: [1024] },
	},
	render: (args) => <SwitchableTile {...args} />,
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const tile = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR)!;
		const boxes = () => ({
			tile: boxOf(tile),
			label: boxOf(tile.children[0]),
			value: boxOf(tile.children[1]),
		});

		const resting = boxes();

		for (const view of VIEW_ORDER.filter((name) => name !== 'bare')) {
			await step(`nothing moves: ${VIEWS[view].control}`, async () => {
				await userEvent.click(
					canvas.getAllByRole('button', {
						name: VIEWS[view].control,
					})[0],
				);
				// A weight used for the first time is asked for now.
				await document.fonts.ready;

				await expect(tile.isConnected).toBe(true);
				await expect(boxes()).toEqual(resting);
			});
		}

		await step('going back to the loaded tile moves nothing', async () => {
			await userEvent.click(
				canvas.getAllByRole('button', {
					name: VIEWS.bare.control,
				})[0],
			);

			await expect(boxes()).toEqual(resting);
		});
	},
};
