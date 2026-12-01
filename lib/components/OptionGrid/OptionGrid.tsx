import { CheckIcon } from '@autoguru/icons';
import clsx from 'clsx';
import React, { type ReactElement, type ReactNode } from 'react';
import { useNumberFormatter } from 'react-aria';
import {
	ListBox,
	ListBoxItem,
	Text,
	type ListBoxProps,
} from 'react-aria-components';
import { type SelectionMode } from 'react-stately';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { Badge } from '../Badge/Badge';
import { Icon, type IconEl } from '../Icon';
import { LoadingBox } from '../LoadingBox/LoadingBox';

import {
	checkboxStyle,
	contentNoTagStyle,
	contentStyle,
	descriptionStyle,
	gridContainerStyle,
	gridItemContainerStyle,
	gridItemShrinkStyle,
	gridItemStyle,
	gridVariants,
	indicatorStyle,
	labelStyle,
	mediaStyle,
	radioButtonStyle,
	tagSlotStyle,
	type GridVariants,
} from './OptionGrid.css';

export interface OptionItem {
	/**
	 * Unique key of the option. It is the key reported in the selection
	 */
	name: string;
	/**
	 * Visible label of the option, also used to find it when typing ahead
	 */
	label: string;
	/**
	 * Optional value to carry with the option. The OptionGrid does not read it
	 */
	value?: string;
	/**
	 * Optional custom icon from `@autoguru/icons` to display in unselected state
	 */
	icon?: IconEl;
	/**
	 * Optional supporting copy shown under the label, read out as the option's description
	 */
	description?: string;
	/**
	 * Whether this option should be disabled
	 */
	disabled?: boolean;
	/**
	 * Optional short tag shown on its own line above the label: one or two words, such as a small or standard
	 * `Badge`. A string is rendered as a neutral `Badge`, and so is a number, formatted for the current locale.
	 * The tag is read out as part of the option's name, before the label, so pass translated copy.
	 *
	 * The tag sits in a slot of fixed height. Keep it short: a tag wider than its option is cut short (with an
	 * ellipsis when the tag element holds its text directly), and one taller than the slot, such as a large
	 * `Badge`, is clipped. The full text stays in the option's accessible name, but sighted users cannot reveal a
	 * cut tag, as an option cannot hold a tooltip. Where the copy of an option has less than 96px of width, a tag
	 * could show only a few letters, so it is not shown: it keeps its line and stays in the accessible name.
	 *
	 * While any item has a tag every option keeps room for one, so options are the same height with and without
	 * a tag, and no option moves or changes size when a tag comes, goes or changes. An option without a tag
	 * centres its copy in that room, so its label moves by half the slot when the option gains or loses its own
	 * tag. The room arrives with the first tag and goes with the last, so the options grow or shrink once when a
	 * grid gains its first tag or loses its last. Where tags load or clear after the first render, keep at least
	 * one tag on screen.
	 *
	 * A `Badge` keeps its colours in a disabled option, so give a disabled option a plain text tag: it takes the
	 * disabled colour with the rest of the copy.
	 *
	 * Must not be interactive: a listbox option cannot hold buttons, links or tooltips.
	 */
	tag?: ReactNode;
	/**
	 * Optional image, illustration or icon shown before the label in a fixed square box, so the option does not
	 * move while an image loads. An `img`, `picture`, `video` or `svg` fills the box, and a photo is cropped
	 * to it. The media is decorative: it is hidden from assistive technology and inert, so nothing in it can be
	 * focused or pressed, and the label must carry the meaning. A photo or video fades when its option is
	 * disabled. The box takes 48px from the copy, so in narrow options leave the media out.
	 */
	media?: ReactElement;
}

/** Stable, so the formatter, and with it the ListBox's item cache, is kept between renders. */
const NUMBER_FORMAT: Intl.NumberFormatOptions = {};

/**
 * Makes media inert: nothing in it can be focused or pressed. Set on the DOM
 * node, because React 18 drops a boolean `inert` prop and React 19 drops an
 * empty string, and the peer range allows both.
 */
const setInert = (element: HTMLElement | null) =>
	element?.setAttribute('inert', '');

/** Whether a tag renders anything: React draws nothing for these values. */
const hasTag = (tag: ReactNode) =>
	tag !== undefined && tag !== null && typeof tag !== 'boolean' && tag !== '';

export interface OptionGridProps<T>
	extends Omit<ListBoxProps<T>, 'items'>,
		TestIdProp {
	/**
	 * Mandatory descriptive label that indicates the purpose of the group of options, used for assistive technologies
	 */
	label: string;
	/**
	 * Pass in the content for the OptionGrid using the items array
	 */
	items: OptionItem[];
	/**
	 * Toggle the indicator appearance between checkbox and radio button, visual effect only
	 */
	indicator?: 'none' | 'checkbox' | 'radio';
	/**
	 * Toggle between single and multi selection mode
	 */
	selectionMode?: SelectionMode;
	/**
	 * Number of columns to display the options in
	 */
	columns?: GridVariants['columns'];
	/**
	 * Loading state
	 */
	isLoading?: boolean;
}

/**
 * The OptionGrid is primarily used in the booking flow to provide large selectable tiles to the user. It is not a form
 * control as it is built on the react-aria ListBox ([docs](https://react-spectrum.adobe.com/react-aria/ListBox.html)),
 * and implements a listbox behaviour without wrapping an input element. It supports controlled and uncontrolled usage.
 * Following ARIA guidelines, the arrow keys can be used to navigate withing the group of options.
 *
 * The ListBox implementation provides a Set of selected keys to the `onSelectionChange` handler. To preselect options
 * in uncontrolled usage, simply provide a default selection using the `defaultSelectedKeys` prop.
 * See more details on react-aria [ListBox props](https://react-spectrum.adobe.com/react-aria/ListBox.html#listbox-1).
 *
 * Accessibility note: The ARIA spec prohibits listbox items from including interactive content such as buttons,
 * tooltips, etc. For these cases a completely different implementation is required (e.g. react-aria [GridList](
 * https://react-spectrum.adobe.com/react-aria/GridList.html)). This also applies to the `tag` and `media` of an
 * option item.
 */
export const OptionGrid = ({
	className,
	columns,
	dependencies = [],
	indicator = 'checkbox',
	isLoading = false,
	items,
	label,
	layout = 'grid',
	selectionMode = 'multiple',
	testId,

	...props
}: OptionGridProps<OptionItem>) => {
	const numberFormatter = useNumberFormatter(NUMBER_FORMAT);

	if (isLoading) {
		return (
			<div className={gridContainerStyle}>
				<div className={gridVariants({ columns })}>
					{Array.from({ length: Number(columns) || 1 }, (_, idx) => (
						<div key={idx} className={gridItemContainerStyle}>
							<LoadingBox />
						</div>
					))}
				</div>
			</div>
		);
	}

	// Every option keeps room for a tag as soon as one option has a tag.
	// Optional chaining keeps an untyped caller that passes no items rendering an
	// empty grid, as it did before tags existed.
	const reserveTagSlot = items?.some(({ tag }) => hasTag(tag)) ?? false;

	// A string or a number becomes a neutral Badge, the number in the locale
	const renderTag = (tag: ReactNode) => {
		if (!hasTag(tag)) return null;
		if (typeof tag === 'string') return <Badge label={tag} />;
		if (typeof tag === 'number')
			return <Badge label={numberFormatter.format(tag)} />;

		return tag;
	};

	return (
		<div className={gridContainerStyle}>
			<ListBox
				aria-label={label}
				layout={layout}
				selectionMode={selectionMode}
				className={clsx([gridVariants({ columns }), className])}
				// The ListBox caches each rendered item, so name what the
				// items read from outside themselves
				dependencies={[
					numberFormatter,
					reserveTagSlot,
					...dependencies,
				]}
				items={items}
				{...dataAttrs({ testid: testId })}
				{...props}
			>
				{({ description, disabled, icon, label, media, name, tag }) => (
					<ListBoxItem
						className={clsx(
							gridItemStyle,
							(reserveTagSlot || media) && gridItemShrinkStyle,
						)}
						id={name}
						isDisabled={disabled}
						textValue={label}
						{...dataAttrs({ disabled })}
					>
						{({ isFocusVisible, isHovered, isSelected }) => {
							const hasIndicator = indicator !== 'none';
							const hasNoInteraction =
								!isFocusVisible && !isHovered && !isSelected;
							const IndicatorIcon = () => {
								if (icon && hasNoInteraction)
									return <Icon icon={icon} size="100%" />;

								const styledIndicator =
									indicator === 'radio'
										? radioButtonStyle
										: checkboxStyle;

								return (
									<div
										className={styledIndicator}
										{...dataAttrs({
											disabled,
											'focus-visible': isFocusVisible,
											hover: isHovered,
											selected: isSelected,
										})}
									>
										{indicator === 'checkbox' && (
											<Icon icon={CheckIcon} />
										)}
									</div>
								);
							};

							return (
								<>
									{hasIndicator && (
										<div className={indicatorStyle}>
											<IndicatorIcon />
										</div>
									)}
									{media && (
										<div
											className={mediaStyle}
											aria-hidden
											ref={setInert}
										>
											{media}
										</div>
									)}
									<div
										className={
											clsx(
												(reserveTagSlot || media) &&
													contentStyle,
												reserveTagSlot &&
													!hasTag(tag) &&
													contentNoTagStyle,
											) || undefined
										}
									>
										<Text
											slot="label"
											elementType="div"
											className={labelStyle}
										>
											{hasTag(tag) && (
												<div className={tagSlotStyle}>
													{renderTag(tag)}
												</div>
											)}
											{label}
										</Text>
										{description && (
											<Text
												slot="description"
												elementType="div"
												className={descriptionStyle}
											>
												{description}
											</Text>
										)}
									</div>
								</>
							);
						}}
					</ListBoxItem>
				)}
			</ListBox>
		</div>
	);
};

OptionGrid.displayName = 'OptionGrid';
