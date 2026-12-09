import React, { type ReactNode, useId, useRef } from 'react';
import { type Key, useDisclosure } from 'react-aria';
import { useDisclosureState } from 'react-stately';

import type { ConsistentComponentProps } from '../../types';
import { isomorphicLayoutEffect } from '../../utils';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './Accordion.css';
import {
	AccordionItemContext,
	type AccordionItemContextValue,
	useAccordionGroup,
} from './AccordionContext';

export interface AccordionItemProps extends ConsistentComponentProps {
	/** One `AccordionHeader`, then one `AccordionPanel`, then an optional `AccordionFooter`. */
	children?: ReactNode;
	/**
	 * Identifies the item within its `Accordion`, for `expandedKeys` and
	 * `defaultExpandedKeys`. Generated when left out; give one to control the
	 * item.
	 */
	id?: Key;
	/**
	 * Stops the header from expanding or collapsing the item. The header keeps
	 * its place in the Tab order. An `Accordion`'s own `isDisabled` wins over
	 * this: `false` here cannot enable an item of a disabled accordion.
	 * @default false
	 */
	isDisabled?: boolean;
	/**
	 * Whether the item is expanded (controlled), for an item used on its own.
	 * Ignored inside an `Accordion`, which holds the state: use its
	 * `expandedKeys`.
	 */
	isExpanded?: boolean;
	/**
	 * Whether the item starts expanded (uncontrolled), for an item used on its
	 * own. Ignored inside an `Accordion`: use its `defaultExpandedKeys`.
	 * @default false
	 */
	defaultExpanded?: boolean;
	/**
	 * Called with the next state when the header expands or collapses this
	 * item, inside an `Accordion` or on its own.
	 */
	onExpandedChange?: (isExpanded: boolean) => void;
}

/**
 * One section of an `Accordion`. It holds the expanded state of its
 * `AccordionHeader` and `AccordionPanel`, and can also stand alone as a single
 * disclosure with a heading.
 */
export const AccordionItem = ({
	children,
	id: idProp,
	isDisabled: isDisabledProp = false,
	isExpanded: isExpandedProp,
	defaultExpanded = false,
	onExpandedChange,
	className,
	testId,
}: AccordionItemProps) => {
	const group = useAccordionGroup();
	const generatedId = useId();
	const id = idProp ?? generatedId;
	const groupState = group.state;

	const state = useDisclosureState({
		isExpanded: groupState
			? groupState.expandedKeys.has(id)
			: isExpandedProp,
		defaultExpanded,
		onExpandedChange: (next) => {
			groupState?.toggleKey(id);
			onExpandedChange?.(next);
		},
	});
	const isDisabled = isDisabledProp || (groupState?.isDisabled ?? false);

	const panelRef = useRef<HTMLDivElement>(null);
	// React Aria owns the panel's `hidden` attribute, the find-in-page reveal
	// and the wait for the panel to finish closing before it hides it.
	const { buttonProps, panelProps } = useDisclosure(
		{ isDisabled },
		state,
		panelRef,
	);

	const { register } = group;
	isomorphicLayoutEffect(
		() => register?.(id, isDisabled),
		[register, id, isDisabled],
	);

	const context: AccordionItemContextValue = {
		isDisabled,
		isExpanded: state.isExpanded,
		panelId: panelProps.id!,
		panelProps,
		panelRef,
		toggle: () => {
			if (!isDisabled) state.toggle();
		},
		triggerId: buttonProps.id!,
	};

	const { Component, componentProps } = useBox({
		className: [styles.item({ appearance: group.appearance }), className],
		odComponent: 'accordion-item',
		testId,
		...dataAttrs({ disabled: isDisabled, expanded: state.isExpanded }),
	});

	return (
		<Component {...componentProps}>
			<AccordionItemContext.Provider value={context}>
				{children}
			</AccordionItemContext.Provider>
		</Component>
	);
};

AccordionItem.displayName = 'AccordionItem';
