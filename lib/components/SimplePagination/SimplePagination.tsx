import { CaretLeftIcon, CaretRightIcon } from '@autoguru/icons';
import * as React from 'react';
import { FunctionComponent } from 'react';

import { noop } from '../../utils';
import { Button } from '../Button/Button';
import { inline } from '../Flex/flex';
import { Icon } from '../Icon/Icon';

export enum EChangeDirection {
	Previous = 'previous',
	Next = 'next',
}

type TOnChangeEventHandler = (event: EChangeDirection) => void;

const defaultEnglish = {
	label: 'pagination',
	next: 'next page',
	prev: 'previous page',
} as const;

export type SimplePaginationTextContent = Record<
	keyof typeof defaultEnglish,
	string
>;

export interface SimplePaginationProps {
	/** Whether there is a next page. The next button is disabled without one. */
	hasNext?: boolean;
	/** Whether there is a previous page. The previous button is disabled without one. */
	hasPrevious?: boolean;
	/** Called with the direction when either button is pressed. */
	onChange?: TOnChangeEventHandler;
	/**
	 * Language content override. `label` names the navigation landmark;
	 * `next` and `prev` are the accessible names of the two buttons.
	 */
	lang?: Partial<SimplePaginationTextContent>;
}

export const SimplePagination: FunctionComponent<SimplePaginationProps> = ({
	hasNext = false,
	hasPrevious = false,
	onChange = noop,
	lang,
}) => {
	const handleClick = (direction: EChangeDirection) => () => {
		onChange(direction);
	};

	return (
		<nav
			className={inline({ gap: '6', center: true })}
			aria-label={lang?.label ?? defaultEnglish.label}
		>
			<Button
				rounded
				withDoubleClicks
				disabled={!hasPrevious}
				size="small"
				variant="secondary"
				aria-label={lang?.prev ?? defaultEnglish.prev}
				onClick={handleClick(EChangeDirection.Previous)}
			>
				<Icon size="medium" icon={CaretLeftIcon} />
			</Button>
			<Button
				rounded
				withDoubleClicks
				disabled={!hasNext}
				size="small"
				variant="secondary"
				aria-label={lang?.next ?? defaultEnglish.next}
				onClick={handleClick(EChangeDirection.Next)}
			>
				<Icon size="medium" icon={CaretRightIcon} />
			</Button>
		</nav>
	);
};

SimplePagination.displayName = 'SimplePagination';
