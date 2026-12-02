import { clamp } from '@autoguru/utilities';
import * as React from 'react';
import { ComponentProps, FunctionComponent } from 'react';

import type { TestIdProp } from '../../types';
import { Box } from '../Box';

import * as styles from './ProgressBar.css';

// TODO: These should use the intent verbs
const colours: ReadonlyArray<'red' | 'green' | 'blue' | 'yellow' | 'neutral'> =
	['red', 'green', 'blue', 'yellow', 'neutral'] as const;

export interface ProgressBarProps extends TestIdProp {
	/**
	 * How complete the task is, as a fraction from 0 to 1. Values outside that
	 * range are clamped.
	 *
	 * @default 0
	 */
	value?: number;
	/**
	 * The fill colour.
	 *
	 * @default 'green'
	 */
	colour?: (typeof colours)[number];
	/**
	 * The accessible name of the bar. Passing it, or `aria-labelledby`, exposes
	 * the bar as `role="progressbar"` with its value as a whole percent.
	 * Without either, the bar stays decorative, as before. A labelled bar
	 * whose `value` is `NaN` has no known value: it reports none and shows
	 * an empty track. An empty track looks the same as a bar that has not
	 * started, so say what is happening in visible text beside it.
	 */
	'aria-label'?: string;
	/**
	 * The `id` of the element that names the bar. Passing it, or `aria-label`,
	 * exposes the bar as `role="progressbar"` with its value as a whole
	 * percent.
	 */
	'aria-labelledby'?: string;
}

const backgroundColorMap: Record<
	Required<ProgressBarProps>['colour'],
	ComponentProps<typeof Box>['backgroundColor']
> = {
	red: 'red500',
	green: 'green500',
	blue: 'blue500',
	yellow: 'yellow600',
	neutral: 'gray500',
};

/**
 * The value as a whole percent from 0 to 100, for `aria-valuenow`. `NaN` has
 * no known value, so it gives `undefined`, which leaves `aria-valuenow` off
 * and makes the bar indeterminate.
 */
const toPercent = (value: number): number | undefined =>
	Number.isNaN(value) ? undefined : Math.round(clamp(value, 0, 1) * 100);

export const ProgressBar: FunctionComponent<ProgressBarProps> = ({
	value = 0,
	colour = 'green',
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	testId,
}) => {
	const isLabelled = Boolean(ariaLabel || ariaLabelledBy);
	// A labelled bar with no known value reports no `aria-valuenow`, so it
	// shows an empty track to match. An unlabelled bar is left as it was.
	const fill = isLabelled && Number.isNaN(value) ? 0 : clamp(value, 0, 1);

	return (
		<Box
			className={styles.container}
			borderRadius="1"
			backgroundColor="gray100"
			odComponent="progress-bar"
			testId={testId}
			{...(isLabelled && {
				role: 'progressbar',
				'aria-label': ariaLabel,
				'aria-labelledby': ariaLabelledBy,
				'aria-valuemin': 0,
				'aria-valuemax': 100,
				'aria-valuenow': toPercent(value),
			})}
		>
			<Box
				borderRadius="1"
				backgroundColor={backgroundColorMap[colour]}
				className={[styles.bar, styles.container]}
				style={{
					width: `${fill * 100}%`,
				}}
			/>
		</Box>
	);
};

ProgressBar.displayName = 'ProgressBar';
