import type { ClassValue as ClassName } from 'clsx';
import React, { type ComponentProps } from 'react';

import { sprinkles, type Sprinkles } from '../../styles/sprinkles.css';
import {
	textStyles,
	type TextTags,
	type TypographyFontProps,
	type TypographyProps,
} from '../../styles/typography';
import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';

type ElementAttributes = React.ComponentPropsWithoutRef<'p'> &
	Pick<ComponentProps<'label'>, 'htmlFor'>;

export type AdditionalStyleProps = Pick<
	Sprinkles,
	| 'display'
	| 'm'
	| 'mb'
	| 'ml'
	| 'mr'
	| 'mt'
	| 'mx'
	| 'my'
	| 'margin'
	| 'marginBottom'
	| 'marginLeft'
	| 'marginRight'
	| 'marginTop'
	| 'marginX'
	| 'marginY'
	| 'p'
	| 'pb'
	| 'pl'
	| 'pr'
	| 'pt'
	| 'px'
	| 'py'
	| 'padding'
	| 'paddingBottom'
	| 'paddingLeft'
	| 'paddingRight'
	| 'paddingTop'
	| 'paddingX'
	| 'paddingY'
>;

export interface TextProps
	extends Omit<
			ElementAttributes,
			| 'className'
			| 'is'
			| keyof TypographyProps
			| keyof TypographyFontProps
		>,
		AdditionalStyleProps,
		TypographyProps,
		TypographyFontProps,
		TestIdProp {
	as?: TextTags;
	className?: ClassName;
}

/**
 * The main Overdrive component for consistent typography.
 * Supports size, color, and weight variations, as well as style props for display, margin and padding.
 *
 * @example
 * <Text>
 *   This is some text
 * </Text>
 *
 * <Text as="p" my="2">
 *   This will render as a paragraph with vertical margins
 * </Text>
 *
 * <Text size="5" color="primary" strong>
 *   Important text
 * </Text>
 *
 * <Text family="mono" tabularNums>
 *   1FTFW1ET5DFC10312
 * </Text>
 */
export const Text = React.forwardRef<HTMLElement, TextProps>(
	(
		{
			as = 'span',
			children,
			className,
			testId,

			//text style props
			align,
			breakWord,
			color, // modern semantic colour tokens
			colour, // legacy colours
			family,
			noWrap,
			size,
			strong,
			tabularNums,
			transform,
			weight,
			wrap,

			//style props
			display,
			m,
			mb,
			ml,
			mr,
			mt,
			mx,
			my,
			margin,
			marginBottom,
			marginLeft,
			marginRight,
			marginTop,
			marginX,
			marginY,
			p,
			pb,
			pl,
			pr,
			pt,
			px,
			py,
			padding,
			paddingBottom,
			paddingLeft,
			paddingRight,
			paddingTop,
			paddingX,
			paddingY,

			...props
		},
		ref,
	) => {
		const { Component, componentProps } = useBox({
			...props,
			as,
			className: [
				textStyles({
					as,
					align,
					breakWord,
					color,
					colour,
					family,
					noWrap,
					size,
					strong,
					tabularNums,
					transform,
					weight,
					wrap,
				}),
				sprinkles({
					display,
					m,
					mb,
					ml,
					mr,
					mt,
					mx,
					my,
					margin,
					marginBottom,
					marginLeft,
					marginRight,
					marginTop,
					marginX,
					marginY,
					p,
					pb,
					pl,
					pr,
					pt,
					px,
					py,
					padding,
					paddingBottom,
					paddingLeft,
					paddingRight,
					paddingTop,
					paddingX,
					paddingY,
				}),
				className,
			],
			testId,
		});
		return (
			<Component {...componentProps} ref={ref}>
				{children}
			</Component>
		);
	},
);

Text.displayName = 'Text';
