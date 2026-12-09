import {
	createContext,
	type HTMLAttributes,
	type ReactNode,
	type RefObject,
	useContext,
} from 'react';
import type { Key } from 'react-aria';
import type { DisclosureGroupState } from 'react-stately';

import type { AccordionVariants } from './Accordion.css';

/** The heading level of each header, so the accordion fits the page outline. */
export type AccordionHeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

/** The side of the header the expand cue sits on. Logical, so it follows the text direction. */
export type AccordionIndicatorPosition = 'leading' | 'trailing';

/** The expand cue: a caret only, or a "Show" / "Hide" label before the caret. */
export type AccordionIndicatorStyle = 'caret' | 'showHide';

/** The look of the items: separate bordered cards, or rows divided by a rule. */
export type AccordionAppearance = NonNullable<AccordionVariants['appearance']>;

/** What an `Accordion` shares with the items, headers and panels inside it. */
export interface AccordionGroupContextValue {
	appearance: AccordionAppearance;
	headingAs: AccordionHeadingLevel;
	/** `undefined` draws the default caret; `null` draws none. */
	indicator: ReactNode;
	indicatorPosition: AccordionIndicatorPosition;
	indicatorStyle: AccordionIndicatorStyle;
	showLabel: string;
	hideLabel: string;
	/** The expanded state of the group. `null` for an item used on its own. */
	state: DisclosureGroupState | null;
	/**
	 * Records an item, so "Expand all" knows every item. Returns the function
	 * that removes it again. Present only while "Expand all" is shown.
	 */
	register?: (id: Key, isDisabled: boolean) => () => void;
}

/** The defaults an `AccordionItem` uses when it is not inside an `Accordion`. */
const STANDALONE: AccordionGroupContextValue = {
	appearance: 'card',
	headingAs: 'h3',
	indicator: undefined,
	indicatorPosition: 'trailing',
	indicatorStyle: 'caret',
	showLabel: 'Show',
	hideLabel: 'Hide',
	state: null,
};

export const AccordionGroupContext =
	createContext<AccordionGroupContextValue>(STANDALONE);

/** Reads the group settings, or the standalone defaults outside an `Accordion`. */
export const useAccordionGroup = () => useContext(AccordionGroupContext);

/** What an `AccordionItem` shares with its header, panel and footer. */
export interface AccordionItemContextValue {
	isExpanded: boolean;
	isDisabled: boolean;
	/** Expands or collapses the item. Does nothing while the item is disabled. */
	toggle: () => void;
	/** The `id` of the header's button. */
	triggerId: string;
	/** The `id` of the panel. */
	panelId: string;
	/** The props React Aria gives the panel: `id`, `role`, `aria-labelledby`, `aria-hidden`. */
	panelProps: HTMLAttributes<HTMLElement>;
	/** The panel element. React Aria sets and clears its `hidden` attribute. */
	panelRef: RefObject<HTMLDivElement | null>;
}

export const AccordionItemContext =
	createContext<AccordionItemContextValue | null>(null);

/**
 * Reads the item a header or panel belongs to. Throws when there is none, as a
 * header or panel outside an item has no state to show.
 */
export const useAccordionItem = (component: string) => {
	const context = useContext(AccordionItemContext);
	if (!context) {
		throw new Error(`${component} must be used inside an AccordionItem.`);
	}
	return context;
};
