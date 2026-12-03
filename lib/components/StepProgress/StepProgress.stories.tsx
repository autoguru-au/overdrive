import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Inline } from '../Inline/Inline';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { StepProgress, type StepProgressProps } from './StepProgress';
import { StepProgressItem } from './StepProgressItem';

const GUIDE = `
\`StepProgress\` tells the user where they are in a multi-step flow — a
checkout, a wizard, a long form — as a numbered sequence joined by connectors.

> ⚠️ **It reports position, it does not navigate.** Nothing in it is clickable.

\`activeStep\` is the whole model. The component holds no state: move the user
forward or back by changing that number. In the default \`steps\` variant there
is deliberately **no completed state** — a step the user has already been
through looks exactly like one they have not reached yet. The \`stages\`
variant does show where the user has been: the stages ahead of the current one
fade.

**Completed tick (opt-in).** \`completedIndicator="tick"\` swaps the number of
every step behind the current one for a green tick on a tinted circle ringed in
green. The three states then read in order: the current step is solid, a
finished step is ringed in green, and a step still to come is ringed in grey.
With \`onDark\` a finished step is a solid green circle with a white tick.
The circle keeps its size, so moving through the flow shifts nothing. A tick
that replaces a number fades in as it grows to size, except for people who ask
their system for less motion. Pass
\`completedLabel\` with it: it is not drawn, it is the completed state in words
for assistive technology, so the state never rests on the tick alone.

**Group labels (opt-in).** In the \`vertical\` layout, \`groupLabels\` puts a
heading above the first step of each group — \`{ 1: 'Account', 4: 'Fleet' }\`.
The connector into a step that starts a group is left out, so each group reads
as its own run. The list still holds one item per step. Set \`groupLabelLevel\`
to make each label a real heading at the level that fits the page's outline;
unset, each label is text.

**Copy.** Every word on screen and every word read out arrives through props:
\`steps\`, \`groupLabels\`, \`completedLabel\` and \`aria-label\`. Pass translated
text for all four.

Layout and sizing options are covered in the props table below. Each variant
is documented next to its example. The single circle-and-label primitive,
\`StepProgressItem\`, is exported for layouts this component does not cover —
its props are on the **StepProgressItem** tab of the props table. It is purely
presentational: it carries no list or current-position semantics, so you have
to supply those yourself.
`;

const STEPS = ['Your details', 'Vehicle', 'Booking', 'Payment'];

const INLINE_RADIO = 'inline-radio';

const meta = {
	title: 'Primitives/Indicators/Step Progress',
	component: StepProgress,
	subcomponents: { StepProgressItem },
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		steps: STEPS,
		activeStep: 2,
	},
	argTypes: {
		variant: {
			control: INLINE_RADIO,
			options: ['steps', 'stages'],
		},
		activeStep: {
			control: { type: 'number', min: 1, max: 8, step: 1 },
		},
		completedIndicator: {
			control: INLINE_RADIO,
			options: ['number', 'tick'],
		},
		groupLabels: { control: 'object' },
		layout: {
			control: INLINE_RADIO,
			options: ['horizontal', 'vertical'],
		},
		size: { control: INLINE_RADIO, options: ['large', 'small'] },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof StepProgress>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Each step is a circle carrying its 1-based position, with an optional label.
 * The current step's circle fills, its number goes bold and its label goes
 * semibold. Connectors — a caret in horizontal layout, a short rule in
 * vertical — are drawn between steps, never before the first or after the
 * last, and are hidden from assistive technology.
 */
export const Standard: Story = {};

/**
 * Steps run down with their labels beside the circles. Horizontal is the
 * tighter layout, but it needs labels of one to three words — when they no
 * longer fit, switch to `vertical` rather than letting them wrap, which
 * pushes the circles out of alignment.
 */
export const Vertical: Story = {
	args: { layout: 'vertical' },
};

/**
 * The flat, text-only row from the design's `Stages` set — no circles, carets
 * between the names. Unlike the default variant, it does show where the user
 * has been: past stages sit at full strength, the current one goes semibold,
 * and upcoming stages fade along with the caret leading into each. Always
 * horizontal at one size — `layout`, `size` and `hideLabels` have no effect.
 */
export const Stages: Story = {
	args: { variant: 'stages' },
};

/** The design covers three to five steps. */
export const StepCounts: Story = {
	render: (args) => (
		<Stack space="7">
			{[3, 4, 5].map((count) => (
				<Stack key={count} space="3">
					<Text size="3" color="soft">
						{`${count} steps`}
					</Text>
					<StepProgress
						{...args}
						activeStep={2}
						aria-label={`Progress with ${count} steps`}
						steps={[
							'Your details',
							'Vehicle',
							'Booking',
							'Payment',
							'Confirm',
						].slice(0, count)}
					/>
				</Stack>
			))}
		</Stack>
	),
};

/**
 * `hideLabels` is the last resort for a width neither layout survives. The
 * labels stay in the accessibility tree, so a screen reader still hears them —
 * but bare numbers say nothing about the flow, so reach for `vertical` first.
 */
export const LabelsHidden: Story = {
	args: { hideLabels: true },
};

/**
 * `onDark` restyles the sequence for a dark panel or hero: unselected labels
 * turn white, the circles keep their white fill but take a white ring, and the
 * current step's circle and label take the brand accent. It does not paint a
 * background — the surface is the consumer's job.
 */
export const OnDark: Story = {
	args: { onDark: true },
	render: (args) => (
		<Box backgroundColor="hard" borderRadius="md" padding="6">
			<StepProgress {...args} />
		</Box>
	),
};

/**
 * Wide enough for the four labels below at their natural width, so the row is
 * never squeezed by the viewport the story happens to be rendered at.
 */
const ROW_MEASURING_WIDTH = 900;

/** The x co-ordinate an element is centred on, in viewport pixels. */
const horizontalCentre = (element: Element) => {
	const { left, width } = element.getBoundingClientRect();
	return left + width / 2;
};

/**
 * A regression guard, not a usage example. The labels are deliberately
 * mismatched — `Fleet` against `Payment authorisation` — because that is the
 * case the component used to get wrong: the caret sat in a fixed cell at the
 * end of each label, so the distance between two circles followed the copy
 * rather than the layout. Every other story here uses labels of a similar
 * length, which is why the defect survived review.
 *
 * It is covered twice over, because neither mechanism alone is enough. The
 * `play` function measures the geometry, which no unit test can reach — jsdom
 * has neither layout nor stylesheets — but it runs under `yarn test:a11y`
 * (`--project=storybook`, real Chromium) and CI runs only `--project=
 * unit-tests`, so it is a local and future check rather than a gate today. The
 * Chromatic snapshot is the half that does run on every review, and uneven
 * spacing is exactly the kind of regression a picture catches.
 *
 * It measures one row in a container with room for it, which is the only place
 * the even pitch holds: squeeze the row and the columns hit their min-content
 * floor at different widths. So it fixes its own width rather than inheriting
 * the viewport's, takes the wide Chromatic viewport only, and opts out of the
 * per-theme Chromatic decorator — three stacked copies of the row put nine
 * extra circles in the canvas and the geometry is read off all of them.
 */
export const EvenSpacing: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: {
		chromatic: { viewports: [1024] },
	},
	decorators: [
		(Story) => (
			<div style={{ width: ROW_MEASURING_WIDTH }}>
				<Story />
			</div>
		),
	],
	args: {
		steps: ['Fleet', 'Account', 'Payment authorisation', 'MIC Setup'],
		activeStep: 3,
	},
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		// A decorator may render the story more than once in the one canvas,
		// so the geometry is read off a single sequence rather than the canvas.
		const row = canvasElement.querySelector(
			'[data-od-component="step-progress"]',
		);
		await expect(row).not.toBeNull();

		const list = row!.querySelector('ol');
		/* eslint-disable unicorn/prefer-spread -- the build target does not
		   down-level NodeList iteration, so spreading one fails typecheck. */
		const circles = Array.from(
			row!.querySelectorAll('[data-od-component="step-progress-item"]'),
			(item) => item.firstElementChild as HTMLElement,
		);
		const carets = Array.from(
			row!.querySelectorAll(
				'[data-od-component="step-progress-connector"]',
			),
		);
		/* eslint-enable unicorn/prefer-spread */

		const circleCentres = circles.map((circle) => horizontalCentre(circle));
		const gaps = circleCentres
			.slice(1)
			.map((position, index) => position - circleCentres[index]);

		await step('every step sits at the same pitch', async () => {
			await expect(gaps).toHaveLength(3);
			// Sub-pixel layout means these land a fraction apart rather than
			// exactly equal, so compare the spread against a 1px tolerance.
			const spread = Math.max(...gaps) - Math.min(...gaps);
			await expect(spread).toBeLessThan(1);
		});

		await step('each caret sits between the pair it joins', async () => {
			await expect(carets).toHaveLength(3);

			carets.forEach((caret, index) => {
				const midpoint =
					(circleCentres[index] + circleCentres[index + 1]) / 2;
				expect(
					Math.abs(horizontalCentre(caret) - midpoint),
				).toBeLessThan(1);
			});
		});

		await step(
			'the row is sized by its labels, not its container',
			async () => {
				const parent = list?.parentElement;
				await expect(list).not.toBeNull();
				await expect(parent).not.toBeNull();
				await expect(list!.getBoundingClientRect().width).toBeLessThan(
					parent!.getBoundingClientRect().width,
				);
			},
		);
	},
};

/*
 * The opt-in additions: the completed tick and the vertical group labels.
 */

/**
 * Sample copy for the stories below. In a product every one of these is a
 * translated message.
 */
const COPY = {
	completed: 'Completed',
	setUp: 'Set-up steps',
	steps: [
		'Create account',
		'Verify email',
		'Two-factor authentication',
		'Your organisation',
		'Upload files',
		'Connect feeds',
		'Build your Foundry',
	],
	groups: { 1: 'Secure your account', 4: 'Set up your fleet' },
} as const satisfies {
	completed: string;
	setUp: string;
	steps: readonly string[];
	groups: StepProgressProps['groupLabels'];
};

/**
 * `completedIndicator="tick"` shows where the user has been: every step
 * behind the current one swaps its number for a green tick on a tinted circle
 * ringed in green. The current step keeps its number and its fill, and the
 * steps ahead are unchanged. `completedLabel` is read out on each ticked step
 * and is not drawn.
 */
export const CompletedTick: Story = {
	args: {
		activeStep: 3,
		completedIndicator: 'tick',
		completedLabel: COPY.completed,
	},
	play: async ({ canvasElement, step }) => {
		await step('keeps a label under its circle centred', async () => {
			const label = canvasElement.querySelector(ITEM)!
				.lastElementChild as HTMLElement;

			await expect(getComputedStyle(label).textAlign).toBe('center');
		});
	},
};

/**
 * The tick with `hideLabels`: a row of circles alone still shows how far the
 * user has come. The labels and the completed state stay in the accessibility
 * tree.
 */
export const CompletedTickLabelsHidden: Story = {
	args: {
		...CompletedTick.args,
		hideLabels: true,
	},
};

/**
 * The tick on a dark surface, in the vertical layout so the sequence fits a
 * narrow panel. A completed circle
 * goes solid green with a white tick, so it reads apart from the white circles
 * of the steps still to come and from the brighter accent of the current step.
 */
export const CompletedTickOnDark: Story = {
	args: {
		...CompletedTick.args,
		layout: 'vertical',
		onDark: true,
	},
	render: (args) => (
		<Box backgroundColor="hard" borderRadius="md" padding="6">
			<StepProgress {...args} />
		</Box>
	),
};

/** The tick in the vertical layout at the `small` size, where it is 16px inside a 24px circle. */
export const CompletedTickVertical: Story = {
	args: {
		...CompletedTick.args,
		layout: 'vertical',
		size: 'small',
	},
};

/**
 * One past the last step leaves no step current, with every step behind it —
 * the state of a flow the user has finished.
 */
export const AllCompleted: Story = {
	args: {
		...CompletedTick.args,
		activeStep: STEPS.length + 1,
	},
};

/**
 * `groupLabels` splits a vertical sequence into named groups. Each key is the
 * 1-based number of the step its heading sits above. The connector into a
 * step that starts a group is left out and the heading takes its room, so
 * each group reads as its own run. The horizontal layout and the `stages`
 * variant do not draw them.
 */
export const GroupLabels: Story = {
	args: {
		'aria-label': COPY.setUp,
		activeStep: 2,
		groupLabels: COPY.groups,
		layout: 'vertical',
		steps: [...COPY.steps],
	},
};

/**
 * A sequence can open without a group. With no label on step 1, the first
 * steps run under no heading and the first group starts further down.
 */
export const GroupLabelsFromALaterStep: Story = {
	args: {
		...GroupLabels.args,
		groupLabels: { 4: COPY.groups[4] },
	},
};

/**
 * `groupLabelLevel` makes each group label a real heading, here `h3`, so a
 * screen reader can list the groups and jump between them. The look is the
 * same as text labels.
 */
export const GroupLabelsAsHeadings: Story = {
	args: {
		...GroupLabels.args,
		groupLabelLevel: 'h3',
	},
	play: async ({ args, canvasElement, step }) => {
		const nav = within(canvasElement).getAllByRole('navigation', {
			name: args['aria-label'],
		})[0];

		await step(
			'names each group with a heading at the level given',
			async () => {
				const headings = within(nav).getAllByRole('heading', {
					level: 3,
				});

				await expect(
					headings.map((heading) => heading.textContent),
				).toEqual(Object.values(COPY.groups));
			},
		);
	},
};

/**
 * Both additions together at the `small` size — the rail of a long set-up
 * flow. The first group is behind the user and the second is under way.
 */
export const GroupLabelsWithTick: Story = {
	args: {
		...GroupLabels.args,
		activeStep: 5,
		completedIndicator: 'tick',
		completedLabel: COPY.completed,
		size: 'small',
	},
};

/**
 * On a dark surface the group headings go white with the step labels, and
 * each completed circle goes solid green with a white tick.
 */
export const GroupLabelsWithTickOnDark: Story = {
	args: {
		...GroupLabelsWithTick.args,
		onDark: true,
	},
	render: (args) => (
		<Box backgroundColor="hard" borderRadius="md" padding="6">
			<StepProgress {...args} />
		</Box>
	),
};

/** Regression guards: run by the test runner, kept out of the docs page and rendered once in Chromatic rather than once per theme. */
const TEST_ONLY_TAGS = ['test', '!autodocs', 'skip-themes'];

/**
 * Group edge cases at the `large` size with the tick: a group of one step, and
 * a group that starts on the last step.
 */
export const GroupLabelsShortGroups: Story = {
	tags: TEST_ONLY_TAGS,
	args: {
		...GroupLabels.args,
		activeStep: 3,
		completedIndicator: 'tick',
		completedLabel: COPY.completed,
		groupLabels: { 1: 'Start', 2: 'Set up your fleet', 7: 'Finish' },
	},
};

/** `hideLabels` hides the step labels only. The group labels stay drawn. */
export const GroupLabelsLabelsHidden: Story = {
	tags: TEST_ONLY_TAGS,
	args: {
		...GroupLabels.args,
		hideLabels: true,
	},
	play: async ({ args, canvasElement, step }) => {
		const nav = within(canvasElement).getAllByRole('navigation', {
			name: args['aria-label'],
		})[0];

		await step('keeps each group label on screen', async () => {
			for (const groupLabel of Object.values(COPY.groups)) {
				await expect(within(nav).getByText(groupLabel)).toBeVisible();
			}
		});
	},
};

const ARIA_CURRENT = 'aria-current';
const ITEM = '[data-od-component="step-progress-item"]';
const CONNECTOR = '[data-od-component="step-progress-connector"]';

/** The width of the rail the long-copy stories are drawn in, in px. */
const RAIL_WIDTH = 240;

/**
 * Holds a story to the width of a narrow rail, so long copy has to wrap. No
 * width token is this narrow, so it is set the way `EvenSpacing` sets its own.
 */
const inRail = (story: () => React.ReactNode) => (
	<div style={{ width: RAIL_WIDTH }}>{story()}</div>
);

/** A step's circle. It has no role to query by: it is the first child of the step. */
const circleOf = (item: Element) => item.firstElementChild as HTMLElement;

/** Where an element is drawn, as plain numbers that compare by value. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/** Every step's circle under `root`, in order. */
const circlesIn = (root: Element) =>
	Array.from(root.querySelectorAll(ITEM), (item) => circleOf(item));

/** Each circle's box under `root`, measured from the top-left corner of `root`. */
const circleOffsetsIn = (root: Element) => {
	const origin = boxOf(root);

	return circlesIn(root).map((circle) => {
		const box = boxOf(circle);

		return { ...box, x: box.x - origin.x, y: box.y - origin.y };
	});
};

const playLongCopy: Story['play'] = async ({ args, canvasElement, step }) => {
	await document.fonts.ready;

	// Chromatic may render a story more than once in one document, so take
	// the first sequence rather than every copy.
	const nav = within(canvasElement).getAllByRole('navigation', {
		name: args['aria-label'],
	})[0];
	const list = within(nav).getAllByRole('list')[0];
	const items = within(list).getAllByRole('listitem');
	const circles = circlesIn(list);

	await step('keeps every step inside the rail', async () => {
		const { right } = nav.getBoundingClientRect();

		await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);

		for (const item of items) {
			await expect(
				item.getBoundingClientRect().right,
			).toBeLessThanOrEqual(right);
		}
	});

	await step('wraps the longest label instead of cutting it', async () => {
		// A step's label is the last child of the step, after its circle.
		const labels = Array.from(
			list.querySelectorAll(ITEM),
			(item) => item.lastElementChild as HTMLElement,
		);
		const longest = labels.reduce((a, b) =>
			(b.textContent ?? '').length > (a.textContent ?? '').length ? b : a,
		);
		const lineHeight = Number.parseFloat(
			getComputedStyle(longest).lineHeight,
		);

		// More than one line box tall, and nothing hidden past its edge.
		await expect(longest.getBoundingClientRect().height).toBeGreaterThan(
			lineHeight * 1.5,
		);
		await expect(longest.scrollWidth).toBeLessThanOrEqual(
			longest.clientWidth,
		);
	});

	await step(
		'starts each line of a wrapped label at the leading edge',
		async () => {
			const label = list.querySelector(ITEM)!
				.lastElementChild as HTMLElement;

			await expect(getComputedStyle(label).textAlign).toBe('start');
		},
	);

	await step(
		'keeps every circle the same size and in one column',
		async () => {
			const first = boxOf(circles[0]);

			for (const circle of circles) {
				const box = boxOf(circle);

				await expect(box.width).toBe(first.width);
				await expect(box.height).toBe(first.height);
				await expect(box.x).toBe(first.x);
			}
		},
	);
};

/**
 * German copy in a narrow rail, to show long strings are drawn in full. Step
 * labels and group headings wrap onto more lines, each line starting at the
 * leading edge, and the circles keep their size and their column.
 */
export const LongCopyGerman: Story = {
	tags: ['test'],
	decorators: [inRail],
	args: {
		'aria-label': 'Einrichtungsschritte',
		activeStep: 4,
		completedIndicator: 'tick',
		completedLabel: 'Abgeschlossen',
		// Headings here and text in the Japanese story, so both forms wrap.
		groupLabelLevel: 'h3',
		groupLabels: {
			1: 'Sichern Sie Ihr Benutzerkonto zuverlässig ab',
			4: 'Richten Sie Ihren Fuhrpark vollständig ein',
		},
		layout: 'vertical',
		size: 'small',
		steps: [
			'Benutzerkonto erstellen',
			'E-Mail-Adresse bestätigen',
			'Zwei-Faktor-Authentifizierung einrichten',
			'Angaben zu Ihrer Organisation',
			'Fahrzeugdaten und Wartungshistorie hochladen',
			'Datenquellen verbinden',
			'Ihre Foundry wird aufgebaut',
		],
	},
	play: playLongCopy,
};

/** The same with Japanese copy, which has no spaces to break at. */
export const LongCopyJapanese: Story = {
	tags: ['test'],
	decorators: [inRail],
	args: {
		'aria-label': 'セットアップの手順',
		activeStep: 4,
		completedIndicator: 'tick',
		completedLabel: '完了',
		groupLabels: {
			1: 'アカウントを安全に保護するための設定',
			4: 'フリートの情報を登録して準備する',
		},
		layout: 'vertical',
		size: 'small',
		steps: [
			'アカウントを作成',
			'メールアドレスを確認',
			'二要素認証を設定してアカウントを保護',
			'組織の情報を入力',
			'車両データと整備履歴のファイルをアップロード',
			'データフィードを接続',
			'Foundryを構築しています',
		],
	},
	play: playLongCopy,
};

/** Story-only controls. They drive the sequence and are no part of the component. */
const CONTROLS = { back: 'Back', next: 'Next' } as const;

/** Whether a step's item is the current step. */
const isCurrent = (item: Element) => item.getAttribute(ARIA_CURRENT) === 'step';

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

/** The colour transitions running on an element. */
const colourFades = (element: Element, property: string) =>
	element
		.getAnimations()
		.filter(
			(animation) =>
				animation instanceof CSSTransition &&
				animation.transitionProperty === property,
		);

/**
 * Draws the sequences it is given and two buttons that move all of them
 * through the flow together, from the first step to one past the last.
 */
const Flow = ({ sequences }: { sequences: StepProgressProps[] }) => {
	const [first] = sequences;
	const last = first.steps.length + 1;
	const [activeStep, setActiveStep] = useState(first.activeStep);

	return (
		<Stack space="5">
			{sequences.map((sequence) => (
				<StepProgress
					{...sequence}
					activeStep={activeStep}
					key={sequence['aria-label']}
				/>
			))}
			<Inline space="2">
				<Button
					onClick={() =>
						setActiveStep((current) => Math.max(1, current - 1))
					}
					size="small"
					withDoubleClicks
				>
					{CONTROLS.back}
				</Button>
				<Button
					onClick={() =>
						setActiveStep((current) => Math.min(last, current + 1))
					}
					size="small"
					withDoubleClicks
				>
					{CONTROLS.next}
				</Button>
			</Inline>
		</Stack>
	);
};

/**
 * The landmark and its list, the current step, the tick and its words, the
 * group headings, and a move forward and back through the flow.
 */
export const InteractionTest: Story = {
	tags: TEST_ONLY_TAGS,
	args: {
		...GroupLabelsWithTick.args,
		activeStep: 1,
	},
	render: (args) => <Flow sequences={[args]} />,
	play: async ({ args, canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const nav = canvas.getAllByRole('navigation', {
			name: args['aria-label'],
		})[0];
		const list = within(nav).getAllByRole('list')[0];
		const items = within(list).getAllByRole('listitem');
		const [first, second, , fourth] = items;
		const next = canvas.getAllByRole('button', { name: CONTROLS.next })[0];
		const back = canvas.getAllByRole('button', { name: CONTROLS.back })[0];

		await step('is a named landmark around an ordered list', async () => {
			await expect(list.tagName).toBe('OL');
			await expect(items).toHaveLength(args.steps.length);
		});

		await step(
			'starts with the first step current and no tick',
			async () => {
				await expect(first).toHaveAttribute(ARIA_CURRENT, 'step');
				await expect(
					within(list).queryAllByText(COPY.completed),
				).toHaveLength(0);
				await expect(
					circleOf(first.querySelector(ITEM)!),
				).toHaveTextContent('1');
			},
		);

		await step(
			'puts each group heading inside the step it sits above',
			async () => {
				await expect(
					within(first).getAllByText(COPY.groups[1])[0],
				).toBeVisible();
				await expect(
					within(fourth).getAllByText(COPY.groups[4])[0],
				).toBeVisible();
				// Read before the step, so a listener hears the group first.
				await expect(fourth.textContent).toBe(
					`${COPY.groups[4]}4${COPY.steps[3]}`,
				);
			},
		);

		await step('leaves out the connector into a group', async () => {
			// One between each pair of steps, less the one into the second
			// group. The first group has no step before it.
			await expect(list.querySelectorAll(CONNECTOR)).toHaveLength(
				args.steps.length - 2,
			);
			await expect(items[2].querySelectorAll(CONNECTOR)).toHaveLength(0);
		});

		await step('ticks a step once the user moves past it', async () => {
			await userEvent.click(next);

			await expect(second).toHaveAttribute(ARIA_CURRENT, 'step');
			await expect(first).not.toHaveAttribute(ARIA_CURRENT);

			const circle = circleOf(first.querySelector(ITEM)!);
			const [words] = within(circle).getAllByText(COPY.completed);

			// The number gives way to the tick and its words.
			await expect(circle).toHaveTextContent(COPY.completed);
			await expect(circle).not.toHaveTextContent('1');
			// In the accessibility tree, and clipped so that it is not drawn.
			await expect(words.closest('[aria-hidden="true"]')).toBeNull();
			await expect(
				words.getBoundingClientRect().width,
			).toBeLessThanOrEqual(1);
			// The tick is drawn, and is decoration.
			const tick = circle.querySelector('svg');

			await expect(tick).not.toBeNull();
			await expect(tick?.closest('[aria-hidden="true"]')).not.toBeNull();
			await expect(first.querySelector(ITEM)).toHaveAttribute(
				'data-completed',
			);
		});

		await step('ticks every step once the flow is finished', async () => {
			for (let move = 2; move <= args.steps.length; move += 1) {
				await userEvent.click(next);
			}

			await expect(list.querySelectorAll('[aria-current]')).toHaveLength(
				0,
			);
			await expect(
				within(list).getAllByText(COPY.completed),
			).toHaveLength(args.steps.length);
		});

		await step('gives a step its number back on the way back', async () => {
			for (let move = 1; move <= args.steps.length; move += 1) {
				await userEvent.click(back);
			}

			await expect(first).toHaveAttribute(ARIA_CURRENT, 'step');
			await expect(
				within(list).queryAllByText(COPY.completed),
			).toHaveLength(0);
		});

		await step('holds nothing that takes focus', async () => {
			await expect(
				nav.querySelectorAll('a[href], button, input, [tabindex]'),
			).toHaveLength(0);
		});

		await step(
			'the step that becomes current takes its colour over a moment',
			async () => {
				const before = items.findIndex((item) => isCurrent(item));
				await userEvent.click(next);
				const after = items[before + 1];
				await expect(isCurrent(after)).toBe(true);
				const circle = circleOf(after.querySelector(ITEM)!);
				await expect(
					colourFades(circle, 'background-color'),
				).toHaveLength(transitionsOff() ? 0 : 1);
				await userEvent.click(back);
				// Left at rest, the buttons included, so a snapshot never
				// lands mid-fade.
				await Promise.all(
					document.getAnimations().map(({ finished }) => finished),
				);
			},
		);
	},
};

const LAYOUT_SEQUENCES = {
	grouped: 'Grouped, with ticks',
	ticks: 'Row, with ticks',
	numbers: 'Row, with numbers',
	largeTicks: 'Large row, with ticks',
	largeNumbers: 'Large row, with numbers',
} as const;

/**
 * Nothing moves as the user goes through the flow. The play function measures
 * five sequences that share one position, at every position from the first
 * step to one past the last:
 *
 * - the vertical, grouped sequence with ticks keeps its own box and every
 *   circle's box exactly;
 * - the horizontal row with ticks keeps its own box (its position and
 *   height; the landmark fills the width), and each of its circles
 *   sits exactly where the matching circle of the row with numbers sits, so
 *   the swap from number to tick adds no movement of its own;
 * - the same pair of rows again at the `large` size, where the tick is 20px
 *   inside a 32px circle.
 *
 * The rows are compared with each other, not with their own first position,
 * because the current label goes semibold in both — that is how the component
 * was drawn before the tick, and it can nudge a row of labels by a fraction of
 * a pixel.
 */
export const ZeroLayoutShift: Story = {
	tags: TEST_ONLY_TAGS,
	parameters: {
		chromatic: { viewports: [1024] },
	},
	args: {
		...GroupLabelsWithTick.args,
		activeStep: 1,
	},
	render: (args) => (
		<Flow
			sequences={[
				{ ...args, 'aria-label': LAYOUT_SEQUENCES.grouped },
				{
					...args,
					'aria-label': LAYOUT_SEQUENCES.ticks,
					groupLabels: undefined,
					layout: 'horizontal',
					steps: STEPS,
				},
				{
					...args,
					'aria-label': LAYOUT_SEQUENCES.numbers,
					completedIndicator: 'number',
					groupLabels: undefined,
					layout: 'horizontal',
					steps: STEPS,
				},
				{
					...args,
					'aria-label': LAYOUT_SEQUENCES.largeTicks,
					groupLabels: undefined,
					layout: 'horizontal',
					size: 'large',
					steps: STEPS,
				},
				{
					...args,
					'aria-label': LAYOUT_SEQUENCES.largeNumbers,
					completedIndicator: 'number',
					groupLabels: undefined,
					layout: 'horizontal',
					size: 'large',
					steps: STEPS,
				},
			]}
		/>
	),
	play: async ({ args, canvasElement, step, userEvent }) => {
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const sequence = (name: string) =>
			canvas.getAllByRole('navigation', { name })[0];
		const grouped = sequence(LAYOUT_SEQUENCES.grouped);
		const ticks = sequence(LAYOUT_SEQUENCES.ticks);
		const numbers = sequence(LAYOUT_SEQUENCES.numbers);
		const largeTicks = sequence(LAYOUT_SEQUENCES.largeTicks);
		const largeNumbers = sequence(LAYOUT_SEQUENCES.largeNumbers);
		const next = canvas.getAllByRole('button', { name: CONTROLS.next })[0];

		const measure = () => ({
			grouped: boxOf(grouped),
			groupedCircles: circlesIn(grouped).map((circle) => boxOf(circle)),
			ticks: boxOf(ticks),
			tickCircles: circleOffsetsIn(ticks),
			numberCircles: circleOffsetsIn(numbers),
			largeTicks: boxOf(largeTicks),
			largeTickCircles: circleOffsetsIn(largeTicks),
			largeNumberCircles: circleOffsetsIn(largeNumbers),
		});

		const before = measure();

		await step('starts with every row drawn alike', async () => {
			await expect(before.groupedCircles).toHaveLength(args.steps.length);
			await expect(before.tickCircles).toHaveLength(STEPS.length);
			await expect(before.tickCircles).toEqual(before.numberCircles);
			await expect(before.largeTickCircles).toEqual(
				before.largeNumberCircles,
			);
		});

		// From the first step to one past the last of the longer sequence,
		// which takes the shorter rows past their own end too.
		for (
			let position = 2;
			position <= args.steps.length + 1;
			position += 1
		) {
			await step(`holds every box at position ${position}`, async () => {
				await userEvent.click(next);

				const now = measure();

				await expect(now.grouped).toEqual(before.grouped);
				await expect(now.groupedCircles).toEqual(before.groupedCircles);
				await expect(now.ticks).toEqual(before.ticks);
				await expect(now.tickCircles).toEqual(now.numberCircles);
				await expect(now.largeTicks).toEqual(before.largeTicks);
				await expect(now.largeTickCircles).toEqual(
					now.largeNumberCircles,
				);
			});
		}

		await step('ended with every step ticked', async () => {
			await expect(
				within(grouped).getAllByText(COPY.completed),
			).toHaveLength(args.steps.length);
		});
	},
};
