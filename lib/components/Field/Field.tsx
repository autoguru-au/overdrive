import clsx, { type ClassValue } from 'clsx';
import React, { type FunctionComponent, type ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { stack } from '../Flex/flex';
import { Text } from '../Text/Text';

import * as styles from './Field.css';

export interface FieldProps extends TestIdProp {
	/**
	 * The visible label, rendered as a native `<label>` above the control.
	 * Pass translated copy; the component holds no text of its own.
	 */
	label: ReactNode;
	/**
	 * The `id` of the control this field labels. Clicking the label focuses
	 * that control, and the label becomes its accessible name.
	 */
	htmlFor: string;
	/**
	 * Persistent helper text shown between the label and the control. It is
	 * rendered with the id `${htmlFor}-description`; pass that id to the
	 * control's `aria-describedby` so assistive technology reads it with the
	 * control. Keep it to inline content.
	 *
	 * An empty string holds the line open while copy loads, so the control
	 * does not move when the copy arrives. `undefined`, `null` and booleans
	 * render no description line.
	 *
	 * Text that comes and goes (validation, errors) belongs on the control's
	 * own `hintText` with `reserveHintSpace`, which holds its line open.
	 */
	description?: ReactNode;
	/**
	 * Translated "required" or "optional" text shown after the label. It sits
	 * inside the `<label>`, so it is read as part of the control's accessible
	 * name. If the control also has `required`, a screen reader announces the
	 * state twice. To avoid that, pass a purely visual marker wrapped in
	 * `aria-hidden` and let `required` carry the state.
	 */
	requiredIndicator?: ReactNode;
	/**
	 * The control being labelled, for example a `TextInput`, `SelectInput`,
	 * `TextAreaInput` or `NumberInput` with `notch={false}` and an `id`
	 * matching `htmlFor`.
	 */
	children: ReactNode;
	/** Additional class names merged after the component's own styles. */
	className?: ClassValue;
}

/** Ends the label's text, so no line breaks between it and the indicator. */
const WORD_JOINER = '\u2060';

/**
 * Puts a label, and optionally a description, above a form control.
 *
 * `Field` owns only those two lines. The control stays the single source of
 * validation layout: hint and error text remain on the input through
 * `hintText` and `reserveHintSpace`.
 *
 * @example
 * <Field
 *   label={t('email.label')}
 *   htmlFor="email"
 *   description={t('email.description')}
 *   requiredIndicator={t('form.optional')}
 * >
 *   <TextInput
 *     id="email"
 *     name="email"
 *     placeholder=""
 *     notch={false}
 *     aria-describedby="email-description"
 *     reserveHintSpace
 *   />
 * </Field>
 */
export const Field: FunctionComponent<FieldProps> = ({
	label,
	htmlFor,
	description,
	requiredIndicator,
	children,
	className,
	testId,
}) => {
	const { Component: Root, componentProps: rootProps } = useBox({
		// a tight gap, so the label reads as belonging to its control rather
		// than to the field above it
		className: [stack({ gap: 'none' }), styles.root, className],
		odComponent: 'field',
		testId,
	});

	const hasDescription = !(
		description == null || typeof description === 'boolean'
	);

	return (
		<Root {...rootProps}>
			<Text
				as="label"
				htmlFor={htmlFor}
				size={styles.LABEL_TEXT_SIZE}
				weight="semiBold"
				color="primary"
				className={clsx(
					styles.label,
					requiredIndicator && styles.labelWithIndicator,
					!hasDescription && styles.aboveControl,
				)}
			>
				{/*
				 * With an indicator, the label does not wrap but the caller's
				 * text inside it does. A word joiner, hidden from assistive
				 * technology, ends that text, so Chromium cannot break the line
				 * after the space that follows. The indicator moves to a new
				 * line with the label's last word and is never left alone. The
				 * real space keeps the indicator a separate word in the
				 * control's accessible name.
				 */}
				{requiredIndicator ? (
					<>
						<span className={styles.labelText}>{label}</span>
						<span aria-hidden="true">{WORD_JOINER}</span>{' '}
						<Text
							size={styles.LABEL_TEXT_SIZE}
							weight="normal"
							color="secondary"
						>
							{requiredIndicator}
						</Text>
					</>
				) : (
					label
				)}
			</Text>
			{hasDescription ? (
				// a span, not a paragraph: block content passed by a caller
				// would otherwise be re-parented by the HTML parser and break
				// hydration
				<Text
					id={`${htmlFor}-description`}
					size={styles.DESCRIPTION_TEXT_SIZE}
					color="secondary"
					wrap="pretty"
					className={clsx(styles.description, styles.aboveControl)}
				>
					{description}
				</Text>
			) : null}
			{children}
		</Root>
	);
};

Field.displayName = 'Field';
