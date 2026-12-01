import * as React from 'react';
import { ComponentProps, FunctionComponent } from 'react';

import { Box } from '../Box';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './LoadingBox.css';

export interface LoadingBoxProps
	extends Omit<ComponentProps<typeof Box>, 'width'> {
	className?: string;
	randomWidth?: boolean;
	blinking?: boolean;
	/**
	 * Makes each placeholder one line of the surrounding text tall, so it sits
	 * in a `Text` or `Heading` the way the loaded text will and swapping it
	 * for that text moves nothing. Browsers without the `lh` unit use the
	 * body line height.
	 * @default false
	 */
	textLine?: boolean;
	/**
	 * Number of stacked placeholder lines. Above 1, the box becomes a wrapper
	 * holding one placeholder per line, spaced by the `2` space token; Box
	 * props such as margin, width, height and border radius apply to the
	 * wrapper, and only the background colour and blinking to each line.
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
						marginTop={index > 0 && !textLine ? '2' : undefined}
						className={[
							styles.root,
							blinking && styles.blinking,
							textLine && styles.textLine,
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
			{...statusProps}
			{...boxStyles}
			className={[
				styles.root,
				blinking && styles.blinking,
				className,
				textLine && styles.textLine,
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
