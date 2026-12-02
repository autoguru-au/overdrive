import type { IconType } from '@autoguru/icons';
import React, { type MouseEventHandler } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './SideNav.css';
import { SideNavRow } from './SideNavRow';

export interface SideNavItemProps extends TestIdProp {
	/** Text for the item, also its accessible name. Pass a translated string. */
	label: string;
	/**
	 * Leading icon. Give every item an icon if the rail can be shown as
	 * `iconOnly`: without one the item shows the first two characters of its
	 * label there.
	 */
	icon?: IconType;
	/**
	 * Marks the item as the current page (`aria-current="page"`).
	 * @default false
	 */
	selected?: boolean;
	/** Destination. With it the item is a link, without it a button. */
	href?: string;
	/** Called when the item is activated. Not called while disabled. */
	onClick?: MouseEventHandler<HTMLElement>;
	/**
	 * Disables the item and takes it out of the Tab order.
	 * @default false
	 */
	disabled?: boolean;
	/** Additional class name for the list item */
	className?: string;
}

/**
 * One destination in a `SideNav`, placed directly in the rail or inside a
 * `SideNavSection`. In the icon-only rail the label stays the accessible name
 * and is shown in a tooltip on hover and focus.
 */
export const SideNavItem = ({
	label,
	icon,
	selected = false,
	href,
	onClick,
	disabled = false,
	className,
	testId,
}: SideNavItemProps) => {
	const { Component: Item, componentProps: itemProps } = useBox({
		as: 'li',
		className: [styles.item, className],
		odComponent: 'side-nav-item',
		testId,
		...dataAttrs({ disabled, selected }),
	});

	const isLink = href !== undefined;
	const current = selected ? ('page' as const) : undefined;

	// A disabled item keeps its role and name but is inert: no destination, no
	// handler, out of the Tab order. It is `aria-disabled` rather than natively
	// disabled, so the pointer can still bring up its label in a tooltip.
	const linkProps = disabled ? { role: 'link' } : { href };
	const rowProps = {
		'aria-current': current,
		...(isLink ? linkProps : { type: 'button' as const }),
		...(disabled ? { 'aria-disabled': true, tabIndex: -1 } : { onClick }),
	};

	return (
		<Item {...itemProps}>
			<SideNavRow
				as={isLink ? 'a' : 'button'}
				label={label}
				icon={icon}
				disabled={disabled}
				selected={selected}
				rowProps={rowProps}
			/>
		</Item>
	);
};

SideNavItem.displayName = 'SideNavItem';
