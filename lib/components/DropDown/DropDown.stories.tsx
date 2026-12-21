import {
	CalendarIcon,
	CarIcon,
	DotsThreeIcon,
	DownloadIcon,
	GearIcon,
	NotePencilIcon,
	TrashIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps, type ReactNode, useState } from 'react';
import { action } from 'storybook/actions';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Menu } from '../Menu/Menu';
import { MenuItem } from '../Menu/MenuItem';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { DropDown } from './DropDown';
import { DropDownOption } from './DropDownOption';

const onClick = action('onClick');
const onOpenChange = action('onOpenChange');

const meta = {
	title: 'Components/Drop Down',
	component: DropDown,
	tags: ['updated'],
	decorators: [
		(Story) => (
			<div
				style={{
					display: 'grid',
					gridGap: '12px',
					gridAutoFlow: 'row dense',
				}}
			>
				<Story />
			</div>
		),
	],
	args: {
		label: 'Attachment',
		children: undefined,
		size: 'medium',
		variant: 'primary',
	},
	argTypes: {
		children: { control: false },
		size: {
			options: ['small', 'medium'],
			control: {
				type: 'select',
			},
		},
		variant: {
			options: [
				'primary',
				'secondary',
				'danger',
				'information',
				'warning',
				'danger',
			] as ComponentProps<typeof Button>['variant'][],
			control: {
				type: 'select',
			},
		},
	},
	render: (args) => (
		<Box
			style={{
				height: '100vh',
				width: '100vw',
				maxHeight: '350px',
			}}
			display="flex"
			alignItems="center"
			justifyContent="center"
		>
			<DropDown {...args} />
		</Box>
	),
} satisfies Meta<typeof DropDown>;

export default meta;
type Story = StoryObj<typeof meta>;

const option1 = <DropDownOption label="Download" icon={DownloadIcon} />;
const option2 = <DropDownOption label="Delete" icon={TrashIcon} />;
const optionDisabled = (
	<DropDownOption disabled label="Edit" icon={NotePencilIcon} />
);

export const Primary: Story = {
	args: {
		label: 'Attachment',
		children: (
			<>
				{option1}
				{option1}
				{optionDisabled}
			</>
		),
		onClick,
		onOpenChange,
	},
};

/**
 * Example with the dropdown initially open in controlled mode
 */
export const WithOpenMenu: Story = {
	render: (args) => {
		const [isOpen, setIsOpen] = useState(true);
		return (
			<Box
				style={{
					height: '100vh',
					width: '100vw',
					maxHeight: '350px',
				}}
				display="flex"
				alignItems="center"
				justifyContent="center"
			>
				<DropDown
					{...args}
					isOpen={isOpen}
					onOpenChange={(open) => {
						onOpenChange(open);
						setIsOpen(open);
					}}
				>
					{option1}
					{option1}
					{optionDisabled}
				</DropDown>
			</Box>
		);
	},
	args: {
		label: 'Attachment',
		variant: 'primary',
	},
};

export const Secondary: Story = {
	args: {
		...Primary.args,
		variant: 'secondary',
	},
};

export const MinimalPrimary: Story = {
	args: {
		...Primary.args,
		variant: 'primary',
		minimal: true,
	},
};

/**
 * Example with custom icon in controlled mode
 */
export const WithCustomIcon: Story = {
	render: (args) => {
		const [isOpen, setIsOpen] = useState(true);
		return (
			<Box
				style={{
					height: '100vh',
					width: '100vw',
					maxHeight: '350px',
				}}
				display="flex"
				alignItems="center"
				justifyContent="center"
			>
				<DropDown
					{...args}
					isOpen={isOpen}
					onOpenChange={(open) => {
						onOpenChange(open);
						setIsOpen(open);
					}}
				>
					{option1}
					{option1}
					{optionDisabled}
				</DropDown>
			</Box>
		);
	},
	args: {
		label: 'Attachment',
		variant: 'secondary',
		icon: GearIcon,
	},
};

/**
 * Example with many options in controlled mode
 */
export const WithManyOptions: Story = {
	render: (args) => {
		const [isOpen, setIsOpen] = useState(true);
		return (
			<Box
				style={{
					height: '100vh',
					width: '100vw',
					maxHeight: '350px',
				}}
				display="flex"
				alignItems="center"
				justifyContent="center"
			>
				<DropDown
					{...args}
					isOpen={isOpen}
					onOpenChange={(open) => {
						onOpenChange(open);
						setIsOpen(open);
					}}
				>
					{Array.from({ length: 99 }).map((_, index) => (
						<React.Fragment key={index}>
							{index % 2 === 0 ? option1 : option2}
						</React.Fragment>
					))}
				</DropDown>
			</Box>
		);
	},
	args: {
		label: 'Attachment',
		variant: 'primary',
	},
};

/**
 * Controlled example demonstrating the new onOpenChange callback
 */
export const Controlled: Story = {
	render: (args) => {
		const [isOpen, setIsOpen] = useState(false);
		return (
			<Box
				style={{
					height: '100vh',
					width: '100vw',
					maxHeight: '350px',
				}}
				display="flex"
				alignItems="center"
				justifyContent="center"
			>
				<DropDown
					{...args}
					isOpen={isOpen}
					onOpenChange={(open) => {
						onOpenChange(open);
						setIsOpen(open);
					}}
				>
					{option1}
					{option2}
					{optionDisabled}
				</DropDown>
			</Box>
		);
	},
	args: {
		label: 'Controlled Menu',
		variant: 'primary',
	},
};

const KebabRow = ({ children }: { children: ReactNode }) => (
	<Box paddingBottom="12" marginBottom="12">
		<Box
			display="flex"
			alignItems="center"
			justifyContent="space-between"
			gap="4"
			padding="3"
			borderWidth="1"
			borderColor="default"
			borderRadius="1"
		>
			<Stack space="1">
				<Text weight="bold">HYSTER Forklift</Text>
				<Text size="2" colour="muted">
					H2.5FT · 2019 · 4,210 hrs
				</Text>
			</Stack>
			{children}
		</Box>
	</Box>
);

const kebabItems = (
	<>
		<MenuItem icon={CarIcon} label="View asset details" />
		<MenuItem icon={CalendarIcon} label="New booking" />
		<MenuItem icon={TrashIcon} label="Archive asset" disabled />
	</>
);

const getMenu = (trigger: HTMLElement) =>
	trigger.ownerDocument.querySelector<HTMLElement>(
		`#${CSS.escape(trigger.getAttribute('aria-controls') ?? '')}`,
	);

/**
 * For a kebab or overflow menu of actions, use `Menu` and `MenuItem` rather
 * than `DropDown`. They bring menu semantics, full keyboard support and a
 * focus ring on each item. The trigger is icon-only, so `label` names the
 * actions for screen reader users.
 */
export const KebabMenu: Story = {
	render: () => (
		<KebabRow>
			<Menu label="Actions for HYSTER Forklift">{kebabItems}</Menu>
		</KebabRow>
	),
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

/**
 * The same `Menu` with a horizontal kebab: pass `icon={DotsThreeIcon}`.
 */
export const KebabMenuHorizontal: Story = {
	render: () => (
		<KebabRow>
			<Menu label="Actions for HYSTER Forklift" icon={DotsThreeIcon}>
				{kebabItems}
			</Menu>
		</KebabRow>
	),
};
