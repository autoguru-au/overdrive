import type { IconType } from '@autoguru/icons';
import React, {
	type ElementType,
	type HTMLAttributes,
	type MouseEvent,
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';

import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';
import { EAlignment } from '../Positioner/alignment';
import { Text } from '../Text/Text';
import { useTooltip } from '../Tooltip/useTooltip/useTooltip';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './SideNav.css';
import {
	useSideNavNested,
	useSideNavShown,
	useSideNavType,
} from './SideNavContext';

type RowElementProps = Omit<
	HTMLAttributes<HTMLElement>,
	'children' | 'className'
> & {
	href?: string;
	type?: 'button';
};

/** How long a hover outlives the pointer leaving the row or its tooltip. */
const POINTER_GRACE_MS = 500;

/**
 * The row the pointer has left and whose hover is waiting out its pause, if
 * any. Rows sit close together, so the next row the pointer enters ends that
 * hover at once rather than letting tooltips trail behind the pointer. A
 * tooltip held by focus stays. Touched only from event handlers and effects.
 */
let lingering: { owner: object; close: () => void } | undefined;

/**
 * The first two characters of a label, each whole: a letter, an ideograph or
 * an emoji. Two tell more rows apart than one does.
 */
const monogramOf = (label: string) =>
	Array.from(label.trim()).slice(0, 2).join('');

export interface SideNavRowProps {
	/** The element the row renders as */
	as: 'a' | 'button';
	/** Text for the row, also its accessible name */
	label: string;
	/** Leading icon */
	icon?: IconType;
	/** Content pinned to the end of the row: a section's caret */
	trailing?: ReactNode;
	/** Draws the row in its disabled state */
	disabled?: boolean;
	/** Draws the row as the current page */
	selected?: boolean;
	/** Attributes and handlers for the row element */
	rowProps?: RowElementProps;
}

/**
 * The row shared by `SideNavItem` and the `SideNavSection` header. Internal
 * to SideNav: it draws the icon and label for the current layout, and shows
 * the label in a tooltip whenever the row itself cannot show it in full.
 */
export const SideNavRow = ({
	as,
	label,
	icon,
	trailing,
	disabled = false,
	selected,
	rowProps,
}: SideNavRowProps) => {
	// The icon-only rail never draws a label, cut short or otherwise: a row
	// with no icon shows the start of its label in the icon's place.
	const isLabelHidden = useSideNavType() === 'iconOnly';
	const isIconOnly = isLabelHidden;
	const isShown = useSideNavShown();
	const isNested = useSideNavNested();

	const labelRef = useRef<HTMLElement>(null);
	const isHovered = useRef(false);
	const isFocused = useRef(false);
	const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
	const [isTooltipOpen, setIsTooltipOpen] = useState(false);

	const { PositionedTooltip, triggerRef } = useTooltip({
		isOpen: isTooltipOpen,
	});

	// Ends the pause after a pointer leave. `closeTimer` doubles as this
	// row's identity in `lingering`.
	const stopTimer = useCallback(() => {
		clearTimeout(closeTimer.current);
		if (lingering?.owner === closeTimer) lingering = undefined;
	}, []);

	// The tooltip only repeats the label, so it shows while the row is hovered
	// or focused and its label is hidden (icon-only) or cut short. Measured on
	// demand, never while rendering.
	const syncTooltip = useCallback(() => {
		const labelEl = labelRef.current;
		const isTruncated =
			labelEl !== null && labelEl.scrollWidth > labelEl.clientWidth;
		setIsTooltipOpen(
			(isHovered.current || isFocused.current) &&
				(isLabelHidden || isTruncated),
		);
	}, [isLabelHidden]);

	// Escape and activating the row both put the tooltip away until the
	// pointer or focus next arrives.
	const dismissTooltip = useCallback(() => {
		stopTimer();
		isHovered.current = false;
		isFocused.current = false;
		setIsTooltipOpen(false);
	}, [stopTimer]);

	const endHover = useCallback(() => {
		stopTimer();
		isHovered.current = false;
		syncTooltip();
	}, [stopTimer, syncTooltip]);

	const handleMouseEnter = useCallback(() => {
		stopTimer();
		lingering?.close();
		isHovered.current = true;
		syncTooltip();
	}, [stopTimer, syncTooltip]);

	// Leaving with the pointer ends the hover after a pause, long enough to
	// carry the pointer across the gap onto the tooltip, which then stays.
	const handleMouseLeave = useCallback(() => {
		stopTimer();
		closeTimer.current = setTimeout(endHover, POINTER_GRACE_MS);
		lingering = { owner: closeTimer, close: endHover };
	}, [endHover, stopTimer]);

	const handleFocus = useCallback(() => {
		isFocused.current = true;
		syncTooltip();
	}, [syncTooltip]);

	const handleBlur = useCallback(() => {
		isFocused.current = false;
		syncTooltip();
	}, [syncTooltip]);

	const onRowClick = rowProps?.onClick;
	const handleClick = useCallback(
		(event: MouseEvent<HTMLElement>) => {
			dismissTooltip();
			onRowClick?.(event);
		},
		[dismissTooltip, onRowClick],
	);

	// A switch of layout changes whether the label needs a tooltip at all.
	useEffect(syncTooltip, [isIconOnly, syncTooltip]);

	// A section that closes hides its rows without unmounting them, and a
	// hidden row gets no pointer leave to end its hover.
	useEffect(() => {
		if (!isShown) dismissTooltip();
	}, [dismissTooltip, isShown]);

	useEffect(() => stopTimer, [stopTimer]);

	// Escape dismisses the tooltip wherever focus is, so one opened by the
	// pointer can be dismissed without moving the pointer.
	useEffect(() => {
		if (!isTooltipOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') dismissTooltip();
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, [dismissTooltip, isTooltipOpen]);

	const Row = as as ElementType;
	const labelColor = disabled ? 'tertiary' : 'primary';

	return (
		<>
			{/* `aria-describedby` is left off on purpose: the tooltip repeats
			    the accessible name, so describing with it would read it twice. */}
			<Row
				{...rowProps}
				ref={triggerRef}
				className={styles.row({
					disabled,
					hanging: isNested && !isIconOnly,
					selected,
				})}
				onBlur={handleBlur}
				onClick={handleClick}
				onFocus={handleFocus}
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			>
				{icon ? (
					// Decorative: the label alone names the row, whatever the
					// icon element carries.
					<span aria-hidden className={styles.iconBox}>
						<Icon icon={icon} size="100%" className={styles.icon} />
					</span>
				) : null}
				{isLabelHidden && !icon ? (
					<span aria-hidden className={styles.iconBox}>
						<Text
							as="span"
							size="2"
							weight="semiBold"
							color={labelColor}
							className={styles.monogram}
						>
							{monogramOf(label)}
						</Text>
					</span>
				) : null}
				{isLabelHidden ? (
					<VisuallyHidden as="span">{label}</VisuallyHidden>
				) : (
					<Text
						as="span"
						ref={labelRef}
						size={isNested ? 'p2' : 'p1'}
						weight={selected ? 'semiBold' : 'normal'}
						color={labelColor}
						className={styles.label({ leading: Boolean(icon) })}
					>
						{label}
					</Text>
				)}
				{trailing}
			</Row>
			{isTooltipOpen ? (
				<PositionedTooltip
					// Beside the row, over the page, so it never covers the
					// rows above and below. A label is only cut where the
					// rail is a column, which has the page beside it.
					alignment={EAlignment.RIGHT}
					content={
						// The standard tooltip surface, drawn here so that it can
						// take the pointer: a label shown on hover has to stay
						// while the pointer rests on it.
						<Box
							className={styles.tooltip}
							backgroundColor="reverse"
							borderRadius="1"
							boxShadow="4"
							paddingX="3"
							paddingY="2"
							onMouseEnter={handleMouseEnter}
							onMouseLeave={handleMouseLeave}
						>
							<Text size="2" color="reverse">
								{label}
							</Text>
						</Box>
					}
				/>
			) : null}
		</>
	);
};

SideNavRow.displayName = 'SideNavRow';
