import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useRef, useState } from 'react';
import { expect, waitFor, within } from 'storybook/test';

import { isChromatic } from '../../stories/helpers/isChromatic';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Text } from '../Text/Text';

import { Positioner } from './Positioner';
import { EAlignment } from './alignment';

export default {
	title: 'Layout/Positioner',
	component: Positioner,
	parameters: { chromatic: {} },
	argTypes: {
		alignment: {
			options: Object.values(EAlignment),
			defaultValue: EAlignment.BOTTOM_LEFT,
			control: {
				type: 'select',
			},
		},
		triggerOffset: {
			control: {
				type: 'range',
				min: 0,
				max: 400,
			},
		},
	},
} satisfies Meta<typeof Positioner>;

type Story = StoryObj<typeof Positioner>;

export const Closed: Story = {
	args: {
		alignment: EAlignment.BOTTOM_LEFT,
		isOpen: false,
		triggerOffset: 12,
	},
	render: (args) => {
		const triggerRef = useRef(null);
		return (
			<div>
				<Button ref={triggerRef} size="small">
					Open me
				</Button>
				<Positioner {...args} triggerRef={triggerRef}>
					<Box
						boxShadow="1"
						backgroundColour="white"
						borderRadius="1"
						borderWidth="1"
						borderColour="gray"
						padding="2"
					>
						<Text as="p">
							Hello im from the consumer:{' '}
							{isChromatic()
								? '999'
								: Math.ceil(Math.random() * 100)}
						</Text>
					</Box>
				</Positioner>
			</div>
		);
	},
};

export const Open: Story = {
	args: {
		alignment: EAlignment.BOTTOM_LEFT,
		isOpen: true,
		triggerOffset: 12,
	},
	render: (args) => {
		const triggerRef = useRef(null);
		return (
			<div>
				<Button ref={triggerRef} size="small">
					Open me
				</Button>
				<Positioner {...args} triggerRef={triggerRef}>
					<Box
						boxShadow="1"
						backgroundColour="white"
						borderRadius="1"
						borderWidth="1"
						borderColour="gray"
						padding="2"
					>
						<Text as="p">
							Hello im from the consumer:{' '}
							{isChromatic()
								? '999'
								: Math.ceil(Math.random() * 100)}
						</Text>
					</Box>
				</Positioner>
			</div>
		);
	},
};

export const IllustrateAScroll: Story = {
	args: {
		alignment: EAlignment.BOTTOM_LEFT,
		isOpen: true,
		triggerOffset: 12,
	},
	render: (args) => {
		const triggerRef = useRef(null);
		return (
			<div
				style={{
					height: '100%',
					width: '100%',
				}}
			>
				<div
					style={{
						height: 'calc(100vh*5)',
						width: 'calc(100vw*5)',
					}}
				>
					<div
						style={{
							paddingTop: 'calc((100vh*5) / 2)',
							paddingLeft: 'calc((100vw*5) / 2)',
						}}
					>
						<Button ref={triggerRef} size="small">
							I&apos;m the trigger
						</Button>
					</div>
					<Positioner {...args} triggerRef={triggerRef}>
						<Box
							boxShadow="1"
							backgroundColour="white"
							borderRadius="1"
							borderWidth="1"
							borderColour="gray"
							padding="2"
						>
							<Text as="p">
								Hello im from the consumer:{' '}
								{Math.ceil(Math.random() * 100)}
							</Text>
						</Box>
					</Positioner>
				</div>
			</div>
		);
	},
	parameters: {
		chromatic: { disableSnapshot: true },
	},
};

/** The horizontal centre of an element in the viewport. */
const centreOf = (element: Element) => {
	const { left, width } = element.getBoundingClientRect();
	return left + width / 2;
};

/** Room on every side, with the trigger at the start, so widening it moves its centre. */
const ROOMY = { padding: '6rem' } as const;

/**
 * Stays on its trigger when the trigger or the positioned element changes
 * size without a render, as a label does once its web font has loaded. The
 * play function resizes each one directly and expects the positioned element
 * centred under the trigger again.
 */
export const ResizeInteractionTest: Story = {
	name: 'Interaction Test: resize',
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		alignment: EAlignment.BOTTOM,
		isOpen: true,
		triggerOffset: 12,
	},
	render: (args) => {
		const triggerRef = useRef(null);
		return (
			<div style={ROOMY}>
				<Button ref={triggerRef} size="small">
					Trigger
				</Button>
				<Positioner {...args} triggerRef={triggerRef}>
					<Box padding="2">
						<Text as="p">Positioned</Text>
					</Box>
				</Positioner>
			</div>
		);
	},
	play: async ({ canvasElement, step }) => {
		const [trigger] = within(canvasElement).getAllByRole('button', {
			name: 'Trigger',
		});
		const [label] = await within(document.body).findAllByText('Positioned');
		const positioned = label.closest<HTMLElement>(
			'[data-od-component="positioner"]',
		)!;
		const centredOnTrigger = () =>
			waitFor(() =>
				expect(
					Math.abs(centreOf(positioned) - centreOf(trigger)),
				).toBeLessThan(1),
			);

		await centredOnTrigger();

		await step('follows a trigger that widens', async () => {
			const before = centreOf(trigger);
			trigger.style.minInlineSize = '20rem';
			await expect(centreOf(trigger)).not.toBe(before);
			await centredOnTrigger();
		});

		await step('stays centred when it widens itself', async () => {
			const content = positioned.firstElementChild as HTMLElement;
			const before = positioned.getBoundingClientRect().width;
			content.style.minInlineSize = '30rem';
			await expect(positioned.getBoundingClientRect().width).not.toBe(
				before,
			);
			await centredOnTrigger();
		});
	},
};

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Story-only: the keyframe animation an element runs, read from its computed
 * style, so a short fade that has already ended still counts. Returns its
 * duration, the properties its keyframes set, and the opacity it starts from.
 */
const entranceOf = (element: Element) => {
	const { animationName, animationDuration } = getComputedStyle(element);
	if (animationName === 'none') return null;
	const keyframes = Array.from(document.styleSheets)
		.flatMap((sheet) => Array.from(sheet.cssRules))
		.find(
			(rule): rule is CSSKeyframesRule =>
				rule instanceof CSSKeyframesRule && rule.name === animationName,
		);
	const properties = Array.from(keyframes?.cssRules ?? []).flatMap((frame) =>
		Array.from((frame as CSSKeyframeRule).style),
	);
	const from = keyframes?.cssRules[0] as CSSKeyframeRule | undefined;
	return {
		duration: animationDuration,
		properties,
		from: from?.style.opacity,
	};
};

/**
 * Each time it opens, what it holds fades in on its trigger; opacity only,
 * so it doesn't move while it does. Nothing animates for a reader who has
 * asked for less motion.
 */
export const EntranceInteractionTest: Story = {
	name: 'Interaction Test: entrance',
	tags: ['test', '!autodocs', 'skip-themes'],
	// A motion assertion: a snapshot would catch the fade mid-way.
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		alignment: EAlignment.BOTTOM,
		triggerOffset: 12,
	},
	render: (args) => {
		const triggerRef = useRef(null);
		const [isOpen, setIsOpen] = useState(false);
		return (
			<div style={ROOMY}>
				<Button
					ref={triggerRef}
					size="small"
					withDoubleClicks
					onClick={() => setIsOpen(!isOpen)}
				>
					Toggle
				</Button>
				<Positioner {...args} isOpen={isOpen} triggerRef={triggerRef}>
					<Box padding="2">
						<Text as="p">Positioned</Text>
					</Box>
				</Positioner>
			</div>
		);
	},
	play: async ({ canvasElement, step, userEvent }) => {
		const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
		const [toggle] = within(canvasElement).getAllByRole('button', {
			name: 'Toggle',
		});
		const opened = async () => {
			await userEvent.click(toggle);
			const label = await within(document.body).findByText('Positioned');
			return label.closest<HTMLElement>(
				'[data-od-component="positioner"]',
			)!;
		};

		for (const time of ['first', 'next']) {
			await step(`fades in when it opens: ${time} time`, async () => {
				const positioned = await opened();
				// Opacity alone, over `animation.duration.short`.
				await expect(entranceOf(positioned)).toEqual(
					reduced
						? null
						: {
								duration: '0.15s',
								properties: ['opacity'],
								from: '0',
							},
				);
				// It is in its place from the first frame of the fade.
				await waitFor(() =>
					expect(
						Math.abs(centreOf(positioned) - centreOf(toggle)),
					).toBeLessThan(1),
				);
				const placed = positioned.getBoundingClientRect().toJSON();
				// Measured while the fade still runs, not after it settles.
				if (!reduced)
					await expect(
						positioned.getAnimations().length,
					).toBeGreaterThan(0);
				await Promise.all(
					positioned.getAnimations().map(({ finished }) => finished),
				);
				await expect(
					positioned.getBoundingClientRect().toJSON(),
				).toEqual(placed);
				await expect(getComputedStyle(positioned).opacity).toBe('1');
				await userEvent.click(toggle);
				await waitFor(() =>
					expect(
						within(document.body).queryByText('Positioned'),
					).toBeNull(),
				);
				// Closed, it runs no animation, so the next open starts one.
				await expect(entranceOf(positioned)).toBeNull();
			});
		}
	},
};
