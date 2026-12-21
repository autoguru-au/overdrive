import type { IconType } from '@autoguru/icons';
import clsx from 'clsx';
import React, { type MouseEvent } from 'react';

import { elementStyles } from '../../styles/elementStyles';
import type { TestIdProp } from '../../types';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';

import { useMenuContext } from './Menu';
import * as styles from './Menu.css';

export interface MenuItemProps extends TestIdProp {
	/**
	 * The item text, and its accessible name
	 */
	label: string;
	/**
	 * A decorative icon shown before the label
	 */
	icon?: IconType;
	/**
	 * Called when the item is picked by click, Enter or Space
	 */
	onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
	/**
	 * Disabled items stay visible but are skipped by the arrow keys
	 */
	disabled?: boolean;
	/**
	 * Close the menu and return focus to the trigger once the item is picked
	 * @default true
	 */
	closeOnSelect?: boolean;
}

/**
 * One action in a `Menu`. Render it only as a child of `Menu`.
 */
export const MenuItem = ({
	label,
	icon,
	onClick,
	disabled = false,
	closeOnSelect = true,
	testId,
}: MenuItemProps) => {
	const menu = useMenuContext();

	return (
		<button
			type="button"
			role="menuitem"
			tabIndex={-1}
			disabled={disabled}
			data-testid={testId}
			className={clsx(
				elementStyles({
					as: 'button',
					display: 'flex',
					alignItems: 'center',
					gap: '2',
					width: 'full',
					px: '3',
					py: '2',
				}),
				styles.item,
			)}
			onClick={(event) => {
				onClick?.(event);
				if (closeOnSelect) menu?.close();
			}}
		>
			{icon ? <Icon icon={icon} size="medium" /> : null}
			<Text as="span" size="3">
				{label}
			</Text>
		</button>
	);
};

MenuItem.displayName = 'MenuItem';
