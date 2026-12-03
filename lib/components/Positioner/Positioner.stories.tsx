import type { Meta, StoryObj } from '@storybook/react-vite';
import isChromatic from 'chromatic/isChromatic';
import React, { useRef } from 'react';
import { expect, waitFor, within } from 'storybook/test';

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
