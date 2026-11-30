import { FileIcon, type IconType } from '@autoguru/icons';
import { clamp } from '@autoguru/utilities';
import React, { type FunctionComponent, type ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { Text } from '../Text/Text';

import * as styles from './FileRow.css';

/** Where a file is in its upload. */
export type FileRowStatus =
	| 'queued'
	| 'uploading'
	| 'processing'
	| 'complete'
	| 'error';

/** The element the row renders as. */
export type FileRowElement = 'div' | 'li';

export interface FileRowProps extends TestIdProp {
	/**
	 * The file's name, shown on one line. A name too long for the row is cut
	 * with an ellipsis; the whole name stays in the DOM for assistive
	 * technology and is offered as the `title` on hover. A `title` cannot be
	 * reached by keyboard or touch, so in a narrow container show the full
	 * name somewhere else as well.
	 */
	name: string;
	/**
	 * Secondary detail at the end of the name line — typically the size and
	 * type. Format numbers before passing them in, for example with
	 * `Intl.NumberFormat` and `style: 'unit'`. Pass text only: it stays on
	 * one line, and anything taller than that line is clipped.
	 */
	meta?: ReactNode;
	/**
	 * The file-type icon. It is decorative: the name carries the meaning.
	 * @default FileIcon
	 */
	icon?: IconType;
	/**
	 * Where the file is in its upload. It decides what the row draws under the
	 * name: `uploading` and `processing` draw the progress bar when
	 * `progress` is known; every other case draws `statusText`.
	 */
	status: FileRowStatus;
	/**
	 * How far along the file is, from 0 to 1. Leave it out while the amount is
	 * not known and the row shows `statusText` instead of a bar.
	 */
	progress?: number;
	/**
	 * The progress bar's accessible name, for example the translated
	 * equivalent of "Uploading report.pdf". Name the file, so that two rows on
	 * one page can be told apart.
	 */
	progressLabel: string;
	/**
	 * The status in words — "Queued", "Uploaded", "Upload failed". It is shown
	 * whenever the progress bar is not. Meaning must not rest on colour, so
	 * pass it for every status.
	 *
	 * Keep it to a few words of text. It stays on one line and is cut with an
	 * ellipsis, so a longer explanation belongs beside the list, and a link or
	 * button belongs in `actions`.
	 *
	 * For `complete` and `error` it sits in a polite live region, so the
	 * outcome is announced once, when the row reaches it. The announcement is
	 * this text alone: where a page lists several files, put the file's name
	 * in it as visually hidden text. A row first rendered as already complete
	 * or failed is not announced, so a file turned away as it is chosen needs
	 * announcing from the page's own live region.
	 */
	statusText?: ReactNode;
	/**
	 * Buttons that act on the file, such as remove and retry. The slot keeps
	 * the same width whether it holds two buttons, one or none, and is sized
	 * for up to two `small` icon-only buttons; anything wider spills over the
	 * name. Give each button an accessible name that includes the file's name.
	 */
	actions?: ReactNode;
	/**
	 * The element to render. Use `li` inside a `ul` or `ol` when the page
	 * lists several files.
	 * @default 'div'
	 */
	as?: FileRowElement;
}

/** The bar reports whole percentages, the scale assistive technology reads out. */
const PROGRESS_MIN = 0;
const PROGRESS_MAX = 100;

/**
 * A 0 to 1 value as a whole percentage. It is rounded to the nearest, except
 * that only a full bar reads 100 — it never says so before the upload is done.
 */
const toPercent = (value: number) =>
	value < 1
		? Math.min(Math.round(value * PROGRESS_MAX), PROGRESS_MAX - 1)
		: PROGRESS_MAX;

/**
 * One file in an upload list: its type icon, name and size, where it is up to,
 * and the actions the user can take on it.
 *
 * The row is presentational. The caller owns the upload, the status and every
 * word on screen, so nothing here needs translating.
 *
 * It is built to stay put. The row has the same height in all five statuses,
 * the status text and the progress bar swap inside one cell, and the action
 * slot keeps its width whether or not it holds a button — a list of these does
 * not move as its files progress. The row fills its container, so give that
 * container a width of its own rather than one that follows its content.
 *
 * For assistive technology the bar is a `progressbar` named by
 * `progressLabel`, and the outcome — complete or failed — is announced from a
 * polite live region.
 */
export const FileRow: FunctionComponent<FileRowProps> = ({
	name,
	meta,
	icon = FileIcon,
	status,
	progress,
	progressLabel,
	statusText,
	actions,
	as = 'div',
	testId,
}) => {
	const isInFlight = status === 'uploading' || status === 'processing';
	const isOutcome = status === 'complete' || status === 'error';
	// The bar is drawn only for a file in flight whose amount is known. In
	// every other case there is no value, and the hidden bar rests at zero so
	// it never runs backwards when it is next shown.
	const value =
		isInFlight && typeof progress === 'number' && !Number.isNaN(progress)
			? clamp(progress, 0, 1)
			: undefined;
	const showProgress = value !== undefined;
	const hasMeta =
		meta !== undefined &&
		meta !== null &&
		typeof meta !== 'boolean' &&
		meta !== '';

	const { Component: Root, componentProps: rootProps } = useBox({
		as,
		className: styles.root,
		odComponent: 'file-row',
		testId,
		...dataAttrs({ status }),
	});

	return (
		<Root {...rootProps}>
			<span aria-hidden className={styles.iconBox}>
				<Icon icon={icon} size="large" />
			</span>
			<div className={styles.body}>
				<div className={styles.nameLine}>
					<Text
						className={styles.name}
						color="primary"
						size="4"
						title={name}
						weight="semiBold"
					>
						{name}
					</Text>
					{hasMeta ? (
						<Text
							className={styles.meta}
							color="secondary"
							size="3"
						>
							{meta}
						</Text>
					) : null}
				</div>
				<div className={styles.statusCell}>
					<div
						aria-label={progressLabel}
						aria-valuemax={PROGRESS_MAX}
						aria-valuemin={PROGRESS_MIN}
						aria-valuenow={
							showProgress ? toPercent(value) : undefined
						}
						className={styles.progress({ visible: showProgress })}
						role="progressbar"
					>
						{/* eslint-disable-next-line no-restricted-syntax -- ProgressBar's own `colour` prop, not the legacy sprinkles prop; it has no other spelling. The neutral fill meets 3:1 against the row; the default green does not. */}
						<ProgressBar colour="neutral" value={value ?? 0} />
					</div>
					<Text
						className={styles.statusText}
						color="secondary"
						size="3"
					>
						{showProgress || isOutcome ? null : statusText}
					</Text>
					<Text
						className={styles.statusText}
						color={status === 'error' ? 'alertText' : 'successText'}
						role="status"
						size="3"
					>
						{isOutcome ? statusText : null}
					</Text>
				</div>
			</div>
			<div className={styles.actions}>{actions}</div>
		</Root>
	);
};

FileRow.displayName = 'FileRow';
