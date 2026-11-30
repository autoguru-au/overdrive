import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps } from 'react';
import { expect } from 'storybook/test';

import { Box } from '../Box/Box';

import { IntentStripe } from './IntentStripe';

type Intent = ComponentProps<typeof IntentStripe>['intent'];
export default {
	title: 'Content/Intent Stripe',
	component: IntentStripe,
	argTypes: {
		intent: {
			options: [
				'information',
				'success',
				'warning',
				'danger',
			] as Intent[],
			defaultValue: 'primary',
			control: {
				type: 'select',
			},
		},
	},
} satisfies Meta<typeof IntentStripe>;

type Story = StoryObj<typeof IntentStripe>;

const MyStripe = (args: ComponentProps<typeof IntentStripe>) => (
	<Box
		position="relative"
		width="full"
		padding="6"
		backgroundColour="gray200"
		borderRadius="1"
		overflow="hidden"
	>
		<IntentStripe {...args} />
	</Box>
);

export const Standard: Story = {
	args: {
		intent: void 0,
		className: void 0,
	},
	render: (args) => (
		<Box
			style={{
				display: 'grid',
				gridAutoFlow: 'row dense',
				gridGap: '24px',
				width: '100%',
			}}
		>
			<MyStripe {...args} />
		</Box>
	),
};

export const StandardAllIntents: Story = {
	args: {
		intent: void 0,
		className: void 0,
	},
	render: (args) => (
		<Box
			style={{
				display: 'grid',
				gridAutoFlow: 'row dense',
				gridGap: '24px',
				width: '100%',
			}}
		>
			<MyStripe {...args} intent="success" />
			<MyStripe {...args} intent="warning" />
			<MyStripe {...args} intent="danger" />
			<MyStripe {...args} intent="information" />
		</Box>
	),
};

const stripeIn = (container: HTMLElement) =>
	container.querySelector<HTMLElement>(
		'[data-od-component="intent-stripe"]',
	)!;

/**
 * Regression guard: the stripe sits on the inline-start edge. That is the left
 * edge in left-to-right text, exactly where the old `left: 0` put it, and the
 * right edge in right-to-left text.
 */
export const InlineStartEdge: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disable: true } },
	args: {
		intent: 'information',
	},
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="6" width="full">
			<Box position="relative" padding="6" overflow="hidden" dir="ltr">
				<IntentStripe {...args} />
			</Box>
			<Box position="relative" padding="6" overflow="hidden" dir="rtl">
				<IntentStripe {...args} />
			</Box>
		</Box>
	),
	play: async ({ canvasElement, step }) => {
		const ltr = canvasElement.querySelector<HTMLElement>('[dir="ltr"]')!;
		const rtl = canvasElement.querySelector<HTMLElement>('[dir="rtl"]')!;

		await step('left-to-right: on the left edge', async () => {
			await expect(stripeIn(ltr).getBoundingClientRect().left).toBe(
				ltr.getBoundingClientRect().left,
			);
		});

		await step('right-to-left: on the right edge', async () => {
			await expect(stripeIn(rtl).getBoundingClientRect().right).toBe(
				rtl.getBoundingClientRect().right,
			);
		});
	},
};
