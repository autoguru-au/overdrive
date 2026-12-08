import type { Placement } from '@popperjs/core';
import { flip, offset, popperGenerator, preventOverflow } from '@popperjs/core';
import { defaultModifiers } from '@popperjs/core/lib/popper';
import * as React from 'react';
import {
	ComponentPropsWithoutRef,
	FunctionComponent,
	ReactNode,
	RefObject,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';

import { isBrowser, setRef } from '../../utils';
import { Box } from '../Box';
import { Portal } from '../Portal';

import * as styles from './Positioner.css';
import { EAlignment } from './alignment';

export { EAlignment } from './alignment';

const createPopper = popperGenerator({
	defaultModifiers: [
		...defaultModifiers,
		offset,
		{
			...preventOverflow,
			options: {
				tether: false,
				altAxis: true,
				padding: 8,
			},
		},
		flip,
	],
	defaultOptions: {
		placement: 'bottom',
	},
});

export interface PositionerProps
	extends Exclude<
		ComponentPropsWithoutRef<typeof Box>,
		'aria-hidden' | 'className'
	> {
	alignment?: EAlignment;
	isOpen?: boolean;
	triggerRef: RefObject<HTMLElement | null>;
	triggerOffset?: number;
	children?: ReactNode;
}

export const Positioner: FunctionComponent<PositionerProps> = ({
	alignment = EAlignment.BOTTOM_LEFT,
	isOpen = false,
	triggerRef,
	triggerOffset = 12,
	children,
	...boxProps
}) => {
	if (!isBrowser) return null;

	const placement = convertPlacement(alignment);

	const referenceRef = useRef<HTMLDivElement>(null);

	// Open in the first paint: simply there, with no fade. It fades in each
	// time it opens after that.
	const [openOnFirstPaint, setOpenOnFirstPaint] = useState(isOpen);
	if (openOnFirstPaint && !isOpen) setOpenOnFirstPaint(false);

	const popperInstanceRef = React.useRef<ReturnType<
		typeof createPopper
	> | null>(null);
	const resizeObserverRef = useRef<ResizeObserver | null>(null);

	// Whenever this component get's re-rendered, we want to proc an update to the popper instance.
	useEffect(() => {
		if (popperInstanceRef.current) {
			popperInstanceRef.current.update();
		}
	});

	const handleOpen = useCallback(() => {
		if (!referenceRef.current || !triggerRef.current || !isOpen) return;

		// Delete the old instance, because we are about to create it again.
		if (popperInstanceRef.current) popperInstanceRef.current.destroy();

		const popper = createPopper(triggerRef.current, referenceRef.current, {
			placement,
			modifiers: [
				{
					name: 'offset',
					options: {
						offset: [0, triggerOffset],
					},
				},
			],
		});

		setRef(popperInstanceRef, popper);

		// Popper places the element again only on a scroll or a window resize.
		// A trigger or floating element that changes size, such as a label
		// redrawn once its web font has loaded, would leave it off its
		// trigger, so place it again whenever either one does.
		resizeObserverRef.current?.disconnect();
		resizeObserverRef.current = null;
		if (typeof ResizeObserver === 'function') {
			const observer = new ResizeObserver(() => popper.update());
			// Popper measures the border box, so a change of padding counts.
			observer.observe(triggerRef.current, { box: 'border-box' });
			observer.observe(referenceRef.current, { box: 'border-box' });
			resizeObserverRef.current = observer;
		}
	}, [isOpen, placement, triggerOffset]);

	const handleClose = () => {
		resizeObserverRef.current?.disconnect();
		resizeObserverRef.current = null;
		if (!popperInstanceRef.current) return;

		popperInstanceRef.current.destroy();
		// GC the popper instance
		setRef(popperInstanceRef, null);
	};

	/*
	When one the handleOpen reference changes, we want to fire it off again,
	and when we un-mount to destroy the instance also.
	 */
	useEffect(() => {
		handleOpen();
	}, [handleOpen]);

	// Close when component un-mounts;
	useEffect(() => () => handleClose(), []);

	useEffect(() => {
		if (!isOpen) {
			handleClose();
		}
	}, [isOpen]);

	// Gets applied to the positioner div, that on mount will run this callback
	const handleRef = useCallback(
		(node) => {
			setRef(referenceRef, node);
			handleOpen();
		},
		[handleOpen],
	);
	/* eslint-enable react-hooks/rules-of-hooks */

	return (
		<Portal>
			<Box
				{...boxProps}
				ref={handleRef}
				position="fixed"
				className={[
					styles.root,
					isOpen && !openOnFirstPaint && styles.arriving,
				]}
				aria-hidden={!isOpen}
				odComponent="positioner"
			>
				{isOpen ? children : null}
			</Box>
		</Portal>
	);
};

const convertPlacement = (alignment: EAlignment): Placement => {
	switch (alignment) {
		case EAlignment.BOTTOM_LEFT: {
			return 'bottom-start';
		}
		case EAlignment.BOTTOM_RIGHT: {
			return 'bottom-end';
		}
		case EAlignment.TOP_LEFT: {
			return 'top-start';
		}
		case EAlignment.TOP_RIGHT: {
			return 'top-end';
		}
		default: {
			return alignment;
		}
	}
};
