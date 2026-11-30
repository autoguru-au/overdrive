import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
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
| \`pending\` | Amber, with a short pulse | \`color.warning.foreground\` |
| \`inactive\` | Red | \`color.alert.foreground\` |

## Saying the status in words

The dot is never the only signal. Every badge carries its status as text, and
the type refuses a badge that passes neither of these:

- \`label\` shows the status beside the dot. The dot is then decorative.
- \`aria-label\` names the dot where it stands alone. With a \`label\` as
  well, assistive technology reads the \`aria-label\` in place of the label,
  so keep that label to text.

The type only sees that something was passed. An empty string, such as a
translation that has not loaded, still leaves a bare dot.

A dot on its own gives sighted people nothing but its hue. Keep it for places
where the status is also written nearby, such as under a column heading or
beside a legend. In forced-colours mode every dot is painted like the text, so
there the words are all there is.

All copy comes from the caller, already translated. The component holds no
text of its own.

## Detail

\`detail\` is secondary text after the label, such as how long ago the status
changed. Format it for the reader's locale before passing it in, for example
with \`Intl.RelativeTimeFormat\`.

## Layout

The dot holds a fixed box, one line of text tall, and sits on the first line
of the label. The badge sits on the baseline of the text around it. Long copy
wraps beside the dot, and the detail drops under the label when the two do not
fit on a line.

Changing the status never moves the dot or the line. The badge is as wide as
its copy, so where the label changes with the status, give the badge a place
of fixed width, such as a table column.

## Motion

A pending dot pulses three times and then rests. The pulse stays inside the
dot's box. People who have asked for reduced motion get a still dot. The pulse
starts again each time a badge becomes pending, so a status that flips back
and forth keeps it moving.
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
const ago = (minutes: number, locale = 'en-AU') =>
	new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(
		-minutes,
		'minute',
	);

const DETAIL = ago(2);

const GERMAN_LABEL =
	'Wartet auf die Freigabe der Fahrzeugüberprüfung durch die zuständige Fuhrparkverwaltung';
const JAPANESE_LABEL =
	'車両点検の結果について、フリート管理部門の担当者による承認を待っています。承認されるまで、この車両を予約することはできません。';

const TEST_ONLY_TAGS = ['test', '!autodocs', 'skip-themes'];

const ROOT = '[data-od-component="activity-badge"]';

const meta = {
	title: 'Primitives/Indicators/ActivityBadge',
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
		// Snapshots take the still dot, so they do not depend on where the
		// pulse is when the capture happens.
		chromatic: { prefersReducedMotion: 'reduce' },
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

const motionIsReduced = () =>
	globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Something is active: a green dot with the status beside it. */
export const Standard: Story = {};

/**
 * Something is on its way: an amber dot. It pulses three times when it
 * appears, then rests.
 */
export const Pending: Story = {
	args: {
		status: 'pending',
		label: COPY.pending,
	},
};

/** Something has stopped: a red dot. */
export const Inactive: Story = {
	args: {
		status: 'inactive',
		label: COPY.inactive,
	},
};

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
 * formatted by the caller with `Intl.RelativeTimeFormat`.
 */
export const WithDetail: Story = {
	args: {
		detail: DETAIL,
	},
};

/**
 * The dot on its own, named by `aria-label`. Sighted people get only its hue,
 * so use it where the status is also written nearby.
 */
export const WithoutVisibleLabel: Story = {
	args: {
		label: undefined,
		'aria-label': COPY.active,
	},
	render: (args) => (
		<Stack space="3">
			{STATUSES.map((status) => (
				<ActivityBadge
					{...args}
					aria-label={COPY[status]}
					key={status}
					status={status}
				/>
			))}
		</Stack>
	),
};

/** The dot named by `aria-label`, with only the `detail` beside it. */
export const DetailWithoutVisibleLabel: Story = {
	args: {
		label: undefined,
		'aria-label': COPY.active,
		detail: DETAIL,
	},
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
 * German copy, to show the badge holds its shape with long strings. The label
 * wraps beside the dot, the detail drops under it, and the dot stays on the
 * first line.
 */
export const LongCopyGerman: Story = {
	render: renderBesideShortBadge,
	args: {
		status: 'pending',
		label: GERMAN_LABEL,
		detail: ago(12, 'de-DE'),
	},
	play: playLongCopy,
};

/** The same with Japanese copy, which has no spaces to break at. */
export const LongCopyJapanese: Story = {
	render: renderBesideShortBadge,
	args: {
		status: 'pending',
		label: JAPANESE_LABEL,
		detail: ago(12, 'ja-JP'),
	},
	play: playLongCopy,
};

const NAMED_LABEL = 'Online';
const NAMED_ARIA_LABEL = 'Active: connected to the depot';
const SURROUNDING_TEXT = 'Vehicle';

/** Accepts only what the component's props accept. */
const propsOf = (props: ActivityBadgeProps) => props;

/**
 * What assistive technology gets in each of the labelling modes, the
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
			<ActivityBadge aria-label={COPY.active} status="active" />
			<ActivityBadge
				aria-label={NAMED_ARIA_LABEL}
				detail={DETAIL}
				label={NAMED_LABEL}
				status="active"
			/>
			<ActivityBadge
				aria-label={COPY.inactive}
				detail={false}
				label=""
				status="inactive"
			/>
			<Text as="p" size="3">
				{SURROUNDING_TEXT}{' '}
				<ActivityBadge label={COPY.active} status="active" />{' '}
				<ActivityBadge aria-label={COPY.active} status="active" />
			</Text>
			<Button size="small">{SURROUNDING_TEXT}</Button>
		</Stack>
	),
	play: async ({ args, canvasElement, step, userEvent }) => {
		await fontsIn(canvasElement);

		const canvas = within(canvasElement);
		const badges = badgesIn(canvasElement);
		const [labelled, dotOnly, named] = [badges[0], badges[1], badges[2]];
		const [empty, inText, dotInText] = [badges[3], badges[4], badges[5]];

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

		await step('names a dot that stands alone', async () => {
			const image = within(dotOnly).getAllByRole('img', {
				name: COPY.active,
			})[0];

			await expect(image).toBe(indicatorOf(dotOnly));
			await expect(dotOnly.children).toHaveLength(1);
		});

		await step(
			'reads the aria-label in place of a visible label, and keeps the detail',
			async () => {
				await expect(
					within(named).getAllByRole('img', {
						name: NAMED_ARIA_LABEL,
					}),
				).toHaveLength(1);
				await expect(
					within(named).getAllByText(NAMED_LABEL)[0],
				).toHaveAttribute(ARIA_HIDDEN, 'true');
				await expect(
					within(named).getAllByText(DETAIL)[0],
				).not.toHaveAttribute(ARIA_HIDDEN);
			},
		);

		await step('draws nothing for an empty label or detail', async () => {
			await expect(empty.children).toHaveLength(1);
			await expect(
				within(empty).getAllByRole('img', { name: COPY.inactive }),
			).toHaveLength(1);
		});

		await step('mirrors the status in a data attribute', async () => {
			await expect(labelled).toHaveAttribute(DATA_STATUS, 'pending');
			await expect(dotOnly).toHaveAttribute(DATA_STATUS, 'active');
			await expect(empty).toHaveAttribute(DATA_STATUS, 'inactive');
		});

		await step('sits on the baseline of the text around it', async () => {
			const paragraph = inText.parentElement as HTMLElement;
			const surrounding = lineOf(paragraph.firstChild as Node);
			const label = lineOf(within(inText).getAllByText(COPY.active)[0]);

			// Within half a pixel: lines in different boxes can land on
			// different sub-pixels.
			await expect(label[0]).toBeCloseTo(surrounding[0], 0);
			await expect(label[1]).toBeCloseTo(surrounding[1], 0);

			// The dot is centred on that same line, with or without a label.
			const lineCentre = (surrounding[0] + surrounding[1]) / 2;

			await expect(
				Math.abs(centreOf(dotOf(inText)) - lineCentre),
			).toBeLessThanOrEqual(1);
			await expect(
				Math.abs(centreOf(dotOf(dotInText)) - lineCentre),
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

		await step('refuses, as a type, a badge with nothing to read', () => {
			// Checked by `tsc` under `yarn lint`: each line marked as an
			// expected error stops compiling if the type ever lets it through.
			const accepted = [
				propsOf({ status: 'active', label: COPY.active }),
				propsOf({ status: 'active', 'aria-label': COPY.active }),
				propsOf({
					status: 'active',
					label: false,
					'aria-label': COPY.active,
				}),
			];
			const refused = [
				// @ts-expect-error -- neither a label nor an aria-label
				propsOf({ status: 'active' }),
				// @ts-expect-error -- a label that draws nothing, and no aria-label
				propsOf({ status: 'active', label: undefined }),
				// @ts-expect-error -- a label that may draw nothing, and no aria-label
				propsOf({ status: 'active', label: false }),
				// @ts-expect-error -- not one of the three statuses
				propsOf({ status: 'error', label: COPY.active }),
			];

			expect(accepted).toHaveLength(3);
			expect(refused).toHaveLength(4);
		});
	},
};

interface BadgeState {
	name: string;
	props: ActivityBadgeProps;
}

/** The same copy under each status, to show the whole box holds, width too. */
const SAME_WORDS = { label: COPY.pending, detail: DETAIL };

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
	{
		name: 'active dot only',
		props: { status: 'active', 'aria-label': COPY.active },
	},
	{
		name: 'pending dot only',
		props: { status: 'pending', 'aria-label': COPY.pending },
	},
	{
		name: 'inactive dot only',
		props: { status: 'inactive', 'aria-label': COPY.inactive },
	},
	{
		name: 'inactive dot with a detail',
		props: {
			status: 'inactive',
			'aria-label': COPY.inactive,
			detail: DETAIL,
		},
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
			<p>{name}</p>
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
 * status, and so is a dot on its own.
 *
 * While the pending dot pulses, it checks the pulse too: only `transform` and
 * `opacity` are animated, on a pseudo-element, for under five seconds, and
 * not at all for people who asked for reduced motion.
 *
 * It runs under `yarn test:a11y` (`--project=storybook`, real Chromium).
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
		const dotOnlyWidths: number[] = [];
		const sameWordsWidths: number[] = [];

		for (const { name, props } of LAYOUT_STATES.slice(1)) {
			await step(`holds its box: ${name}`, async () => {
				await userEvent.click(next);
				await expect(canvas.getAllByText(name)[0]).toBeVisible();
				await expect(badge()).toHaveAttribute(
					DATA_STATUS,
					props.status,
				);

				await expect(measure()).toEqual(initial);

				if (badge().children.length === 1) {
					dotOnlyWidths.push(boxOf(badge()).width);
				}

				if (
					props.label === SAME_WORDS.label &&
					props.detail === SAME_WORDS.detail
				) {
					sameWordsWidths.push(boxOf(badge()).width);
				}
			});

			if (props.status !== 'pending') continue;

			await step(`pulses without moving anything: ${name}`, async () => {
				const animations = dotOf(badge()).getAnimations({
					subtree: true,
				});

				if (motionIsReduced()) {
					await expect(animations).toHaveLength(0);

					return;
				}

				await expect(animations).toHaveLength(1);

				const effect = animations[0].effect as KeyframeEffect;
				const animated = new Set(
					effect
						.getKeyframes()
						.flatMap((keyframe) => Object.keys(keyframe)),
				);

				for (const key of [
					'composite',
					'computedOffset',
					'easing',
					'offset',
				]) {
					animated.delete(key);
				}

				await expect(effect.pseudoElement).toBe('::after');
				await expect([...animated].toSorted()).toEqual([
					'opacity',
					'transform',
				]);
				await expect(
					Number(effect.getComputedTiming().activeDuration),
				).toBeLessThanOrEqual(5000);
				await expect(measure()).toEqual(initial);
			});
		}

		await step(
			'keeps its whole box when only the status changes',
			async () => {
				await expect(sameWordsWidths).toHaveLength(3);
				await expect(new Set(sameWordsWidths).size).toBe(1);
			},
		);

		await step('keeps a dot on its own the same box', async () => {
			const indicatorWidth = initial.indicator.width;

			await expect(dotOnlyWidths).toEqual([
				indicatorWidth,
				indicatorWidth,
				indicatorWidth,
			]);
		});
	},
};
