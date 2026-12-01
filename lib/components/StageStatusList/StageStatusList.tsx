import React, { type FunctionComponent, type ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';

export interface StageStatusListProps extends TestIdProp {
	/**
	 * The list's accessible name, for example the translated equivalent of
	 * "Import progress". It tells a screen reader user what the stages belong
	 * to.
	 */
	'aria-label': string;
	/**
	 * The stages, in order, as `StageStatusItem` elements. Draw the list with
	 * all its stages, give each a stable `key` and change its props in place:
	 * a stage added later, or taken out and put back, is announced as new.
	 */
	children: ReactNode;
}

/**
 * A vertical list of named stages, each complete, in progress, waiting or
 * failed — the steps of a job the user is waiting on.
 *
 * The list is presentational. The caller owns the job, each stage's status
 * and every word, so nothing here needs translating.
 *
 * It is built to stay put. Every stage has a fixed icon box, the four status
 * icons share that one box, and a line is reserved for the detail, so the list
 * does not move as its stages progress.
 *
 * For assistive technology it is an ordered list named by `aria-label`, and a
 * polite live region. Each stage is atomic, so that a change to it is meant
 * to be read out as the whole stage — its label, its status in words, then its
 * detail — and the list as first drawn is not meant to be announced. How each
 * screen reader voices this varies.
 */
export const StageStatusList: FunctionComponent<StageStatusListProps> = ({
	'aria-label': ariaLabel,
	children,
	testId,
}) => {
	const { Component: List, componentProps: listProps } = useBox({
		as: 'ol',
		'aria-label': ariaLabel,
		'aria-live': 'polite',
		display: 'flex',
		flexDirection: 'column',
		gap: '3',
		odComponent: 'stage-status-list',
		// The reset takes the markers off every list, and Safari then stops
		// reporting it as one. The explicit role keeps the list a list.
		role: 'list',
		testId,
	});

	return <List {...listProps}>{children}</List>;
};

StageStatusList.displayName = 'StageStatusList';
