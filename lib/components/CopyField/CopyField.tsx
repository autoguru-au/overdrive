import type { ClassValue } from 'clsx';
import React, { useId, type FunctionComponent, type ReactNode } from 'react';

import { sprinkles } from '../../styles/sprinkles.css';
import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { CopyButton, type CopyButtonProps } from '../CopyButton/CopyButton';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';

import * as styles from './CopyField.css';
import type { StyledCopyFieldInputProps } from './CopyField.css';

const noop = () => {};

export interface CopyFieldProps extends TestIdProp {
	/**
	 * The text shown in the field and written to the clipboard. One line: the
	 * field is a single-line input.
	 */
	value: string;
	/** The visible label above the field, which also names the input. */
	label: ReactNode;
	/**
	 * The accessible name of the copy button, in the user's language. Say what
	 * is copied — the equivalent of "Copy API key" — so several fields on one
	 * page can be told apart.
	 */
	copyLabel: CopyButtonProps['label'];
	/**
	 * The confirmation, in the user's language — the equivalent of "Copied".
	 * Announced politely to assistive technology after a successful copy.
	 */
	copiedLabel: CopyButtonProps['copiedLabel'];
	/**
	 * Called when a press settles, with whether its write to the clipboard
	 * succeeded. The component shows no failure message of its own: on `false`
	 * raise a toast or an alert with your own translated message. A press
	 * overtaken by a later one reports nothing; the later press does.
	 */
	onCopy?: CopyButtonProps['onCopy'];
	/**
	 * Sets the value in the theme's monospace family — for keys, tokens, ids
	 * and anything else read character by character.
	 * @default false
	 */
	isMonospace?: StyledCopyFieldInputProps['isMonospace'];
	/**
	 * Hides the value behind the browser's password masking, for secrets that
	 * should be copied without being shown. The copy button still writes the
	 * real value, and is the only way to copy it: browsers do not copy from a
	 * masked input. There is no reveal control. This masks the value on screen
	 * only: it is still in the page, so do not render a secret the person
	 * looking at it must not have.
	 * @default false
	 */
	isMasked?: boolean;
	/** Additional class names merged after the component's own styles. */
	className?: ClassValue;
}

/**
 * A labelled, read-only value with a copy button — an API key, a share link, a
 * reference number.
 *
 * The value sits in a read-only `TextInput`, so it can be focused, selected
 * and copied from the keyboard as well as with the `CopyButton` beside it; a
 * value too long for the field is cut off rather than wrapped. The field is one
 * fixed height in every state, and nothing moves when the copy is confirmed.
 *
 * All copy is the caller's: there is no built-in text. A failed copy is reported
 * through `onCopy(false)` for the caller to surface.
 *
 * @example
 * <CopyField
 *   label={t('apiKey')}
 *   value={apiKey}
 *   copyLabel={t('copyApiKey')}
 *   copiedLabel={t('copied')}
 *   isMonospace
 * />
 */
export const CopyField: FunctionComponent<CopyFieldProps> = ({
	value,
	label,
	copyLabel,
	copiedLabel,
	onCopy,
	isMonospace = false,
	isMasked = false,
	className,
	testId,
}) => {
	const inputId = useId();

	const { Component: Root, componentProps: rootProps } = useBox({
		as: 'div',
		className,
		display: 'flex',
		flexDirection: 'column',
		gap: '1',
		odComponent: 'copy-field',
		testId,
	});

	return (
		<Root {...rootProps}>
			<Text
				as="label"
				breakWord
				color="primary"
				htmlFor={inputId}
				size="3"
				weight="medium"
			>
				{label}
			</Text>
			<div
				className={sprinkles({
					alignItems: 'center',
					display: 'flex',
					gap: '2',
				})}
			>
				<TextInput
					className={styles.field({ isMonospace })}
					id={inputId}
					// No name, so the value is never submitted with a form.
					name=""
					notch={false}
					placeholder=""
					readOnly
					spellCheck={false}
					type={isMasked ? 'password' : 'text'}
					value={value}
					// Keeps the input controlled, so it follows `value`. A
					// read-only input never changes on its own.
					onChange={noop}
				/>
				<CopyButton
					copiedLabel={copiedLabel}
					label={copyLabel}
					value={value}
					variant="icon"
					onCopy={onCopy}
				/>
			</div>
		</Root>
	);
};

CopyField.displayName = 'CopyField';
