import { CaretDownIcon } from '@autoguru/icons';
import clsx from 'clsx';
import React, { type ReactNode } from 'react';

import { elementStyles } from '../../styles/elementStyles';
import { sprinkles } from '../../styles/sprinkles.css';
import type { ConsistentComponentProps } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './Accordion.css';
import {
	type AccordionHeadingLevel,
	type AccordionIndicatorStyle,
	useAccordionGroup,
	useAccordionItem,
} from './AccordionContext';

export interface AccordionHeaderProps extends ConsistentComponentProps {
	/**
	 * The title. Phrasing content only, such as text or a `Text` rendered as a
	 * `span`: it sits inside a `button`, so never a button, a link or a `div`.
	 */
	children?: ReactNode;
	/** An icon before the title, inside the button. */
	icon?: ReactNode;
	/**
	 * A short line under the title, inside the button. Phrasing content only.
	 * It joins the button's accessible name after a pause, so keep it short.
	 */
	description?: ReactNode;
	/**
	 * Short, non-interactive content at the end of the header, before the
	 * cue: a count, a badge, a status. Phrasing content only. It sits inside
	 * the button, so it joins the accessible name after a pause ("Getting
	 * started, 2 guides") and the whole row stays the hit target. Keep it to a
	 * few words, and pass it translated, plural forms included.
	 *
	 * Never put interactive content here: the header is a `button`. Use
	 * `actions` for a button or a link.
	 */
	trailing?: ReactNode;
	/**
	 * Buttons or links in the header row, before the cue, such as "Edit". They
	 * sit outside the heading and its button, so they do not toggle the item,
	 * and Tab reaches them after the header. Every item can show the same action,
	 * so give each one a name that says which item it acts on, such as
	 * `aria-label="Edit Engine mount replacement"`. They stay usable when the
	 * item is disabled: disable them yourself if they should not be.
	 */
	actions?: ReactNode;
	/**
	 * The expand cue of this header, over the `Accordion`'s. Pass a static
	 * icon: the component turns it. `null` removes the caret.
	 */
	indicator?: ReactNode;
	/** The cue style of this header, over the `Accordion`'s `indicatorStyle`. */
	indicatorStyle?: AccordionIndicatorStyle;
	/**
	 * The "Show" label of this header, over the `Accordion`'s `showLabel`. An
	 * `AccordionItem` used on its own takes its labels from here. Pass it
	 * translated.
	 */
	showLabel?: string;
	/**
	 * The "Hide" label of this header, over the `Accordion`'s `hideLabel`. An
	 * `AccordionItem` used on its own takes its labels from here. Pass it
	 * translated.
	 */
	hideLabel?: string;
	/** The heading level of this header, over the `Accordion`'s `headingAs`. */
	headingAs?: AccordionHeadingLevel;
}

/** A visually hidden pause between the parts of the accessible name. */
const Pause = () => <VisuallyHidden as="span">, </VisuallyHidden>;

/**
 * The header of an `AccordionItem`: a heading that holds one button, the full
 * width of the row, which expands and collapses the item's panel.
 *
 * The heading and the button are one component, so the title can never end up
 * outside the button as dead text.
 */
export const AccordionHeader = ({
	children,
	icon,
	description,
	trailing,
	actions,
	indicator: indicatorProp,
	indicatorStyle: indicatorStyleProp,
	showLabel,
	hideLabel,
	headingAs: headingAsProp,
	className,
	testId,
}: AccordionHeaderProps) => {
	const group = useAccordionGroup();
	const item = useAccordionItem('AccordionHeader');
	const indicator =
		indicatorProp === undefined ? group.indicator : indicatorProp;
	const indicatorStyle = indicatorStyleProp ?? group.indicatorStyle;

	const headingLevel = headingAsProp ?? group.headingAs;
	const hasActions = Boolean(actions);
	const isLeading = group.indicatorPosition === 'leading';

	// With actions, the root is a row that holds the heading, the actions and
	// the cue, because the heading must hold only the button. The button
	// stretches over the row, so a click on the cue still toggles the item.
	const { Component: Root, componentProps } = useBox({
		as: hasActions ? 'div' : headingLevel,
		className: [
			styles.header({ appearance: group.appearance }),
			hasActions ? styles.headerRow : undefined,
			className,
		],
		odComponent: 'accordion-header',
		testId,
		...dataAttrs({ disabled: item.isDisabled, expanded: item.isExpanded }),
	});

	const hasCaret = indicator !== null;
	const cue = (hasCaret || indicatorStyle === 'showHide') && (
		<span aria-hidden className={styles.toggle}>
			{indicatorStyle === 'showHide' && (
				<span
					className={clsx(
						sprinkles({ text: 'p2', fontWeight: 'semiBold' }),
						styles.toggleLabel,
					)}
				>
					<span className={styles.showLabel}>
						{showLabel ?? group.showLabel}
					</span>
					<span className={styles.hideLabel}>
						{hideLabel ?? group.hideLabel}
					</span>
				</span>
			)}
			{hasCaret && (
				<span className={styles.caret}>
					{indicator ?? <Icon icon={CaretDownIcon} size="small" />}
				</span>
			)}
		</span>
	);

	const button = (
		<button
			type="button"
			id={item.triggerId}
			aria-controls={item.panelId}
			aria-disabled={item.isDisabled || undefined}
			aria-expanded={item.isExpanded}
			className={elementStyles({
				as: 'button',
				className: clsx(
					styles.trigger,
					hasActions && styles.triggerInRow,
				),
			})}
			onClick={item.toggle}
		>
			{!hasActions && isLeading && cue}
			{icon && <span className={styles.icon}>{icon}</span>}
			<span className={styles.titleBlock}>
				<span
					className={sprinkles({
						text: 'p1',
						fontWeight: 'bold',
					})}
				>
					{children}
				</span>
				{description && (
					<>
						<Pause />
						<span
							className={clsx(
								sprinkles({
									text: 'p3',
									fontWeight: 'normal',
								}),
								styles.description,
							)}
						>
							{description}
						</span>
					</>
				)}
			</span>
			{trailing && (
				<>
					<Pause />
					<span
						className={clsx(
							sprinkles({ text: 'p3', fontWeight: 'normal' }),
							styles.trailing,
						)}
					>
						{trailing}
					</span>
				</>
			)}
			{!hasActions && !isLeading && cue}
		</button>
	);

	if (!hasActions) return <Root {...componentProps}>{button}</Root>;

	const Heading = headingLevel;
	return (
		<Root {...componentProps}>
			{isLeading && cue}
			<Heading
				className={elementStyles({
					as: headingLevel,
					className: styles.heading,
				})}
			>
				{button}
			</Heading>
			<div
				className={elementStyles({
					as: 'div',
					className: styles.actions,
				})}
			>
				{actions}
			</div>
			{!isLeading && cue}
		</Root>
	);
};

AccordionHeader.displayName = 'AccordionHeader';
