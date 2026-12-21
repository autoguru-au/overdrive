import {
	CalendarIcon,
	CarIcon,
	DotsThreeIcon,
	PencilSimpleIcon,
	TrashIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode, useState } from 'react';
import { action } from 'storybook/actions';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';

import { Menu } from './Menu';
import { MenuItem } from './MenuItem';

const onOpenChange = action('onOpenChange');

const Frame = ({ children }: { children: ReactNode }) => (
	<Box
		display="flex"
		justifyContent="center"
		paddingTop="4"
		paddingBottom="12"
		marginBottom="12"
	>
		{children}
	</Box>
);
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
		<Frame>
			<Menu {...args} />
		</Frame>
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
			<Frame>
				<Menu
					{...args}
					isOpen={isOpen}
					onOpenChange={(open) => {
						onOpenChange(open);
						setIsOpen(open);
					}}
				/>
			</Frame>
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

		await step('Focused items show the focus ring', async () => {
			const focused = doc.activeElement as HTMLElement;
			await expect(focused.matches(':focus-visible')).toBe(true);
			await expect(getComputedStyle(focused).outlineStyle).toBe('solid');
		});

		await step('Arrows wrap in both directions', async () => {
			await userEvent.keyboard('{ArrowDown}');
			await expect(doc.activeElement).toHaveTextContent('New booking');
			await userEvent.keyboard('{ArrowDown}');
			await expect(doc.activeElement).toHaveTextContent('Archive asset');
			await userEvent.keyboard('{ArrowDown}');
			await expect(doc.activeElement).toHaveTextContent(
				'View asset details',
			);
			await userEvent.keyboard('{ArrowUp}');
			await expect(doc.activeElement).toHaveTextContent('Archive asset');
		});

		await step('A disabled item is reachable but inert', async () => {
			await expect(doc.activeElement).toHaveAttribute(
				'aria-disabled',
				'true',
			);
			await userEvent.keyboard('{Enter}');
			await expect(trigger).toHaveAttribute('aria-expanded', 'true');
		});

		await step('Home and End jump to the ends', async () => {
			await userEvent.keyboard('{Home}');
			await expect(doc.activeElement).toHaveTextContent(
				'View asset details',
			);
			await userEvent.keyboard('{End}');
			await expect(doc.activeElement).toHaveTextContent('Archive asset');
		});

		await step(
			'Typing a character moves to the matching item',
			async () => {
				await userEvent.keyboard('n');
				await expect(doc.activeElement).toHaveTextContent(
					'New booking',
				);
			},
		);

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
