import { warning } from '@autoguru/utilities';
import type {
	ComponentProps,
	ComponentType,
	FunctionComponent,
	Reducer,
} from 'react';
import * as React from 'react';
import { ReactNode, useEffect, useReducer, useRef } from 'react';
import FocusLock from 'react-focus-lock';

import { tokens as baseTokens } from '../../themes/base/tokens';
import { useEventCallback } from '../../utils';
import { Box } from '../Box/Box';
import { Portal } from '../Portal/Portal';

import * as styles from './Modal.css';

export interface ModalProps extends ComponentProps<typeof Portal> {
	isOpen: boolean;
	hideBackdrop?: boolean;
	disableBackdropClick?: boolean;
	/**
	 * Close the modal when the user presses `Escape`, firing
	 * `onRequestClose('escapeKeyDown')`. Only the top-most open modal responds,
	 * so one keypress can't dismiss a stack, and a modal that opts out absorbs
	 * `Escape` rather than passing it to the one beneath. Defaults to `true` —
	 * set `false` on a modal the user must not be able to dismiss with the
	 * keyboard.
	 */
	closeOnEscapeKeyDown?: boolean;
	children?: ReactNode;

	onRequestClose?(e: 'backdrop' | 'escapeKeyDown' | string): void;
}

type Action = 'OPEN_MODAL' | 'CLOSE_MODAL' | 'ANIMATION_COMPLETE';

type State = 'INITIAL' | 'OPEN' | 'OPENING' | 'CLOSED' | 'CLOSING';

const reducer: Reducer<State, Action> = (prevState, action) => {
	switch (action) {
		case 'OPEN_MODAL': {
			switch (prevState) {
				case 'INITIAL':
				case 'CLOSING':
				case 'CLOSED': {
					return 'OPENING';
				}

				default: {
					return prevState;
				}
			}
		}

		case 'CLOSE_MODAL': {
			switch (prevState) {
				case 'OPEN':
				case 'OPENING': {
					return 'CLOSING';
				}

				default: {
					return prevState;
				}
			}
		}

		case 'ANIMATION_COMPLETE': {
			switch (prevState) {
				case 'CLOSING': {
					return 'CLOSED';
				}

				case 'OPENING': {
					return 'OPEN';
				}

				default: {
					return prevState;
				}
			}
		}

		default: {
			return prevState;
		}
	}
};

const openEscapeModals: object[] = [];

/**
 * How long the exit fade runs before the modal unmounts, in ms. Read from the
 * same `animation.duration.medium` token the fade uses, so the two can't drift.
 */
const EXIT_MS = Number.parseInt(baseTokens.animation.duration.medium, 10);

export const Modal: FunctionComponent<ModalProps> = ({
	isOpen,
	hideBackdrop = false,
	disableBackdropClick = false,
	closeOnEscapeKeyDown = true,
	ref,
	noThemedWrapper,
	container,
	onRequestClose,
	children,
}) => {
	const [state, dispatch] = useReducer(reducer, 'INITIAL');

	const handleBackdropClick = useEventCallback((event) => {
		if (event.target !== event.currentTarget) return;
		if (typeof onRequestClose === 'function') onRequestClose('backdrop');
	});

	useEffect(() => {
		dispatch(isOpen ? 'OPEN_MODAL' : 'CLOSE_MODAL');
	}, [isOpen]);

	useEffect(() => {
		if (state === 'CLOSING') {
			const timer = setTimeout(() => {
				dispatch('ANIMATION_COMPLETE');
			}, EXIT_MS);
			return () => clearTimeout(timer);
		}

		return () => {};
	}, [state]);

	const handleEscapeKeyDown = useEventCallback(() => {
		if (!closeOnEscapeKeyDown) return;
		if (typeof onRequestClose === 'function')
			onRequestClose('escapeKeyDown');
	});

	const escapeId = useRef({}).current;

	useEffect(() => {
		if (!isOpen) return;

		// Effects run child-before-parent, so two modals opening in the same
		// commit register inner-first. Stacked modals open on separate user
		// actions in practice, which registers them in opening order.
		openEscapeModals.push(escapeId);

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			if (openEscapeModals.at(-1) !== escapeId) return;
			handleEscapeKeyDown();
		};

		document.addEventListener('keydown', onKeyDown);

		return () => {
			document.removeEventListener('keydown', onKeyDown);
			const index = openEscapeModals.indexOf(escapeId);
			if (index !== -1) openEscapeModals.splice(index, 1);
		};
	}, [isOpen, handleEscapeKeyDown, escapeId]);

	return (
		<Portal
			ref={ref}
			noThemedWrapper={noThemedWrapper}
			container={container}
		>
			{state === 'OPENING' || state === 'OPEN' || state === 'CLOSING' ? (
				<FocusLock
					returnFocus
					autoFocus={false}
					onActivation={() => {
						dispatch('ANIMATION_COMPLETE');
					}}
				>
					<Box
						aria-hidden="true"
						position="fixed"
						pointerEvents={
							disableBackdropClick || state === 'CLOSING'
								? 'none'
								: undefined
						}
						opacity={state === 'CLOSING' ? 0 : undefined}
						// eslint-disable-next-line no-restricted-syntax -- RETAINED: intent-derived ref ("neutral" resolves via colours.intent.neutral), reverted by the C-theme-bridge corrective package — never repointed pre-major (docs/ds2026-plan/track-c.md §1.5 + deviation 12).
						backgroundColour={
							hideBackdrop ? 'transparent' : 'neutral'
						}
						className={[
							styles.backdrop.root,
							styles.transition,
							styles.backdropEntrance,
							hideBackdrop && styles.backdrop.invisible,
						]}
						onClick={handleBackdropClick}
					/>

					<Box
						role="presentation"
						position="fixed"
						overflow="hidden"
						opacity={state === 'CLOSING' ? 0 : undefined}
						className={[
							styles.root,
							styles.transition,
							styles.entrance,
						]}
					>
						{children}
					</Box>
				</FocusLock>
			) : null}
		</Portal>
	);
};

export const withModal =
	<TIncomingProps extends {} = {}>(
		WrappedComponent: ComponentType<ModalProps & TIncomingProps>,
	): FunctionComponent<ModalProps & TIncomingProps> =>
	({ onRequestClose, isOpen, closeOnEscapeKeyDown, ...rest }) => {
		// TODO: Deprecate me
		warning(
			false,
			'Using withModal is now an anti-pattern. Use <Modal /> instead',
		);
		return (
			<Modal
				isOpen={isOpen}
				onRequestClose={onRequestClose}
				closeOnEscapeKeyDown={closeOnEscapeKeyDown}
			>
				<WrappedComponent
					isOpen={isOpen}
					onRequestClose={onRequestClose}
					closeOnEscapeKeyDown={closeOnEscapeKeyDown}
					{...(rest as TIncomingProps)}
				/>
			</Modal>
		);
	};
