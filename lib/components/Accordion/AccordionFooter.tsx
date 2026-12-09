import React, { type ReactNode } from 'react';

import type { ConsistentComponentProps } from '../../types';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './Accordion.css';

export interface AccordionFooterProps extends ConsistentComponentProps {
	/**
	 * Content that stays in view when the item is collapsed, such as a
	 * subtotal. It sits outside the button and the panel, so it can hold any
	 * content, interactive content included. It is laid out in a row at the
	 * end of the footer.
	 */
	children?: ReactNode;
}

/**
 * The footer of an `AccordionItem`, after its `AccordionPanel`. It is not
 * hidden when the item collapses.
 */
export const AccordionFooter = ({
	children,
	className,
	testId,
}: AccordionFooterProps) => {
	const { Component, componentProps } = useBox({
		className: [styles.footer, className],
		odComponent: 'accordion-footer',
		testId,
	});

	return <Component {...componentProps}>{children}</Component>;
};

AccordionFooter.displayName = 'AccordionFooter';
