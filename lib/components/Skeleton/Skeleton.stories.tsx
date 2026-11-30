import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode, useState } from 'react';
import { expect, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import { Skeleton, type SkeletonProps } from './Skeleton';

const GUIDE = `
A skeleton holds the space of content that is still loading, so nothing moves
when the content arrives.

## Sizing

Give the skeleton the size of the content it stands for. \`width\` and \`height\`
take a space token (\`'0'\` to \`'12'\`) or any CSS length (\`'60%'\`, \`'12ch'\`).

Without a \`height\` a skeleton is a line of text. It sits in a \`Text\` or a
\`Heading\` the way the loaded text will, so it reserves exactly the line that
text fills. With \`lines={2}\` it reserves two; put those in a block-level text
element such as \`<Text as="p">\`.

With a \`height\` a skeleton is a block of exactly that size.

A skeleton is as wide as its container unless it is given a \`width\`, and never
wider. Give it a width where the container takes its size from its content.

| \`shape\` | Corners | Use it for |
| --- | --- | --- |
| \`large\` *(default)* | Rounded | Images, cards and other blocks |
| \`small\` | Slightly rounded | Lines of text |
| \`circle\` | Round | Avatars. \`width\` or \`height\` sets the diameter: a token or a fixed length |

## Labelling

A skeleton is a busy \`status\` region that holds its \`label\` as visually
hidden text. Translate the label; the default is English.

When several skeletons stand for one section, label the section once and pass
\`label=""\` to the skeletons inside it. An empty label makes a skeleton
decorative, the same way an empty \`alt\` does for an image. A heading must
not be left with only a decorative skeleton in it: keep that one labelled, or
render the heading once its text has loaded.

Screen readers announce a status region when its text changes. A skeleton that
appears already loading is found by reading the page, not announced. Where
loading must be announced, keep a status region on the page and change its
text, and set \`aria-busy\` on the container that receives the content.

## Motion

The shimmer runs only for people who have not asked for reduced motion.
Everyone else gets a still placeholder.
`;

const meta = {
	title: 'Primitives/Indicators/Skeleton',
	tags: ['new'],
	component: Skeleton,
	args: {
		label: 'Loading',
	},
	argTypes: {
		shape: {
			control: 'inline-radio',
			options: ['large', 'small', 'circle'],
		},
		lines: {
			control: 'inline-radio',
			options: [1, 2],
		},
	},
	decorators: [(story) => <Box maxWidth="small">{story()}</Box>],
	parameters: {
		a11y: { test: 'error' },
		// Snapshots take the still placeholder, so they do not depend on where
		// the shimmer is when the capture happens.
		chromatic: { prefersReducedMotion: 'reduce' },
		docs: {
			description: {
				component: GUIDE,
			},
		},
	},
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof Skeleton>;

/**
 * One label for a whole loading section. The skeletons inside it are passed
 * `label=""` so the section is announced once, not once per placeholder.
 */
const LoadingRegion = ({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) => (
	<Box role="status" aria-busy>
		<VisuallyHidden>{label}</VisuallyHidden>
		{children}
	</Box>
);

const SKELETON = '[data-od-component="skeleton"]';

const skeletons = (canvasElement: HTMLElement) =>
	canvasElement.querySelectorAll<HTMLElement>(SKELETON);

/** The placeholder shapes inside a skeleton, without its hidden label. */
const bonesOf = (skeleton: Element) =>
	skeleton.querySelectorAll(':scope > span:empty');

const lineHeightOf = (element: Element | null) =>
	Number.parseFloat(getComputedStyle(element as Element).lineHeight);

/** Exact position and size of an element. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return [x, y, width, height];
};

/** Width and height, rounded so a fractional percentage compares cleanly. */
const sizeOf = (element: Element) =>
	boxOf(element)
		.slice(2)
		.map((value) => Math.round(value));

export const Standard: Story = {
	args: {
		height: '11',
	},
};

/** The three shapes: a block, a line of text and an avatar. */
export const Shapes: Story = {
	render: ({ label }) => (
		<LoadingRegion label={label ?? ''}>
			<Stack space="4">
				<Skeleton shape="large" height="12" label="" />
				<Skeleton shape="small" label="" />
				<Skeleton shape="circle" width="9" label="" />
			</Stack>
		</LoadingRegion>
	),
};

/**
 * Without a `height` each line is as tall as a line of the text around it, so
 * the first two reserve exactly one and two lines of the paragraph they sit
 * in. With a `height` the lines share it.
 */
export const Lines: Story = {
	render: ({ label }) => (
		<LoadingRegion label={label ?? ''}>
			<Stack space="4">
				<Text as="p">
					<Skeleton shape="small" lines={1} label="" />
				</Text>
				<Text as="p">
					<Skeleton shape="small" lines={2} label="" />
				</Text>
				<Skeleton shape="large" lines={2} height="11" label="" />
			</Stack>
		</LoadingRegion>
	),
};

/**
 * Sizes come from space tokens or from any CSS length. A circle without a size
 * is as tall as one line of the text it sits in.
 */
export const Sizes: Story = {
	render: ({ label }) => (
		<LoadingRegion label={label ?? ''}>
			<Stack space="4">
				<Skeleton shape="small" width="12" height="6" label="" />
				<Skeleton shape="small" width="60%" label="" />
				<Skeleton shape="small" width="24ch" label="" />
				<Skeleton shape="large" height="12" label="" />
				<Skeleton shape="circle" height="10" label="" />
				<Text as="p">
					<Skeleton shape="circle" label="" />
				</Text>
			</Stack>
		</LoadingRegion>
	),
};

/**
 * A page section made of several placeholders. The section carries the label
 * and every skeleton inside it is decorative.
 */
export const LabelledRegion: Story = {
	render: ({ label }) => (
		<LoadingRegion label={label ?? ''}>
			<Stack space="4">
				<Skeleton shape="large" height="12" label="" />
				<Box display="flex" alignItems="center" gap="3">
					<Skeleton shape="circle" width="9" label="" />
					<Box flexGrow="1">
						<Text as="p" size="5">
							<Skeleton shape="small" width="60%" label="" />
						</Text>
						<Text as="p" size="3">
							<Skeleton shape="small" width="40%" label="" />
						</Text>
					</Box>
				</Box>
			</Stack>
		</LoadingRegion>
	),
	tags: ['skip-themes'],
	play: async ({ args, canvas, canvasElement, step }) => {
		await step('labels the section once', async () => {
			const regions = canvas.getAllByRole('status');

			await expect(args.label).toBeTruthy();
			await expect(regions).toHaveLength(1);
			await expect(regions[0]).toHaveTextContent(args.label ?? '');
		});

		await step('leaves every skeleton inside it decorative', async () => {
			await expect(
				canvasElement.querySelectorAll(
					`${SKELETON}:not([aria-hidden="true"])`,
				),
			).toHaveLength(0);
		});
	},
};

export const InteractionTest: Story = {
	render: (args) => (
		<Stack space="4">
			<Text as="p" size="7">
				<Skeleton {...args} shape="small" />
			</Text>
			<Skeleton shape="small" width="9" height="6" label="" />
			<Text as="p" size="2">
				<Skeleton shape="small" width="50%" lines={2} label="" />
			</Text>
			<Box display="flex" gap="3">
				<Skeleton shape="circle" height="9" lines={2} label="" />
				<Skeleton shape="small" label="" />
			</Box>
			<Box>
				<Text size="2">
					<Skeleton shape="small" width="50%" label="" />
					<Skeleton shape="circle" label="" />
				</Text>
			</Box>
		</Stack>
	),
	tags: ['!autodocs', 'skip-themes'],
	play: async ({ args, canvas, canvasElement, step }) => {
		const all = skeletons(canvasElement);
		const labelled = all[0];
		const tokenSized = all[1];
		const twoLines = all[2];
		const circle = all[3];
		const inline = all[5];
		const inlineCircle = all[6];

		await step('exposes a busy status carrying its label', async () => {
			const status = canvas.getAllByRole('status')[0];

			await expect(args.label).toBeTruthy();
			await expect(status).toBe(labelled);
			await expect(status).toHaveAttribute('aria-busy', 'true');
			await expect(status).toHaveTextContent(args.label ?? '');
		});

		await step('hides a skeleton with an empty label', async () => {
			await expect(canvas.getAllByRole('status')).toHaveLength(1);
			await expect(tokenSized).toHaveAttribute('aria-hidden', 'true');
			await expect(tokenSized).not.toHaveAttribute('role');
			await expect(tokenSized).not.toHaveAttribute('aria-busy');
			await expect(bonesOf(tokenSized)).toHaveLength(1);
			await expect(tokenSized).toHaveTextContent('');
		});

		await step('takes whole lines of the text it sits in', async () => {
			const heading = lineHeightOf(labelled.parentElement);
			const small = lineHeightOf(twoLines.parentElement);

			await expect(heading).not.toBe(small);
			await expect(sizeOf(labelled)[1]).toBe(heading);
			await expect(sizeOf(twoLines)[1]).toBe(small * 2);
			await expect(sizeOf(labelled.parentElement as Element)[1]).toBe(
				heading,
			);
		});

		await step('keeps the line box of small inline text', async () => {
			const text = inline.parentElement as HTMLElement;
			const block = text.parentElement as HTMLElement;

			await expect(getComputedStyle(text).display).toBe('inline');
			await expect(lineHeightOf(text)).toBeLessThan(lineHeightOf(block));
			await expect(sizeOf(inline)[1]).toBe(lineHeightOf(text));
			await expect(sizeOf(inlineCircle)).toEqual([
				lineHeightOf(text),
				lineHeightOf(text),
			]);
			// Both sit in one line, and that line is the block's own.
			await expect(boxOf(inlineCircle)[1]).toBe(boxOf(inline)[1]);
			await expect(sizeOf(block)[1]).toBe(lineHeightOf(block));
		});

		await step('insets lines but fills a given height', async () => {
			const lines = bonesOf(twoLines);

			await expect(sizeOf(bonesOf(labelled)[0])[1]).toBeLessThan(
				sizeOf(labelled)[1],
			);
			await expect(sizeOf(lines[0])).toEqual(sizeOf(lines[1]));
			await expect(sizeOf(bonesOf(tokenSized)[0])).toEqual(
				sizeOf(tokenSized),
			);
		});

		await step('takes its size from tokens and CSS lengths', async () => {
			const container = twoLines.parentElement as HTMLElement;

			await expect(sizeOf(tokenSized)).toEqual([48, 24]);
			await expect(sizeOf(twoLines)[0]).toBe(
				Math.round(container.getBoundingClientRect().width / 2),
			);
		});

		await step('stacks two lines and keeps a circle whole', async () => {
			await expect(bonesOf(twoLines)).toHaveLength(2);
			await expect(bonesOf(circle)).toHaveLength(1);
			await expect(sizeOf(circle)).toEqual([48, 48]);
		});

		await step('shimmers only when motion is allowed', async () => {
			const prefersReducedMotion = globalThis.matchMedia(
				'(prefers-reduced-motion: reduce)',
			).matches;
			const { animationName, animationIterationCount } = getComputedStyle(
				bonesOf(tokenSized)[0],
				'::after',
			);

			await expect(animationName === 'none').toBe(prefersReducedMotion);
			await expect(animationIterationCount === 'infinite').toBe(
				!prefersReducedMotion,
			);
		});
	},
};

interface ZeroLayoutShiftArgs extends SkeletonProps {
	/** Name shown once loaded. */
	name: string;
	/** Supporting line shown once loaded. */
	detail: string;
	/** Label of the button that swaps between loading and loaded. */
	toggleLabel: string;
}

const ProfileSummary = ({
	label,
	name,
	detail,
	toggleLabel,
}: ZeroLayoutShiftArgs) => {
	const [isLoading, setIsLoading] = useState(true);

	return (
		<Stack space="4">
			<Box
				as="article"
				aria-busy={isLoading}
				display="flex"
				alignItems="center"
				gap="3"
			>
				{isLoading ? (
					<Skeleton shape="circle" width="9" label="" />
				) : (
					<Box size="9" borderRadius="pill" backgroundColor="soft" />
				)}
				<Box flexGrow="1">
					<Text as="p" size="5" strong wrap="nowrap">
						{isLoading ? (
							<Skeleton shape="small" width="60%" label={label} />
						) : (
							name
						)}
					</Text>
					<Box>
						<Text size="2" wrap="nowrap">
							{isLoading ? (
								<Skeleton shape="small" width="40%" label="" />
							) : (
								detail
							)}
						</Text>
					</Box>
				</Box>
			</Box>
			<Box>
				<Button
					withDoubleClicks
					onClick={() => setIsLoading((current) => !current)}
				>
					{toggleLabel}
				</Button>
			</Box>
		</Stack>
	);
};

/**
 * Each skeleton takes the box of the content it stands for: the avatar its
 * token size, each line the line of the `Text` it sits in, whether that text is
 * a paragraph or small inline text. Swapping between loading and loaded moves
 * nothing.
 */
export const ZeroLayoutShift: StoryObj<ZeroLayoutShiftArgs> = {
	args: {
		name: 'Avery Thompson',
		detail: 'Fleet manager',
		toggleLabel: 'Toggle loading',
	},
	render: (args) => <ProfileSummary {...args} />,
	tags: ['skip-themes'],
	play: async ({ args, canvas, canvasElement, userEvent, step }) => {
		// A late font swap would resize the button and look like a shift.
		await canvasElement.ownerDocument.fonts.ready;

		const summary = canvas.getAllByRole('article')[0];
		const toggle = canvas.getAllByRole('button', {
			name: args.toggleLabel,
		})[0];
		const column = summary.children[1];
		const boxes = () =>
			[
				canvasElement,
				summary,
				column,
				column.children[0],
				column.children[1],
				toggle,
			].map((element) => boxOf(element));

		const loading = boxes();

		await step('holds every box when the content arrives', async () => {
			await userEvent.click(toggle);

			await expect(canvas.queryAllByRole('status')).toHaveLength(0);
			await expect(within(summary).getAllByText(args.name)).toHaveLength(
				1,
			);
			await expect(boxes()).toEqual(loading);
		});

		await step('holds every box when loading starts again', async () => {
			await userEvent.click(toggle);

			await expect(canvas.getAllByRole('status')).toHaveLength(1);
			await expect(boxes()).toEqual(loading);
		});
	},
};

/**
 * The label is visually hidden text, so a long translation takes no space and
 * cannot push the layout.
 */
const longCopyStory = (label: string): Story => ({
	args: { label },
	render: (args) => (
		<Stack space="4">
			<Skeleton {...args} shape="small" width="60%" />
			<Skeleton shape="small" width="60%" label="" />
		</Stack>
	),
	play: async ({ args, canvas, canvasElement, step }) => {
		const all = skeletons(canvasElement);
		const labelled = all[0];
		const unlabelled = all[1];

		await step('carries the whole label', async () => {
			await expect(args.label).toBeTruthy();
			await expect(canvas.getAllByRole('status')[0]).toHaveTextContent(
				args.label ?? '',
			);
		});

		await step('keeps the box of an unlabelled skeleton', async () => {
			await expect(boxOf(labelled).slice(2)).toEqual(
				boxOf(unlabelled).slice(2),
			);
		});

		await step('does not overflow its container', async () => {
			const container = labelled.parentElement as HTMLElement;
			const page = canvasElement.ownerDocument.documentElement;

			await expect(container.scrollWidth).toBeLessThanOrEqual(
				container.clientWidth,
			);
			await expect(page.scrollWidth).toBeLessThanOrEqual(
				page.clientWidth,
			);
		});
	},
});

export const LongCopyGerman: Story = longCopyStory(
	'Die Fahrzeugübersicht mit allen Wartungsterminen, Kostenvoranschlägen und Werkstattbewertungen wird gerade geladen',
);

export const LongCopyJapanese: Story = longCopyStory(
	'すべての整備予定、見積もり、整備工場の評価を含む車両一覧を読み込んでいます',
);
