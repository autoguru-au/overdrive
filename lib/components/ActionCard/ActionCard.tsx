import { CaretRightIcon } from '@autoguru/icons';
import clsx, { type ClassValue } from 'clsx';
import React, {
	cloneElement,
	createElement,
	isValidElement,
	useId,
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
	 * The card's title. It is the accessible name of the link or button, so
	 * keep it short and make it say where the card leads or what it does.
	 */
	heading: ReactNode;
	/**
	 * Supporting copy under the heading. It is exposed to assistive
	 * technology as the card's description rather than as part of its name.
	 */
	description?: ReactNode;
	/**
	 * An icon or image shown before the copy, in a fixed square. An `<img>`
	 * is scaled to fill the square and cropped to fit; anything else is
	 * centred, and clipped if it is larger. It is decorative and hidden from
	 * assistive technology — the heading names the card. Must not contain a
	 * link, button or other interactive element.
	 */
	media?: ReactNode;
	/**
	 * Content shown after the copy, such as a count or a short status. Leave
	 * it unset for the default chevron, which flips in right-to-left layouts;
	 * pass `null` for nothing. Bare text is set in the description's size. It
	 * takes at most a quarter of the card's width and wraps past that; content
	 * that cannot wrap is clipped. Anything passed here is added to the card's
	 * description for assistive technology, so do not make it the only place
	 * something essential is said. Must not contain a link, button or other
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
 * reads: without the ARIA attributes the card loses its name and description,
 * and without the data attributes its test id and disabled styling.
 */
export interface ActionCardAnchorProps {
	/** Where the card navigates to. */
	href: string;
	/** The card's class names. */
	className?: string;
	/** The card's content. */
	children?: ReactNode;
	/** The id of the heading, which names the card. */
	'aria-labelledby': string;
	/** The ids of the description and trailing content, when there are any. */
	'aria-describedby'?: string;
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

/** An `aria-describedby` value from the ids that apply, or nothing at all. */
const idList = (...ids: Array<string | false>) =>
	ids.filter(Boolean).join(' ') || undefined;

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
 * All copy arrives through props, so the component carries no text of its own.
 *
 * @example
 * <ActionCard
 *   heading="Vehicles"
 *   description="View and manage your fleet"
 *   media={<Icon icon={CarIcon} size="large" />}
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
	const id = useId();
	const headingId = `${id}-heading`;
	const descriptionId = `${id}-description`;
	const trailingId = `${id}-trailing`;

	const isLink = href !== undefined;
	const hasDescription = hasContent(description);
	const hasDefaultTrailing = trailing === undefined;
	const hasTrailing = hasDefaultTrailing || hasContent(trailing);

	const supportingColor = supportingColorOf(isDisabled);

	// The default chevron is decorative, so only caller-supplied trailing
	// content joins the description.
	const describedBy = idList(
		hasDescription && descriptionId,
		hasTrailing && !hasDefaultTrailing && trailingId,
	);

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
		'aria-labelledby': headingId,
		// Left out, not set to nothing, when there is no description: laid
		// over an `as` element, an empty value would erase the element's own.
		...(describedBy && { 'aria-describedby': describedBy }),
		...dataAttrs({ disabled: isDisabled }),
		...(isLink
			? linkProps
			: { type: 'button', disabled: isDisabled, onClick }),
	});

	const children = (
		<>
			{hasContent(media) ? (
				<span aria-hidden className={styles.media}>
					{media}
				</span>
			) : null}
			<span className={styles.content}>
				<Text
					id={headingId}
					color="unset"
					display="block"
					size="p1"
					weight="semiBold"
				>
					{heading}
				</Text>
				{hasDescription ? (
					<Text
						id={descriptionId}
						color={supportingColor}
						display="block"
						size="p2"
					>
						{description}
					</Text>
				) : null}
			</span>
			{hasTrailing ? (
				<Text
					id={trailingId}
					className={[
						styles.trailing,
						hasDefaultTrailing && styles.chevron,
					]}
					color={supportingColor}
					size="p2"
				>
					{hasDefaultTrailing ? defaultTrailing : trailing}
				</Text>
			) : null}
		</>
	);

	if (isLink && !isDisabled && as !== undefined) {
		return renderThrough(
			as,
			{ ...componentProps, 'aria-labelledby': headingId, href },
			children,
		);
	}

	return <Component {...componentProps}>{children}</Component>;
};

ActionCard.displayName = 'ActionCard';
