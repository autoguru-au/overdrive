import { invariant } from '@autoguru/utilities';
import type { FunctionComponent } from 'react';
import * as React from 'react';
import { createContext, PropsWithChildren, useContext, useMemo } from 'react';

import type { ThemeTokens as Tokens } from '../../themes';
import type { IntentStripeProps } from '../IntentStripe/IntentStripe';

export interface TableContext {
	/**
	 * Padding applied to every cell in the table, as a space token.
	 * Individual `TableCell` and `TableHeadCell` elements can override it
	 * with their own `padding`. Defaults to `'4'`.
	 */
	padding?: keyof Tokens['space'];

	/**
	 * Pins the header row to the top of the nearest scroll container while
	 * the body scrolls beneath it. Defaults to `false`.
	 */
	stickyHead?: boolean;
}

export interface TableRowContext {
	/**
	 * Whether hovering a cell in this row paints the hover background across
	 * the whole row. Individual cells can override it with their own `hover`.
	 * Defaults to `true`.
	 */
	hover?: boolean;

	/**
	 * The row's intent accent. When set, every `TableCell` of the row renders
	 * an `IntentStripe` of this intent along its left edge, and CSS
	 * shows only the one in the row's first cell.
	 */
	intent?: IntentStripeProps['intent'];
}

export interface TableChildRowContext {
	/** The id of the child row's `<tr>`, which the parent's toggle controls. */
	id: string;

	/** The child row's position among its siblings, counted from 1. */
	posInSet: number;

	/** How many child rows the parent has. */
	setSize: number;
}

const tableContext = createContext<TableContext | null>(null);
const tableRowContext = createContext<TableRowContext | null>(null);
const tableChildRowContext = createContext<TableChildRowContext | null>(null);

export const TableChildRowContextProvider = tableChildRowContext.Provider;

export const useTableChildRowContext = () => useContext(tableChildRowContext);

export const TableContextProvider: FunctionComponent<
	PropsWithChildren<TableContext>
> = ({ padding, stickyHead, children }) => {
	const value = useMemo(
		() => ({
			padding,
			stickyHead,
		}),
		[padding, stickyHead],
	);
	return (
		<tableContext.Provider value={value}>{children}</tableContext.Provider>
	);
};

export const TableRowContextProvider: FunctionComponent<
	PropsWithChildren<TableRowContext>
> = ({ hover = true, intent, children }) => {
	const value = useMemo(
		() => ({
			hover,
			intent,
		}),
		[hover, intent],
	);
	return (
		<tableRowContext.Provider value={value}>
			{children}
		</tableRowContext.Provider>
	);
};

export const useTableRowContext = () => useContext(tableRowContext);

export const useTableContext = () => {
	const ctx = useContext(tableContext);

	invariant(
		ctx !== null,
		"Make sure you've got a <Table /> component in your tree",
	);

	return ctx;
};
