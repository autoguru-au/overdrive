import React, {
	createContext,
	type FunctionComponent,
	type KeyboardEvent,
	type MouseEventHandler,
	type ReactNode,
	type RefObject,
	useContext,
	useEffect,
	useRef,
	useState,
} from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { FlexInline } from '../Flex/FlexInline';
import { focusRing } from '../TextLink/TextLink.css';

import * as styles from './Breadcrumbs.css';
import type { StyledBreadcrumbsProps } from './Breadcrumbs.css';

type BreadcrumbsSize = NonNullable<StyledBreadcrumbsProps['size']>;

/** A glyph, not copy: it is hidden from assistive technology. */
const DEFAULT_SEPARATOR = '/';

const LIST_GAP = { large: '3', small: '2' } as const satisfies Record<
	BreadcrumbsSize,
	string
>;

const SeparatorContext = createContext<ReactNode>(DEFAULT_SEPARATOR);

export interface BreadcrumbsProps extends TestIdProp {
	/**
	 * Breadcrumb size.
	 * @default 'large'
	 */
	size?: BreadcrumbsSize;
	/** Breadcrumb items (`BreadcrumbItem` elements). */
	children: ReactNode;
	/**
	 * Custom separator between crumbs. Decorative: it is hidden from assistive
	 * technology.
	 * @default '/'
	 */
	separator?: ReactNode;
	/**
	 * Accessible label for the nav landmark. Pass a translated label in a
	 * localised product.
	 * @default 'Breadcrumb'
	 */
	'aria-label'?: string;
	/** Additional class names merged after the component's own styles. */
	className?: string;
}

export interface BreadcrumbItemProps extends TestIdProp {
	/** Link target. Leave it out, and set `current`, for the current page. */
	href?: string;
	/**
	 * Marks this crumb as the current page (rendered as text,
	 * `aria-current="page"`). Nothing infers it from position: set it on the
	 * last crumb.
	 * @default false
	 */
	current?: boolean;
	/** Crumb label: text, or other inline content that is not interactive. */
	children: ReactNode;
	/**
	 * Click handler (for router integration instead of `href`). Pass `href`
	 * as well where you can, so the crumb stays a real link that opens in a new
	 * tab and can be copied; with `onClick` alone it is still exposed as a
	 * link and activates on Enter.
	 */
	onClick?: MouseEventHandler<HTMLAnchorElement>;
	/** Additional class names merged after the component's own styles. */
	className?: string;
}

/**
 * Breadcrumbs show where a page sits in a hierarchy and link back to each of
 * its ancestors.
 *
 * Link crumbs take TextLink's linked-text appearance (`variant="primary"`),
 * underlined in every state, so they read as links without relying on colour.
 *
 * The trail always stays on one line. When it does not fit, the crumbs
 * between the first and the last truncate with an ellipsis first; hovering or
 * focusing a truncated crumb gives it as much of the line as the others can
 * spare. A plain-text crumb, the current page included, takes keyboard focus
 * only while it is truncated, so it can be read in full without adding a tab
 * stop when it fits.
 *
 * No crumb truncates below the 24px minimum target size, so a trail has a
 * minimum width and runs past a container narrower than that. Pass fewer
 * levels where space is tight.
 *
 * @example
 * <Breadcrumbs aria-label={t('breadcrumb')}>
 *   <BreadcrumbItem href="/">Home</BreadcrumbItem>
 *   <BreadcrumbItem href="/vehicles">Vehicles</BreadcrumbItem>
 *   <BreadcrumbItem current>ABC-123</BreadcrumbItem>
 * </Breadcrumbs>
 */
export const Breadcrumbs: FunctionComponent<BreadcrumbsProps> = ({
	size = 'large',
	children,
	separator = DEFAULT_SEPARATOR,
	'aria-label': ariaLabel = 'Breadcrumb',
	className,
	testId,
}) => {
	const { Component, componentProps } = useBox({
		as: 'nav',
		'aria-label': ariaLabel,
		className: [styles.breadcrumbs({ size }), className],
		odComponent: 'breadcrumbs',
		testId,
	});

	return (
		<Component {...componentProps}>
			<FlexInline as="ol" gap={LIST_GAP[size]} justify="start" noWrap>
				<SeparatorContext.Provider value={separator}>
					{children}
				</SeparatorContext.Provider>
			</FlexInline>
		</Component>
	);
};

Breadcrumbs.displayName = 'Breadcrumbs';

/**
 * Whether a plain-text crumb is cut short by its ellipsis, measured on the
 * client. It starts `false`, so server and first client render agree, and
 * stays `true` while the crumb holds focus: widening removes the truncation,
 * and dropping the tab stop then would take focus away.
 */
const useIsTruncated = (
	ref: RefObject<HTMLElement | null>,
	enabled: boolean,
) => {
	const [isTruncated, setIsTruncated] = useState(false);

	useEffect(() => {
		const element = ref.current;
		if (!enabled || !element || typeof ResizeObserver === 'undefined') {
			return;
		}

		const measure = () => {
			if (element === element.ownerDocument.activeElement) return;
			setIsTruncated(element.scrollWidth > element.clientWidth);
		};

		const observer = new ResizeObserver(measure);
		observer.observe(element);
		// A crumb held at its minimum keeps its box when its text changes or
		// a web font arrives, so no resize fires: watch for both directly.
		const textObserver = new MutationObserver(measure);
		textObserver.observe(element, {
			characterData: true,
			childList: true,
			subtree: true,
		});
		// Absent in jsdom, where a test may still polyfill ResizeObserver.
		const fonts = element.ownerDocument.fonts as FontFaceSet | undefined;
		fonts?.addEventListener('loadingdone', measure);
		// Focus can leave without a resize, if the crumb came to fit while
		// it was focused.
		element.addEventListener('blur', measure);

		return () => {
			observer.disconnect();
			textObserver.disconnect();
			fonts?.removeEventListener('loadingdone', measure);
			element.removeEventListener('blur', measure);
		};
	}, [enabled, ref]);

	return isTruncated;
};

const activateOnEnter = (event: KeyboardEvent<HTMLAnchorElement>) => {
	if (event.key !== 'Enter') return;

	event.preventDefault();
	event.currentTarget.click();
};

/**
 * One crumb in a `Breadcrumbs` trail: a link to an ancestor page, or the
 * current page as plain text. A plain-text crumb is focusable only while its
 * text is truncated, so a keyboard user can widen it to read it.
 */
export const BreadcrumbItem: FunctionComponent<BreadcrumbItemProps> = ({
	href,
	current = false,
	children,
	onClick,
	className,
	testId,
}) => {
	const separator = useContext(SeparatorContext);

	const isLink = !current && (href !== undefined || onClick !== undefined);
	// An anchor with no `href` is neither focusable nor a link to assistive
	// technology, so a crumb driven by `onClick` alone is given both.
	const isActionOnly = isLink && href === undefined;

	const textRef = useRef<HTMLSpanElement>(null);
	const isTruncated = useIsTruncated(textRef, !isLink);

	const { Component: Item, componentProps: itemProps } = useBox({
		as: 'li',
		className: [styles.item, className],
		odComponent: 'breadcrumb-item',
		testId,
	});

	const { Component: Crumb, componentProps: crumbProps } = useBox(
		isLink
			? {
					as: 'a',
					className: styles.crumb({ kind: 'link' }),
					href,
					onClick,
					...(isActionOnly && {
						onKeyDown: activateOnEnter,
						role: 'link',
						tabIndex: 0,
					}),
				}
			: {
					as: 'span',
					'aria-current': current ? 'page' : undefined,
					className: [styles.crumb({ kind: 'text' }), focusRing],
					// A tab stop only while there is more to read, which
					// focusing reveals by widening the crumb.
					tabIndex: isTruncated ? 0 : undefined,
				},
	);

	return (
		<Item {...itemProps} {...dataAttrs({ current })}>
			<span aria-hidden="true" className={styles.separator}>
				{separator}
			</span>
			<Crumb {...crumbProps} ref={isLink ? undefined : textRef}>
				{children}
			</Crumb>
		</Item>
	);
};

BreadcrumbItem.displayName = 'BreadcrumbItem';
