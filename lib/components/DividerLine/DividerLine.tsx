import clsx from 'clsx';
import * as React from 'react';
import { Children, ComponentProps, FunctionComponent, ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { Box } from '../Box';
import { Text } from '../Text/Text';

import * as styles from './DividerLine.css';

export interface DividerLineProps extends TestIdProp {
	/** Draws a vertical rule for separating items that sit side by side */
	isVertical?: boolean;
	/** Additional class name for the root element */
	className?: string;
	/** Space on both sides of the divider: above and below, or left and right when vertical */
	space: ComponentProps<typeof Box>['marginY'];
	/**
	 * Colour of the rule, from the legacy palette. A bare divider defaults to
	 * `primary`. Beside a label the rules default to the theme's border colour
	 * instead, so they match the borders of the fields and cards around them.
	 * The label keeps its own colour, so pick a rule colour that shows on the
	 * surface.
	 */
	colour?: ComponentProps<typeof Box>['backgroundColour'];
	/** Thickness of the rule in pixels */
	size?: keyof (typeof styles.size)['horizontal'];
	/**
	 * Text shown in the middle of the divider, with a rule on either side. It is
	 * set as a `Badge` sets its label: small, medium weight and uppercase, with
	 * a little tracking. It takes the secondary text colour, which suits a light
	 * surface. A few words read best. Pass translated copy: long copy wraps
	 * between the rules of a horizontal divider, so keep it short on a
	 * vertical one.
	 *
	 * The label is plain text to assistive technology and the rules are hidden
	 * from it. Do not wrap a labelled divider in `role="separator"`, which
	 * hides the label as well.
	 *
	 * A divider is taller with a label than without, so set the label from the
	 * first render. Leave it unset or empty (`undefined`, `null`, `false`,
	 * `''`) for a bare rule; an element always counts as a label.
	 *
	 * As with any React children, pass a label that can be read on every
	 * render: an array, not a generator. A generator is read once per render,
	 * so a second render with the same one (React's StrictMode does this in
	 * development) finds it empty and draws the bare rule.
	 */
	label?: ReactNode;
}

/**
 * False for a label React draws nothing for: `undefined`, `null`, a boolean,
 * `''`, or an array of only those. An element counts as a label, whatever it
 * goes on to render. Takes the label already passed through
 * `Children.toArray`, so the check and the render read it only once.
 */
const hasLabel = (labelNodes: ReturnType<typeof Children.toArray>) =>
	labelNodes.some((child) => child !== '');

/**
 * A thin rule that separates content, horizontal by default. Give it a
 * `label` to sit text in the middle of the rule.
 *
 * @example
 * <DividerLine space="4" />
 *
 * @example
 * <DividerLine space="4" label={t('signIn.orWithPassword')} />
 */
export const DividerLine: FunctionComponent<DividerLineProps> = ({
	className = '',
	isVertical = false,
	space = '3',
	colour,
	size = 1,
	label,
	testId,
}) => {
	const sizeStyle = isVertical
		? styles.size.vertical[size]
		: styles.size.horizontal[size];
	const marginY = isVertical ? undefined : space;
	const marginX = isVertical ? space : undefined;
	const labelNodes = Children.toArray(label);

	if (!hasLabel(labelNodes)) {
		return (
			<Box
				backgroundColour={colour ?? 'primary'}
				className={clsx(className, sizeStyle)}
				marginY={marginY}
				marginX={marginX}
				odComponent="divider-line"
				testId={testId}
			/>
		);
	}

	const rule = (
		<Box
			aria-hidden
			backgroundColour={colour}
			className={clsx(
				styles.labelRule[isVertical ? 'vertical' : 'horizontal'],
				colour === undefined && styles.labelRuleColour,
				sizeStyle,
			)}
			flexGrow="1"
		/>
	);

	return (
		<Box
			alignItems="center"
			className={className}
			display="flex"
			flexDirection={isVertical ? 'column' : undefined}
			// the label's line box adds its own space above and below the text
			gap={isVertical ? '2' : '3'}
			marginY={marginY}
			marginX={marginX}
			odComponent="divider-line"
			testId={testId}
		>
			{rule}
			<Text
				align="center"
				className={clsx(styles.label, !isVertical && styles.labelWraps)}
				color="secondary"
				size="2"
				transform="uppercase"
				weight="medium"
			>
				{labelNodes}
			</Text>
			{rule}
		</Box>
	);
};

DividerLine.displayName = 'DividerLine';
