import { MagnifyingGlassIcon, XIcon } from '@autoguru/icons';
import clsx from 'clsx';
import React from 'react';
import {
	mergeProps,
	useButton,
	useFocusRing,
	useSearchField,
	type AriaButtonProps,
	type AriaSearchFieldProps,
} from 'react-aria';
import { useSearchFieldState } from 'react-stately';

import { sprinkles } from '../../styles';
import type { TestIdProp } from '../../types';
import { mergeRefs } from '../../utils';
import { dataAttrs } from '../../utils/dataAttrs';
import { Icon } from '../Icon';

import {
	fieldWrapper,
	clearButtonVariants,
	endSlotStyle,
	inputStyle,
	inputWithEndSlotStyle,
	searchBarStyle,
	searchBarWithEndSlotStyle,
	searchIconWithEndSlotStyle,
} from './SearchBar.css';

const defaultEnglish = {
	label: 'Search',
	clear: 'clear search',
} as const;

type TextContent = keyof typeof defaultEnglish;

const FOCUSABLE =
	'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, iframe, audio[controls], video[controls], [tabindex], [contenteditable]:not([contenteditable="false"])';

export interface SearchBarProps extends AriaSearchFieldProps, TestIdProp {
	/**
	 * Called with the new text each time the content of the field changes
	 */
	onChange?: AriaSearchFieldProps['onChange'];
	/**
	 * Disables the input. Controls passed as `endSlot` are not disabled
	 */
	isDisabled?: AriaSearchFieldProps['isDisabled'];
	/**
	 * The most characters the field accepts
	 */
	maxLength?: AriaSearchFieldProps['maxLength'];
	/**
	 * The placeholder text is also used as the aria-label since the SearchBar does not have a label element
	 */
	placeholder: string;
	/**
	 * Language content override
	 */
	lang?: Partial<Record<TextContent, string>>;
	/**
	 * Controls for the end of the bar, after the input and its clear button:
	 * the place for a dictation button and a send button. The bar owns none
	 * of their copy, so give each control its own translated accessible name.
	 *
	 * Passing the prop reserves the slot: in a bar at least 480px wide it
	 * keeps room for two controls, so the input is the same width whether the
	 * slot holds two, one or none.
	 * Pass `null` while there is nothing to show yet (a control that depends
	 * on a browser capability, say) to hold that room; any other empty value,
	 * such as the `false` from `canDictate && <Button />`, holds it too.
	 * Leave the prop out, or pass `undefined`, for a bar with no slot.
	 * Content wider than the reserved room widens the slot.
	 *
	 * The slot takes its room from the input. A placeholder or a value longer
	 * than the input ends in an ellipsis until the input has focus. A bar
	 * narrower than 480px has no room to hold back: there the slot is only as
	 * wide as its controls, and the bar's type and search icon step down so
	 * the text beside them can be read. Pass small `Button`s to a bar that
	 * narrow and keep its placeholder short: on a 320px screen, two small
	 * buttons leave room for about twelve Latin letters or six Japanese
	 * characters.
	 *
	 * A press in a slot that holds controls stays with the slot: it does not
	 * move focus to the input, and a press on the room between or beside the
	 * controls leaves focus where it was. A slot with nothing in it is still
	 * part of the bar, and a press there focuses the input.
	 * `isDisabled` does not reach into the slot. Disable the controls you
	 * pass in yourself. A disabled bar with a slot takes an inactive fill, the
	 * disabled surface colour on its edge and the disabled content colour on
	 * its icon and text, so it stays legible.
	 */
	endSlot?: React.ReactNode;
	/**
	 * Optional forwarded ref for the input element (React 19)
	 */
	ref?: React.Ref<HTMLInputElement>;
}

const ReactAriaButton = (props: AriaButtonProps & { className: string }) => {
	const ref = React.useRef<HTMLButtonElement>(null);
	const { buttonProps } = useButton(props, ref);
	return (
		<button {...buttonProps} className={props.className} ref={ref}>
			{props.children}
		</button>
	);
};

/**
 * Oversized search bar implemented via the react-aria `useSearchField` hook
 * ([docs](https://react-spectrum.adobe.com/react-aria/useSearchField.html)). This search bar is used primarily in
 * combination with the `OptionGrid` in order to filter displayed options and can be reset once text is entered.
 *
 * This field does not have a visible label, so an placeholder text is used as `aria-label`.
 * It is recommended to use the `onChange` prop to handle the input content, uncontrolled.
 */
export const SearchBar = (componentProps: SearchBarProps) => {
	const { endSlot, label, placeholder, ref: refForwarded } = componentProps;
	const hasEndSlot = endSlot !== undefined;
	const textLabel =
		((label as string) ?? placeholder?.length)
			? placeholder
			: defaultEnglish.label;
	const props = {
		...componentProps,
		'aria-label': textLabel,
		placeholder: textLabel,
	};

	const state = useSearchFieldState(props);
	const refInput = React.useRef<HTMLInputElement>(null);
	const refWrapper = React.useRef<HTMLDivElement>(null);
	const refEndSlot = React.useRef<HTMLDivElement>(null);
	const { clearButtonProps, inputProps } = useSearchField(
		props,
		state,
		refInput,
	);
	const { focusProps, isFocused, isFocusVisible } = useFocusRing(props);

	const handleWrapperClick = (event: React.MouseEvent<HTMLDivElement>) => {
		const slot = refEndSlot.current;
		const target = event.target as Node;
		// A press in the end slot belongs to the controls there, and so does
		// one in an overlay a control opened elsewhere in the document, which
		// React still bubbles through here. A slot with nothing in it has no
		// controls, so a press on it is a press on the bar.
		if (
			slot?.hasChildNodes() &&
			(slot.contains(target) || !event.currentTarget.contains(target))
		) {
			return;
		}
		refInput.current?.focus();
	};

	// A press on the empty part of the end slot moves focus nowhere, so focus
	// stays on the input or on a control, wherever it was. The empty part is
	// anything in the slot that cannot take focus: the slot itself, a wrapper
	// the caller put round its controls, or a control while it is briefly
	// `pointer-events: none`, as a `Button` is after a click to block a
	// double click. A press in an overlay a control opened elsewhere in the
	// document, which React still bubbles through here, is left alone.
	const handleEndSlotMouseDown = (
		event: React.MouseEvent<HTMLDivElement>,
	) => {
		const slot = event.currentTarget;
		const target = event.target as Element;
		if (!slot.contains(target)) return;

		const focusable = target.closest(FOCUSABLE);
		if (!focusable || !slot.contains(focusable)) event.preventDefault();
	};

	const ClearButton = () => {
		const hasValue = state.value !== '';

		return (
			<ReactAriaButton
				className={clearButtonVariants({
					hasValue,
					isFocused,
				})}
				aria-label={componentProps.lang?.clear ?? defaultEnglish.clear}
				{...clearButtonProps}
			>
				<Icon icon={XIcon} size="100%" />
			</ReactAriaButton>
		);
	};

	return (
		// this is a pass-through for mouse/touch interaction, the interactive element is keyboard focusable
		<div
			className={clsx(
				searchBarStyle,
				hasEndSlot && searchBarWithEndSlotStyle,
			)}
			onClick={handleWrapperClick}
			ref={refWrapper}
			{...dataAttrs({
				disabled: props.isDisabled,
				focus: isFocused,
				'focus-visible': isFocusVisible,
				testid: props.testId,
			})}
		>
			<Icon
				className={clsx(
					sprinkles({ flexShrink: '0' }),
					hasEndSlot && searchIconWithEndSlotStyle,
				)}
				icon={MagnifyingGlassIcon}
				size="large"
			/>
			<div className={fieldWrapper}>
				<input
					{...mergeProps(inputProps, focusProps)}
					className={clsx(
						inputStyle,
						hasEndSlot && inputWithEndSlotStyle,
					)}
					ref={mergeRefs([refInput, refForwarded])}
				/>
				<ClearButton />
			</div>
			{hasEndSlot && (
				<div
					className={endSlotStyle}
					onMouseDown={handleEndSlotMouseDown}
					ref={refEndSlot}
				>
					{endSlot}
				</div>
			)}
		</div>
	);
};

SearchBar.displayName = 'SearchBar';
