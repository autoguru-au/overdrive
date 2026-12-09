import { XIcon } from '@autoguru/icons';
import clsx from 'clsx';
import type {
	ComponentProps,
	FunctionComponent,
	MouseEventHandler,
	ReactNode,
	RefObject,
} from 'react';
import * as React from 'react';
import { useLayoutEffect, useRef } from 'react';
import { useFocusInside } from 'react-focus-lock';

import { textStyles } from '../../styles/typography';
import { isBrowser, useEventCallback, useId } from '../../utils';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { Modal } from '../Modal/Modal';

import * as styles from './StandardModal.css';

export enum ESize {
	Skinny = 'skinny', // 420px wide
	Narrow = 'narrow', // 600px wide
	Standard = 'standard', // 800px wide
}

type Size = 'skinny' | 'narrow' | 'standard';

const defaultEnglish = {
	close: 'close',
} as const;

export type StandardModalTextContent = Record<
	keyof typeof defaultEnglish,
	string
>;

export interface StandardModalProps extends ComponentProps<typeof Modal> {
	/**
	 * How wide the modal grows on tablet and larger screens, widest at
	 * `standard`, the default.
	 */
	size?: ESize | Size;
	/** Class name added to the dialog element. */
	className?: string;
	/** Heading shown in the header. It also labels the dialog. */
	title: string;
	/**
	 * Optional slot rendered as a sticky footer below the scrollable body.
	 * Pass any node; use `ModalFooter` for the common right-aligned CTA layout.
	 * The base component only provides the pinned container with a 1px top
	 * divider — inner spacing and buttons are the consumer's.
	 */
	footer?: ReactNode;
	/**
	 * Language content override. `close` is the accessible name of the close
	 * button in the header.
	 */
	lang?: Partial<StandardModalTextContent>;
}

/**
 * Moves focus into the dialog when it opens: to an element marked
 * `data-autofocus`, else the first tabbable element. Focus already inside,
 * such as on an element with `autoFocus`, stays put. It mounts with the
 * dialog, so every open moves focus again; Modal's focus lock returns focus to
 * the trigger on close.
 */
const MoveFocusIntoDialog = ({
	dialogRef,
}: {
	dialogRef: RefObject<HTMLElement | null>;
}) => {
	useFocusInside(dialogRef as RefObject<HTMLElement>);
	return null;
};

/**
 * A dialog with a title, a close button and an optional sticky footer. Opening
 * it moves focus into the dialog: to a focusable element marked
 * `data-autofocus` (or one with `autoFocus`), else the close button. Closing
 * it returns focus to the element that had it before.
 */
export const StandardModal: FunctionComponent<StandardModalProps> = ({
	isOpen,
	size = 'standard',
	className = '',
	title,
	container,
	noThemedWrapper,
	ref,
	onRequestClose,
	closeOnEscapeKeyDown,
	footer,
	lang,
	children,
}) => {
	const titleId = useId();
	const locked = useRef<boolean>(true);

	const dialogRef = useRef<HTMLElement>(null);

	const closeButtonHandler = useEventCallback<
		MouseEventHandler<HTMLButtonElement>
	>(() => {
		if (typeof onRequestClose === 'function') onRequestClose('button');
	});

	const unlockModal = useEventCallback<MouseEventHandler<HTMLDivElement>>(
		(event) => {
			locked.current = event.target !== event.currentTarget;
		},
	);

	const backdropHandler = useEventCallback<MouseEventHandler<HTMLDivElement>>(
		(event) => {
			if (locked.current || event.target !== event.currentTarget) return;
			if (typeof onRequestClose === 'function')
				onRequestClose('backdrop');
		},
	);

	if (isBrowser) {
		useLayoutEffect(() => {
			document.body.style.overflow = isOpen ? 'hidden' : '';

			return () => {
				document.body.style.overflow = '';
			};
		}, [isOpen]);
	}

	return (
		<Modal
			isOpen={isOpen}
			ref={ref}
			noThemedWrapper={noThemedWrapper}
			container={container}
			onRequestClose={onRequestClose}
			closeOnEscapeKeyDown={closeOnEscapeKeyDown}
		>
			<Box
				className={styles.container}
				height="full"
				display="flex"
				alignItems="center"
				justifyContent="center"
				aria-hidden={isOpen ? 'false' : 'true'}
				role="none presentation"
				onMouseDown={unlockModal}
				onClick={backdropHandler}
			>
				<Box
					as="article"
					ref={dialogRef}
					overflow="hidden"
					role="dialog"
					aria-modal="true"
					aria-labelledby={titleId!}
					display="flex"
					flexDirection="column"
					backgroundColor="default"
					marginTop="9"
					className={clsx([
						styles.modal,
						{ [styles.modalSizeStandard]: size === 'standard' },
						{ [styles.modalSizeNarrow]: size === 'narrow' },
						{ [styles.modalSizeSkinny]: size === 'skinny' },
						className,
					])}
				>
					<MoveFocusIntoDialog dialogRef={dialogRef} />
					<Box
						as="header"
						flexShrink="0"
						position="relative"
						display="flex"
						alignItems="center"
						justifyContent="space-between"
						width="full"
						paddingY="3"
						paddingLeft="5"
						paddingRight="2"
						borderWidthBottom="1"
						borderColor="muted"
					>
						<Box flexGrow="0" id={titleId!}>
							<Heading as="h2" color="primary">
								{title}
							</Heading>
						</Box>
						<Button
							minimal
							rounded
							variant="secondary"
							size="small"
							aria-label={lang?.close ?? defaultEnglish.close}
							onClick={closeButtonHandler}
						>
							<Icon
								className={textStyles({ color: 'tertiary' })}
								icon={XIcon}
								size="medium"
							/>
						</Button>
					</Box>
					<Box
						as="main"
						display="flex"
						flexDirection="column"
						flexGrow="1"
						height="full"
						className={styles.content}
					>
						{children}
					</Box>
					{footer ? (
						<Box
							as="footer"
							role="contentinfo"
							flexShrink="0"
							width="full"
							borderWidthTop="1"
							borderColor="muted"
						>
							{footer}
						</Box>
					) : null}
				</Box>
			</Box>
		</Modal>
	);
};

StandardModal.displayName = 'StandardModal';
