import React, { type ReactNode, useState } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './SideNav.css';
import {
	SideNavContext,
	SideNavSwitchedContext,
	type SideNavType,
} from './SideNavContext';

export interface SideNavProps extends TestIdProp {
	/**
	 * Layout of the rail: icons with labels, or icons alone. The expanded rail
	 * fills the column its shell gives it, and is never narrower than four
	 * icon-only rails; the icon-only rail is one icon and its padding wide. Set it from a stored preference on the server so the
	 * first paint is already the right width; SideNav stores nothing itself.
	 * @default 'textIcon'
	 */
	type?: SideNavType;
	/** `SideNavItem` and `SideNavSection` elements */
	children: ReactNode;
	/**
	 * Accessible name of the navigation landmark. Pass a translated string.
	 * @default 'Main'
	 */
	'aria-label'?: string;
	/** Additional class name for the rail */
	className?: string;
}

/**
 * SideNav is the vertical navigation rail of an application shell. It holds
 * `SideNavItem` links and collapsible `SideNavSection` groups, and draws
 * either icons with labels or icons alone.
 *
 * Place it in a sized column of a flex or grid shell: the shell's track
 * stretches the rail to full height. Placed straight in a flex row with no
 * sized column, the expanded rail takes the whole row. Give that shell a
 * definite height, the viewport's say, and the rail scrolls when its items
 * outgrow it. The rail draws a border on its trailing edge, so it reads as a
 * rail on a page of any colour.
 *
 * The shell also owns the width. The expanded (`textIcon`) rail fills the
 * inline size of the column it is placed in, a grid track or a wrapper the
 * shell sizes. It has a floor, four icon-only rails wide, because under that
 * a label has no room. The icon-only rail sizes itself, so let the column
 * follow it.
 *
 * The current page is tinted, carries a bar on its leading edge and has a
 * heavier label. A section's items hang from a rule under its icon and start
 * where its label starts.
 *
 * The rail is a `nav` landmark holding a list. Items stay in the Tab order and
 * are activated natively; no arrow-key handling is added.
 *
 * @example
 * <SideNav type="textIcon" aria-label="Main">
 *   <SideNavItem label="Home" icon={HouseLineIcon} href="/" selected />
 *   <SideNavSection label="Settings" icon={GearIcon}>
 *     <SideNavItem label="Profile" href="/settings/profile" />
 *   </SideNavSection>
 * </SideNav>
 */
export const SideNav = ({
	type = 'textIcon',
	children,
	'aria-label': ariaLabel = 'Main',
	className,
	testId,
}: SideNavProps) => {
	// The layout first drawn shows its labels at once; after a switch they
	// fade in.
	const [firstType] = useState(type);
	const [hasSwitched, setHasSwitched] = useState(false);
	if (!hasSwitched && type !== firstType) setHasSwitched(true);

	const { Component: Rail, componentProps: railProps } = useBox({
		as: 'nav',
		className: [styles.rail({ type }), className],
		odComponent: 'side-nav',
		testId,
		'aria-label': ariaLabel,
		...dataAttrs({ type }),
	});
	const { Component: List, componentProps: listProps } = useBox({
		as: 'ul',
		className: styles.list({ type }),
	});

	return (
		<SideNavContext.Provider value={type}>
			<SideNavSwitchedContext.Provider value={hasSwitched}>
				<Rail {...railProps}>
					<List {...listProps}>{children}</List>
				</Rail>
			</SideNavSwitchedContext.Provider>
		</SideNavContext.Provider>
	);
};

SideNav.displayName = 'SideNav';
