import {
	CheckCircleIcon,
	FileIcon,
	type IconType,
	SpinnerGapIcon,
	WarningCircleIcon,
} from '@autoguru/icons';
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
	 * The file's name, shown in full. It wraps onto a second and a third line
	 * when the row is too narrow for it. Only a name that would run past three
	 * lines is cut,
	 * with an ellipsis; the whole name stays in the DOM for assistive
	 * technology and is offered as the `title` on hover. A `title` cannot be
	 * reached by keyboard or touch, so where names run that long, show the
	 * full name somewhere else as well.
	 */
	name: string;
	/**
	 * Secondary detail under the name, ahead of the status — typically the
	 * size. Format numbers before passing them in, for example with
	 * `Intl.NumberFormat` and `style: 'unit'`. Pass a few characters of
	 * text: it stays in one piece and does not wrap.
	 */
	meta?: ReactNode;
	/**
	 * The file-type icon. It is decorative: the name carries the meaning.
	 * @default FileIcon
	 */
	icon?: IconType;
	/**
	 * Where the file is in its upload. It decides what the row draws under the
	 * name. `uploading` and `processing` draw the progress bar when
	 * `progress` is known, and a turning ring beside `statusText` when it is not.
	 * `complete` and `error` draw a tick or a warning beside it.
	 */
	status: FileRowStatus;
	/**
	 * How far along the file is, from 0 to 1. Leave it out while the amount is
	 * not known and the row shows a turning ring beside `statusText` instead of
	 * a bar.
	 */
	progress?: number;
	/**
	 * The progress bar's accessible name, for example the translated
	 * equivalent of "Uploading report.pdf". Name the file, so that two rows on
	 * one page can be told apart.
	 */
	progressLabel: string;
	/**
	 * The status in words — "Queued", "Uploaded", "Upload failed". Meaning must
	 * not rest on colour or on the bar, so pass it for every status.
	 *
	 * While the bar shows, it sits after the bar on the same line, so it is the
	 * place for the figure, formatted by the caller: "45%". There it stays in
	 * one piece, and where the line has no room for it beside the bar it is
	 * not drawn. It is still read out.
	 *
	 * Keep it to a few words of text, so the row keeps its height. Without the
	 * bar, longer text is never cut: it wraps and the row grows, which moves
	 * the rows under it when the status changes. A link or button belongs in
	 * `actions`.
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
	 * Buttons that act on the file, such as remove and retry. The slot is as
	 * wide as its buttons, never narrower than one `small` icon-only button,
	 * and stays in the first row, beside the name. A second button takes its
	 * room from the name; the status line under it is not affected. Give each
	 * button an accessible name that includes the file's name, and a tooltip.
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

/** The glyph before the words of an outcome. It is decorative: the words say it. */
const OUTCOME_ICON = {
	complete: CheckCircleIcon,
	error: WarningCircleIcon,
} as const;

/** Splits a name into its runs of text and the spaces between them. */
const RUNS = /(\s+)/;

/**
 * A run with no space in it longer than this has no good place to break at
 * any width a row is likely to have, so it fills each line.
 */
const LONG_RUN = 40;

/** Whether a slot holds something React will draw. */
const hasContent = (node: ReactNode) =>
	node !== undefined &&
	node !== null &&
	typeof node !== 'boolean' &&
	node !== '';

/**
 * One file in an upload list: its type icon, name and size, where it is up to,
 * and the actions the user can take on it.
 *
 * The row is presentational. The caller owns the upload, the status and every
 * word on screen, so nothing here needs translating.
 *
 * The name leads, in full, beside the icon and the actions. The size and the
 * status share one quieter line under it, which runs the width of the row. A
 * file being worked on gets a turning ring or a bar, and a finished or failed one
 * gets a glyph and a colour beside its words.
 *
 * It is built to stay put. With a few words of status the row has the same
 * height in all five statuses, and the status line has the same room whether
 * the row holds two buttons, one or none — a list of these does not move as
 * its files progress. Copy is never cut to keep that promise: a long name
 * takes a second and a third line, and a long status wraps. The row fills
 * its container, so give that container a width of its own rather than one
 * that follows its content.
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
	const hasMeta = hasContent(meta);
	const showsWords = hasContent(statusText);
	const outcomeIcon = isOutcome && showsWords ? OUTCOME_ICON[status] : null;
	// A file being worked on with no figure to draw a bar from: the turning
	// ring says it is moving.
	const showsRing = isInFlight && !showProgress && showsWords;

	const { Component: Root, componentProps: rootProps } = useBox({
		as,
		className: styles.root,
		odComponent: 'file-row',
		testId,
		...dataAttrs({ status }),
	});

	return (
		<Root {...rootProps}>
			<span
				aria-hidden
				className={styles.iconTile({
					tone: status === 'error' ? 'alert' : 'neutral',
				})}
			>
				<Icon className={styles.tileGlyph} icon={icon} size="100%" />
			</span>
			<Text
				className={styles.name}
				color="primary"
				size="4"
				title={name}
				weight="semiBold"
			>
				{name.split(RUNS).map((run, index) =>
					run.length > LONG_RUN ? (
						// eslint-disable-next-line react/no-array-index-key -- the runs of one name, in order; they are never reordered
						<span className={styles.longRun} key={index}>
							{run}
						</span>
					) : (
						run
					),
				)}
			</Text>
			<div className={styles.statusLine({ progress: showProgress })}>
				{hasMeta ? (
					<Text
						className={styles.meta({ besideBar: showProgress })}
						color="secondary"
						size="3"
					>
						{meta}
					</Text>
				) : null}
				<div
					aria-label={progressLabel}
					aria-valuemax={PROGRESS_MAX}
					aria-valuemin={PROGRESS_MIN}
					aria-valuenow={showProgress ? toPercent(value) : undefined}
					className={styles.progress({ visible: showProgress })}
					role="progressbar"
				>
					<div className={styles.track}>
						{/* eslint-disable-next-line no-restricted-syntax -- ProgressBar's own `colour` prop, not the legacy sprinkles prop; it has no other spelling. The neutral fill meets 3:1 against the row; the default green does not. */}
						<ProgressBar colour="neutral" value={value ?? 0} />
					</div>
				</div>
				<span
					className={styles.statusWords({
						shown: showsWords,
						withGlyph: outcomeIcon !== null || showsRing,
						besideBar: showProgress,
					})}
				>
					{showsWords && !showProgress ? (
						<span aria-hidden className={styles.separator}>
							·
						</span>
					) : null}
					{outcomeIcon ? (
						<span
							aria-hidden
							className={
								styles.glyph[
									status as keyof typeof OUTCOME_ICON
								]
							}
						>
							<Icon icon={outcomeIcon} size="small" />
						</span>
					) : null}
					{showsRing ? (
						<span aria-hidden className={styles.glyph.working}>
							<span className={styles.turning}>
								<Icon icon={SpinnerGapIcon} size="small" />
							</span>
						</span>
					) : null}
					<Text color="secondary" size="3">
						{isOutcome ? null : statusText}
					</Text>
					<Text
						color={status === 'error' ? 'alertText' : 'successText'}
						role="status"
						size="3"
					>
						{isOutcome ? statusText : null}
					</Text>
				</span>
			</div>
			<div className={styles.actions}>{actions}</div>
		</Root>
	);
};

FileRow.displayName = 'FileRow';
