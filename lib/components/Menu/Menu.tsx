import { DotsThreeVerticalIcon, type IconType } from '@autoguru/icons';
import React, {
	type ComponentProps,
	createContext,
	type KeyboardEvent,
	type ReactNode,
	useContext,
	useEffect,
	useId,
	useRef,
	useState,
} from 'react';

import type { TestIdProp } from '../../types';
import { Button } from '../Button/Button';
import { Flyout } from '../Flyout/Flyout';
import { Icon } from '../Icon/Icon';
import { useOutsideClick } from '../OutsideClick/OutsideClick';
import { EPositionerAlignment } from '../Positioner/index';

import * as styles from './Menu.css';

type TriggerButtonProps = Pick<
	ComponentProps<typeof Button>,
	'variant' | 'size' | 'minimal' | 'rounded' | 'disabled'
>;

export interface MenuProps extends TriggerButtonProps, TestIdProp {
	/**
	 * The trigger's accessible name. With `hideLabel` (the default) it is the
	 * trigger's `aria-label`; otherwise it is the visible trigger text. Pass a
	 * translated string that names what the menu acts on, such as
	 * "Actions for HYSTER Forklift"
	 */
	label: string;
	/**
	 * Show only the icon in the trigger, with `label` as its accessible name
	 * @default true
	 */
	hideLabel?: boolean;
	/**
	 * The trigger icon
	 * @default DotsThreeVerticalIcon
	 */
	icon?: IconType;
	/**
	 * `MenuItem` elements
	 */
	children: ReactNode;
	/**
	 * Where the menu opens relative to the trigger
	 * @default EPositionerAlignment.BOTTOM_RIGHT
	 */
	alignment?: EPositionerAlignment;
	/**
	 * Controls the open state. When set the menu is controlled; otherwise it
	 * manages its own state
	 */
	isOpen?: boolean;
	/**
	 * Called whenever the menu asks to open or close
	 */
	onOpenChange?: (isOpen: boolean) => void;
}

interface MenuContextValue {
	close: () => void;
}

export const MenuContext = createContext<MenuContextValue | null>(null);

export const useMenuContext = () => useContext(MenuContext);

const ITEM_SELECTOR = '[role="menuitem"]:not([disabled])';

type FocusTarget = 'first' | 'last';

/**
 * An accessible menu button for overflow (kebab) actions. The trigger opens a
 * list of `MenuItem` actions with `role="menu"` semantics and the keyboard
 * behaviour of the WAI-ARIA menu button pattern: the first item takes focus on
 * open, arrow keys move with wrap, Home and End jump to the ends, and Escape or
 * Tab close the menu and return focus to the trigger. Picking an item closes
 * the menu.
 *
 * The trigger is icon-only by default, so `label` must name the action set for
 * screen reader users.
 *
 * @example
 * <Menu label={`Actions for ${asset.name}`}>
 *   <MenuItem icon={CarIcon} label="View asset details" onClick={view} />
 *   <MenuItem icon={CalendarIcon} label="New booking" onClick={book} />
 * </Menu>
 */
export const Menu = ({
	label,
	hideLabel = true,
	icon = DotsThreeVerticalIcon,
	children,
	alignment = EPositionerAlignment.BOTTOM_RIGHT,
	isOpen: controlledIsOpen,
	onOpenChange,
	minimal = true,
	size = 'small',
	variant = 'secondary',
	testId,
	...triggerProps
}: MenuProps) => {
	const triggerRef = useRef<HTMLButtonElement>(null);
	const menuRef = useRef<HTMLDivElement>(null);
	const focusOnOpenRef = useRef<FocusTarget>('first');
	const menuId = useId();
	const [uncontrolledIsOpen, setUncontrolledIsOpen] = useState(false);

	const isOpen = controlledIsOpen ?? uncontrolledIsOpen;

	const setOpen = (next: boolean) => {
		onOpenChange?.(next);
		if (controlledIsOpen === undefined) setUncontrolledIsOpen(next);
	};

	const close = () => {
		if (isOpen) setOpen(false);
	};

	const closeAndFocusTrigger = () => {
		close();
		triggerRef.current?.focus();
	};

	const getItems = () =>
		Array.from(
			menuRef.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? [],
		);

	const focusItem = (focusTarget: FocusTarget) => {
		const items = getItems();
		(focusTarget === 'last' ? items.at(-1) : items[0])?.focus();
	};

	const open = (focusTarget: FocusTarget) => {
		if (isOpen) {
			focusItem(focusTarget);
			return;
		}
		focusOnOpenRef.current = focusTarget;
		setOpen(true);
	};

	useEffect(() => {
		if (!isOpen) return;
		focusItem(focusOnOpenRef.current);
		focusOnOpenRef.current = 'first';
	}, [isOpen]);

	const [outsideClickRefs] = useState(() => [menuRef, triggerRef]);
	useOutsideClick(outsideClickRefs, close);

	const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			open(event.key === 'ArrowUp' ? 'last' : 'first');
		} else if (event.key === 'Escape' && isOpen) {
			closeAndFocusTrigger();
		}
	};

	const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const items = getItems();
		if (items.length === 0) return;
		const index = items.indexOf(document.activeElement as HTMLElement);
		const focusAt = (next: number) => {
			event.preventDefault();
			items[(next + items.length) % items.length].focus();
		};

		switch (event.key) {
			case 'ArrowDown': {
				focusAt(index + 1);
				break;
			}
			case 'ArrowUp': {
				focusAt(index === -1 ? -1 : index - 1);
				break;
			}
			case 'Home': {
				focusAt(0);
				break;
			}
			case 'End': {
				focusAt(-1);
				break;
			}
			case 'Escape': {
				event.preventDefault();
				closeAndFocusTrigger();
				break;
			}
			case 'Tab': {
				closeAndFocusTrigger();
				break;
			}
		}
	};

	return (
		<>
			<Button
				{...triggerProps}
				ref={triggerRef}
				minimal={minimal}
				size={size}
				variant={variant}
				aria-label={hideLabel ? label : undefined}
				aria-haspopup="menu"
				aria-expanded={isOpen}
				aria-controls={isOpen ? menuId : undefined}
				withDoubleClicks
				testId={testId}
				onClick={() => (isOpen ? close() : open('first'))}
				onKeyDown={onTriggerKeyDown}
			>
				{hideLabel ? (
					<Icon icon={icon} />
				) : (
					<>
						{label}
						<Icon icon={icon} />
					</>
				)}
			</Button>
			<Flyout
				triggerRef={triggerRef}
				isOpen={isOpen}
				alignment={alignment}
			>
				<MenuContext.Provider value={{ close: closeAndFocusTrigger }}>
					<div
						ref={menuRef}
						id={menuId}
						role="menu"
						aria-label={label}
						className={styles.list}
						onKeyDown={onMenuKeyDown}
					>
						{children}
					</div>
				</MenuContext.Provider>
			</Flyout>
		</>
	);
};

Menu.displayName = 'Menu';
