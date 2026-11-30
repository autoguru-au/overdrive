import { CaretRightIcon, type IconType } from '@autoguru/icons';
import React, { type ReactNode, useCallback, useId, useState } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';

import * as styles from './SideNav.css';
import { SideNavShownContext, useSideNavShown } from './SideNavContext';
import { SideNavRow } from './SideNavRow';

export interface SideNavSectionProps extends TestIdProp {
	/** Text for the section header, also its accessible name. Pass a translated string. */
	label: string;
	/**
	 * Leading icon for the header. Give every section an icon if the rail
	 * can be shown as `iconOnly`.
	 */
	icon?: IconType;
	/**
	 * Whether the section's items are shown. Pass it together with
	 * `onOpenChange` to control the section; leave it out and the section
	 * keeps its own state, starting open.
	 * @default true
	 */
	open?: boolean;
	/** Called with the next state when the header is activated */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Whether the header toggles the section. When false the header is a
	 * plain heading and the items are always shown.
	 * @default true
	 */
	collapsible?: boolean;
	/** `SideNavItem` elements */
	children: ReactNode;
	/** Additional class name for the list item */
	className?: string;
}

/**
 * A labelled group of `SideNavItem`s inside a `SideNav`. A collapsible section
 * follows the disclosure pattern: its header is a button carrying
 * `aria-expanded` and `aria-controls`, directly followed by the list it shows
 * and hides.
 */
export const SideNavSection = ({
	label,
	icon,
	open: controlledOpen,
	onOpenChange,
	collapsible = true,
	children,
	className,
	testId,
}: SideNavSectionProps) => {
	const headerId = useId();
	const panelId = useId();

	const isShown = useSideNavShown();
	const [internalOpen, setInternalOpen] = useState(true);
	const isControlled = controlledOpen !== undefined;
	const isOpen =
		!collapsible || (isControlled ? controlledOpen : internalOpen);

	const toggle = useCallback(() => {
		if (!isControlled) setInternalOpen(!isOpen);
		onOpenChange?.(!isOpen);
	}, [isControlled, isOpen, onOpenChange]);

	const { Component: Section, componentProps: sectionProps } = useBox({
		as: 'li',
		className,
		odComponent: 'side-nav-section',
		testId,
		...dataAttrs({ open: isOpen }),
	});
	const { Component: Panel, componentProps: panelProps } = useBox({
		as: 'ul',
		className: styles.panel,
		id: panelId,
		'aria-labelledby': headerId,
		hidden: !isOpen,
	});

	return (
		<Section {...sectionProps}>
			{collapsible ? (
				<SideNavRow
					as="button"
					label={label}
					icon={icon}
					open={isOpen}
					trailing={
						<Icon
							icon={CaretRightIcon}
							size="100%"
							className={[
								styles.icon,
								styles.caret({ open: isOpen }),
							].join(' ')}
						/>
					}
					rowProps={{
						'aria-controls': panelId,
						'aria-expanded': isOpen,
						id: headerId,
						onClick: toggle,
						type: 'button',
					}}
				/>
			) : (
				<SideNavRow
					as="span"
					label={label}
					icon={icon}
					interactive={false}
					rowProps={{ id: headerId }}
				/>
			)}
			<Panel {...panelProps}>
				<SideNavShownContext.Provider value={isShown && isOpen}>
					{children}
				</SideNavShownContext.Provider>
			</Panel>
		</Section>
	);
};

SideNavSection.displayName = 'SideNavSection';
