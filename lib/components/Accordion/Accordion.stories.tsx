import { InformationIcon, LockIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode, useState } from 'react';
import type { Key } from 'react-aria';
import { expect, waitFor } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import { Accordion } from './Accordion';
import { AccordionFooter } from './AccordionFooter';
import { AccordionHeader } from './AccordionHeader';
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
const TEST_TAGS = ['test', '!autodocs', 'skip-themes'];
const INLINE_RADIO = 'inline-radio';
const EXPANDED = 'aria-expanded';
const EXPAND_ALL = 'Expand all';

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

interface Category {
	id: string;
	label: string;
	guides: Guide[];
}

const CATEGORIES: Category[] = [
	{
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
		],
	},
	{
		id: 'assets',
		label: 'Assets & schedules',
		guides: [
			{
				title: 'Importing your assets',
				description:
					'How to fill in the asset template and fix upload errors.',
			},
			{
				title: 'Asset upload template',
				description:
					'The spreadsheet to fill in, with every column explained.',
			},
			{
				title: 'Setting a service schedule',
				description:
					'Time and usage intervals, and what “whichever comes first” means.',
			},
		],
	},
	{
		id: 'drivers',
		label: 'Drivers & app',
		guides: [
			{
				title: 'Adding drivers',
				description: 'Invite drivers and assign them to vehicles.',
			},
			{
				title: 'Using the driver app',
				description:
					'Log pre-start checks and report defects from a phone.',
			},
		],
	},
	{
		id: 'payments',
		label: 'Payments',
		guides: [
			{
				title: 'Paying an invoice',
				description: 'Card, direct debit and account payment options.',
			},
		],
	},
	{
		id: 'reporting',
		label: 'Reporting',
		guides: [
			{
				title: 'Exporting a report',
				description:
					'Download fleet spend and service history as a spreadsheet.',
			},
		],
	},
];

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

const guideItems = (categories: Category[]) =>
	categories.map((category) => (
		<AccordionItem key={category.id} id={category.id}>
			<AccordionHeader trailing={guideCount(category.guides.length)}>
				{category.label}
			</AccordionHeader>
			<AccordionPanel>
				{category.guides.map((guide, index) => (
					<GuideRow key={guide.title} guide={guide} index={index} />
				))}
			</AccordionPanel>
		</AccordionItem>
	));

/** Plain rows for the stories that show a behaviour, not a product. */
const sectionItems = (count: number) =>
	Array.from({ length: count }, (_, sectionIndex) => {
		const id = `section-${sectionIndex + 1}`;
		return (
			<AccordionItem key={id} id={id}>
				<AccordionHeader trailing="2 items">{`Section ${sectionIndex + 1}`}</AccordionHeader>
				<AccordionPanel>
					{['Row one', 'Row two'].map((title, index) => (
						<Row key={title} index={index}>
							<Box
								display="flex"
								flexDirection="column"
								flexGrow="1"
								gap="1"
							>
								<Text
									size="p2"
									weight="semiBold"
									color="primary"
								>
									{title}
								</Text>
								<Text size="p3" color="secondary">
									Supporting copy for this row.
								</Text>
							</Box>
							<Text size="p3" color="secondary">
								Detail
							</Text>
						</Row>
					))}
				</AccordionPanel>
			</AccordionItem>
		);
	});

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
		defaultExpandedKeys: ['getting-started', 'drivers'],
		children: guideItems(CATEGORIES),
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

/**
 * The guides list from Help & Support, with the DS-2026 library look: five
 * categories, two of them open at the same time. The count is in each header
 * button, so it is part of the accessible name: "Getting started, 2 guides".
 */
export const Standard: Story = {};

/** The line item the two quote stories share. */
const quoteLineItem = (
	<AccordionItem id="engine-mount">
		<AccordionHeader
			description={
				<>
					<Text as="span" display="block" size="p2" color="primary">
						<Text as="span" size="p2" color="secondary">
							Reason:
						</Text>{' '}
						Broken
					</Text>
					<Text as="span" display="block" size="p2" color="primary">
						<Text as="span" size="p2" color="secondary">
							Positions:
						</Text>{' '}
						N/A
					</Text>
				</>
			}
			trailing={
				<>
					<Icon icon={InformationIcon} size="medium" />
					<Icon icon={LockIcon} size="medium" />
					<VisuallyHidden as="span">
						Has a note. Locked.
					</VisuallyHidden>
				</>
			}
		>
			Engine Mount Replacement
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
						{[
							{ item: 'Labour', qty: 0, unit: 88 },
							{
								item: 'Engine mounting bracket',
								qty: 1,
								unit: 300,
							},
						].map(({ item, qty, unit }, index) => (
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
				{currency.format(300)}
			</Text>
		</AccordionFooter>
	</AccordionItem>
);

/**
 * A quote line item. The description holds the reason and the positions. The
 * trailing icons are example content: the product decides what they do. The
 * subtotal is in an `AccordionFooter`, so it stays visible when the item is
 * collapsed.
 */
export const QuoteLineItem: Story = {
	args: {
		defaultExpandedKeys: ['engine-mount'],
		children: quoteLineItem,
	},
};

/** The same line item, collapsed. The footer with the subtotal stays visible. */
export const QuoteLineItemCollapsed: Story = {
	args: {
		defaultExpandedKeys: [],
		children: quoteLineItem,
	},
};

const FAQS = [
	{
		id: 'price',
		question: 'How is the price calculated?',
		answer: "Labour is charged at the workshop's hourly rate. Parts are charged at the quoted unit price. All prices include GST.",
	},
	{
		id: 'change',
		question: 'Can I change a booking?',
		answer: 'Yes. Open the booking and choose a new date up to 24 hours before drop-off.',
	},
	{
		id: 'lock',
		question: 'What does the lock icon mean?',
		answer: 'The line item is fixed and can’t be edited on this quote.',
	},
];

/**
 * Questions and answers, in the flush style. There is no trailing content, and
 * each panel holds a paragraph with its own padding.
 */
export const Faq: Story = {
	args: {
		appearance: 'flush',
		defaultExpandedKeys: ['price'],
		children: FAQS.map(({ id, question, answer }) => (
			<AccordionItem key={id} id={id}>
				<AccordionHeader>{question}</AccordionHeader>
				<AccordionPanel>
					<Box px="5" pb="5">
						<Text as="p" size="p2" color="secondary">
							{answer}
						</Text>
					</Box>
				</AccordionPanel>
			</AccordionItem>
		)),
	},
};

/**
 * A "Show" or "Hide" label before the caret. The label is hidden from
 * assistive technology, because `aria-expanded` already announces the state.
 */
export const ShowHide: Story = {
	args: {
		appearance: 'flush',
		indicatorStyle: 'showHide',
		defaultExpandedKeys: ['section-1'],
		children: sectionItems(3),
	},
};

/**
 * An "Expand all" button above the first item. It reads "Collapse all" when
 * every enabled item is expanded. It shows only when more than one item can
 * be open.
 */
export const ExpandAll: Story = {
	args: {
		showExpandAll: true,
		defaultExpandedKeys: [],
		children: sectionItems(3),
	},
};

/** One item at a time: opening an item closes the item that was open. */
export const OneAtATime: Story = {
	args: {
		allowsMultipleExpanded: false,
		defaultExpandedKeys: ['section-1'],
		children: sectionItems(3),
	},
};

/**
 * A disabled header cannot expand or collapse its item. It keeps its place in
 * the Tab order, so focus does not jump. The card takes the inactive fill and
 * the trailing content fades.
 */
export const Disabled: Story = {
	args: {
		defaultExpandedKeys: [],
		children: (
			<>
				{sectionItems(1)}
				<AccordionItem id="disabled" isDisabled>
					<AccordionHeader trailing="2 items">
						Disabled section
					</AccordionHeader>
					<AccordionPanel>
						<Box px="5" py="4">
							<Text size="p2">
								This content is not available.
							</Text>
						</Box>
					</AccordionPanel>
				</AccordionItem>
			</>
		),
	},
};

/** The disabled state in the flush style changes the header only. */
export const DisabledFlush: Story = {
	args: { ...Disabled.args, appearance: 'flush' },
};

/** The caret before the title, with an icon. */
export const LeadingIndicator: Story = {
	args: {
		indicatorPosition: 'leading',
		defaultExpandedKeys: [],
		children: CATEGORIES.slice(0, 3).map((category) => (
			<AccordionItem key={category.id} id={category.id}>
				<AccordionHeader
					icon={<Icon icon={InformationIcon} size="medium" />}
					trailing={guideCount(category.guides.length)}
				>
					{category.label}
				</AccordionHeader>
				<AccordionPanel>
					{category.guides.map((guide, index) => (
						<GuideRow
							key={guide.title}
							guide={guide}
							index={index}
						/>
					))}
				</AccordionPanel>
			</AccordionItem>
		)),
	},
};

/**
 * Buttons in the header row, before the caret. They sit outside the heading
 * and its button, so a click on one does not toggle the item.
 */
export const HeaderActions: Story = {
	args: {
		defaultExpandedKeys: [CATEGORIES[0].id],
		children: CATEGORIES.slice(0, 3).map((category) => (
			<AccordionItem key={category.id} id={category.id}>
				<AccordionHeader
					trailing={guideCount(category.guides.length)}
					actions={
						<Button
							size="small"
							variant="secondary"
							aria-label={`Edit ${category.label}`}
						>
							Edit
						</Button>
					}
				>
					{category.label}
				</AccordionHeader>
				<AccordionPanel>
					{category.guides.map((guide, index) => (
						<GuideRow
							key={guide.title}
							guide={guide}
							index={index}
						/>
					))}
				</AccordionPanel>
			</AccordionItem>
		)),
	},
};

/**
 * Controlled state. The page holds the expanded `id`s and passes them in as
 * `expandedKeys`; `onExpandedChange` reports every change.
 */
export const Controlled: Story = {
	render: (args) => {
		const [expandedKeys, setExpandedKeys] = useState<Set<Key>>(
			() => new Set(['assets']),
		);
		return (
			<Box display="flex" flexDirection="column" gap="4">
				<Box display="flex" gap="2">
					<Button
						size="small"
						onClick={() =>
							setExpandedKeys(
								new Set(CATEGORIES.map(({ id }) => id)),
							)
						}
					>
						Open all categories
					</Button>
					<Button
						size="small"
						onClick={() => setExpandedKeys(new Set())}
					>
						Close all categories
					</Button>
				</Box>
				<Accordion
					{...args}
					expandedKeys={expandedKeys}
					onExpandedChange={setExpandedKeys}
				/>
			</Box>
		);
	},
};

/**
 * An `AccordionItem` on its own is a single disclosure with a heading. It
 * holds its own state, through `defaultExpanded` or `isExpanded`.
 */
export const StandaloneItem: Story = {
	render: () => (
		<AccordionItem defaultExpanded>
			<AccordionHeader trailing={guideCount(1)}>Payments</AccordionHeader>
			<AccordionPanel>
				<GuideRow guide={CATEGORIES[3].guides[0]} index={0} />
			</AccordionPanel>
		</AccordionItem>
	),
};

/** Finds a header button by the start of its accessible name. */
const headerNamed = (
	canvas: { getAllByRole: (role: string, options: object) => HTMLElement[] },
	label: string,
) => canvas.getAllByRole('button', { name: new RegExp(`^${label}\\b`) })[0];

/** The panel a header button controls. */
const panelOf = (button: HTMLElement) =>
	button.ownerDocument.querySelector<HTMLElement>(
		`[id="${button.getAttribute('aria-controls')}"]`,
	)!;

/**
 * Behaviour coverage. It is kept off the docs page but stays in the sidebar,
 * so you can watch the steps in the Interactions panel. Chromatic takes its
 * snapshot with reduced motion, after the steps: a panel that never finishes
 * closing without a transition shows up there.
 */
export const InteractionTest: Story = {
	tags: TEST_TAGS,
	parameters: {
		chromatic: { prefersReducedMotion: 'reduce', viewports: [1024] },
	},
	play: async ({ canvas, step, userEvent }) => {
		const gettingStarted = headerNamed(canvas, 'Getting started');
		const drivers = headerNamed(canvas, 'Drivers & app');
		const payments = headerNamed(canvas, 'Payments');
		const reporting = headerNamed(canvas, 'Reporting');

		await step('renders a heading that holds only the button', async () => {
			const heading = gettingStarted.parentElement!;
			await expect(heading.tagName).toBe('H3');
			await expect(heading.children).toHaveLength(1);
			await expect(gettingStarted).toHaveAttribute('type', 'button');
		});

		await step(
			'wires each button to the panel after its heading',
			async () => {
				const panel = panelOf(gettingStarted);
				await expect(panel).toBe(
					gettingStarted.parentElement!.nextElementSibling,
				);
				await expect(panel).toHaveAttribute('role', 'group');
				await expect(panel).toHaveAttribute(
					'aria-labelledby',
					gettingStarted.id,
				);
				await expect(panelOf(drivers)).not.toBe(panel);
			},
		);

		await step(
			'names each header with its count, after a pause',
			async () => {
				// The count is inside the button, after a visually hidden comma.
				await expect(gettingStarted).toHaveAccessibleName(
					/^Getting started\s?,\s?2 guides$/,
				);
				await expect(payments).toHaveAccessibleName(
					/^Payments\s?,\s?1 guide$/,
				);
			},
		);

		await step('hides the caret from assistive technology', async () => {
			const cue = gettingStarted.querySelector('[aria-hidden]');
			await expect(cue).not.toBeNull();
			await expect(cue?.querySelector('svg')).not.toBeNull();
		});

		await step('opens more than one item at once', async () => {
			await expect(gettingStarted).toHaveAttribute(EXPANDED, 'true');
			await expect(drivers).toHaveAttribute(EXPANDED, 'true');
			await expect(payments).toHaveAttribute(EXPANDED, 'false');
		});

		await step('keeps collapsed content out of the Tab order', async () => {
			const panel = panelOf(payments);
			await expect(panel).toHaveAttribute('hidden');
			// The browser will not focus content it does not render, so Tab
			// passes over it. `userEvent.tab()` does not model that, so ask
			// the browser directly.
			const hiddenButton = panel.querySelector('button');
			await expect(hiddenButton).not.toBeNull();
			hiddenButton?.focus();
			await expect(hiddenButton).not.toHaveFocus();
			await expect(getComputedStyle(panel).contentVisibility).toBe(
				'hidden',
			);
			// A collapsed panel takes no room.
			await expect(panel.getBoundingClientRect().height).toBe(0);
			await expect(reporting).toHaveAttribute(EXPANDED, 'false');
		});

		await step('toggles with Enter and Space, not arrow keys', async () => {
			payments.focus();
			await userEvent.keyboard('{Enter}');
			await expect(payments).toHaveAttribute(EXPANDED, 'true');
			await waitFor(() =>
				expect(panelOf(payments)).not.toHaveAttribute('hidden'),
			);

			await userEvent.keyboard('{ArrowDown}');
			await expect(payments).toHaveFocus();
			await expect(payments).toHaveAttribute(EXPANDED, 'true');

			await userEvent.keyboard(' ');
			await expect(payments).toHaveAttribute(EXPANDED, 'false');
			await waitFor(() =>
				expect(panelOf(payments)).toHaveAttribute('hidden'),
			);
		});

		await step(
			'toggles on click and keeps focus on the header',
			async () => {
				await userEvent.click(gettingStarted);
				await expect(gettingStarted).toHaveAttribute(EXPANDED, 'false');
				await expect(gettingStarted).toHaveFocus();
				// The panel is hidden once it has finished closing.
				await waitFor(() =>
					expect(panelOf(gettingStarted)).toHaveAttribute('hidden'),
				);
			},
		);
	},
};

/**
 * Group behaviour: "Expand all", one item at a time, and a disabled item.
 * It is kept off the docs page.
 */
export const GroupInteractionTest: Story = {
	tags: TEST_TAGS,
	parameters: { chromatic: { disableSnapshot: true } },
	render: () => (
		<Box display="flex" flexDirection="column" gap="6">
			<Accordion showExpandAll testId="expand-all">
				{sectionItems(2)}
				<AccordionItem id="locked" isDisabled>
					<AccordionHeader>Locked section</AccordionHeader>
					<AccordionPanel>
						<Box px="5" py="4">
							<Text size="p2">Locked content.</Text>
						</Box>
					</AccordionPanel>
				</AccordionItem>
			</Accordion>
			<Accordion
				allowsMultipleExpanded={false}
				defaultExpandedKeys={['first']}
				testId="one-at-a-time"
			>
				{['first', 'second'].map((id) => (
					<AccordionItem key={id} id={id}>
						<AccordionHeader>{`Only ${id}`}</AccordionHeader>
						<AccordionPanel>
							<Box px="5" py="4">
								<Text size="p2">{`The ${id} panel.`}</Text>
							</Box>
						</AccordionPanel>
					</AccordionItem>
				))}
			</Accordion>
		</Box>
	),
	play: async ({ canvas, step, userEvent }) => {
		await step('expands and collapses every enabled item', async () => {
			const expandAll = canvas.getAllByRole('button', {
				name: EXPAND_ALL,
			})[0];
			const sectionOne = headerNamed(canvas, 'Section 1');
			const sectionTwo = headerNamed(canvas, 'Section 2');
			const locked = headerNamed(canvas, 'Locked section');

			await userEvent.click(expandAll);
			await expect(sectionOne).toHaveAttribute(EXPANDED, 'true');
			await expect(sectionTwo).toHaveAttribute(EXPANDED, 'true');
			await expect(locked).toHaveAttribute(EXPANDED, 'false');
			await expect(expandAll).toHaveTextContent('Collapse all');

			await userEvent.click(expandAll);
			await expect(sectionOne).toHaveAttribute(EXPANDED, 'false');
			await expect(sectionTwo).toHaveAttribute(EXPANDED, 'false');
			await expect(expandAll).toHaveTextContent(EXPAND_ALL);
		});

		await step('keeps a disabled header focusable but inert', async () => {
			const locked = headerNamed(canvas, 'Locked section');
			await expect(locked).toHaveAttribute('aria-disabled', 'true');
			await expect(locked).not.toHaveAttribute('disabled');

			await userEvent.click(locked);
			await expect(locked).toHaveFocus();
			await expect(locked).toHaveAttribute(EXPANDED, 'false');

			await userEvent.keyboard('{Enter}');
			await expect(locked).toHaveAttribute(EXPANDED, 'false');
		});

		await step('opens one item at a time when asked to', async () => {
			const first = headerNamed(canvas, 'Only first');
			const second = headerNamed(canvas, 'Only second');
			await expect(first).toHaveAttribute(EXPANDED, 'true');

			await userEvent.click(second);
			await expect(second).toHaveAttribute(EXPANDED, 'true');
			await expect(first).toHaveAttribute(EXPANDED, 'false');
		});
	},
};

/** Behaviour coverage for header actions. */
export const ActionsInteractionTest: Story = {
	...HeaderActions,
	tags: TEST_TAGS,
	parameters: { chromatic: { disableSnapshot: true } },
	play: async ({ canvas, step, userEvent }) => {
		const assets = headerNamed(canvas, 'Assets & schedules');
		const edit = canvas.getAllByRole('button', {
			name: 'Edit Assets & schedules',
		})[0];

		await step('keeps the actions outside the heading', async () => {
			const heading = assets.parentElement!;
			const row = heading.parentElement!;
			await expect(heading.tagName).toBe('H3');
			await expect(heading.children).toHaveLength(1);
			await expect(heading).not.toContainElement(edit);
			await expect(row).toContainElement(edit);
			await expect(row.nextElementSibling).toBe(panelOf(assets));
		});

		await step('puts the actions before the caret', async () => {
			const row = assets.parentElement!.parentElement!;
			const cue = row.lastElementChild as HTMLElement;
			await expect(cue).toHaveAttribute('aria-hidden', 'true');
			await expect(
				edit.getBoundingClientRect().right,
			).toBeLessThanOrEqual(cue.getBoundingClientRect().left);
		});

		await step('toggles the item from the caret', async () => {
			const row = assets.parentElement!.parentElement!;
			const cue = row.lastElementChild!.getBoundingClientRect();
			const target = row.ownerDocument.elementFromPoint(
				cue.left + cue.width / 2,
				cue.top + cue.height / 2,
			);
			await expect(target).toBe(assets);
			await userEvent.click(assets);
			await expect(assets).toHaveAttribute(EXPANDED, 'true');
			await userEvent.click(assets);
			await expect(assets).toHaveAttribute(EXPANDED, 'false');
		});

		await step('does not toggle the item from an action', async () => {
			await userEvent.click(edit);
			await expect(edit).toHaveFocus();
			await expect(assets).toHaveAttribute(EXPANDED, 'false');
		});

		await step('reaches the action with Tab after the header', async () => {
			assets.focus();
			await userEvent.tab();
			await expect(edit).toHaveFocus();
		});
	},
};
