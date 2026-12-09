import React, { Children, forwardRef, ReactNode } from 'react';

import { Stack } from '../Stack';

import * as styles from './DropDownOptionsList.css';

interface DropDownOptionsListProps {
	children: ReactNode;
}

export const DropDownOptionsList = forwardRef<
	HTMLDivElement,
	DropDownOptionsListProps
>(({ children }, ref) => (
	<div ref={ref} className={styles.root}>
		<div className={styles.list}>
			<Stack dividers width="full" space="none">
				{/*
				 * One wrapper per top-level child, so the options a consumer
				 * groups in a fragment stay one group: Stack flattens fragments,
				 * which would put a divider between every option.
				 */}
				{Children.toArray(children).map((child, idx) => (
					<div key={idx}>{child}</div>
				))}
			</Stack>
		</div>
	</div>
));

DropDownOptionsList.displayName = 'DropDownOptionsList';
