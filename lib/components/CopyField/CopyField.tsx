import type { ClassValue } from 'clsx';
import React, { useId, type FunctionComponent, type ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { CopyButton, type CopyButtonProps } from '../CopyButton/CopyButton';
import { Field } from '../Field/Field';
import { TextInput } from '../TextInput/TextInput';

import * as styles from './CopyField.css';
import type { StyledCopyFieldInputProps } from './CopyField.css';

const noop = () => {};

/**
 * What a masked field holds in place of its value: a fixed run of characters,
 * drawn by the browser as that many dots. The value itself is never put in the
 * input, so neither it nor its length is on show.
 */
const MASK = '•'.repeat(12);

export interface CopyFieldProps extends TestIdProp {
	/**
	 * The text shown in the field and written to the clipboard. One line: the
	 * field is a single-line input.
	 */
	value: string;
	/**
	 * The visible label above the field, which also names the input. It is
	 * drawn by `Field`, as the label of any other form control is.
	 */
	label: ReactNode;
	/**
	 * Helper text between the label and the field — where the value is used,
	 * or how long it lasts. It is drawn by `Field` and read with the input.
	 */
	description?: ReactNode;
	/**
	 * The name of the copy button, in the user's language: its accessible
	 * name, and the text of its tooltip. Say what is copied — the equivalent
	 * of "Copy API key" — so several fields on one page can be told apart.
	 */
	copyLabel: CopyButtonProps['label'];
	/**
	 * The confirmation, in the user's language — the equivalent of "Copied".
	 * Shown in the button's tooltip and announced politely to assistive
	 * technology after a successful copy.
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
	 * and anything else read character by character. A masked field shows no
	 * value, so it has no effect there.
	 * @default false
	 */
	isMonospace?: StyledCopyFieldInputProps['isMonospace'];
	/**
	 * Shows a fixed row of dots in place of the value, for secrets that should
	 * be copied without being shown. Neither the value nor its length is on
	 * show. The copy button still writes the real value, and is the only way
	 * to copy it. There is no reveal control. This masks the value on screen
	 * only: it is still in the page's memory, so do not render a secret the
	 * person looking at it must not have.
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
 * The label is a `Field` label, and the value sits in a read-only
 * `TextInput`, so it can be focused, selected and copied from the keyboard as
 * well as with the `CopyButton` beside it. The input is tinted, which sets it
 * apart from a field that can be typed in. The button is exactly as tall as
 * the input and carries its own border, so the two read as one control. A
 * value too long for the field ends in an ellipsis rather than wrapping. The
 * field is one fixed height in every state, and nothing moves when the copy is
 * confirmed.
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
	description,
	copyLabel,
	copiedLabel,
	onCopy,
	isMonospace = false,
	isMasked = false,
	className,
	testId,
}) => {
	const inputId = useId();
	// As `Field` decides whether to draw the description line.
	const hasDescription =
		description != null && typeof description !== 'boolean';

	const { Component: Root, componentProps: rootProps } = useBox({
		as: 'div',
		className,
		odComponent: 'copy-field',
		testId,
	});

	return (
		<Root {...rootProps}>
			<Field description={description} htmlFor={inputId} label={label}>
				<div className={styles.control}>
					<TextInput
						aria-describedby={
							hasDescription
								? `${inputId}-description`
								: undefined
						}
						className={styles.field({
							isMonospace: isMonospace && !isMasked,
						})}
						// The value sets its own direction: a web address or a
						// key reads left to right on a right-to-left page, and
						// keeps its start in view.
						dir="auto"
						id={inputId}
						// No name, so the value is never submitted with a form.
						name=""
						notch={false}
						placeholder=""
						readOnly
						spellCheck={false}
						type={isMasked ? 'password' : 'text'}
						value={isMasked ? MASK : value}
						// Keeps the input controlled, so it follows `value`. A
						// read-only input never changes on its own.
						onChange={noop}
					/>
					<CopyButton
						copiedLabel={copiedLabel}
						label={copyLabel}
						minimal={false}
						value={value}
						variant="icon"
						onCopy={onCopy}
					/>
				</div>
			</Field>
		</Root>
	);
};

CopyField.displayName = 'CopyField';
