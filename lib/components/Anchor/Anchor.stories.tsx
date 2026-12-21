import type { Meta, StoryObj } from '@storybook/react-vite';
import { assignInlineVars } from '@vanilla-extract/dynamic';
import React, { type ReactNode } from 'react';
import { expect, within } from 'storybook/test';

import { argTypesExampleIcons } from '../../stories/shared/argTypes';
import { overdriveTokens } from '../../themes/theme.css';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { FlexStack } from '../Flex/FlexStack';

import { Anchor } from './Anchor';

const meta = {
	title: 'Content/Anchor',
	tags: ['polymorphic'],
	component: Anchor,
	args: {
		href: 'tel:07 5612 5347',
		//@ts-expect-error using custom argType
		icon: 'Phone',
		children: '07 5612 5347',
	},
	argTypes: {
		icon: {
			description: 'Input field Icon',
			...argTypesExampleIcons,
		},
	},
} satisfies Meta<typeof Anchor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithIcon: Story = {
	args: {
		id: 'story-anchor',
		testId: 'test-anchor',
	},
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const anchor = canvas.getAllByRole('link')[0];
		const icon = canvasElement.querySelector('svg');

		await step('<Anchor /> renders content, href and ids', async () => {
			await expect(anchor).toHaveTextContent(args.children as string);
			await expect(anchor).toHaveAttribute('href', args.href);
			await expect(anchor).toHaveAttribute('id', args.id);
			await expect(anchor).toHaveAttribute('data-testid', args.testId);
		});

		await step('<Anchor /> renders the icon', async () => {
			await expect(icon).toBeInTheDocument();
		});
	},
};

/**
 * A dark theme of the kind an app builds: a pale link and an amber primary
 * fill under dark ink. Only the tokens these rows read are repointed.
 */
const DARK = {
	link: '#f6f5f1',
	primaryFill: '#ffc001',
	primaryInk: '#1a1a1a',
	page: '#121212',
} as const;
const DARK_LINK_RGB = 'rgb(246, 245, 241)';
const DARK_INK_RGB = 'rgb(26, 26, 26)';

const darkThemeVars = assignInlineVars({
	[overdriveTokens.typography.colour.link]: DARK.link,
	[overdriveTokens.colours.intent.primary.background.standard]:
		DARK.primaryFill,
	[overdriveTokens.colours.intent.primary.background.strong]:
		DARK.primaryFill,
	[overdriveTokens.colours.intent.primary.foreground]: DARK.primaryInk,
});

const AnchorRow = ({ mode }: { mode: string }) => (
	<FlexInline gap="4">
		<Anchor href="#plain">{`${mode} link`}</Anchor>
		<Button variant="primary" as={<Anchor href="#primary" />}>
			{`${mode} primary`}
		</Button>
		<Button variant="secondary" as={<Anchor href="#secondary" />}>
			{`${mode} secondary`}
		</Button>
	</FlexInline>
);

const DarkScope = ({ children }: { children: ReactNode }) => (
	<div
		style={{
			...darkThemeVars,
			backgroundColor: DARK.page,
			padding: overdriveTokens.space['4'],
		}}
	>
		{children}
	</div>
);

/**
 * A Button rendered as an Anchor keeps the button's own foreground; a plain
 * Anchor keeps the link colour. The label inherits from its host rather than
 * restating the link colour, which in a dark theme put pale link text on an
 * amber primary fill.
 */
export const AsButton: Story = {
	parameters: { controls: { disable: true } },
	render: () => (
		<FlexStack gap="4">
			<AnchorRow mode="Light" />
			<DarkScope>
				<AnchorRow mode="Dark" />
			</DarkScope>
		</FlexStack>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const colours = (name: string) => {
			const host = canvas.getAllByRole('link', { name })[0];
			return {
				host: getComputedStyle(host).color,
				label: getComputedStyle(host.querySelector('span')!).color,
			};
		};

		await step('a plain Anchor keeps the link colour', async () => {
			const light = colours('Light link');
			await expect(light.label).toBe(light.host);
			await expect(colours('Dark link').label).toBe(DARK_LINK_RGB);
		});

		await step(
			'a light Button as Anchor keeps its foreground',
			async () => {
				const link = colours('Light link').label;
				const primary = colours('Light primary');
				const secondary = colours('Light secondary');
				await expect(primary.label).toBe(primary.host);
				await expect(secondary.label).toBe(secondary.host);
				await expect(secondary.label).not.toBe(link);
			},
		);

		await step('a dark Button as Anchor keeps its foreground', async () => {
			const primary = colours('Dark primary');
			const secondary = colours('Dark secondary');
			await expect(primary.label).toBe(DARK_INK_RGB);
			await expect(secondary.label).toBe(secondary.host);
			await expect(secondary.label).not.toBe(DARK_LINK_RGB);
		});
	},
};
