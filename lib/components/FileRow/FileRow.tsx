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
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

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
	 * The file's name. It stays on one line. A name too long for the row is
	 * cut in the middle with an ellipsis, so its end and its extension stay in
	 * view: "fleet-vehi…2026.csv". In a compact row, less than 360 px wide
	 * inside its padding, the end keeps two characters before the extension,
	 * not four, so more of the start shows: "fleet-vehi…26.csv". Assistive
	 * technology reads the whole name, and it is offered as the `title` on
	 * hover. A `title` cannot be reached by keyboard or touch, so where names
	 * run long, show the full name somewhere else as well.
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
	 * and stays in the first row, beside the name; while it is empty the name
	 * runs on into it. A second button takes its room from the name; the
	 * status line under it is not affected. Give each button an accessible
	 * name that includes the file's name, and a tooltip.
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

/**
 * How much of the name before its extension stays in view when the name is
 * cut, so names that differ only near their end can still be told apart. A
 * compact row keeps fewer, so more of the name's start shows.
 */
const TAIL_STEM_CHARACTERS = 4;
const TAIL_STEM_CHARACTERS_COMPACT = 2;

/** Longer than this, or holding a space, what follows the last dot is not an extension. */
const EXTENSION_MAX_CHARACTERS = 10;

/**
 * A name's characters as a reader sees them, so a cut never splits an accent
 * from its letter or an emoji from its parts. Where `Intl.Segmenter` is
 * missing, code points are the nearest fallback, as in `Avatar`.
 */
const charactersOf = (text: string) =>
	typeof Intl.Segmenter === 'function'
		? Array.from(
				new Intl.Segmenter(undefined, {
					granularity: 'grapheme',
				}).segment(text),
				({ segment }) => segment,
			)
		: [...text];

const RIGHT_TO_LEFT_SCRIPT =
	/[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}]/u;

/** Letters set a direction; digits, marks and punctuation take the one around them. */
const isLetter = (character: string) => /\p{L}/u.test(character);

const isDigit = (character: string) => /\p{Nd}/u.test(character);

/**
 * Marks that can join the digits either side of them into one number:
 * "2.10", "12,345", "10:30", "1/2", "12-345". A hyphen or plus joins digits
 * only in some right-to-left text, but treating it as joining everywhere
 * costs no more than a name left unsplit.
 */
const NUMBER_SEPARATOR = /^[-+,./:\u060C\u066B\u066C\u2212]$/u;

/** The direction set by the first letter, as `dir="auto"` reads it. */
const firstDirection = (characters: string[]) => {
	const letter = characters.find((character) => isLetter(character));

	return letter && (RIGHT_TO_LEFT_SCRIPT.test(letter) ? 'rtl' : 'ltr');
};

/**
 * Splits a name into the part that may be cut and the end that always shows:
 * the extension and a few characters before it. A name with no extension has
 * no such end, and is cut at its end instead.
 *
 * `shared` is the characters a compact row moves from the end to the stem.
 * It is empty where that shorter cut would cross a change of direction.
 *
 * Each piece is set in the name's direction on its own, so a run of the other
 * direction that crosses a cut would be drawn out of order — a Latin
 * "Q3-2026.pdf" inside a Persian name, say, or a number cut in two in a
 * right-to-left name. Such a name is not split either.
 */
const splitName = (name: string) => {
	const whole = { stem: name, shared: '', tail: '' };
	const dot = name.lastIndexOf('.');
	const extension = dot > 0 ? name.slice(dot + 1) : '';
	const characters = charactersOf(extension);

	if (
		characters.length === 0 ||
		characters.length > EXTENSION_MAX_CHARACTERS ||
		/\s/.test(extension)
	) {
		return whole;
	}

	const stem = charactersOf(name.slice(0, dot));
	const rest = stem.slice(0, Math.max(0, stem.length - TAIL_STEM_CHARACTERS));
	const restCompact = stem.slice(
		0,
		Math.max(0, stem.length - TAIL_STEM_CHARACTERS_COMPACT),
	);
	const nameDirection = firstDirection([...stem, ...characters]);
	// A number, with any separators inside it, is drawn left to right. Cut
	// in two in a right-to-left name, its halves would swap places.
	const inNumber = (index: number) =>
		isDigit(stem[index] ?? '') ||
		(NUMBER_SEPARATOR.test(stem[index] ?? '') &&
			isDigit(stem[index - 1] ?? '') &&
			isDigit(stem[index + 1] ?? ''));
	const crossesCut = (before: string[]) => {
		const cutDirection = firstDirection([...before].reverse());
		// A name with no letters takes the page's direction, which may be right to left.
		const splitsNumber =
			nameDirection !== 'ltr' &&
			inNumber(before.length - 1) &&
			inNumber(before.length);

		return (
			(Boolean(cutDirection) && cutDirection !== nameDirection) ||
			splitsNumber
		);
	};

	if (crossesCut(rest)) {
		return whole;
	}

	// Where only the compact cut would cross, a compact row keeps the longer end.
	const compactCut = crossesCut(restCompact) ? rest : restCompact;

	return {
		stem: rest.join(''),
		shared: compactCut.slice(rest.length).join(''),
		tail: `${stem.slice(compactCut.length).join('')}.${extension}`,
	};
};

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
 * The name leads, on one line beside the actions, cut in the middle when the
 * row is too narrow for it. A row less than 360 px wide inside its padding is
 * compact: a smaller tile, tighter gaps and a shorter end to a cut name leave
 * the name more room. The size and the status share one quieter line under the
 * name, which runs the width of the row. A file being worked on gets a turning
 * ring or a bar, and a finished or failed one gets a glyph and a colour beside
 * its words.
 *
 * It is built to stay put. With a few words of status the row has the same
 * height in all five statuses, and the status line has the same room whether
 * the row holds two buttons, one or none — a list of these does not move as
 * its files progress. A long name keeps to its line, cut in the middle; a long
 * status is never cut, and wraps. The row fills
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
	const { stem, shared, tail } = splitName(name);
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
				<VisuallyHidden as="span">{name}</VisuallyHidden>
				{/* Drawn in two pieces so the end survives a cut. The pieces take the name's own direction, so a Latin name in a right-to-left row keeps its order. */}
				<span aria-hidden className={styles.nameParts} dir="auto">
					<span className={styles.nameStem}>
						{stem}
						<span className={styles.nameInStem}>{shared}</span>
					</span>
					<span className={styles.nameTail}>
						<span className={styles.nameInTail}>{shared}</span>
						{tail}
					</span>
				</span>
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
