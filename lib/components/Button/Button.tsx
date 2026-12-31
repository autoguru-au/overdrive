import React, {
	cloneElement,
	createElement,
	forwardRef,
	isValidElement,
	useCallback,
	useEffect,
	useMemo,
	useState,
	type AriaAttributes,
	type ComponentProps,
	type ElementType,
	type MouseEventHandler,
	type PropsWithChildren,
	type Ref,
	type ReactElement,
} from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { Icon, type IconProps } from '../Icon/Icon';
import { ProgressSpinner } from '../ProgressSpinner/ProgressSpinner';

import * as styles from './Button.css';
import type { StyledButtonProps } from './Button.css';

type ButtonPrimitive = ComponentProps<'button'>;

type ComponentPropsWithRef<T = Element> = React.HTMLAttributes<T> & {
	ref: Ref<T>;
};

const DOUBLE_CLICK_DETECTION_PERIOD = 700;
const LOCALE_TEXT_DEFAULT = {
	loading: 'loading',
} as const;

type LocaleText = Partial<Record<keyof typeof LOCALE_TEXT_DEFAULT, string>>;

export interface ButtonProps
	extends Pick<
			ButtonPrimitive,
			| 'children'
			| 'id'
			| 'onBlur'
			| 'onClick'
			| 'onFocus'
			| 'onKeyDown'
			| 'onMouseEnter'
			| 'onMouseLeave'
			| 'type'
			| 'className'
		>,
		Pick<
			AriaAttributes,
			| 'aria-label'
			| 'aria-controls'
			| 'aria-describedby'
			| 'aria-expanded'
			| 'aria-haspopup'
		>,
		StyledButtonProps,
		TestIdProp {
	/**
	 * Disabling the button will prevent it from receiving keyboard focus or click events
	 */
	disabled?: boolean;
	as?: ElementType | ReactElement;
	isLoading?: boolean;
	isFullWidth?: boolean;
	/**
	 * Pill shaped button appearance
	 */
	rounded?: boolean;
	withDoubleClicks?: boolean;
	/**
	 * Language content overrides
	 */
	localeText?: LocaleText;
	/**
	 * Makes the button a toggle button and sets its pressed state. Opt-in: when
	 * unset, no `aria-pressed` attribute is rendered. Use it only on a
	 * `button` element, not with `as="a"`. Keep the accessible name the same
	 * in both states; only the pressed state should change. Set
	 * `withDoubleClicks` on a toggle, or a quick second press is swallowed by
	 * the double-click guard.
	 */
	'aria-pressed'?: AriaAttributes['aria-pressed'];
	/**
	 * Says that the button is working while it keeps its label and can still
	 * be reached, as a "Load more" does. When unset, no `aria-busy` attribute
	 * is rendered. `isLoading` does not set it: that disables the button and
	 * puts a spinner in place of the label.
	 */
	'aria-busy'?: AriaAttributes['aria-busy'];
}

const Spinner = ({
	isInverse,
	followsLabel,
	children,
}: PropsWithChildren<{ isInverse: boolean; followsLabel: boolean }>) => (
	<>
		<div className={styles.spinnerWrapper}>
			<ProgressSpinner
				className={followsLabel ? styles.labelSpinner : undefined}
				colour={isInverse ? 'secondary' : 'light'}
			/>
		</div>
		<div className={styles.hiddenContent}>{children}</div>
	</>
);

/**
 * The 2026 design draws three classes, and not every fill suits each of them:
 * primary and critical are solid or outlined, secondary is outlined or ghost.
 * Anything else keeps the established appearance.
 */
const appearanceFits = (
	variant: ButtonProps['variant'],
	appearance: ButtonProps['appearance'],
): boolean => {
	if (!appearance) return false;
	if (variant === 'primary' || variant === 'danger')
		return appearance !== 'ghost';
	if (variant === 'secondary') return appearance !== 'solid';
	return false;
};

export const calcIconSize = (size: ButtonProps['size']) =>
	size === 'small' ? size : 'medium';

/**
 * The Button supports a variety of appearances and is one of the main interactive Overdrive
 * components. `variant`, `size` and `rounded` provide the main choices.
 *
 * `appearance` opts a `primary`, `secondary` or `danger` button into the 2026
 * design. Without it the button renders as it always has.
 *
 * By default the button will have a disabled timeout to avoid multiple rapid clicks.
 * To prevent this feature, use the `withDoubleClicks` prop.
 *
 * It is recommended to use the `onPress` and related event handler provided by react-aria.
 * For more information see the
 * [usePress](https://react-spectrum.adobe.com/react-aria/usePress.html) documentation.
 *
 * Use the `isLoading` prop where there is on-page data handling.
 *
 * _NOTE:_ Button `as` prop cannot be provided an HTML tag. `<button>` components are
 * interactive and accessible for use with event handlers and disabled or loading states.
 *
 * Please _DO NOT_ use a `<div>` tag as a button, choose an interactive HTML element.
 *
 * @example
 * <Button
 *   variant="primary"
 *   size="medium"
 *   onPress={() => console.info('button clicked')}
 * >
 *   Click Me
 * </Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			appearance,
			as = 'button',
			children,
			className,
			id,
			type = 'button',

			disabled = false,
			isLoading = false,
			isFullWidth = false,
			localeText,
			minimal = false,
			outlined = false,
			rounded = false,
			size = 'medium',
			testId,
			variant = 'secondary',
			withDoubleClicks = false,

			onBlur,
			onClick: incomingOnClick,
			onFocus,
			onKeyDown,
			onMouseEnter,
			onMouseLeave,

			'aria-label': ariaLabel,
			'aria-controls': ariaControls,
			'aria-describedby': ariaDescribedBy,
			'aria-expanded': ariaExpanded,
			'aria-haspopup': ariaHasPopup,
			'aria-pressed': ariaPressed,
			'aria-busy': ariaBusy,
		},
		ref,
	) => {
		const [functionallyDisabled, setFunctionallyDisabled] =
			useState<boolean>(false);

		const language = { ...LOCALE_TEXT_DEFAULT, ...localeText };
		// `minimal` wins: it and `appearance` answer the same question.
		const appliedAppearance =
			!minimal && appearanceFits(variant, appearance)
				? appearance
				: undefined;
		// `minimal` and `appearance` both win; primary-only because only it
		// has outlined tokens.
		const isOutlined =
			outlined && !minimal && !appliedAppearance && variant === 'primary';
		const isInverse = minimal || isOutlined || variant === 'secondary';
		const isSingleIconChild = useMemo(
			() =>
				isValidElement(children) &&
				children.type === Icon &&
				typeof children.type !== 'string',
			[children],
		);
		const shape =
			(isSingleIconChild && 'iconOnly') ||
			(rounded && 'rounded') ||
			'default';

		const onClick = useCallback<MouseEventHandler<HTMLButtonElement>>(
			(event) => {
				if (!withDoubleClicks) setFunctionallyDisabled(true);
				if (typeof incomingOnClick === 'function')
					incomingOnClick(event);
			},
			[withDoubleClicks, incomingOnClick],
		);

		const { Component, componentProps } = useBox({
			as,
			disabled: disabled || isLoading,
			id,
			testId,
			type: as === 'button' ? type : undefined,

			className: [
				styles.button({
					appearance: appliedAppearance,
					intent: variant,
					isFullWidth,
					isLoading,
					minimal,
					outlined: isOutlined,
					rounded,
					shape,
					size,
				}),
				className,
			],
			pointerEvents: functionallyDisabled ? 'none' : undefined,

			'aria-label': isLoading ? language.loading : ariaLabel,
			'aria-controls': ariaControls,
			'aria-describedby': ariaDescribedBy,
			'aria-expanded': ariaExpanded,
			'aria-haspopup': ariaHasPopup,
			// Only when set, so an `as` element keeps its own.
			...(ariaPressed === undefined
				? {}
				: { 'aria-pressed': ariaPressed }),
			...(ariaBusy === undefined ? {} : { 'aria-busy': ariaBusy }),
			'data-loading': isLoading ? '' : undefined,

			onBlur,
			onClick,
			onFocus,
			onKeyDown,
			onMouseEnter,
			onMouseLeave,
		});

		const buttonContents = useMemo(() => {
			if (isSingleIconChild) {
				const iconProps = children as ReactElement<
					ComponentProps<typeof Icon>
				>;
				// if it is an icon button, allow custom icon size from the element
				// otherwise, standardise the size
				// under `appearance` an xsmall button is 28px, so it takes the
				// small icon rather than the established medium one
				const iconSize =
					iconProps?.props?.size ??
					calcIconSize(
						appliedAppearance && size === 'xsmall' ? 'small' : size,
					);
				return cloneElement(children as React.ReactElement<IconProps>, {
					size: iconSize,
				});
			}
			return children;
		}, [isSingleIconChild, children, size, appliedAppearance]);

		useEffect(() => {
			if (functionallyDisabled) {
				const timer = setTimeout(() => {
					setFunctionallyDisabled(false);
				}, DOUBLE_CLICK_DETECTION_PERIOD);

				return () => clearTimeout(timer);
			}
			return void 0;
		}, [functionallyDisabled]);

		const child = isLoading ? (
			<Spinner
				isInverse={isInverse}
				// a tenant brand decides the label colour, so a fixed
				// light or dark spinner cannot suit every fill
				followsLabel={Boolean(appliedAppearance)}
			>
				{buttonContents}
			</Spinner>
		) : (
			buttonContents
		);
		return React.isValidElement(as)
			? cloneElement(
					as,
					{ ...componentProps, ref } as ComponentPropsWithRef,
					child,
				)
			: createElement(Component, { ...componentProps, ref }, child);
	},
);

Button.displayName = 'Button';
