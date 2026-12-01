import { CheckIcon } from '@autoguru/icons';
import type { ClassValue } from 'clsx';
import React, { type FunctionComponent, type ReactNode, useState } from 'react';

import { useNullCheck } from '../../hooks/useNullCheck';
import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon, type IconProps } from '../Icon/Icon';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './StepProgress.css';

/** Circle diameter and type scale. */
export type StepProgressSize = 'large' | 'small';

/** Where the label sits relative to the numbered circle. */
export type StepProgressArrangement = 'vertical' | 'horizontal';

/**
 * The tick's icon size at each circle diameter: 20px inside the 32px circle,
 * 16px inside the 24px one. Both are smaller than the circle, so the tick never
 * sets the circle's size.
 */
const TICK_SIZE = {
	large: 'medium',
	small: 'small',
} as const satisfies Record<StepProgressSize, IconProps['size']>;

export interface StepProgressItemProps extends TestIdProp {
	/** The position shown inside the circle, 1-based. */
	number: number;
	/**
	 * The step's name. Keep it to one to three words — a long label wraps and
	 * pushes the circles in a sequence out of alignment.
	 */
	label?: ReactNode;
	/**
	 * Renders the label to assistive technology only, leaving a bare numbered
	 * circle on screen. The number alone does not say what the step is, so the
	 * label is still required.
	 * @default false
	 */
	hideLabel?: boolean;
	/**
	 * `vertical` puts the label under the circle, `horizontal` beside it.
	 * @default 'vertical'
	 */
	arrangement?: StepProgressArrangement;
	/**
	 * Circle diameter and the type scale that follows it — `large` is a 32px
	 * circle, `small` a 24px one.
	 * @default 'large'
	 */
	size?: StepProgressSize;
	/**
	 * Marks this step as the user's current position, filling the circle.
	 * @default false
	 */
	selected?: boolean;
	/**
	 * Marks a step the user has already been through: the circle takes a
	 * tint and a green ring, and shows a green tick in place of the number.
	 * The circle keeps its size, so nothing around it moves. `selected` wins
	 * when both are set — the current step always shows its number.
	 * @default false
	 */
	completed?: boolean;
	/**
	 * The completed state in words, for example a translated "Completed". It
	 * is not drawn: assistive technology reads it in place of the tick, so
	 * the state never rests on the tick alone. Pass it whenever `completed`
	 * is set; it has no effect otherwise.
	 */
	completedLabel?: string;
	/**
	 * Restyles the step for a dark panel or hero — labels go white, the
	 * selected circle takes the brand accent, and a completed circle goes
	 * solid green with a white tick.
	 * @default false
	 */
	onDark?: boolean;
	/** Additional class names merged after the component's own styles. */
	className?: ClassValue;
}

/**
 * A single numbered step: a circle carrying the step's position, with an
 * optional label beside or beneath it. Set `completed` to swap the number for a
 * tick.
 *
 * `StepProgressItem` is presentational — it carries no list or current-position
 * semantics of its own. Use `StepProgress` to render a sequence, which supplies
 * the surrounding `nav`/`ol` and marks the current step for assistive
 * technology. Reach for `StepProgressItem` directly only when you are building a
 * layout `StepProgress` does not cover, and supply those semantics yourself.
 */
export const StepProgressItem: FunctionComponent<StepProgressItemProps> = ({
	number,
	label,
	hideLabel = false,
	arrangement = 'vertical',
	size = 'large',
	selected = false,
	completed = false,
	completedLabel,
	onDark = false,
	className,
	testId,
}) => {
	// The current step always shows its number, so `selected` wins.
	const showTick = completed && !selected;

	// The ticks a sequence is first drawn with are simply there. Only a tick
	// that takes the place of a number arrives.
	const [firstShowTick] = useState(showTick);
	const [hasChanged, setHasChanged] = useState(false);
	if (!hasChanged && showTick !== firstShowTick) setHasChanged(true);

	useNullCheck(
		!showTick || completedLabel,
		'StepProgress: a ticked step needs a completedLabel (with completedIndicator="tick", or completed on StepProgressItem), or assistive technology cannot tell it from the rest.',
	);

	const { Component: Root, componentProps: rootProps } = useBox({
		as: 'span',
		className: [styles.step({ arrangement }), className],
		odComponent: 'step-progress-item',
		testId,
	});

	const { Component: Circle, componentProps: circleProps } = useBox({
		as: 'span',
		className: [
			styles.circle({ size, selected, onDark }),
			showTick && styles.circleCompleted,
			showTick && onDark && styles.circleCompletedOnDark,
		],
	});

	return (
		<Root {...rootProps} {...dataAttrs({ completed: showTick })}>
			<Circle {...circleProps}>
				{showTick ? (
					<>
						<Icon
							className={
								hasChanged ? styles.tickEntering : undefined
							}
							icon={CheckIcon}
							size={TICK_SIZE[size]}
						/>
						{completedLabel ? (
							<VisuallyHidden as="span">
								{completedLabel}
							</VisuallyHidden>
						) : null}
					</>
				) : (
					number
				)}
			</Circle>
			{label && hideLabel ? (
				<VisuallyHidden as="span">{label}</VisuallyHidden>
			) : null}
			{label && !hideLabel ? (
				<span className={styles.label({ size, selected, onDark })}>
					{label}
				</span>
			) : null}
		</Root>
	);
};

StepProgressItem.displayName = 'StepProgressItem';
