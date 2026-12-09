import clsx from 'clsx';
import React, { type ReactNode } from 'react';

import { elementStyles } from '../../styles/elementStyles';
import type { ConsistentComponentProps } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';

import * as styles from './Accordion.css';
import { useAccordionGroup, useAccordionItem } from './AccordionContext';

export interface AccordionPanelProps extends ConsistentComponentProps {
	/**
	 * The content the header shows and hides. The panel adds no padding, so
	 * rows can run edge to edge: give plain content its own.
	 */
	children?: ReactNode;
	/**
	 * `group` names the panel after its header. Use `region` only for a few
	 * substantial panels, such as panels that hold headings: every region is
	 * a landmark, and a region for every item floods the landmark menu. The
	 * APG sets the limit at about 6 panels that can be open at once.
	 * @default 'group'
	 */
	role?: 'group' | 'region';
}

/**
 * The content of an `AccordionItem`. It follows its header in the DOM. A
 * collapsed panel stays mounted, so form state and scroll position survive,
 * but it is `hidden`: out of the Tab order and the accessibility tree.
 */
export const AccordionPanel = ({
	children,
	role = 'group',
	className,
	testId,
}: AccordionPanelProps) => {
	const group = useAccordionGroup();
	const item = useAccordionItem('AccordionPanel');

	return (
		<div
			{...item.panelProps}
			ref={item.panelRef}
			role={role}
			className={clsx(
				elementStyles({ as: 'div' }),
				styles.panel,
				className,
			)}
			{...dataAttrs({
				disabled: item.isDisabled,
				expanded: item.isExpanded,
				'od-component': 'accordion-panel',
				testid: testId,
			})}
		>
			<div className={styles.panelClip}>
				<div
					className={styles.panelContent({
						appearance: group.appearance,
					})}
				>
					{children}
				</div>
			</div>
		</div>
	);
};

AccordionPanel.displayName = 'AccordionPanel';
