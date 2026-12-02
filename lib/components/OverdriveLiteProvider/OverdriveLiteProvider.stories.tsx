import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, within } from 'storybook/test';

import { Button } from '../Button';
import { FlexInline } from '../Flex/FlexInline';
import { makeColorOverrideStyles } from '../OverdriveProvider';
import { Stack } from '../Stack';
import { Text } from '../Text';
import { TextLink } from '../TextLink';

import { OverdriveLiteProvider } from './OverdriveLiteProvider';

const meta: Meta<typeof OverdriveLiteProvider> = {
	title: 'Utility/OverdriveLiteProvider',
	component: OverdriveLiteProvider,
	args: { noBodyLevelTheming: true },
	parameters: {
		// Renders exactly what OverdriveProvider does, which the unit tests
		// prove markup for markup, so a snapshot would only repeat Button's.
		chromatic: { disableSnapshot: true },
	},
	render: (args) => (
		<OverdriveLiteProvider {...args}>
			<Stack space="4">
				<FlexInline gap="4">
					<Button variant="primary">Primary Button</Button>
					<Button variant="primary" outlined>
						Outlined Button
					</Button>
					<Button variant="secondary">Secondary Button</Button>
				</FlexInline>
				<Text colour="primary">Primary text</Text>
				<TextLink href="#lite-provider">A link</TextLink>
			</Stack>
		</OverdriveLiteProvider>
	),
};

export default meta;
type Story = StoryObj<typeof OverdriveLiteProvider>;

/** The base theme, read from its static CSS variables. */
export const Standard: Story = {
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('renders its children inside a themed wrapper', async () => {
			const button = canvas.getAllByRole('button', {
				name: 'Primary Button',
			})[0];
			await expect(button).toBeVisible();
			// Storybook's decorator wraps every story in an OverdriveProvider,
			// so the lite provider's wrapper is the nearest one that sits
			// inside another provider wrapper.
			const wrapper = button.closest('[data-od-component="provider"]');
			await expect(
				wrapper?.parentElement?.closest(
					'[data-od-component="provider"]',
				),
			).toBeTruthy();
			await expect(wrapper?.className).toBeTruthy();
		});
	},
};

/**
 * Brand colours resolved ahead of time. An app calls
 * `makeColorOverrideStyles` at build time, for example in a `.css.ts` file;
 * this story calls it inline only to show the result.
 */
export const WithColorOverrideStyles: Story = {
	args: {
		colorOverrideStyles: makeColorOverrideStyles({
			primaryBackground: '#6d39a8',
			primaryForeground: '#ffffff',
			linkColor: '#6d39a8',
		}),
	},
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('sets the brand on its own wrapper', async () => {
			const wrapper = canvas
				.getAllByRole('button', { name: 'Primary Button' })[0]
				.closest<HTMLElement>('[data-od-component="provider"]');
			await expect(
				wrapper?.style.getPropertyValue(
					'--od-colours-intent-primary-background-standard',
				),
			).toBe('#6d39a8');
		});
	},
};
