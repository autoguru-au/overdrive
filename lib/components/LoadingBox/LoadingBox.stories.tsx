import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, within } from 'storybook/test';

import { boxArgTypes } from '../../stories/shared/argTypes-box';
import { Heading } from '../Heading';
import { Stack } from '../Stack';
import { Text } from '../Text';

import { LoadingBox } from './LoadingBox';

export default {
	title: 'Primitives/Indicators/Loading Box',
	component: LoadingBox,
	decorators: [
		(story) => (
			<div style={{ width: '50%', height: '100%', margin: '0 auto' }}>
				{story()}
			</div>
		),
	],
	parameters: { chromatic: { disable: true } },
	argTypes: boxArgTypes,
} satisfies Meta<typeof LoadingBox>;

type Story = StoryObj<typeof LoadingBox>;

export const Standard: Story = {
	args: {},
};

export const BlinkingOff: Story = {
	args: {
		blinking: false,
	},
};

export const RandomWidth: Story = {
	args: {
		randomWidth: true,
	},
};

export const TextLine: Story = {
	args: {
		textLine: true,
	},
	render: (args) => (
		<Stack space="4">
			<Heading as="h3">
				<LoadingBox {...args} />
			</Heading>
			<Text as="p">
				<LoadingBox {...args} />
			</Text>
			<Text as="p">The loaded text sits on the same line height.</Text>
		</Stack>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('Placeholders are decorative without a label', async () => {
			await expect(canvas.queryAllByRole('status')).toHaveLength(0);
		});

		await step('Each placeholder renders inside its text', async () => {
			const heading = canvas.getAllByRole('heading')[0];
			const paragraph = canvasElement.querySelectorAll('p')[0];
			await expect(
				heading.querySelector('[data-od-component="loading-box"]'),
			).toBeVisible();
			await expect(
				paragraph.querySelector('[data-od-component="loading-box"]'),
			).toBeVisible();
		});

		await step(
			'Is exactly as tall as one line of the loaded text',
			async () => {
				const paragraphs = canvasElement.querySelectorAll('p');
				const loadedText = paragraphs[1];
				const placeholder = paragraphs[0].querySelector(
					'[data-od-component="loading-box"]',
				)!;
				await expect(placeholder.getBoundingClientRect().height).toBe(
					loadedText.getBoundingClientRect().height,
				);
			},
		);
	},
};

export const Lines: Story = {
	args: {
		lines: 3,
		statusLabel: 'Loading description',
	},
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const status = canvas.getAllByRole('status')[0];

		await step('Renders one placeholder per line', async () => {
			await expect(
				status.querySelectorAll(':scope > span:not(:first-child)'),
			).toHaveLength(3);
		});
	},
};

export const LinesInText: Story = {
	args: {
		lines: 2,
		textLine: true,
	},
	render: (args) => (
		<Text as="p">
			<LoadingBox {...args} />
		</Text>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step(
			'Renders two placeholder lines inside the text',
			async () => {
				const box = canvasElement.querySelector(
					'[data-od-component="loading-box"]',
				);
				await expect(box?.children).toHaveLength(2);
				await expect(canvas.queryAllByRole('status')).toHaveLength(0);
			},
		);
	},
};

export const WithLabel: Story = {
	args: {
		statusLabel: 'Loading quotes',
	},
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('Announces the label as a status region', async () => {
			const status = canvas.getAllByRole('status')[0];
			await expect(status).toHaveTextContent('Loading quotes');
		});
	},
};
