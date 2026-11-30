import { clamp } from '@autoguru/utilities';
import * as React from 'react';
import type { FunctionComponent } from 'react';

import type { TestIdProp } from '../../types';
import { Box } from '../Box/Box';

import * as styles from './ProgressBar.css';

export interface ProgressBarProps extends TestIdProp {
	/**
	 * How complete the task is, as a fraction from 0 to 1. Values outside that
	 * range are clamped. The bar shows whole percents: any value above 0 shows
	 * at least 1%, and any value below 1 at most 99%.
	 *
	 * @default 0
	 */
	value?: number;
	/**
	 * The fill colour. `yellow` is below 3:1 against a light background, so
	 * show the value as text beside a yellow bar.
	 *
	 * @default 'green'
	 */
	colour?: keyof typeof styles.colour;
	/**
	 * The accessible name of the bar. Passing it, or `aria-labelledby`, exposes
	 * the bar as `role="progressbar"` with its value as a percent. Without
	 * either, the bar stays decorative, as before.
	 */
	'aria-label'?: string;
	/**
	 * The `id` of the element that names the bar. Passing it, or `aria-label`,
	 * exposes the bar as `role="progressbar"` with its value as a percent.
	 */
	'aria-labelledby'?: string;
}

/**
 * The value as a whole percent. A value above 0 shows at least 1%, and a value
 * below 1 shows at most 99%, so a started task never looks empty and an
 * unfinished one never looks complete. `NaN` counts as 0.
 */
const toPercent = (value: number): number => {
	if (Number.isNaN(value) || value <= 0) return 0;
	if (value >= 1) return 100;
	return clamp(Math.round(value * 100), 1, 99);
};

export const ProgressBar: FunctionComponent<ProgressBarProps> = ({
	value = 0,
	colour = 'green',
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	testId,
}) => {
	const percent = toPercent(value);
	const isLabelled = Boolean(ariaLabel || ariaLabelledBy);

	return (
		<Box
			className={styles.track}
			odComponent="progress-bar"
			testId={testId}
			{...(isLabelled && {
				role: 'progressbar',
				'aria-label': ariaLabel,
				'aria-labelledby': ariaLabelledBy,
				'aria-valuemin': 0,
				'aria-valuemax': 100,
				'aria-valuenow': percent,
			})}
		>
			<Box
				className={[
					styles.fill,
					styles.colour[colour],
					styles.step[percent],
				]}
			/>
		</Box>
	);
};

ProgressBar.displayName = 'ProgressBar';
