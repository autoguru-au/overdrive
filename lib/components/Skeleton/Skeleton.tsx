import { assignInlineVars } from '@vanilla-extract/dynamic';
import React, { type FunctionComponent } from 'react';

import { overdriveTokens } from '../../themes/theme.css';
import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './Skeleton.css';
import type { StyledSkeletonProps } from './Skeleton.css';

export interface SkeletonProps extends TestIdProp {
	/**
	 * Corner treatment: `large` for media and cards, `small` for lines of
	 * text, `circle` for avatars.
	 * @default 'large'
	 */
	shape?: StyledSkeletonProps['shape'];
	/**
	 * Number of stacked placeholder lines. They share the skeleton's height
	 * equally, so two lines without a `height` stand for two lines of the
	 * surrounding text; put those in a block-level text element such as
	 * `<Text as="p">`. With a `height`, give two lines more room than the gap
	 * between them. A `circle` is always a single shape.
	 * @default 1
	 */
	lines?: StyledSkeletonProps['lines'];
	/**
	 * Width of the skeleton: a space token (`'0'` to `'12'`) or any CSS length
	 * (`'60%'`, `'12ch'`). Give it the width of the content it stands for.
	 * Defaults to the full width of its container, so pass a width where the
	 * container takes its size from its content. It is never wider than its
	 * container. A `circle` takes a token or a fixed length as its diameter.
	 */
	width?: string;
	/**
	 * Height of the whole skeleton: a space token (`'0'` to `'12'`) or any CSS
	 * length. Give it the height of the content it stands for; a percentage
	 * needs a container with a set height. Defaults to one line of the
	 * surrounding text per line. A `circle` takes it as its diameter when no
	 * `width` is given.
	 */
	height?: string;
	/**
	 * Text the loading status carries for assistive technology. Pass an empty
	 * string to make the skeleton decorative: when several skeletons stand
	 * for one loading region, label the region once and leave the rest
	 * unlabelled.
	 * @default 'Loading'
	 */
	label?: string;
	/** Additional class names merged after the component's own styles. */
	className?: string;
}

const spaceTokens: Record<string, string> = overdriveTokens.space;

/** A space token name resolves to its theme value; anything else is a CSS length. */
const toCssSize = (size: string | undefined) =>
	size !== undefined && Object.hasOwn(spaceTokens, size)
		? spaceTokens[size]
		: size;

/**
 * Skeleton is a placeholder that holds the space of content still loading, so
 * nothing moves when the content arrives. Size it to the content it stands
 * for. Without a size it is a line of text: it sits in a `Text` or a `Heading`
 * the way the loaded text will, and takes the height of that line. With a
 * `height` it is a block of exactly that size.
 *
 * A labelled skeleton is a busy `status` region holding its label as visually
 * hidden text. A page section built from several skeletons should carry one
 * label, with the rest passed `label=""`.
 */
export const Skeleton: FunctionComponent<SkeletonProps> = ({
	shape = 'large',
	lines = 1,
	width,
	height,
	label = 'Loading',
	className,
	testId,
}) => {
	const isCircle = shape === 'circle';
	const isDecorative = label === '';
	const lineCount = isCircle ? 1 : lines;
	const diameter = width ?? height;
	const isUnsized = (isCircle ? diameter : height) === undefined;

	const { Component, componentProps } = useBox({
		as: 'span',
		className: [
			styles.skeleton({
				shape,
				lines: lineCount,
				inline: isUnsized,
				inset: isUnsized && !isCircle,
			}),
			className,
		],
		odComponent: 'skeleton',
		testId,
		style: assignInlineVars({
			[styles.widthVar]: toCssSize(isCircle ? diameter : width),
			[styles.heightVar]: toCssSize(isCircle ? diameter : height),
		}),
		...(isDecorative
			? { 'aria-hidden': true }
			: { 'aria-busy': true, role: 'status' }),
	});

	return (
		<Component {...componentProps}>
			{isDecorative ? null : (
				<VisuallyHidden as="span">{label}</VisuallyHidden>
			)}
			<span className={styles.bone} />
			{lineCount === 2 ? <span className={styles.bone} /> : null}
		</Component>
	);
};

Skeleton.displayName = 'Skeleton';
