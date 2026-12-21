import {
	CalendarIcon,
	CarIcon,
	DotsThreeIcon,
	PencilSimpleIcon,
	TrashIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { action } from 'storybook/actions';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';

import { Menu } from './Menu';
import { MenuItem } from './MenuItem';

const onOpenChange = action('onOpenChange');
const onSelect = action('onSelect');

const meta = {
	title: 'Components/Menu',
	component: Menu,
	tags: ['new'],
	args: {
		label: 'Actions for HYSTER Forklift',
		onOpenChange: fn(onOpenChange),
		children: undefined,
	},
	argTypes: {
		children: { control: false },
		icon: { control: false },
	},
	render: (args) => (
		<Box
			display="flex"
			alignItems="center"
			justifyContent="center"
			style={{ height: '100vh', width: '100vw', maxHeight: '300px' }}
		>
			<Menu {...args} />
		</Box>
	),
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = (
	<>
		<MenuItem
			icon={CarIcon}
			label="View asset details"
			onClick={() => onSelect('view')}
		/>
		<MenuItem
			icon={CalendarIcon}
			label="New booking"
			onClick={() => onSelect('book')}
		/>
		<MenuItem icon={TrashIcon} label="Archive asset" disabled />
	</>
);

const getMenu = (trigger: HTMLElement) =>
	trigger.ownerDocument.querySelector<HTMLElement>(
		`#${CSS.escape(trigger.getAttribute('aria-controls') ?? '')}`,
	);

/**
 * An icon-only kebab trigger. `label` is the trigger's accessible name.
 */
export const Standard: Story = {
	args: { children: items },
};

/**
 * A visible text trigger with a different icon.
 */
export const WithVisibleLabel: Story = {
	args: {
		children: items,
		label: 'More actions',
		hideLabel: false,
		icon: DotsThreeIcon,
	},
};

/**
 * Picking an item that sets `closeOnSelect={false}` keeps the menu open.
 */
export const KeepOpenOnSelect: Story = {
	args: {
		children: (
			<>
				<MenuItem
					icon={PencilSimpleIcon}
					label="Rename"
					closeOnSelect={false}
					onClick={() => onSelect('rename')}
				/>
				<MenuItem icon={TrashIcon} label="Delete" />
			</>
		),
	},
};

/**
 * Controlled open state.
 */
export const Controlled: Story = {
	args: { children: items },
	render: (args) => {
		const [isOpen, setIsOpen] = useState(true);
		return (
			<Box
				display="flex"
				alignItems="center"
				justifyContent="center"
				style={{ height: '100vh', width: '100vw', maxHeight: '300px' }}
			>
				<Menu
					{...args}
					isOpen={isOpen}
					onOpenChange={(open) => {
						onOpenChange(open);
						setIsOpen(open);
					}}
				/>
			</Box>
		);
	},
};

/**
 * Keyboard behaviour of the WAI-ARIA menu button pattern.
 */
export const KeyboardInteraction: Story = {
	args: { children: items },
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getAllByRole('button', {
			name: /actions for hyster forklift/i,
		})[0];
		const doc = canvasElement.ownerDocument;

		await step('Trigger announces a menu', async () => {
			await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
			await expect(trigger).toHaveAttribute('aria-expanded', 'false');
		});

		await step('Opening focuses the first item', async () => {
			trigger.focus();
			await userEvent.keyboard('{Enter}');
			await expect(trigger).toHaveAttribute('aria-expanded', 'true');
			const menu = getMenu(trigger);
			await expect(menu).toHaveAttribute('role', 'menu');
			const view = within(menu as HTMLElement).getAllByRole('menuitem', {
				name: /view asset details/i,
			})[0];
			await waitFor(() => expect(doc.activeElement).toBe(view));
		});

		await step('Arrows wrap and skip disabled items', async () => {
			await userEvent.keyboard('{ArrowDown}');
			await expect(doc.activeElement).toHaveTextContent('New booking');
			await userEvent.keyboard('{ArrowDown}');
			await expect(doc.activeElement).toHaveTextContent(
				'View asset details',
			);
			await userEvent.keyboard('{ArrowUp}');
			await expect(doc.activeElement).toHaveTextContent('New booking');
		});

		await step('Home and End jump to the ends', async () => {
			await userEvent.keyboard('{Home}');
			await expect(doc.activeElement).toHaveTextContent(
				'View asset details',
			);
			await userEvent.keyboard('{End}');
			await expect(doc.activeElement).toHaveTextContent('New booking');
		});

		await step(
			'Escape closes and returns focus to the trigger',
			async () => {
				await userEvent.keyboard('{Escape}');
				await expect(trigger).toHaveAttribute('aria-expanded', 'false');
				await expect(doc.activeElement).toBe(trigger);
			},
		);
	},
};
