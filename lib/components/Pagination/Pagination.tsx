import { CaretLeftIcon, CaretRightIcon, IconType } from '@autoguru/icons';
import clsx from 'clsx';
import * as React from 'react';
import {
	FunctionComponent,
	MouseEventHandler,
	useCallback,
	useMemo,
} from 'react';

import { textStyles } from '../../styles/typography';
import { noop } from '../../utils';
import { Box } from '../Box/Box';
import { inline } from '../Flex/flex';
import { Icon } from '../Icon/Icon';

import { Bubble } from './Bubble';
import * as styles from './Pagination.css';

interface OnChangeObject {
	pageNumber: number;
}

export type TOnChangeEventHandler = (event: OnChangeObject) => void;

const defaultEnglish = {
	label: 'pagination',
	next: 'navigate forward',
	prev: 'navigate back',
} as const;

export type PaginationTextContent = Record<keyof typeof defaultEnglish, string>;

export interface PaginationProps {
	/** Maximum number of page bubbles shown at once, counting the gap. Defaults to `5`. */
	numPagesDisplayed?: number;
	/** The current page, counted from 1. */
	activePage: number;
	/** Total number of items across every page. */
	total: number;
	/** Number of items on each page. */
	pageSize: number;
	/** Show placeholder bubbles in place of the page numbers. */
	loading?: boolean;
	/** Called with the page to move to, as `{ pageNumber }`. */
	onChange?: TOnChangeEventHandler;
	/**
	 * Language content override. `label` is the `aria-label` on the root
	 * element; `next` and `prev` are the accessible names of the two arrow
	 * buttons.
	 */
	lang?: Partial<PaginationTextContent>;
}

interface NavButtonProps {
	icon: IconType;
	disabled: boolean;
	label?: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
}

const NavButton: FunctionComponent<NavButtonProps> = ({
	icon,
	disabled,
	label = '',
	onClick = noop,
}) => (
	<Box
		as="button"
		aria-disabled={disabled}
		aria-label={label}
		display="flex"
		overflow="hidden"
		alignItems="center"
		flexDirection="row"
		justifyContent="center"
		textAlign="center"
		borderRadius="pill"
		padding="2"
		userSelect="none"
		pointerEvents={disabled ? 'none' : void 0}
		className={clsx(textStyles({ colour: 'light' }), {
			[styles.disabled]: disabled,
		})}
		onClick={onClick}
	>
		<Icon size="medium" icon={icon} />
	</Box>
);

interface LoadingComponentProps {
	className?: string;
	placeholderBubblesNum?: number;
}

const Loading: FunctionComponent<LoadingComponentProps> = ({
	placeholderBubblesNum = 3,
}) => (
	<span className={inline({ gap: '3' })}>
		<NavButton disabled icon={CaretLeftIcon} />
		{Array.from({ length: placeholderBubblesNum })
			.fill('')
			.map((_, index) => (
				<Bubble key={index} disabled className={styles.disabled} />
			))}

		<NavButton disabled icon={CaretRightIcon} />
	</span>
);

export const Pagination: FunctionComponent<PaginationProps> = ({
	total,
	pageSize,
	activePage,
	numPagesDisplayed = 5,
	loading = false,
	onChange = noop,
	lang,
}) => {
	const numPages: number = useMemo(
		() => calcPagesNum(total, pageSize),
		[total, pageSize],
	);

	const handleClick = useCallback(
		(num) => () => {
			onChange({ pageNumber: withinBoundaries(num, numPages) });
		},
		[numPages],
	);

	const allowedActive: number = useMemo(
		() => withinBoundaries(activePage, numPages),
		[activePage, numPages],
	);

	return !loading && total && pageSize && activePage && numPagesDisplayed ? (
		<span
			className={inline({ gap: '3' })}
			aria-label={lang?.label ?? defaultEnglish.label}
		>
			<NavButton
				disabled={activePage <= 1}
				label={lang?.prev ?? defaultEnglish.prev}
				icon={CaretLeftIcon}
				onClick={handleClick(activePage - 1)}
			/>
			{buildPagesList(
				numPages,
				allowedActive,
				numPagesDisplayed,
				numPages - numPagesDisplayed,
			).map((num) => (
				<Bubble
					key={num}
					gap={num < 0}
					selected={allowedActive === num}
					aria-current={allowedActive === num ? 'page' : 'false'}
					onClick={handleClick(num)}
				>
					{num}
				</Bubble>
			))}

			<NavButton
				disabled={activePage >= numPages}
				label={lang?.next ?? defaultEnglish.next}
				icon={CaretRightIcon}
				onClick={handleClick(allowedActive + 1)}
			/>
		</span>
	) : (
		<Loading placeholderBubblesNum={3} />
	);
};

Pagination.displayName = 'Pagination';

function calcPagesNum(total: number, pageSize: number): number {
	return Math.ceil(total / pageSize);
}

function withinBoundaries(activePage: number, numPages: number): number {
	return Math.min(Math.max(1, activePage), numPages);
}

function generateDefaultArray(numPages: number): number[] {
	return Array.from({ length: numPages })
		.fill(-1)
		.map((_, index) => index + 1);
}

function generateJumpForwardArray(
	numPages: number,
	activePage: number,
	numPagesDisplayed: number,
): number[] {
	return generateDefaultArray(numPagesDisplayed).map((_, index) => {
		const num: number = index + 1;
		const gapIndex: number = numPagesDisplayed - 1;
		if (num < gapIndex) {
			return activePage + index;
		}

		if (num === gapIndex) {
			return -1;
		}

		return numPages;
	});
}

function generateNoJumpArray(
	numPagesDisplayed: number,
	rightBoundary: number,
): number[] {
	return generateDefaultArray(numPagesDisplayed).map(
		(_, index) => rightBoundary + index + 1,
	);
}

function generateJumpBackwardArray(
	numPages: number,
	numPagesDisplayed: number,
): number[] {
	return generateDefaultArray(numPagesDisplayed).map((_, index) => {
		const num: number = index + 1;
		const gapIndex = 2;
		if (num === 1) {
			return 1;
		}

		if (num === gapIndex) {
			return -1;
		}

		return numPages - 4 + index;
	});
}

function buildPagesList(
	numPages: number,
	activePage: number,
	numPagesDisplayed: number,
	rightBoundary: number,
): number[] {
	if (numPages <= numPagesDisplayed) {
		return generateDefaultArray(numPages);
	}

	if (activePage <= rightBoundary) {
		return generateJumpForwardArray(
			numPages,
			activePage,
			numPagesDisplayed,
		);
	}

	if (activePage > rightBoundary && activePage <= rightBoundary + 2) {
		return generateNoJumpArray(numPagesDisplayed, rightBoundary);
	}

	return generateJumpBackwardArray(numPages, numPagesDisplayed);
}
