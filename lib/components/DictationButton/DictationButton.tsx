import {
	MicrophoneIcon,
	MicrophoneSlashIcon,
	SpinnerIcon,
	StopIcon,
	type IconType,
} from '@autoguru/icons';
import React, { type ReactElement } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';

import * as styles from './DictationButton.css';
import type { DictationButtonSize } from './DictationButton.css';

export type { DictationButtonSize } from './DictationButton.css';

/**
 * Where dictation is up to.
 *
 * - `idle`: ready to start
 * - `listening`: capturing speech. The button reads as pressed
 * - `processing`: speech captured and being turned into text
 * - `unavailable`: dictation cannot run here, e.g. no browser support or the
 *   microphone permission was refused
 */
export type DictationButtonState =
	| 'idle'
	| 'listening'
	| 'processing'
	| 'unavailable';

const STATE_ICONS: ReadonlyArray<readonly [DictationButtonState, IconType]> = [
	['idle', MicrophoneIcon],
	['listening', StopIcon],
	['processing', SpinnerIcon],
	['unavailable', MicrophoneSlashIcon],
];

export interface DictationButtonProps extends TestIdProp {
	/**
	 * Where dictation is up to. The caller owns speech recognition and moves
	 * the button through its states.
	 */
	state: DictationButtonState;
	/**
	 * Called when the button is activated by pointer or keyboard in `idle`,
	 * `listening` and `processing`. A press while `processing` is the caller's
	 * to act on (for example to cancel) or to ignore. Never called while
	 * `unavailable` or disabled.
	 */
	onPress: () => void;
	/**
	 * The accessible name for the current state, already translated. The
	 * component holds no copy of its own.
	 *
	 * `aria-pressed` already announces listening as on or off, so keep one name
	 * for `idle` and `listening` (the thing being switched, such as
	 * "Dictation") and do not flip it to the next action. For `processing` say
	 * what is happening, and for `unavailable` say why.
	 */
	label: string;
	/**
	 * The fixed square the button occupies in every state.
	 * @default 'medium'
	 */
	size?: DictationButtonSize;
	/**
	 * Disables the button natively, taking it out of the tab order, whatever
	 * the `state`. Use `state="unavailable"` instead when dictation itself
	 * cannot run: that keeps the button focusable so its label can explain why.
	 * @default false
	 */
	isDisabled?: boolean;
}

/**
 * The microphone toggle for dictating into a text field. It shows where
 * dictation is up to and reports a press; it does not listen to anything
 * itself. The caller owns speech recognition, the microphone permission and the
 * language, which keeps the component server-render safe and locale-free.
 *
 * The button is the same fixed square in all four states. The state icons share
 * one cell and cross-fade, and the listening ring is painted outside the box
 * without taking part in layout. Under `prefers-reduced-motion` the ring is not
 * shown and the spinner holds still.
 *
 * @example
 * <DictationButton
 *   state={dictation.state}
 *   label={labels[dictation.state]}
 *   onPress={dictation.toggle}
 * />
 */
export const DictationButton = ({
	state,
	onPress,
	label,
	size = 'medium',
	isDisabled = false,
	testId,
}: DictationButtonProps): ReactElement => {
	const isUnavailable = state === 'unavailable';

	const { Component, componentProps } = useBox({
		as: 'button',
		className: styles.root({ size }),
		disabled: isDisabled,
		odComponent: 'dictation-button',
		testId,
		type: 'button',

		'aria-busy': state === 'processing' ? true : undefined,
		'aria-disabled': isUnavailable ? true : undefined,
		'aria-label': label,
		'aria-pressed': state === 'listening',
		...dataAttrs({ state }),

		// `aria-disabled` only tells assistive technology; the press has to be
		// stopped here.
		onClick: isUnavailable ? undefined : () => onPress(),
	});

	return (
		<Component {...componentProps}>
			{STATE_ICONS.map(([iconState, icon]) => (
				<Icon
					key={iconState}
					icon={icon}
					// Not one of Icon's token sizes, so Icon adds no size class and
					// the recipe below sets the size.
					size="100%"
					className={styles.icon({
						size,
						visible: iconState === state,
						spinning:
							iconState === 'processing' &&
							state === 'processing' &&
							!isDisabled,
					})}
				/>
			))}
		</Component>
	);
};

DictationButton.displayName = 'DictationButton';
