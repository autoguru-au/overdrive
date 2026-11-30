import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';

import { Badge, type BadgeProps } from './Badge';

type Story = StoryObj<typeof Badge>;

const colours: ReadonlyArray<ComponentProps<typeof Badge>['colour']> = [
	'blue',
	'red',
	'green',
	'yellow',
	'neutral',
] as const;

export default {
	title: 'Content/Badge',
	component: Badge,
} satisfies Meta<typeof Badge>;

export const Standard: Story = {
	decorators: [],
	args: {
		label: 'TITANIUM',
	},
};

export const StandardAllColours: Story = {
	decorators: [
		(story) => (
			<div
				style={{
					display: 'grid',
					gridAutoFlow: 'row dense',
					gridGap: '10px',
				}}
			>
				<div
					style={{
						display: 'grid',
						gap: '10px',
						gridTemplateColumns:
							'repeat(auto-fit, minmax(10px, max-content))',
					}}
				>
					{story()}
				</div>
			</div>
		),
	],
	args: {
		label: 'TITANIUM',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

export const LargeAllColours: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		size: 'large',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

export const SmallAllColours: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		size: 'small',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

export const Inverted: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		look: 'inverted',
	},
};

export const InvertedAllColours: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		look: 'inverted',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

const sizes = ['small', 'standard', 'large'] as const satisfies ReadonlyArray<
	BadgeProps['size']
>;

const looks = [
	'standard',
	'inverted',
	'outlined',
] as const satisfies ReadonlyArray<BadgeProps['look']>;

export const Outlined: Story = {
	args: {
		label: 'XQR482',
		look: 'outlined',
	},
};

export const OutlinedAllColours: Story = {
	args: {
		label: 'TITANIUM',
		look: 'outlined',
	},
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="3">
			{sizes.map((size) => (
				<Box
					key={size}
					display="flex"
					alignItems="center"
					flexWrap="wrap"
					gap="3"
				>
					{colours.map((colour) => (
						<Badge
							key={colour}
							{...args}
							colour={colour}
							size={size}
						/>
					))}
				</Box>
			))}
		</Box>
	),
};

/** The same badge twice: free to size itself, then held to a narrow column. */
const FreeAndNarrow = (args: BadgeProps) => (
	<Box display="flex" flexDirection="column" alignItems="start" gap="3">
		<Badge {...args} />
		<Box display="flex" width="12">
			<Badge {...args} />
		</Box>
	</Box>
);

const staysOnOneLine: Story['play'] = async ({ args, canvasElement, step }) => {
	// A font arriving mid-test would change the widths compared below.
	await document.fonts.ready;

	const [free, narrow] = within(canvasElement).getAllByText(args.label);

	await step('a long label stays on one line', async () => {
		await expect(narrow.getBoundingClientRect().height).toBe(
			free.getBoundingClientRect().height,
		);
	});

	await step(
		'a narrow column truncates it rather than overflowing',
		async () => {
			await expect(narrow.getBoundingClientRect().width).toBe(
				narrow.parentElement!.getBoundingClientRect().width,
			);
			await expect(narrow.scrollWidth).toBeGreaterThan(
				narrow.clientWidth,
			);
			await expect(getComputedStyle(narrow).textOverflow).toBe(
				'ellipsis',
			);
		},
	);

	await step('the whole label stays in the document', async () => {
		await expect(narrow).toHaveTextContent(args.label);
	});
};

export const OutlinedLongCopyGerman: Story = {
	tags: ['test'],
	args: {
		label: 'Hauptuntersuchung überfällig',
		look: 'outlined',
	},
	render: (args) => <FreeAndNarrow {...args} />,
	play: staysOnOneLine,
};

export const OutlinedLongCopyJapanese: Story = {
	...OutlinedLongCopyGerman,
	args: {
		label: '自動車検査証の有効期間の満了する日',
		look: 'outlined',
	},
};

interface LookSwitcherProps extends BadgeProps {
	/** Names the control that moves the badge to its next look */
	nextLookLabel: string;
}

/** One badge that a button walks through every look. */
const LookSwitcher = ({ nextLookLabel, ...badgeProps }: LookSwitcherProps) => {
	const [index, setIndex] = useState(0);

	return (
		<Box display="flex" alignItems="center" gap="3">
			<Badge {...badgeProps} look={looks[index]} />
			<Button
				size="small"
				withDoubleClicks
				onClick={() =>
					setIndex((current) => (current + 1) % looks.length)
				}
			>
				{nextLookLabel}
			</Button>
		</Box>
	);
};

type LookSwitcherStory = StoryObj<LookSwitcherProps>;

const edges = ['x', 'y', 'width', 'height'] as const;

const boxOf = (element: HTMLElement) => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return { x, y, width, height };
};

export const InteractionTest: LookSwitcherStory = {
	tags: ['test', '!autodocs', 'skip-themes'],
	// One viewport is enough: the snapshot is there so CI runs the play function.
	parameters: { chromatic: { viewports: [1024] } },
	args: {
		label: 'XQR482',
		nextLookLabel: 'Next look',
	},
	render: (args) => <LookSwitcher {...args} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const badge = canvas.getAllByText(args.label)[0];
		const nextLook = canvas.getAllByRole('button', {
			name: args.nextLookLabel,
		})[0];

		const border = () => {
			const computed = getComputedStyle(badge);

			return {
				styles: [
					computed.borderTopStyle,
					computed.borderRightStyle,
					computed.borderBottomStyle,
					computed.borderLeftStyle,
				],
				widths: [
					computed.borderTopWidth,
					computed.borderRightWidth,
					computed.borderBottomWidth,
					computed.borderLeftWidth,
				].map((width) => Number.parseFloat(width)),
			};
		};
		const noBorder = {
			styles: ['none', 'none', 'none', 'none'],
			widths: [0, 0, 0, 0],
		};
		const fill = () => getComputedStyle(badge).backgroundColor;
		const standardFill = fill();

		await step(
			'the standard look shows the label with no border',
			async () => {
				await expect(badge).toBeVisible();
				await expect(badge).toHaveTextContent(args.label);
				await expect(border()).toEqual(noBorder);
			},
		);

		await step(
			'the inverted look keeps the label with no border',
			async () => {
				await userEvent.click(nextLook);

				await expect(fill()).not.toBe(standardFill);
				await expect(badge).toHaveTextContent(args.label);
				await expect(border()).toEqual(noBorder);
			},
		);

		await step(
			'the outlined look keeps the label inside a border',
			async () => {
				await userEvent.click(nextLook);

				const { styles, widths } = border();

				await expect(badge).toHaveTextContent(args.label);
				await expect(styles).toEqual([
					'solid',
					'solid',
					'solid',
					'solid',
				]);
				await expect(widths[0]).toBeGreaterThan(0);
				await expect(new Set(widths).size).toBe(1);
			},
		);
	},
};

export const ZeroLayoutShift: LookSwitcherStory = {
	...InteractionTest,
	render: (args) => (
		<Box display="flex" flexDirection="column" alignItems="start" gap="3">
			{sizes.map((size) => (
				<LookSwitcher key={size} {...args} size={size} />
			))}
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		// A font arriving mid-test would change the boxes compared below.
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const badges = canvas.getAllByText(args.label);
		const nextLooks = canvas.getAllByRole('button', {
			name: args.nextLookLabel,
		});

		for (const [index, size] of sizes.entries()) {
			await step(
				`the ${size} badge keeps its box in every look`,
				async () => {
					const before = boxOf(badges[index]);

					for (let look = 0; look < looks.length; look++) {
						await userEvent.click(nextLooks[index]);

						const after = boxOf(badges[index]);

						// A border snaps to whole device pixels and padding does
						// not, so allow less than a pixel between the two.
						for (const edge of edges) {
							await expect(
								Math.abs(after[edge] - before[edge]),
							).toBeLessThan(1);
						}
					}
				},
			);
		}
	},
};
