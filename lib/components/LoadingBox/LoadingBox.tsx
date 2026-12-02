import * as React from 'react';
import { ComponentProps, FunctionComponent } from 'react';

import { Box } from '../Box';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './LoadingBox.css';

export interface LoadingBoxProps
	extends Omit<ComponentProps<typeof Box>, 'width'> {
	/** Lands on the box, or on the wrapper when `lines` is above 1. */
	className?: string;
	/**
	 * Gives the box a width between 40% and 60% of its row, picked afresh each
	 * time it renders.
	 * @default false
	 */
	randomWidth?: boolean;
	/**
	 * Blinks while the content loads. People who ask their system for less
	 * motion get a still placeholder whatever this is set to.
	 * @default true
	 */
	blinking?: boolean;
	/**
	 * Makes each placeholder one line of the surrounding text tall, so it sits
	 * in a `Text` or `Heading` the way the loaded text will and swapping it
	 * for that text moves nothing. Browsers without the `lh` unit use the
	 * body line height. A heading that holds only a placeholder is empty to a
	 * screen reader, so give that placeholder a `statusLabel`.
	 * @default false
	 */
	textLine?: boolean;
	/**
	 * Number of stacked placeholder lines. Above 1, the box becomes a wrapper
	 * holding one placeholder per line, spaced by the `2` space token, and the
	 * last line is two thirds as wide, the way a paragraph ends short. Three or
	 * four lines read as a paragraph; more read as a block. Box
	 * props such as margin and height apply to the wrapper; the background
	 * colour, border radius and blinking apply to each line.
	 * @default 1
	 */
	lines?: number;
	/**
	 * Visually hidden text naming the loading state for assistive technology.
	 * When given, the box becomes a labelled `status` region; a region that
	 * mounts with its text already in place is not reliably announced, so
	 * label one LoadingBox per loading region. When unset or empty, no role or
	 * text is added.
	 */
	statusLabel?: string;
}

export const LoadingBox: FunctionComponent<LoadingBoxProps> = ({
	className = '',
	randomWidth = false,
	blinking = true,
	backgroundColour = 'gray200',
	display = 'block',
	as = 'span',
	textLine = false,
	lines = 1,
	statusLabel,
	borderRadius,
	children,
	...boxStyles
}) => {
	const status = statusLabel ? (
		<VisuallyHidden as="span">{statusLabel}</VisuallyHidden>
	) : null;
	const statusProps = statusLabel ? { role: 'status' } : {};
	const style = {
		width: randomWidth ? getRandomIntWidth(60, 40) : undefined,
	};
	// A text line takes its radius as a clip of the bar: see textLineRadius.
	// A responsive radius has no single clip, so it stays a Box prop.
	const clipRadius =
		textLine && typeof borderRadius === 'string'
			? styles.textLineRadius[borderRadius]
			: undefined;
	const boxRadius = clipRadius ? undefined : borderRadius;

	if (lines > 1) {
		return (
			<Box
				as={as}
				display={display}
				width={randomWidth ? undefined : 'full'}
				{...statusProps}
				{...boxStyles}
				className={className}
				style={style}
				odComponent="loading-box"
			>
				{status}
				{Array.from({ length: lines }, (_, index) => (
					<Box
						key={index}
						as="span"
						display="block"
						backgroundColour={backgroundColour}
						borderRadius={boxRadius}
						marginTop={index > 0 && !textLine ? '2' : undefined}
						className={[
							styles.root,
							blinking && styles.blinking,
							textLine && styles.textLine,
							clipRadius,
							index === lines - 1 && styles.lastLine,
						]}
					/>
				))}
				{children}
			</Box>
		);
	}

	return (
		<Box
			as={as}
			display={display}
			width={randomWidth ? undefined : 'full'}
			backgroundColour={backgroundColour}
			borderRadius={boxRadius}
			{...statusProps}
			{...boxStyles}
			className={[
				styles.root,
				blinking && styles.blinking,
				className,
				textLine && styles.textLine,
				clipRadius,
			]}
			style={style}
			odComponent="loading-box"
		>
			{status}
			{children}
		</Box>
	);
};

LoadingBox.displayName = 'LoadingBox';

const getRandomIntWidth = (max: number, min: number) =>
	`${Math.random() * (max - min) + min}%`;
