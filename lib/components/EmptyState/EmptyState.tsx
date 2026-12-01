import type { IconType } from '@autoguru/icons';
import type { ClassValue } from 'clsx';
import React, {
	type FunctionComponent,
	isValidElement,
	type ReactNode,
} from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';

import * as styles from './EmptyState.css';

/** How much room the empty state takes: its type scale, icon, media box and spacing. */
export type EmptyStateSize = NonNullable<styles.StyledEmptyStateProps['size']>;

/** The heading element rendered, chosen to fit the page's outline. */
export type EmptyStateHeadingLevel = 'h2' | 'h3' | 'h4';

export interface EmptyStateProps extends TestIdProp {
	/**
	 * Says what is empty, in the consumer's own translated copy. Rendered as a
	 * real heading at `headingLevel`.
	 */
	heading: ReactNode;
	/**
	 * Says why it is empty or what to do next. Rendered as a paragraph, so
	 * keep it to text and inline content such as a link.
	 */
	description?: ReactNode;
	/**
	 * An icon shown above the heading, drawn in a soft tile sized to
	 * `size`. It is decorative and hidden from assistive technology: the
	 * heading says what the icon pictures. This is the usual way to lead an
	 * empty state; reach for `media` only when you have an illustration.
	 */
	icon?: IconType;
	/**
	 * An illustration shown above the heading in place of `icon`, in a fixed
	 * square that does not change with what it holds. An `<img>`, or an
	 * `<svg>` with a `viewBox`, passed directly is fitted to the square;
	 * anything else is centred at its own size and cropped to the square.
	 *
	 * It is decorative by default and hidden from assistive technology, so
	 * keep it free of links and controls. To expose it, pass an element that
	 * itself carries `aria-label`, `aria-labelledby` or a non-empty `alt`;
	 * a name set deeper in its tree is not seen.
	 */
	media?: ReactNode;
	/**
	 * The way out of the empty state: one or more `Button`s, the primary
	 * one first. They sit side by side while they fit, and stack at one
	 * shared width when they do not.
	 */
	actions?: ReactNode;
	/**
	 * The heading element. Pick the level that follows the heading above it
	 * on the page; it does not change how the heading looks.
	 * @default 'h2'
	 */
	headingLevel?: EmptyStateHeadingLevel;
	/**
	 * `standard` suits a page or a large panel; `compact` suits a card, a
	 * table body or a side panel.
	 * @default 'standard'
	 */
	size?: EmptyStateSize;
	/**
	 * Additional class names for the root. A Vanilla Extract class that sets
	 * `min-block-size` is how to reserve the block size of the content the
	 * empty state stands in for. Sprinkles classes sit in a lower cascade
	 * layer, so they cannot override what the component sets.
	 */
	className?: ClassValue;
}

const TEXT_STYLE = {
	standard: {
		heading: 'h4',
		weight: 'bold',
		description: 'p1',
		icon: 'large',
	},
	// A step lighter as well as smaller: a compact empty state sits under a
	// card or panel title, and must not read as a second one.
	compact: {
		heading: '4',
		weight: 'semiBold',
		description: 'p2',
		icon: 'medium',
	},
} as const satisfies Record<EmptyStateSize, unknown>;

/** A name is text with something in it: blank space names nothing. */
const isName = (value: unknown) =>
	typeof value === 'string' && value.trim() !== '';

/**
 * Whether the consumer gave the media an accessible name. Only the element
 * passed is inspected: a name set deeper in its tree is not seen, and the
 * media stays decorative.
 */
const isLabelled = (media: ReactNode) => {
	if (!isValidElement<Record<string, unknown>>(media)) return false;

	const {
		alt,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledBy,
	} = media.props;

	return [alt, ariaLabel, ariaLabelledBy].some((value) => isName(value));
};

/**
 * Stands in for content that is not there: a list with no items yet, a search
 * with no results, a panel waiting on its first upload. It says what is empty,
 * why, and what to do about it.
 *
 * Every word arrives through props, so the consumer translates it. The
 * component holds no state and renders the same markup on the server and the
 * client.
 *
 * To keep the page still when content gives way to an empty state, reserve the
 * content's block size: either pass a `className` that sets `min-block-size`,
 * or place the empty state in a flex or grid container that already has that
 * size and stretches its items, as both do by default. It fills the space and
 * centres itself inside it.
 */
export const EmptyState: FunctionComponent<EmptyStateProps> = ({
	heading,
	description,
	icon,
	media,
	actions,
	headingLevel = 'h2',
	size = 'standard',
	className,
	testId,
}) => {
	const { Component: Root, componentProps: rootProps } = useBox({
		as: 'div',
		className: [styles.root({ size }), className],
		odComponent: 'empty-state',
		testId,
	});

	const textStyle = TEXT_STYLE[size];

	return (
		<Root {...rootProps}>
			{media ? (
				<div
					aria-hidden={isLabelled(media) ? undefined : true}
					className={styles.media({ size })}
				>
					{media}
				</div>
			) : null}
			{icon && !media ? (
				<div aria-hidden className={styles.iconTile({ size })}>
					<Icon icon={icon} size={textStyle.icon} />
				</div>
			) : null}
			<div className={styles.body({ size })}>
				<Heading
					as={headingLevel}
					color="primary"
					size={textStyle.heading}
					weight={textStyle.weight}
					wrap="balance"
				>
					{heading}
				</Heading>
				{description ? (
					<Text
						as="p"
						color="secondary"
						size={textStyle.description}
						wrap="balance"
					>
						{description}
					</Text>
				) : null}
			</div>
			{actions ? (
				<div className={styles.actions({ size })}>{actions}</div>
			) : null}
		</Root>
	);
};

EmptyState.displayName = 'EmptyState';
