import clsx from 'clsx';
import React, { type FunctionComponent, type ReactNode } from 'react';

import { elementStyles } from '../../../styles';
import { Text } from '../../Text/Text';

import * as styles from './HintText.css';
import type { InputSize } from './withEnhancedInput.css';

export interface HintTextProps {
	hintText: ReactNode;
	reserveHintSpace?: boolean;
	disabled?: boolean;
	size?: InputSize;
	className?: string;
	/** Set only while the hint shows, so nothing points at a reserved blank line. */
	id?: string;
}

export const HintText: FunctionComponent<HintTextProps> = ({
	reserveHintSpace,
	disabled,
	hintText,
	size = 'medium',
	className = '',
	id,
}) => {
	if (!hintText && !reserveHintSpace) return null;

	const showHintText = !disabled && hintText;

	return (
		<Text
			as="p"
			id={showHintText ? id : undefined}
			size={size === 'large' ? '4' : '2'}
			color="unset"
			className={clsx(
				elementStyles({ as: 'p', mt: '1' }),
				styles.hintText,
				className,
			)}
		>
			{showHintText ? hintText : '\u00A0'}
		</Text>
	);
};
