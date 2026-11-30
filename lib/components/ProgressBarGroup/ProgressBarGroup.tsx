import * as React from 'react';
import { ComponentProps, Fragment, FunctionComponent } from 'react';

import type { TestIdProp } from '../../types';
import { Box } from '../Box/Box';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { Text } from '../Text/Text';

import * as styles from './ProgressBarGroup.css';

export interface ProgressBarGroupProps
	extends Pick<ComponentProps<typeof ProgressBar>, 'colour'>,
		TestIdProp {
	/** Text before each bar, one per value, such as the name of each row. */
	prefixLabels?: string[];
	/** Text after each bar, one per value, such as the formatted value. */
	suffixLabels?: string[];
	/**
	 * The total each value is a share of.
	 *
	 * @default the sum of `values`
	 */
	count?: number;
	/** One value per bar, in the same unit as `count`. */
	values: number[];
}

export const ProgressBarGroup: FunctionComponent<ProgressBarGroupProps> = ({
	prefixLabels,
	suffixLabels,
	values,
	count = values.reduce((result, item) => result + item, 0),
	colour,
	testId,
}) => {
	const hasPrefixLabels = Array.isArray(prefixLabels);
	const hasSuffixLabels = Array.isArray(suffixLabels);
	let columns: keyof typeof styles.columns = 'barsOnly';
	if (hasPrefixLabels && hasSuffixLabels) columns = 'prefixAndSuffix';
	else if (hasPrefixLabels) columns = 'prefix';
	else if (hasSuffixLabels) columns = 'suffix';

	return (
		<Box
			className={[styles.root, styles.columns[columns]]}
			alignItems="center"
			odComponent="progress-bar-group"
			testId={testId}
		>
			{values.map((value, idx) => (
				<Fragment key={idx}>
					{hasPrefixLabels && (
						<Text size="3" color="gray700" className={styles.label}>
							{prefixLabels[idx]}
						</Text>
					)}
					<ProgressBar colour={colour} value={value / count} />
					{hasSuffixLabels && (
						<Text size="3" color="gray700">
							{suffixLabels[idx]}
						</Text>
					)}
				</Fragment>
			))}
		</Box>
	);
};

ProgressBarGroup.displayName = 'ProgressBarGroup';
