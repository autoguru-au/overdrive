import React, { type ReactNode, useCallback, useMemo, useState } from 'react';
import type { Key } from 'react-aria';
import { useDisclosureGroupState } from 'react-stately';

import { elementStyles } from '../../styles/elementStyles';
import { sprinkles } from '../../styles/sprinkles.css';
import type { ConsistentComponentProps } from '../../types';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './Accordion.css';
import {
	type AccordionAppearance,
	AccordionGroupContext,
	type AccordionGroupContextValue,
	type AccordionHeadingLevel,
	type AccordionIndicatorPosition,
	type AccordionIndicatorStyle,
} from './AccordionContext';

export interface AccordionProps extends ConsistentComponentProps {
	/** `AccordionItem` elements. */
	children?: ReactNode;
	/**
	 * Whether more than one item can be expanded at once. Overdrive defaults
	 * this to `true`, unlike React Aria, Radix and Fluent, which all default to
	 * one at a time. Pass `false` for an exclusive accordion.
	 * @default true
	 */
	allowsMultipleExpanded?: boolean;
	/**
	 * The `id`s of the expanded items (controlled). Pair with
	 * `onExpandedChange`. Each item needs an explicit `id` to be controlled.
	 */
	expandedKeys?: Iterable<Key>;
	/** The `id`s of the items expanded on first render (uncontrolled). */
	defaultExpandedKeys?: Iterable<Key>;
	/** Called with the full set of expanded `id`s on every expand or collapse. */
	onExpandedChange?: (keys: Set<Key>) => void;
	/**
	 * Disables every item. It wins over the items: an item's own
	 * `isDisabled={false}` cannot enable it again.
	 * @default false
	 */
	isDisabled?: boolean;
	/**
	 * The heading level of every header, so the accordion fits the outline of
	 * the page. The component cannot know the outline, so set it to one level
	 * below the heading the accordion sits under. A header can override it.
	 * @default 'h3'
	 */
	headingAs?: AccordionHeadingLevel;
	/**
	 * The expand cue of every header. Pass a static icon: the component turns
	 * it when the item expands. `null` removes the caret. A header can
	 * override it.
	 * @default a 16px `CaretDownIcon`
	 */
	indicator?: ReactNode;
	/**
	 * The side of the header the cue sits on. Logical, so it follows the text
	 * direction.
	 * @default 'trailing'
	 */
	indicatorPosition?: AccordionIndicatorPosition;
	/**
	 * `showHide` puts an underlined "Show" or "Hide" label before the caret.
	 * The label is decoration: `aria-expanded` already announces the state.
	 * A header can override it.
	 * @default 'caret'
	 */
	indicatorStyle?: AccordionIndicatorStyle;
	/**
	 * The label of a collapsed header when `indicatorStyle` is `showHide`.
	 * Pass a translated string.
	 * @default 'Show'
	 */
	showLabel?: string;
	/**
	 * The label of an expanded header when `indicatorStyle` is `showHide`.
	 * Pass a translated string.
	 * @default 'Hide'
	 */
	hideLabel?: string;
	/**
	 * `card` gives each item its own bordered box, with a gap between items.
	 * `flush` drops the box: items touch, and a rule divides them.
	 * @default 'card'
	 */
	appearance?: AccordionAppearance;
	/**
	 * Shows an "Expand all" button above the first item. It reads
	 * "Collapse all" while every enabled item is expanded. It shows only when
	 * `allowsMultipleExpanded` is `true`.
	 * @default false
	 */
	showExpandAll?: boolean;
	/**
	 * The label of the button that expands every item. Pass a translated string.
	 * @default 'Expand all'
	 */
	expandAllLabel?: string;
	/**
	 * The label of the button that collapses every item. Pass a translated
	 * string.
	 * @default 'Collapse all'
	 */
	collapseAllLabel?: string;
}

/**
 * A stack of sections, each with a header that expands and collapses its
 * panel. It follows the WAI-ARIA accordion pattern: each header is a heading
 * that holds one `button`, with `aria-expanded` and `aria-controls`, and its
 * panel follows it in the DOM.
 *
 * Compose it from `AccordionItem`, `AccordionHeader`, `AccordionPanel` and,
 * for content that stays in view when collapsed, `AccordionFooter`. More than
 * one item can be open at once by default.
 *
 * The keyboard is a native button's: Enter and Space toggle the focused
 * header, and Tab moves between headers. There are no arrow keys.
 */
export const Accordion = ({
	children,
	allowsMultipleExpanded = true,
	expandedKeys,
	defaultExpandedKeys,
	onExpandedChange,
	isDisabled = false,
	headingAs = 'h3',
	indicator,
	indicatorPosition = 'trailing',
	indicatorStyle = 'caret',
	showLabel = 'Show',
	hideLabel = 'Hide',
	appearance = 'card',
	showExpandAll = false,
	expandAllLabel = 'Expand all',
	collapseAllLabel = 'Collapse all',
	className,
	testId,
}: AccordionProps) => {
	const state = useDisclosureGroupState({
		allowsMultipleExpanded,
		defaultExpandedKeys,
		expandedKeys,
		isDisabled,
		onExpandedChange,
	});
	const hasExpandAll = showExpandAll && allowsMultipleExpanded;

	// Every item and whether it is disabled, so "Expand all" can reach the
	// items that are not expanded yet.
	const [items, setItems] = useState<ReadonlyMap<Key, boolean>>(
		() => new Map(),
	);
	const register = useCallback((id: Key, itemDisabled: boolean) => {
		setItems((previous) => new Map(previous).set(id, itemDisabled));
		return () =>
			setItems((previous) => {
				const next = new Map(previous);
				next.delete(id);
				return next;
			});
	}, []);

	const context = useMemo<AccordionGroupContextValue>(
		() => ({
			appearance,
			headingAs,
			hideLabel,
			indicator,
			indicatorPosition,
			indicatorStyle,
			register: hasExpandAll ? register : undefined,
			showLabel,
			state,
		}),
		[
			appearance,
			hasExpandAll,
			headingAs,
			hideLabel,
			indicator,
			indicatorPosition,
			indicatorStyle,
			register,
			showLabel,
			state,
		],
	);

	const enabledKeys = [...items]
		.filter(([, itemDisabled]) => !itemDisabled)
		.map(([id]) => id);
	const allExpanded =
		enabledKeys.length > 0 &&
		enabledKeys.every((id) => state.expandedKeys.has(id));
	// With every item disabled, there is nothing for "Expand all" to do.
	const canToggleAll = !isDisabled && enabledKeys.length > 0;

	const toggleAll = () => {
		if (!canToggleAll) return;
		// Disabled items keep the state they have.
		const next = new Set(state.expandedKeys);
		for (const id of enabledKeys) {
			if (allExpanded) next.delete(id);
			else next.add(id);
		}
		state.setExpandedKeys(next);
	};

	const { Component, componentProps } = useBox({
		className: [styles.root({ appearance }), className],
		odComponent: 'accordion',
		testId,
	});

	return (
		<Component {...componentProps}>
			{hasExpandAll && (
				<button
					type="button"
					aria-disabled={!canToggleAll || undefined}
					className={elementStyles({
						as: 'button',
						className: [
							sprinkles({
								text: 'p3',
								fontWeight: 'semiBold',
							}),
							styles.expandAll,
						],
					})}
					onClick={toggleAll}
				>
					{allExpanded ? collapseAllLabel : expandAllLabel}
				</button>
			)}
			<AccordionGroupContext.Provider value={context}>
				{children}
			</AccordionGroupContext.Provider>
		</Component>
	);
};

Accordion.displayName = 'Accordion';
