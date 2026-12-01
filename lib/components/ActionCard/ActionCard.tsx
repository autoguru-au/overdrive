import { CaretRightIcon } from '@autoguru/icons';
import clsx, { type ClassValue } from 'clsx';
import React, {
	cloneElement,
	createElement,
	isValidElement,
	type ComponentType,
	type FunctionComponent,
	type MouseEventHandler,
	type ReactElement,
	type ReactNode,
} from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';

import * as styles from './ActionCard.css';

interface ActionCardCommonProps extends TestIdProp {
	/**
	 * The card's title. The accessible name of the link or button starts
	 * with it, so keep it short and make it say where the card leads or what
	 * it does.
	 */
	heading: ReactNode;
	/**
	 * Supporting copy under the heading. It follows the heading in the
	 * card's accessible name, so the name holds everything the card shows.
	 */
	description?: ReactNode;
	/**
	 * An icon or image shown before the copy, in a fixed square with a tinted
	 * tile behind it. An `<img>` is scaled to fill the square and cropped to
	 * fit, the tile holds its place until it loads or if it fails, and a
	 * disabled card mutes it;
	 * anything else is centred on the tile, and clipped if it is larger. An
	 * `Icon` at `medium` suits the tile. It is decorative and hidden from assistive
	 * technology: the copy names the card. Must not contain a link, button
	 * or other interactive element.
	 */
	media?: ReactNode;
	/**
	 * Content shown after the copy, such as a count or a short status. Leave
	 * it unset for the default chevron, which flips in right-to-left layouts;
	 * pass `null` for nothing. The chevron says the card leads somewhere, so
	 * a button card that acts in place reads better with an icon for its
	 * action here. Bare text is set in the description's size;
	 * give a `Text` inside it `size="3"` to match. It sits beside the copy
	 * while the copy keeps at least half the room, and moves beneath the
	 * copy, on the copy's leading edge, when there is not room for both, so
	 * it is shown in full at any width. Content that cannot wrap and is wider than the whole card ends
	 * in an ellipsis, so keep it short. Anything passed here ends the card's
	 * accessible name, in full. Must not contain a link, button or other
	 * interactive element.
	 */
	trailing?: ReactNode;
	/**
	 * Presents the card as unavailable. It cannot be focused or activated: a
	 * button card is natively disabled, and a link card drops its `href` and
	 * is announced as a disabled link. The state is mirrored in
	 * `data-disabled` for styling.
	 * @default false
	 */
	isDisabled?: boolean;
	/** Additional class names merged with the component's own styles. */
	className?: ClassValue;
}

/**
 * What a link card hands to the component it renders through. The component
 * must pass all of it on to the anchor it renders, not only the props it
 * reads: without the data attributes the card loses its test id and its
 * disabled styling.
 */
export interface ActionCardAnchorProps {
	/** Where the card navigates to. */
	href: string;
	/** The card's class names. */
	className?: string;
	/** The card's content. */
	children?: ReactNode;
	/** The card's data attributes, such as its test id. */
	[dataAttribute: `data-${string}`]: string | undefined;
}

export interface ActionCardLinkProps extends ActionCardCommonProps {
	/** Where the card navigates to. Passing it renders the card as a link. */
	href: string;
	/**
	 * Render the link through a router's link component rather than a plain
	 * anchor. It receives `ActionCardAnchorProps` and must render an anchor
	 * that carries all of them.
	 *
	 * Pass the component (`as={Link}`) when it reads its destination from
	 * `href`. When it reads it from another prop, pass an element that
	 * carries that prop (`as={<Link to="/vehicles" />}`); the element keeps
	 * its own props, and a class name string on it is merged with the card's.
	 * A function class name on the element is not supported: the card's class
	 * names replace it.
	 *
	 * A disabled card renders a plain anchor and sets `as` aside. Of an
	 * element's props it keeps only the class name, so a layout class on the
	 * element holds the card's box in every state.
	 */
	as?: ComponentType<ActionCardAnchorProps> | ReactElement;
	/** Not available on a link card: a card is a link or a button, never both. */
	onClick?: never;
}

export interface ActionCardButtonProps extends ActionCardCommonProps {
	/** Runs when the card is activated. Passing it renders the card as a button. */
	onClick: MouseEventHandler<HTMLButtonElement>;
	/** Not available on a button card: a card is a link or a button, never both. */
	href?: never;
	/** Not available on a button card: `as` swaps the anchor a link card renders. */
	as?: never;
}

export type ActionCardProps = ActionCardLinkProps | ActionCardButtonProps;

/** Whether a slot holds something React will render. */
const hasContent = (node: ReactNode) =>
	node !== undefined &&
	node !== null &&
	node !== '' &&
	typeof node !== 'boolean';

/**
 * The class names on an `as` element. A disabled card sets the element aside
 * but keeps these, so a layout class on it still holds the card's box.
 */
const classNameOf = (as: ActionCardLinkProps['as']) =>
	isValidElement<{ className?: ClassValue }>(as)
		? as.props.className
		: undefined;

/**
 * Renders the card through the caller's link. An element keeps its own props:
 * the card's are laid over them, and the class names of both are merged.
 */
const renderThrough = (
	as: NonNullable<ActionCardLinkProps['as']>,
	props: ActionCardAnchorProps,
	children: ReactNode,
) => {
	if (!isValidElement(as)) return createElement(as, props, children);

	const element = as as ReactElement<{ className?: string }>;

	return cloneElement(
		element,
		{
			...props,
			className: clsx(element.props.className, props.className),
		},
		children,
	);
};

/**
 * The colour of the description and trailing slot. Supporting copy is
 * secondary text; on a disabled card it inherits the card's disabled colour,
 * and with it the forced-colours `GrayText`.
 */
const supportingColorOf = (isDisabled: boolean) =>
	isDisabled ? 'unset' : 'secondary';

const defaultTrailing = <Icon icon={CaretRightIcon} size="medium" />;

/**
 * A card that is one link or one button: a heading, with optional supporting
 * copy, media before it and a chevron after it. Use it for a list of places to
 * go or things to do, where the whole row is the target.
 *
 * Pass `href` for navigation or `onClick` for an action, never both. The
 * card holds no other interactive content — for a card with several actions,
 * compose one from `Box` and separate links and buttons instead.
 *
 * The card's accessible name is its content: the heading, then the
 * description, then any custom trailing content. So the name holds every word
 * the card shows (WCAG 2.5.3, Label in Name), and someone using speech input
 * can activate the card by saying any of them.
 *
 * All copy arrives through props, so the component carries no text of its own.
 *
 * @example
 * <ActionCard
 *   heading="Vehicles"
 *   description="View and manage your fleet"
 *   media={<Icon icon={CarIcon} size="medium" />}
 *   href="/vehicles"
 * />
 *
 * @example
 * <ActionCard heading="Export report" onClick={exportReport} />
 */
export const ActionCard: FunctionComponent<ActionCardProps> = ({
	heading,
	description,
	media,
	trailing,
	href,
	as,
	onClick,
	isDisabled = false,
	className,
	testId,
}) => {
	const isLink = href !== undefined;
	const hasDescription = hasContent(description);
	const hasDefaultTrailing = trailing === undefined;
	const hasCustomTrailing = !hasDefaultTrailing && hasContent(trailing);
	const hasTrailing = hasDefaultTrailing || hasCustomTrailing;

	const supportingColor = supportingColorOf(isDisabled);

	const linkProps = isDisabled
		? // An anchor with no `href` cannot be focused or followed; the role
			// and state keep it announced as a link that is unavailable.
			{ role: 'link', 'aria-disabled': true }
		: { href };

	const { Component, componentProps } = useBox({
		as: isLink ? 'a' : 'button',
		className: [styles.root, className, isDisabled && classNameOf(as)],
		odComponent: 'action-card',
		testId,
		...dataAttrs({ disabled: isDisabled }),
		...(isLink
			? linkProps
			: { type: 'button', disabled: isDisabled, onClick }),
	});

	// No `aria-labelledby` and no `aria-describedby`: the name comes from
	// the content below, in reading order. The media and the default chevron
	// are hidden from it.
	const children = (
		<>
			{hasContent(media) ? (
				<span aria-hidden className={styles.media}>
					{media}
				</span>
			) : null}
			<span
				className={clsx(
					styles.body,
					hasCustomTrailing && styles.trailingWraps,
				)}
			>
				<span className={styles.content}>
					<Text
						color="unset"
						display="block"
						size="4"
						weight="semiBold"
					>
						{heading}
					</Text>
					{hasDescription ? (
						<Text color={supportingColor} display="block" size="3">
							{description}
						</Text>
					) : null}
				</span>
				{hasTrailing ? (
					<Text
						className={[
							styles.trailing,
							hasDefaultTrailing && styles.chevron,
						]}
						color={supportingColor}
						size="3"
					>
						{hasDefaultTrailing ? defaultTrailing : trailing}
					</Text>
				) : null}
			</span>
		</>
	);

	if (isLink && !isDisabled && as !== undefined) {
		return renderThrough(as, { ...componentProps, href }, children);
	}

	return <Component {...componentProps}>{children}</Component>;
};

ActionCard.displayName = 'ActionCard';
