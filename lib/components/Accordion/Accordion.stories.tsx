import { InformationIcon, LockIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode } from 'react';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import { Accordion } from './Accordion';
import { AccordionFooter } from './AccordionFooter';
import { AccordionHeader, type AccordionHeaderProps } from './AccordionHeader';
import { AccordionItem } from './AccordionItem';
import { AccordionPanel } from './AccordionPanel';

const GUIDE = `
\`Accordion\` is a stack of sections. Each section has a header that expands
and collapses its panel. It follows the
[WAI-ARIA accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/):
each header is a heading that holds one \`button\`, and the panel comes
directly after that heading in the DOM.

\`\`\`tsx
<Accordion defaultExpandedKeys={['getting-started']}>
  <AccordionItem id="getting-started">
    <AccordionHeader trailing="2 guides">Getting started</AccordionHeader>
    <AccordionPanel>…</AccordionPanel>
  </AccordionItem>
</Accordion>
\`\`\`

- **More than one item can be open.** This is the default. For an accordion
  that opens one item at a time, set \`allowsMultipleExpanded={false}\`.
- **State.** Use \`defaultExpandedKeys\` for uncontrolled state. Use
  \`expandedKeys\` with \`onExpandedChange\` for controlled state. Give each item
  an \`id\` to refer to it.
- **Expand all.** Set \`showExpandAll\` to show an "Expand all" button above
  the first item. It reads "Collapse all" when every enabled item is
  expanded, and it skips disabled items. It shows only when more than one
  item can be open.
- **Disabled.** Set \`isDisabled\` on an item, or on the \`Accordion\` for every
  item. A disabled header keeps its place in the Tab order, but it does not
  expand or collapse its item.
- **Item on its own.** An \`AccordionItem\` outside an \`Accordion\` is one
  section with a heading. It holds its own state, through \`defaultExpanded\`,
  or \`isExpanded\` with \`onExpandedChange\`.
- **Heading level.** Set \`headingAs\` to one level below the heading that the
  accordion sits under. The default is \`h3\`.
- **Header content.** \`trailing\` and \`description\` are inside the button,
  so they are part of its accessible name, after a pause. Keep them short.
  Do not put a button or a link in them.
- **Header actions.** Put buttons and links for an item in \`actions\`. They
  sit in the header row before the caret, outside the heading and its button,
  so they do not toggle the item. Give each one a name that says which item it
  acts on.
- **Panel.** A collapsed panel stays mounted but is \`hidden\`, so its content
  is not in the Tab order. The panel adds no padding: give plain content its
  own padding.
- **Footer.** \`AccordionFooter\` stays visible when the item is collapsed.
  It can hold any content.
- **Keyboard.** Enter and Space toggle the focused header. Tab moves to the
  next header. There are no arrow-key shortcuts.

**Copy.** The component holds no copy of its own, except English defaults for
\`showLabel\`, \`hideLabel\`, \`expandAllLabel\` and \`collapseAllLabel\`. Pass all
copy translated. A header can set its own \`showLabel\` and \`hideLabel\`, and an
item used on its own takes them from its header. The consumer owns plural forms, such as "1 guide" and
"2 guides".
`;

const EN = 'en-AU';
const INLINE_RADIO = 'inline-radio';

/** "1 guide" or "2 guides": the consumer, not the component, owns plural forms. */
const pluralRules = new Intl.PluralRules(EN);
const guideCount = (count: number) =>
	`${count} ${pluralRules.select(count) === 'one' ? 'guide' : 'guides'}`;

/** The day a guide changed. UTC, so a snapshot reads the same anywhere. */
const UPDATED = new Date(Date.UTC(2026, 10, 28));
const formatUpdated = (date: Date) =>
	new Intl.DateTimeFormat(EN, {
		day: 'numeric',
		month: 'short',
		timeZone: 'UTC',
	}).format(date);

const currency = new Intl.NumberFormat(EN, {
	style: 'currency',
	currency: 'AUD',
});

interface Guide {
	title: string;
	description: string;
}

/** The one item that the stories show. */
const GETTING_STARTED = {
	id: 'getting-started',
	label: 'Getting started',
	guides: [
		{
			title: 'Setting up your account',
			description:
				'Set up your account, invite your team and load your fleet.',
		},
		{
			title: 'Inviting your team',
			description: 'Roles, permissions and what each one can see.',
		},
	] satisfies Guide[],
};

/** A row of content with a rule above every row but the first. */
const Row = ({ index, children }: { index: number; children: ReactNode }) => (
	<Box
		display="flex"
		alignItems="center"
		gap="4"
		px="5"
		py="4"
		borderTopWidth={index === 0 ? undefined : '1'}
		borderTopColor="default"
	>
		{children}
	</Box>
);

/** One guide: consumer content inside a panel, not part of the component. */
const GuideRow = ({ guide, index }: { guide: Guide; index: number }) => (
	<Row index={index}>
		<Box display="flex" flexDirection="column" flexGrow="1" gap="1">
			<Box
				display="flex"
				alignItems="baseline"
				flexWrap="wrap"
				columnGap="2"
			>
				<Text size="p2" weight="semiBold" color="primary">
					{guide.title}
				</Text>
				<Text size="p3" color="secondary">
					{/* A real page passes a translated template here. */}
					{`Updated ${formatUpdated(UPDATED)}`}
				</Text>
			</Box>
			<Text size="p3" color="secondary">
				{guide.description}
			</Text>
		</Box>
		<Button
			size="small"
			variant="primary"
			appearance="outlined"
			aria-label={`Open ${guide.title}`}
		>
			Open
		</Button>
	</Row>
);

/** The "Getting started" item. An icon or actions go in its header. */
const guideItem = (
	header: Pick<AccordionHeaderProps, 'icon' | 'actions'> = {},
) => (
	<AccordionItem id={GETTING_STARTED.id}>
		<AccordionHeader
			{...header}
			trailing={guideCount(GETTING_STARTED.guides.length)}
		>
			{GETTING_STARTED.label}
		</AccordionHeader>
		<AccordionPanel>
			{GETTING_STARTED.guides.map((guide, index) => (
				<GuideRow key={guide.title} guide={guide} index={index} />
			))}
		</AccordionPanel>
	</AccordionItem>
);

const meta = {
	title: 'Components/Accordion',
	component: Accordion,
	subcomponents: {
		AccordionItem,
		AccordionHeader,
		AccordionPanel,
		AccordionFooter,
	},
	tags: ['new'],
	parameters: {
		// Every story here must pass axe, with no rule waived.
		a11y: { test: 'error' },
		docs: {
			description: { component: GUIDE },
		},
	},
	decorators: [(Story) => <Box maxWidth="medium">{Story()}</Box>],
	args: {
		allowsMultipleExpanded: true,
		appearance: 'card',
		headingAs: 'h3',
		indicatorPosition: 'trailing',
		indicatorStyle: 'caret',
		isDisabled: false,
		showExpandAll: false,
		defaultExpandedKeys: [GETTING_STARTED.id],
		children: guideItem(),
	},
	argTypes: {
		appearance: { control: INLINE_RADIO, options: ['card', 'flush'] },
		headingAs: {
			control: INLINE_RADIO,
			options: ['h2', 'h3', 'h4', 'h5', 'h6'],
		},
		indicatorPosition: {
			control: INLINE_RADIO,
			options: ['leading', 'trailing'],
		},
		indicatorStyle: {
			control: INLINE_RADIO,
			options: ['caret', 'showHide'],
		},
		children: { control: false },
		indicator: { control: false },
		expandedKeys: { control: false },
		defaultExpandedKeys: { control: false },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The states that Standard and Flush show, one accordion each. */
const STATES = [
	{ label: 'Collapsed', isExpanded: false, isDisabled: false },
	{ label: 'Expanded', isExpanded: true, isDisabled: false },
	{ label: 'Disabled', isExpanded: false, isDisabled: true },
];

/**
 * Renders one accordion for each state, with the same item in each. The
 * controls change all of them.
 */
const renderStates = (itemId: string, item: ReactNode): Story['render'] =>
	function States(args) {
		return (
			<Box display="flex" flexDirection="column" gap="6">
				{STATES.map(({ label, isExpanded, isDisabled }) => (
					<Box
						key={label}
						display="flex"
						flexDirection="column"
						gap="2"
					>
						<Text size="p3" weight="semiBold" color="secondary">
							{label}
						</Text>
						<Accordion
							{...args}
							isDisabled={isDisabled || args.isDisabled}
							defaultExpandedKeys={isExpanded ? [itemId] : []}
						>
							{item}
						</Accordion>
					</Box>
				))}
			</Box>
		);
	};

/**
 * One accordion in each state: collapsed, expanded and disabled. The count is
 * in the header button, so it is part of the accessible name: "Getting
 * started, 2 guides". A disabled header cannot expand or collapse, but it
 * keeps its place in the Tab order.
 */
export const Standard: Story = {
	render: renderStates(GETTING_STARTED.id, guideItem()),
};

interface QuoteLine {
	item: string;
	qty: number;
	unit: number;
}

interface QuoteJob {
	id: string;
	title: string;
	reason: string;
	positions: string;
	isLocked?: boolean;
	lines: QuoteLine[];
}

const QUOTE_JOBS: QuoteJob[] = [
	{
		id: 'engine-mount',
		title: 'Engine Mount Replacement',
		reason: 'Broken',
		positions: 'N/A',
		isLocked: true,
		lines: [
			{ item: 'Labour', qty: 0, unit: 88 },
			{ item: 'Engine mounting bracket', qty: 1, unit: 300 },
		],
	},
	{
		id: 'brake-pads',
		title: 'Brake Pad Replacement',
		reason: 'Worn',
		positions: 'Front',
		lines: [
			{ item: 'Labour', qty: 1, unit: 88 },
			{ item: 'Front brake pads', qty: 1, unit: 120 },
		],
	},
];

/** A label and its value on one line of a header description. */
const DescriptionLine = ({
	label,
	value,
}: {
	label: string;
	value: string;
}) => (
	<Text as="span" display="block" size="p2" color="primary">
		<Text as="span" size="p2" color="secondary">
			{label}
		</Text>{' '}
		{value}
	</Text>
);

/** One quote line item: consumer content, not part of the component. */
const quoteLineItem = ({
	id,
	title,
	reason,
	positions,
	isLocked,
	lines,
}: QuoteJob) => (
	<AccordionItem key={id} id={id}>
		<AccordionHeader
			description={
				<>
					<DescriptionLine label="Reason:" value={reason} />
					<DescriptionLine label="Positions:" value={positions} />
				</>
			}
			trailing={
				isLocked ? (
					<>
						<Icon icon={InformationIcon} size="medium" />
						<Icon icon={LockIcon} size="medium" />
						<VisuallyHidden as="span">
							Has a note. Locked.
						</VisuallyHidden>
					</>
				) : undefined
			}
		>
			{title}
		</AccordionHeader>
		<AccordionPanel>
			<Box px="5" py="4">
				<Box as="table" width="full">
					<thead>
						<tr>
							<Box as="th" textAlign="left" py="3">
								<Text
									size="p3"
									weight="semiBold"
									color="secondary"
								>
									Item
								</Text>
							</Box>
							{[
								'Qty',
								'Unit price (inc GST)',
								'Total (inc GST)',
							].map((heading) => (
								<Box
									as="th"
									key={heading}
									textAlign="right"
									py="3"
									pl="2"
								>
									<Text
										size="p3"
										weight="semiBold"
										color="secondary"
									>
										{heading}
									</Text>
								</Box>
							))}
						</tr>
					</thead>
					<tbody>
						{lines.map(({ item, qty, unit }, index) => (
							<Box
								as="tr"
								key={item}
								borderTopWidth={index === 0 ? undefined : '1'}
								borderTopColor="default"
							>
								<Box as="td" py="3">
									<Text size="p2" color="primary">
										{item}
									</Text>
								</Box>
								{[
									{ column: 'qty', value: String(qty) },
									{
										column: 'unit',
										value: currency.format(unit),
									},
									{
										column: 'total',
										value: currency.format(qty * unit),
									},
								].map(({ column, value }) => (
									<Box
										as="td"
										key={column}
										textAlign="right"
										py="3"
										pl="2"
									>
										<Text size="p2" color="primary">
											{value}
										</Text>
									</Box>
								))}
							</Box>
						))}
					</tbody>
				</Box>
			</Box>
		</AccordionPanel>
		<AccordionFooter>
			<Text size="p3" weight="semiBold" color="secondary">
				Subtotal (inc GST)
			</Text>
			<Text size="p1" weight="bold" color="primary">
				{currency.format(
					lines.reduce((sum, { qty, unit }) => sum + qty * unit, 0),
				)}
			</Text>
		</AccordionFooter>
	</AccordionItem>
);

/**
 * Quote line items. The description holds the reason and the positions. The
 * trailing icons are example content: the product decides what they do. The
 * subtotal is in an `AccordionFooter`, so it stays visible when the item is
 * collapsed, as on the second item.
 */
export const QuoteLineItems: Story = {
	args: {
		defaultExpandedKeys: [QUOTE_JOBS[0].id],
		children: QUOTE_JOBS.map((job) => quoteLineItem(job)),
	},
};

const FAQ = {
	id: 'price',
	question: 'How is the price calculated?',
	answer: "Labour is charged at the workshop's hourly rate. Parts are charged at the quoted unit price. All prices include GST.",
};

/**
 * The flush style in each state, with a question and its answer. A "Show" or
 * "Hide" label sits before the caret. The label is hidden from assistive
 * technology, because `aria-expanded` already announces the state. The panel
 * holds a paragraph with its own padding. In this style, the disabled state
 * changes the header only.
 */
export const Flush: Story = {
	args: {
		appearance: 'flush',
		indicatorStyle: 'showHide',
	},
	render: renderStates(
		FAQ.id,
		<AccordionItem id={FAQ.id}>
			<AccordionHeader>{FAQ.question}</AccordionHeader>
			<AccordionPanel>
				<Box px="5" pb="5">
					<Text as="p" size="p2" color="secondary">
						{FAQ.answer}
					</Text>
				</Box>
			</AccordionPanel>
		</AccordionItem>,
	),
};

/**
 * The caret before the title, with an icon, in each state: collapsed,
 * expanded and disabled.
 */
export const LeadingIndicator: Story = {
	args: {
		indicatorPosition: 'leading',
	},
	render: renderStates(
		GETTING_STARTED.id,
		guideItem({ icon: <Icon icon={InformationIcon} size="medium" /> }),
	),
};

/**
 * A button in the header row, before the caret, in each state: collapsed,
 * expanded and disabled. The button sits outside the heading and its button,
 * so a click on it does not toggle the item. It stays usable when the item is
 * disabled.
 */
export const HeaderActions: Story = {
	render: renderStates(
		GETTING_STARTED.id,
		guideItem({
			actions: (
				<Button
					size="small"
					variant="secondary"
					aria-label={`Edit ${GETTING_STARTED.label}`}
				>
					Edit
				</Button>
			),
		}),
	),
};
