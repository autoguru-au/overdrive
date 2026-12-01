import { CaretRightIcon } from '@autoguru/icons';
import type { ClassValue } from 'clsx';
import React, { type FunctionComponent, type ReactNode } from 'react';

import { useNullCheck } from '../../hooks/useNullCheck';
import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';

import * as styles from './StepProgress.css';
import {
	StepProgressItem,
	type StepProgressItemProps,
	type StepProgressSize,
} from './StepProgressItem';

/** Which way the sequence runs. */
export type StepProgressLayout = 'horizontal' | 'vertical';

/** How each step is drawn. */
export type StepProgressVariant = 'steps' | 'stages';

/** What the circle of a step the user has been through shows. */
export type StepProgressCompletedIndicator = 'number' | 'tick';

/**
 * The group label's type size at each step size — one rung under the step
 * label, so a group heading never outweighs the steps it names.
 */
const GROUP_LABEL_SIZE = {
	large: '3',
	small: '2',
} as const satisfies Record<StepProgressSize, string>;

export interface StepProgressProps extends TestIdProp {
	/**
	 * `steps` draws each step as a numbered circle with its label; `stages`
	 * draws a flat text-only row — the current stage goes semibold and the
	 * stages ahead of it fade until the user reaches them. `stages` is always
	 * horizontal at one size, so `layout`, `size` and `hideLabels` have no
	 * effect on it, and neither do `completedIndicator` and `groupLabels`.
	 * @default 'steps'
	 */
	variant?: StepProgressVariant;
	/**
	 * The step names, in order. The array's length is the number of steps —
	 * the design covers three to five.
	 */
	steps: ReactNode[];
	/**
	 * The user's current position in the flow, 1-based. In the `steps` variant,
	 * steps behind it are drawn the same as steps ahead of it unless
	 * `completedIndicator` is `tick`: the design has no "completed" state by
	 * default. In the `stages` variant, stages ahead of it fade. One past the
	 * last step leaves no step current, with every step behind it.
	 */
	activeStep: number;
	/**
	 * What the circle of a step behind `activeStep` shows. `number` keeps the
	 * step's number, so a step the user has been through looks like one
	 * still to come. `tick` swaps the number for a green tick on a tinted
	 * circle ringed in green, or with `onDark` a white tick on a solid green
	 * circle. The circle keeps its size, so moving through the flow shifts
	 * nothing.
	 * Pass `completedLabel` with it. `steps` variant only.
	 * @default 'number'
	 */
	completedIndicator?: StepProgressCompletedIndicator;
	/**
	 * The completed state in words, for example a translated "Completed". It
	 * is not drawn: assistive technology reads it on every step that shows a
	 * tick, so the state never rests on the tick alone. Pass it whenever
	 * `completedIndicator` is `tick`; it has no effect otherwise.
	 */
	completedLabel?: string;
	/**
	 * Labels that split a vertical sequence into named groups, keyed by the
	 * 1-based number of the step each sits above: `{ 1: 'Account', 4: 'Fleet' }`
	 * names steps 1 to 3 and steps 4 onward. The connector into a step that
	 * starts a group is left out, so each group reads as its own run. Each
	 * label sits inside its step's list item and is read before the step, so
	 * the list keeps one item per step. It is text unless `groupLabelLevel`
	 * is set. Drawn only by `layout="vertical"` in the `steps` variant; a key
	 * with no matching step, or a label of `null`, `true`, `false` or `''`,
	 * is ignored.
	 */
	groupLabels?: Record<number, ReactNode>;
	/**
	 * Makes each group label a real heading at this level, so assistive
	 * technology can list and jump between the groups. Pick the level that
	 * fits the page's heading outline; the look is the same at every level.
	 * Leave it unset when the groups should not join the outline, and each
	 * label is text.
	 */
	groupLabelLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
	/**
	 * `horizontal` runs the steps across with their labels beneath — for wide
	 * containers and three to five short steps. Every step takes the same
	 * width, set by the longest label in the sequence, so the circles keep an
	 * even pitch whatever the copy says; the row is still only as wide as it
	 * needs to be. `vertical` runs them down with their labels beside — for
	 * narrow columns and longer labels.
	 * @default 'horizontal'
	 */
	layout?: StepProgressLayout;
	/**
	 * Circle diameter — 32px at `large`, 24px at `small` — and the type scale
	 * that follows it, applied to every step. Do not mix sizes within one
	 * sequence.
	 * @default 'large'
	 */
	size?: StepProgressSize;
	/**
	 * Restyles the sequence for a dark panel or hero.
	 * @default false
	 */
	onDark?: boolean;
	/**
	 * Drops the labels to assistive technology only, leaving a row of numbered
	 * circles — a fallback for widths that cannot fit the labels. Prefer the
	 * `vertical` layout where there is room for it. Group labels stay drawn.
	 * @default false
	 */
	hideLabels?: boolean;
	/**
	 * Names the navigation landmark, distinguishing it from any other on the
	 * page.
	 * @default 'Progress'
	 */
	'aria-label'?: string;
	/** Additional class names merged after the component's own styles. */
	className?: ClassValue;
}

interface ConnectorProps {
	layout: StepProgressLayout;
	size: StepProgressSize;
}

/**
 * Connectors take the same grey as an unselected circle's ring, which reads on
 * a light and a dark surface alike — so there is nothing to vary with `onDark`.
 */
const Connector: FunctionComponent<ConnectorProps> = ({ layout, size }) => {
	const { Component: Cell, componentProps: cellProps } = useBox({
		as: 'span',
		className: styles.connector({ layout, size }),
		odComponent: 'step-progress-connector',
		'aria-hidden': true,
	});

	return (
		<Cell {...cellProps}>
			{layout === 'horizontal' ? (
				<Icon icon={CaretRightIcon} size="medium" />
			) : (
				<span className={styles.connectorLine} />
			)}
		</Cell>
	);
};

Connector.displayName = 'StepProgressConnector';

/**
 * Shows the user where they are in a multi-step flow — a checkout, a wizard, a
 * long form — as a sequence of numbered steps joined by connectors.
 *
 * Progress is linear and driven entirely by `activeStep`; the component holds no
 * state of its own. In the default `steps` variant there is no "completed"
 * appearance, so steps the user has already been through look the same as the
 * ones ahead; `completedIndicator="tick"` opts in to one. The `stages` variant
 * is a flat text-only row instead, where the stages ahead of the current one
 * fade.
 *
 * It renders a `nav` landmark around an ordered list, with the current step
 * marked `aria-current="step"`. The steps are not interactive — this reports
 * position, it does not navigate.
 */
export const StepProgress: FunctionComponent<StepProgressProps> = ({
	variant = 'steps',
	steps,
	activeStep,
	completedIndicator = 'number',
	completedLabel,
	groupLabels,
	groupLabelLevel,
	layout = 'horizontal',
	size = 'large',
	onDark = false,
	hideLabels = false,
	className,
	testId,
	'aria-label': ariaLabel = 'Progress',
}) => {
	useNullCheck(
		steps.length >= 2,
		'StepProgress: a sequence needs at least two steps — use a progress bar for anything shorter.',
	);

	const showsTicks = variant === 'steps' && completedIndicator === 'tick';

	// Warn on the first render, before any step is ticked. Each ticked
	// `StepProgressItem` checks for itself as well.
	useNullCheck(
		!showsTicks || completedLabel,
		'StepProgress: completedIndicator="tick" needs a completedLabel, or assistive technology cannot tell a completed step from the rest.',
	);

	const { Component: Root, componentProps: rootProps } = useBox({
		as: 'nav',
		className,
		odComponent: 'step-progress',
		testId,
		'aria-label': ariaLabel,
	});

	const { Component: List, componentProps: listProps } = useBox({
		as: 'ol',
		className:
			variant === 'stages' ? styles.stagesList : styles.list({ layout }),
	});

	if (variant === 'stages') {
		return (
			<Root {...rootProps}>
				<List {...listProps}>
					{steps.map((label, index) => {
						const isCurrent = index + 1 === activeStep;
						const isUpcoming = index + 1 > activeStep;

						return (
							<li
								className={styles.stagesItem}
								// The stages are a fixed, ordered sequence;
								// there is no stable id to key on and
								// reordering is not a case this component
								// supports.
								key={index}
								{...(isCurrent
									? { 'aria-current': 'step' }
									: {})}
							>
								{index > 0 ? (
									<span
										aria-hidden
										className={styles.stagesConnector({
											upcoming: isUpcoming,
										})}
										data-od-component="step-progress-connector"
									>
										<Icon
											icon={CaretRightIcon}
											size="small"
										/>
									</span>
								) : null}
								<span
									className={styles.stagesLabel({
										selected: isCurrent,
										upcoming: isUpcoming,
										onDark,
									})}
								>
									{label}
								</span>
							</li>
						);
					})}
				</List>
			</Root>
		);
	}

	// `horizontal` stacks each step's label under its circle, and vice versa.
	const arrangement: StepProgressItemProps['arrangement'] =
		layout === 'horizontal' ? 'vertical' : 'horizontal';

	// Group labels belong to the vertical layout only: a horizontal row has
	// no room above one step that the others would not have to match.
	// Nothing to draw is no group, so only real content drops a connector.
	const groupLabelFor = (stepNumber: number) => {
		const groupLabel =
			layout === 'vertical' ? groupLabels?.[stepNumber] : undefined;

		return groupLabel === null ||
			typeof groupLabel === 'boolean' ||
			groupLabel === ''
			? undefined
			: groupLabel;
	};

	// A real heading when the caller gives a level, text otherwise. The look
	// is the same either way.
	const renderGroupLabel = (groupLabel: ReactNode, index: number) => {
		const groupLabelStyle = {
			className: styles.groupLabel({ first: index === 0 }),
			color: onDark ? 'reverse' : 'secondary',
			size: GROUP_LABEL_SIZE[size],
			weight: 'bold',
		} as const;

		return groupLabelLevel ? (
			<Heading as={groupLabelLevel} {...groupLabelStyle}>
				{groupLabel}
			</Heading>
		) : (
			<Text as="span" display="block" {...groupLabelStyle}>
				{groupLabel}
			</Text>
		);
	};

	return (
		<Root {...rootProps}>
			<List {...listProps}>
				{steps.map((label, index) => {
					const stepNumber = index + 1;
					const isCurrent = stepNumber === activeStep;
					const groupLabel = groupLabelFor(stepNumber);
					// A step that starts a group takes a heading in place of
					// the connector leading into it.
					const hasConnector =
						index < steps.length - 1 &&
						groupLabelFor(stepNumber + 1) === undefined;

					return (
						<li
							className={styles.item({ layout })}
							// The steps are a fixed, ordered sequence; there is
							// no stable id to key on and reordering is not a
							// case this component supports.
							key={index}
							{...(isCurrent ? { 'aria-current': 'step' } : {})}
						>
							{groupLabel === undefined
								? null
								: renderGroupLabel(groupLabel, index)}
							<StepProgressItem
								arrangement={arrangement}
								className={
									layout === 'horizontal'
										? styles.horizontalStep
										: undefined
								}
								completed={
									showsTicks && stepNumber < activeStep
								}
								completedLabel={completedLabel}
								hideLabel={hideLabels}
								label={label}
								number={stepNumber}
								onDark={onDark}
								selected={isCurrent}
								size={size}
							/>
							{hasConnector ? (
								<Connector layout={layout} size={size} />
							) : null}
						</li>
					);
				})}
			</List>
		</Root>
	);
};

StepProgress.displayName = 'StepProgress';
