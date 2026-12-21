import { CalendarIcon, CarIcon, TrashIcon } from '@autoguru/icons';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Menu } from './Menu';
import { MenuItem } from './MenuItem';

const renderMenu = (
	props: Partial<React.ComponentProps<typeof Menu>> = {},
	{ onView = vi.fn(), keepOpen = false } = {},
) =>
	render(
		<>
			<Menu label="Actions for HYSTER Forklift" {...props}>
				<MenuItem
					icon={CarIcon}
					label="View asset details"
					closeOnSelect={!keepOpen}
					onClick={onView}
				/>
				<MenuItem icon={CalendarIcon} label="New booking" />
				<MenuItem icon={TrashIcon} label="Archive asset" disabled />
			</Menu>
			<button type="button">Next control</button>
		</>,
	);

const getTrigger = () =>
	screen.getByRole('button', { name: 'Actions for HYSTER Forklift' });
const getItem = (name: string) => screen.getByRole('menuitem', { name });

const openWithKeyboard = async (
	user: ReturnType<typeof userEvent.setup>,
	key = '{Enter}',
) => {
	getTrigger().focus();
	await user.keyboard(key);
	await screen.findByRole('menu');
};

describe('<Menu />', () => {
	it('gives an icon-only trigger menu button semantics', () => {
		renderMenu();
		const trigger = getTrigger();
		expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
		expect(trigger).toHaveAttribute('aria-expanded', 'false');
		expect(trigger).not.toHaveTextContent('Actions for HYSTER Forklift');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('renders a visible text trigger when hideLabel is false', () => {
		renderMenu({ label: 'More actions', hideLabel: false });
		const trigger = screen.getByRole('button', { name: 'More actions' });
		expect(trigger).not.toHaveAttribute('aria-label');
		expect(trigger).toHaveTextContent('More actions');
	});

	it('opens a labelled menu of menuitems and focuses the first item', async () => {
		const user = userEvent.setup();
		renderMenu();
		await user.click(getTrigger());

		const menu = screen.getByRole('menu', {
			name: 'Actions for HYSTER Forklift',
		});
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
		expect(getTrigger()).toHaveAttribute('aria-controls', menu.id);
		expect(screen.getAllByRole('menuitem')).toHaveLength(3);
		await waitFor(() =>
			expect(getItem('View asset details')).toHaveFocus(),
		);
	});

	it('moves with the arrow keys and wraps in both directions', async () => {
		const user = userEvent.setup();
		renderMenu();
		await openWithKeyboard(user);
		await waitFor(() =>
			expect(getItem('View asset details')).toHaveFocus(),
		);

		await user.keyboard('{ArrowDown}');
		expect(getItem('New booking')).toHaveFocus();
		await user.keyboard('{ArrowDown}');
		expect(getItem('Archive asset')).toHaveFocus();
		await user.keyboard('{ArrowDown}');
		expect(getItem('View asset details')).toHaveFocus();
		await user.keyboard('{ArrowUp}');
		expect(getItem('Archive asset')).toHaveFocus();
	});

	it('keeps a disabled item reachable but inert', async () => {
		const user = userEvent.setup();
		renderMenu();
		await openWithKeyboard(user);

		await user.keyboard('{End}');
		const archive = getItem('Archive asset');
		expect(archive).toHaveFocus();
		expect(archive).toHaveAttribute('aria-disabled', 'true');
		await user.keyboard('{Enter}');
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
		expect(archive).toHaveFocus();
	});

	it('moves to the next item starting with a typed character', async () => {
		const user = userEvent.setup();
		renderMenu();
		await openWithKeyboard(user);

		await user.keyboard('n');
		expect(getItem('New booking')).toHaveFocus();
		await user.keyboard('A');
		expect(getItem('Archive asset')).toHaveFocus();
		await user.keyboard('v');
		expect(getItem('View asset details')).toHaveFocus();
		await user.keyboard('z');
		expect(getItem('View asset details')).toHaveFocus();
	});

	it('jumps to the ends with Home and End', async () => {
		const user = userEvent.setup();
		renderMenu();
		await openWithKeyboard(user);

		await user.keyboard('{End}');
		expect(getItem('Archive asset')).toHaveFocus();
		await user.keyboard('{Home}');
		expect(getItem('View asset details')).toHaveFocus();
	});

	it('opens on ArrowUp with the last item focused', async () => {
		const user = userEvent.setup();
		renderMenu();
		await openWithKeyboard(user, '{ArrowUp}');
		await waitFor(() => expect(getItem('Archive asset')).toHaveFocus());
	});

	it('closes on Escape and returns focus to the trigger', async () => {
		const user = userEvent.setup();
		const onOpenChange = vi.fn();
		renderMenu({ onOpenChange });
		await openWithKeyboard(user);

		await user.keyboard('{Escape}');
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
		expect(getTrigger()).toHaveFocus();
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
	});

	it('keeps Escape from reaching a document listener', async () => {
		const user = userEvent.setup();
		const onDocumentKeyDown = vi.fn();
		document.addEventListener('keydown', onDocumentKeyDown);
		renderMenu();
		await openWithKeyboard(user);
		onDocumentKeyDown.mockClear();

		await user.keyboard('{Escape}');
		document.removeEventListener('keydown', onDocumentKeyDown);
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
		expect(onDocumentKeyDown).not.toHaveBeenCalled();
	});

	it('closes on Tab and moves focus on past the trigger', async () => {
		const user = userEvent.setup();
		renderMenu();
		await openWithKeyboard(user);

		await user.tab();
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
		expect(
			screen.getByRole('button', { name: 'Next control' }),
		).toHaveFocus();
	});

	it('runs the action, closes and refocuses the trigger on select', async () => {
		const user = userEvent.setup();
		const onView = vi.fn();
		renderMenu({}, { onView });
		await openWithKeyboard(user);

		await user.keyboard('{Enter}');
		expect(onView).toHaveBeenCalledTimes(1);
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
		expect(getTrigger()).toHaveFocus();
	});

	it('stays open when an item sets closeOnSelect to false', async () => {
		const user = userEvent.setup();
		renderMenu({}, { keepOpen: true });
		await user.click(getTrigger());

		await user.click(getItem('View asset details'));
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
	});

	it('closes on an outside click', async () => {
		const user = userEvent.setup();
		renderMenu();
		await user.click(getTrigger());

		await user.click(screen.getByRole('button', { name: 'Next control' }));
		expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
	});

	it('warns when a MenuItem is rendered outside a Menu', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		render(<MenuItem label="Orphan" />);
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining(
				'`MenuItem` must be rendered inside a `Menu`',
			),
		);
		warn.mockRestore();
	});

	it('follows the isOpen prop when controlled', async () => {
		const { rerender } = render(
			<Menu label="Actions" isOpen>
				<MenuItem label="View" />
			</Menu>,
		);
		expect(await screen.findByRole('menu')).toBeInTheDocument();
		await waitFor(() =>
			expect(
				screen.getByRole('menuitem', { name: 'View' }),
			).toHaveFocus(),
		);
		rerender(
			<Menu label="Actions" isOpen={false}>
				<MenuItem label="View" />
			</Menu>,
		);
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('keeps a labelled icon out of the item name and typeahead', async () => {
		const user = userEvent.setup();
		const LabelledIcon = (
			<svg aria-label="Trash">
				<title>Trash</title>
			</svg>
		);
		render(
			<Menu label="Actions">
				<MenuItem label="View" />
				<MenuItem icon={LabelledIcon} label="Delete" />
			</Menu>,
		);
		screen.getByRole('button', { name: 'Actions' }).focus();
		await user.keyboard('{Enter}');
		await screen.findByRole('menu');

		const remove = screen.getByRole('menuitem', { name: 'Delete' });
		await user.keyboard('d');
		expect(remove).toHaveFocus();
	});
});
