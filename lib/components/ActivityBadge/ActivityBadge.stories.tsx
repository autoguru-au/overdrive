import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, within } from 'storybook/test';

import { overdriveTokens } from '../../themes/theme.css';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { Table } from '../Table/Table';
import { TableCell } from '../Table/TableCell';
import { TableHeadCell } from '../Table/TableHeadCell';
import { TableRow } from '../Table/TableRow';
import { TableRowGroup } from '../Table/TableRowGroup';
import { Text } from '../Text/Text';

import {
	ActivityBadge,
	type ActivityBadgeProps,
	type ActivityBadgeStatus,
} from './ActivityBadge';

const GUIDE = `
An activity badge is a small coloured dot that says whether something is
active, pending or inactive, with the status in words beside it.

| \`status\` | Dot | Token |
| --- | --- | --- |
| \`active\` | Green | \`color.success.foreground\` |
| \`pending\` | Amber | \`color.warning.foreground\` |
| \`inactive\` | Red | \`color.alert.foreground\` |

## Activity Badge or Badge

Use an activity badge for the live state of a thing, in a status column or
beside a name: is it running, waiting or stopped. Use \`Badge\` for a
category or a count that labels content and does not change by itself.

## Saying the status in words

The dot is never the only signal. Every badge shows its status as text:
\`label\` is required, and the dot beside it is decorative. The label is the
badge's only name for assistive technology, which does not see the dot.

The type only sees that a label was passed. With an empty string, such as a
translation that has not loaded, the badge draws nothing at all: a dot is
never shown without its words.

In forced-colours mode every dot is painted like the text, so there the words
are all there is.

All copy comes from the caller, already translated. The component holds no
text of its own.

## Detail

\`detail\` is secondary text after the label, such as how long ago the status
changed. Format it for the reader's locale before passing it in, for example
with \`Intl.RelativeTimeFormat\`.

## Layout

The dot is a saturated core in a soft halo of the same hue. It holds a fixed
box, one line of text tall, and sits on the first line of the label. The detail
is set one size smaller than the label, so the status reads first. Long copy
wraps beside the dot, and the detail drops under the label when the two do not
fit on a line. Nothing is ever cut short.

The badge sits on the baseline of the text beside it. Give it clear space
from that text, more than the gap between its own dot and label, so the dot
stays with its label.

The label is body ink, so the badge is made for the page and for light
surfaces. It is not for a dark surface.

Changing the status never moves the dot or the line. The badge is as wide as
its copy, so where the label changes with the status, give the badge a place
of fixed width, such as a table column.
`;

const STATUSES = [
	'active',
	'pending',
	'inactive',
] as const satisfies readonly ActivityBadgeStatus[];

const COPY = {
	active: 'Active',
	pending: 'Pending',
	inactive: 'Inactive',
} as const satisfies Record<ActivityBadgeStatus, string>;

/** A relative time, written the way a caller would write it. */
const ago = (
	amount: number,
	locale = 'en-AU',
	unit: Intl.RelativeTimeFormatUnit = 'minute',
	style: Intl.RelativeTimeFormatStyle = 'long',
) =>
	new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style }).format(
		-amount,
		unit,
	);

/** The short form a narrow column wants: "45 min. ago". */
const agoShort = (amount: number, unit: Intl.RelativeTimeFormatUnit) =>
	ago(amount, 'en-AU', unit, 'short');

const DETAIL = ago(2);

/** How long ago each of the three statuses changed, in minutes. */
const DETAIL_AMOUNTS = [2, 12, 45] as const;

const INLINE_LEAD = 'Roadworthy inspection';

/**
 * A name and the badge that trails it, on one baseline. A story fixture only:
 * it never ships.
 */
const BASELINE_ROW = {
	alignItems: 'baseline',
	columnGap: overdriveTokens.space['3'],
	display: 'flex',
	flexWrap: 'wrap',
} as const;

const TABLE_HEADINGS = { vehicle: 'Vehicle', status: 'Status' } as const;

const SHORT_COPY = {
	active: 'On',
	pending: 'Due',
	inactive: 'Off',
} as const satisfies Record<ActivityBadgeStatus, string>;

/** One word with nowhere to break, and a column far too narrow for it. */
const UNBREAKABLE_LABEL = 'Kraftfahrzeughaftpflichtversicherung';
const NARROW_COLUMN = { inlineSize: 152 } as const;

const PERSIAN_COPY = {
	active: 'فعال',
	pending: 'در انتظار',
	inactive: 'غیرفعال',
} as const satisfies Record<ActivityBadgeStatus, string>;

/** The surfaces a badge meets besides the page: a tinted row and the subtle status fills. */
const SURFACES = [
	{ backgroundColor: 'inactive', status: 'active' },
	{ backgroundColor: 'successBackgroundSubtle', status: 'active' },
	{ backgroundColor: 'warningBackgroundSubtle', status: 'pending' },
	{ backgroundColor: 'alertBackgroundSubtle', status: 'inactive' },
] as const;

interface Vehicle {
	name: string;
	registration: string;
	status: ActivityBadgeStatus;
	changed: string;
}

const VEHICLES: Vehicle[] = [
	{
		name: 'Toyota HiLux',
		registration: '1ABC 234',
		status: 'active',
		changed: agoShort(2, 'minute'),
	},
	{
		name: 'Ford Ranger',
		registration: '1DEF 567',
		status: 'pending',
		changed: agoShort(45, 'minute'),
	},
	{
		name: 'Kia Sorento',
		registration: '1GHI 890',
		status: 'active',
		changed: agoShort(3, 'hour'),
	},
	{
		name: 'Nissan Navara',
		registration: '1JKL 123',
		status: 'inactive',
		changed: agoShort(1, 'day'),
	},
	{
		name: 'Volkswagen Amarok',
		registration: '1MNO 456',
		status: 'active',
		changed: agoShort(6, 'day'),
	},
	{
		name: 'Hyundai Staria',
		registration: '1PQR 789',
		status: 'pending',
		changed: agoShort(2, 'week'),
	},
];

const GERMAN_LABEL =
	'Wartet auf die Freigabe der Fahrzeugüberprüfung durch die zuständige Fuhrparkverwaltung';
const JAPANESE_LABEL =
	'車両点検の結果について、フリート管理部門の担当者による承認を待っています。承認されるまで、この車両を予約することはできません。';

// Fixtures for the play functions, not usage examples: they stay out of the
// docs, and they measure the canvas, so they skip the once-per-theme render.
const TEST_ONLY_TAGS = ['test', '!autodocs', 'skip-themes'];

const ROOT = '[data-od-component="activity-badge"]';

const meta = {
	title: 'Content/Activity Badge',
	component: ActivityBadge,
	tags: ['new'],
	args: {
		status: 'active',
		label: COPY.active,
	},
	argTypes: {
		status: {
			control: 'inline-radio',
			options: STATUSES,
		},
		testId: { table: { disable: true } },
	},
	parameters: {
		a11y: { test: 'error' },
		docs: {
			description: {
				component: GUIDE,
			},
		},
	},
} satisfies Meta<typeof ActivityBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

type Rect = Pick<DOMRect, 'x' | 'y' | 'width' | 'height'>;

const boxOf = (element: Element): Rect => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return { x, y, width, height };
};

/**
 * Geometry is only final once the web font has landed, so every play function
 * that measures waits for it first.
 */
const fontsIn = (canvasElement: HTMLElement) =>
	canvasElement.ownerDocument.fonts.ready;

const badgesIn = (canvasElement: HTMLElement) =>
	canvasElement.querySelectorAll<HTMLElement>(ROOT);

/** The fixed slot the dot sits in, and the dot itself. */
const indicatorOf = (badge: Element) => badge.children[0] as HTMLElement;
const dotOf = (badge: Element) => indicatorOf(badge).children[0] as HTMLElement;

/** Where the middle of an element's box is, down the page. */
const centreOf = (element: Element) => {
	const { y, height } = boxOf(element);

	return y + height / 2;
};

/** The top and bottom of the line of text a node holds. */
const lineOf = (node: Node) => {
	const range = (node.ownerDocument as Document).createRange();

	range.selectNodeContents(node);

	const { top, bottom } = range.getBoundingClientRect();

	return [top, bottom];
};

const ARIA_HIDDEN = 'aria-hidden';
const DATA_STATUS = 'data-status';

/** Something is active: a green dot with the status beside it. */
export const Standard: Story = {};

/** The three statuses side by side. */
export const AllStatuses: Story = {
	render: (args) => (
		<Stack space="3">
			{STATUSES.map((status) => (
				<ActivityBadge
					{...args}
					key={status}
					label={COPY[status]}
					status={status}
				/>
			))}
		</Stack>
	),
};

/**
 * The label with a `detail` after it: here, how long ago the status changed,
 * formatted by the caller with `Intl.RelativeTimeFormat`. The detail is
 * smaller and quieter than the label, so the status reads first.
 */
export const WithDetail: Story = {
	args: {
		detail: DETAIL,
	},
	render: (args) => (
		<Stack space="3">
			{STATUSES.map((status, index) => (
				<ActivityBadge
					{...args}
					detail={ago(DETAIL_AMOUNTS[index])}
					key={status}
					label={COPY[status]}
					status={status}
				/>
			))}
		</Stack>
	),
};

/** The least a badge holds: a dot and a two or three letter word. */
export const ShortLabel: Story = {
	render: () => (
		<Stack space="3">
			{STATUSES.map((status) => (
				<ActivityBadge
					key={status}
					label={SHORT_COPY[status]}
					status={status}
				/>
			))}
		</Stack>
	),
};

/**
 * Trailing a name, the way a page header or a list row carries it. The badge
 * sits on the baseline of the text beside it. Give it clear space from that
 * text, more than the gap between its own dot and label, so the dot stays
 * with its label.
 */
export const BesideAName: Story = {
	render: () => (
		<Stack space="3">
			<div style={BASELINE_ROW}>
				<Text color="primary" size="4" weight="bold">
					{VEHICLES[0].name}
				</Text>
				<ActivityBadge label={COPY.active} status="active" />
			</div>
			<div style={BASELINE_ROW}>
				<Text color="secondary" size="3">
					{INLINE_LEAD}
				</Text>
				<ActivityBadge
					detail={ago(2, 'en-AU', 'day')}
					label={COPY.pending}
					status="pending"
				/>
			</div>
		</Stack>
	),
};

/**
 * The densest use: a status column. Every dot holds the same box, so the
 * labels line up down the column. The name leads in body ink and the time
 * sits with the row's other small print, so each row reads name, then
 * status. Keep `detail` for a badge that stands alone.
 */
export const InATable: Story = {
	render: () => (
		<Table columnTemplate="minmax(0, 1fr) auto" padding="3">
			<TableRowGroup>
				<TableRow>
					<TableHeadCell>{TABLE_HEADINGS.vehicle}</TableHeadCell>
					<TableHeadCell>{TABLE_HEADINGS.status}</TableHeadCell>
				</TableRow>
			</TableRowGroup>
			<TableRowGroup>
				{VEHICLES.map(({ name, registration, status, changed }) => (
					<TableRow key={registration}>
						<TableCell>
							<Stack space="none">
								<Text
									color="primary"
									size="3"
									weight="semiBold"
								>
									{name}
								</Text>
								<Text color="secondary" size="2">
									{registration} · {changed}
								</Text>
							</Stack>
						</TableCell>
						<TableCell>
							<ActivityBadge
								label={COPY[status]}
								status={status}
							/>
						</TableCell>
					</TableRow>
				))}
			</TableRowGroup>
		</Table>
	),
};

/**
 * On a tinted row: a hovered or striped table row, and the subtle success,
 * warning and alert surfaces. The halo is the dot's own colour thinned, so it
 * holds on each of them.
 */
export const OnTintedSurfaces: Story = {
	render: () => (
		<Stack space="2">
			{SURFACES.map(({ backgroundColor, status }) => (
				<Box
					backgroundColor={backgroundColor}
					borderRadius="md"
					key={backgroundColor}
					padding="3"
				>
					<ActivityBadge
						detail={DETAIL}
						label={COPY[status]}
						status={status}
					/>
				</Box>
			))}
		</Stack>
	),
};

/**
 * Right to left. The badge is laid out with logical properties only, so the
 * dot leads on the right and the detail follows on the left with no change.
 */
export const RightToLeft: Story = {
	render: () => (
		<div dir="rtl" lang="fa">
			<Stack space="3">
				{STATUSES.map((status, index) => (
					<ActivityBadge
						detail={ago(DETAIL_AMOUNTS[index], 'fa')}
						key={status}
						label={PERSIAN_COPY[status]}
						status={status}
					/>
				))}
			</Stack>
		</div>
	),
};

const renderBesideShortBadge: Story['render'] = (args) => (
	<Box maxWidth="small">
		<Stack space="3">
			<ActivityBadge
				detail={DETAIL}
				label={COPY.pending}
				status="pending"
			/>
			<ActivityBadge {...args} />
		</Stack>
	</Box>
);

const playLongCopy: Story['play'] = async ({ args, canvasElement, step }) => {
	await fontsIn(canvasElement);

	// Chromatic renders the story once per theme into one document, so take
	// the first pair of badges rather than every copy.
	const badges = badgesIn(canvasElement);
	const short = badges[0];
	const long = badges[1];
	const container = long.parentElement as HTMLElement;

	await step('wraps the copy onto more lines', async () => {
		await expect(long.getBoundingClientRect().height).toBeGreaterThan(
			short.getBoundingClientRect().height,
		);
		await expect(long).toHaveTextContent(String(args.label));
		await expect(long).toHaveTextContent(String(args.detail));
	});

	await step('keeps the copy inside its container', async () => {
		await expect(container.scrollWidth).toBeLessThanOrEqual(
			container.clientWidth,
		);
		await expect(long.getBoundingClientRect().right).toBeLessThanOrEqual(
			container.getBoundingClientRect().right,
		);
	});

	await step('keeps the dot its size, on the first line', async () => {
		const shortDot = boxOf(dotOf(short));
		const longDot = boxOf(dotOf(long));

		await expect([longDot.width, longDot.height]).toEqual([
			shortDot.width,
			shortDot.height,
		]);
		await expect(longDot.x).toBeCloseTo(shortDot.x, 0);
		await expect(longDot.y - boxOf(long).y).toBeCloseTo(
			shortDot.y - boxOf(short).y,
			0,
		);
	});
};

/**
 * A long label, in German, to show the badge holds its shape with long strings. The label
 * wraps beside the dot, the detail drops under it, and the dot stays on the
 * first line.
 */
export const LongLabel: Story = {
	tags: ['test'],
	render: renderBesideShortBadge,
	args: {
		status: 'pending',
		label: GERMAN_LABEL,
		detail: ago(12, 'de-DE'),
	},
	play: playLongCopy,
};

/** A long label in Japanese, which wraps between any two characters. */
export const LongLabelInJapanese: Story = {
	tags: ['test'],
	render: renderBesideShortBadge,
	args: {
		status: 'pending',
		label: JAPANESE_LABEL,
		detail: ago(12, 'ja-JP'),
	},
	play: playLongCopy,
};

/**
 * One long word in a column narrower than it. The word breaks to stay inside
 * the column and shows in full; the dot stays on its first line.
 */
export const UnbreakableLabel: Story = {
	tags: ['test'],
	render: (args) => (
		<div style={NARROW_COLUMN}>
			<Stack space="3">
				<ActivityBadge
					detail={DETAIL}
					label={COPY.pending}
					status="pending"
				/>
				<ActivityBadge {...args} />
			</Stack>
		</div>
	),
	args: {
		status: 'inactive',
		label: UNBREAKABLE_LABEL,
		detail: ago(12, 'de-DE'),
	},
	play: playLongCopy,
};

const SURROUNDING_TEXT = 'Vehicle';

/** Accepts only what the component's props accept. */
const propsOf = (props: ActivityBadgeProps) => props;

/**
 * What assistive technology gets, an empty label, the
 * `data-status` mirror, the type contract, and that the badge takes no part
 * in the tab order.
 */
export const InteractionTest: Story = {
	tags: TEST_ONLY_TAGS,
	args: {
		status: 'pending',
		label: COPY.pending,
		detail: DETAIL,
	},
	render: (args) => (
		<Stack space="3">
			<ActivityBadge {...args} />
			<ActivityBadge detail={false} label="" status="inactive" />
			<Text as="p" size="3">
				{SURROUNDING_TEXT}{' '}
				<ActivityBadge label={COPY.active} status="active" />
			</Text>
			<Button size="small">{SURROUNDING_TEXT}</Button>
		</Stack>
	),
	play: async ({ args, canvasElement, step, userEvent }) => {
		await fontsIn(canvasElement);

		const canvas = within(canvasElement);
		const badges = badgesIn(canvasElement);
		const [labelled, inText] = [badges[0], badges[1]];

		await step('reads a visible label and hides the dot', async () => {
			await expect(
				within(labelled).getAllByText(String(args.label))[0],
			).toBeVisible();
			await expect(
				within(labelled).getAllByText(String(args.detail))[0],
			).toBeVisible();
			await expect(within(labelled).queryAllByRole('img')).toHaveLength(
				0,
			);
			await expect(indicatorOf(labelled)).toHaveAttribute(
				ARIA_HIDDEN,
				'true',
			);
		});

		await step(
			'draws nothing, not a bare dot, for an empty label',
			async () => {
				// Three badges are rendered and the one with an empty label is
				// not in the document.
				await expect(badges).toHaveLength(2);
			},
		);

		await step('mirrors the status in a data attribute', async () => {
			await expect(labelled).toHaveAttribute(DATA_STATUS, 'pending');
			await expect(inText).toHaveAttribute(DATA_STATUS, 'active');
		});

		await step('sits on the baseline of the text around it', async () => {
			const paragraph = inText.parentElement as HTMLElement;
			const surrounding = lineOf(paragraph.firstChild as Node);
			const label = lineOf(within(inText).getAllByText(COPY.active)[0]);

			// Within half a pixel: lines in different boxes can land on
			// different sub-pixels.
			await expect(label[0]).toBeCloseTo(surrounding[0], 0);
			await expect(label[1]).toBeCloseTo(surrounding[1], 0);

			// The dot is centred on that same line.
			const lineCentre = (surrounding[0] + surrounding[1]) / 2;

			await expect(
				Math.abs(centreOf(dotOf(inText)) - lineCentre),
			).toBeLessThanOrEqual(1);
			await expect(paragraph.getBoundingClientRect().height).toBeCloseTo(
				labelled.getBoundingClientRect().height,
				0,
			);
		});

		await step('takes no part in the tab order', async () => {
			await userEvent.tab();

			await expect(
				canvas.getAllByRole('button', { name: SURROUNDING_TEXT })[0],
			).toHaveFocus();
		});

		await step('refuses, as a type, a badge without a label', () => {
			// Checked by `tsc` under `bun run lint`: each line marked as an
			// expected error stops compiling if the type ever lets it through.
			const accepted = [
				propsOf({ status: 'active', label: COPY.active }),
				propsOf({
					status: 'active',
					label: COPY.active,
					detail: DETAIL,
				}),
			];
			const refused = [
				// @ts-expect-error -- no label
				propsOf({ status: 'active' }),
				propsOf({
					status: 'active',
					label: COPY.active,
					// @ts-expect-error -- no aria-label: the label is the only name
					'aria-label': COPY.active,
				}),
				// @ts-expect-error -- a label that draws nothing
				propsOf({ status: 'active', label: undefined }),
				// @ts-expect-error -- a label that may draw nothing
				propsOf({ status: 'active', label: false }),
				// @ts-expect-error -- not one of the three statuses
				propsOf({ status: 'error', label: COPY.active }),
			];

			expect(accepted).toHaveLength(2);
			expect(refused).toHaveLength(5);
		});
	},
};

/**
 * Whether the page has switched every transition off, as the visual capture
 * does: there a colour change snaps and no fade runs. It asks a probe of its
 * own, so a component that drops its transition still fails.
 */
const transitionsOff = () => {
	const probe = document.createElement('div');
	probe.style.transition = 'opacity 1s';
	document.body.append(probe);
	const off = getComputedStyle(probe).transitionProperty === 'none';
	probe.remove();
	return off;
};

interface BadgeState {
	name: string;
	props: ActivityBadgeProps;
}

/** The same copy under each status, to show the whole box holds, width too. */
const SAME_WORDS = { label: TABLE_HEADINGS.status, detail: DETAIL };

const LAYOUT_STATES: BadgeState[] = [
	{ name: 'active', props: { status: 'active', label: COPY.active } },
	{ name: 'pending', props: { status: 'pending', label: COPY.pending } },
	{ name: 'inactive', props: { status: 'inactive', label: COPY.inactive } },
	{
		name: 'pending with a detail',
		props: { status: 'pending', ...SAME_WORDS },
	},
	{
		name: 'active with the same words',
		props: { status: 'active', ...SAME_WORDS },
	},
	{
		name: 'inactive with the same words',
		props: { status: 'inactive', ...SAME_WORDS },
	},
];

const NEXT_STATE_LABEL = 'Next state';
const AFTER_BADGE_TEXT = 'Next row';

/**
 * Draws one badge in a place of fixed width, the way a table column holds it,
 * with a button that steps it through `states` in turn.
 */
const StateStepper = ({ states }: { states: BadgeState[] }) => {
	const [index, setIndex] = useState(0);
	const { name, props } = states[index];

	return (
		<Stack space="4">
			<Box maxWidth="small" overflow="auto">
				<ActivityBadge {...props} />
				<Text as="p" size="3">
					{AFTER_BADGE_TEXT}
				</Text>
			</Box>
			<Button
				onClick={() =>
					setIndex((current) => (current + 1) % states.length)
				}
				size="small"
				withDoubleClicks
			>
				{NEXT_STATE_LABEL}
			</Button>
			<Text as="p" color="secondary" size="2">
				{name}
			</Text>
		</Stack>
	);
};

StateStepper.displayName = 'StateStepper';

/**
 * A regression guard, not a usage example. The play function records the
 * badge's box, steps it through every status, with and without a label and a
 * detail, and asserts after each that nothing moved: the dot and its slot keep
 * their box, the badge keeps its place and its height, the text after it stays
 * where it was and the place holding it does not grow or scroll. The badge's
 * width follows its copy: with the same words it is the same box in every
 * status.
 *
 * It runs under `bun run test:a11y` (`--project=storybook`, real Chromium).
 * jsdom has neither layout nor stylesheets, so no unit test can reach this.
 */
export const ZeroLayoutShift: Story = {
	tags: TEST_ONLY_TAGS,
	render: () => <StateStepper states={LAYOUT_STATES} />,
	play: async ({ canvasElement, step, userEvent }) => {
		await fontsIn(canvasElement);

		const canvas = within(canvasElement);
		const badge = () => badgesIn(canvasElement)[0];
		const place = badge().parentElement as HTMLElement;
		const after = canvas.getAllByText(AFTER_BADGE_TEXT)[0];
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];

		const measure = () => {
			const { x, y, height } = boxOf(badge());

			return {
				after: boxOf(after),
				badge: { x, y, height },
				dot: boxOf(dotOf(badge())),
				indicator: boxOf(indicatorOf(badge())),
				place: boxOf(place),
				scroll: [place.scrollWidth, place.scrollHeight],
			};
		};

		const initial = measure();
		const sameWordsWidths: number[] = [];

		for (const { name, props } of LAYOUT_STATES.slice(1)) {
			await step(`holds its box: ${name}`, async () => {
				const dot = dotOf(badge());
				const status = badge().getAttribute(DATA_STATUS);
				await userEvent.click(next);
				await expect(canvas.getAllByText(name)[0]).toBeVisible();
				await expect(badge()).toHaveAttribute(
					DATA_STATUS,
					props.status,
				);
				// A new status fades the dot and its halo to its colour.
				await expect(
					dot
						.getAnimations({ subtree: true })
						.filter(
							(animation) =>
								animation instanceof CSSTransition &&
								animation.transitionProperty ===
									'background-color',
						),
				).toHaveLength(
					props.status === status || transitionsOff() ? 0 : 2,
				);

				await expect(measure()).toEqual(initial);
				await Promise.all(
					badge()
						.getAnimations({ subtree: true })
						.map(({ finished }) => finished),
				);

				if (
					props.label === SAME_WORDS.label &&
					props.detail === SAME_WORDS.detail
				) {
					sameWordsWidths.push(boxOf(badge()).width);
				}
			});
		}

		await step(
			'keeps its whole box when only the status changes',
			async () => {
				await expect(sameWordsWidths).toHaveLength(3);
				await expect(new Set(sameWordsWidths).size).toBe(1);
			},
		);

		// Ends at rest, the button included, so a snapshot never lands
		// mid-fade.
		await Promise.all(
			document.getAnimations().map(({ finished }) => finished),
		);
	},
};
