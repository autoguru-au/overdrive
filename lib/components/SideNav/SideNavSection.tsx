import { CaretRightIcon, type IconType } from '@autoguru/icons';
import React, { type ReactNode, useId, useState } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './SideNav.css';
import {
	SideNavNestedContext,
	SideNavShownContext,
	useSideNavShown,
	useSideNavSwitched,
	useSideNavType,
} from './SideNavContext';
import { SideNavRow } from './SideNavRow';

export interface SideNavSectionProps extends TestIdProp {
	/** Text for the section header, also its accessible name. Pass a translated string. */
	label: string;
	/**
	 * Leading icon for the header of a collapsible section. Give every such
	 * section an icon if the rail can be shown as `iconOnly`. A section that
	 * is not collapsible has a small group label for a header, which draws
	 * no icon.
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
	 * small group label and the items are always shown.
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
 * and hides. A closed section that holds the current page carries that page's
 * mark on its header.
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
	const type = useSideNavType();
	const hasSwitched = useSideNavSwitched();
	const [internalOpen, setInternalOpen] = useState(true);
	const isControlled = controlledOpen !== undefined;
	const isOpen =
		!collapsible || (isControlled ? controlledOpen : internalOpen);

	const toggle = () => {
		if (!isControlled) setInternalOpen(!isOpen);
		onOpenChange?.(!isOpen);
	};

	const { Component: Section, componentProps: sectionProps } = useBox({
		as: 'li',
		className: [
			styles.item,
			styles.section,
			styles.sectionGap,
			!collapsible && styles.group,
			collapsible && type === 'iconOnly' && styles.sectionRules,
			className,
		],
		odComponent: 'side-nav-section',
		testId,
		...dataAttrs({ open: isOpen }),
	});
	const { Component: Panel, componentProps: panelProps } = useBox({
		as: 'ul',
		className: styles.panel({
			indented: collapsible && type === 'textIcon',
		}),
		id: panelId,
		'aria-labelledby': headerId,
	});

	return (
		<Section {...sectionProps}>
			{collapsible ? (
				<SideNavRow
					as="button"
					label={label}
					icon={icon}
					trailing={
						<Icon
							icon={CaretRightIcon}
							size="100%"
							className={styles.caret({
								compact: type === 'iconOnly',
								open: isOpen,
							})}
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
				<span id={headerId} className={styles.groupLabel({ type })}>
					{type === 'iconOnly' ? (
						<VisuallyHidden as="span">{label}</VisuallyHidden>
					) : (
						<Text
							as="span"
							size="2"
							weight="semiBold"
							color="secondary"
							className={
								hasSwitched ? styles.labelArriving : undefined
							}
						>
							{label}
						</Text>
					)}
				</span>
			)}
			{/*
			 * A closed section is inert at once, so its rows leave the Tab
			 * order and the accessibility tree the moment it closes, while
			 * the clip still slides shut.
			 */}
			<div className={styles.panelClip({ open: isOpen })} inert={!isOpen}>
				<Panel {...panelProps}>
					<SideNavShownContext.Provider value={isShown && isOpen}>
						<SideNavNestedContext.Provider value={collapsible}>
							{children}
						</SideNavNestedContext.Provider>
					</SideNavShownContext.Provider>
				</Panel>
			</div>
		</Section>
	);
};

SideNavSection.displayName = 'SideNavSection';
