import React, {
	createContext,
	type FunctionComponent,
	type KeyboardEvent,
	type MouseEventHandler,
	type ReactNode,
	type RefObject,
	useContext,
	useEffect,
	useState,
} from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { EAlignment } from '../Positioner/alignment';
import { focusRing } from '../TextLink/TextLink.css';
import { root as tooltipSurface } from '../Tooltip/Tooltip.css';
import { useTooltip } from '../Tooltip/useTooltip/useTooltip';

import * as styles from './Breadcrumbs.css';
import type { StyledBreadcrumbsProps } from './Breadcrumbs.css';

type BreadcrumbsSize = NonNullable<StyledBreadcrumbsProps['size']>;

/** A glyph, not copy: it is hidden from assistive technology. */
const DEFAULT_SEPARATOR = '/';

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
 * The current page is the emphasis: body ink and a heavier weight. Link
 * crumbs take TextLink's quieter linked-text appearance
 * (`variant="secondary"`), underlined in every state, so they read as links
 * without relying on colour and without outweighing the current page.
 *
 * Every label shows in full. A trail that does not fit wraps onto another
 * row; it never squeezes its crumbs. Only a crumb longer than a whole row
 * truncates, with an ellipsis at the end of that row, and then a tooltip
 * gives the full label on hover, on keyboard focus and on tap. A plain-text
 * crumb, the current page included, takes focus only while it is truncated,
 * so it adds no tab stop when it fits.
 *
 * An icon separator is mirrored in a right-to-left trail.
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
			<ol className={styles.list({ size })}>
				<SeparatorContext.Provider value={separator}>
					{children}
				</SeparatorContext.Provider>
			</ol>
		</Component>
	);
};

Breadcrumbs.displayName = 'Breadcrumbs';

/**
 * The full text of a crumb while its ellipsis cuts it short, else `null`.
 * Measured on the client: it starts `null`, so server and first client
 * render agree. It holds its value while the crumb has focus, so a tab stop
 * given for the truncation is not taken away from under the keyboard.
 */
const useTruncatedText = (
	ref: RefObject<HTMLElement | null>,
	isLink: boolean,
) => {
	const [truncatedText, setTruncatedText] = useState<string | null>(null);

	useEffect(() => {
		const element = ref.current;
		if (!element || typeof ResizeObserver === 'undefined') {
			return;
		}

		const measure = () => {
			if (element === element.ownerDocument.activeElement) return;
			setTruncatedText(
				element.scrollWidth > element.clientWidth
					? element.textContent
					: null,
			);
		};

		const observer = new ResizeObserver(measure);
		observer.observe(element);
		// A crumb held at the full row keeps its box when its text changes
		// or a web font arrives, so no resize fires: watch for both directly.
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
		// A crumb that changes between a link and plain text is a new element,
		// so it is observed afresh.
	}, [ref, isLink]);

	return truncatedText;
};

const activateOnEnter = (event: KeyboardEvent<HTMLAnchorElement>) => {
	if (event.key !== 'Enter') return;

	event.preventDefault();
	event.currentTarget.click();
};

/**
 * One crumb in a `Breadcrumbs` trail: a link to an ancestor page, or the
 * current page as plain text. A crumb longer than a whole row truncates and
 * gives its full label in a tooltip; a plain-text crumb is focusable only
 * while it is truncated, so a keyboard user can reach that tooltip.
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

	const { PositionedTooltip, triggerRef, triggerProps } = useTooltip({});
	const truncatedText = useTruncatedText(triggerRef, isLink);
	const isTruncated = truncatedText !== null;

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
					className: [styles.crumb({ kind: 'link' }), focusRing],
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
					// focusing reveals in the tooltip.
					tabIndex: isTruncated ? 0 : undefined,
				},
	);

	return (
		<Item {...itemProps} {...dataAttrs({ current })}>
			<Crumb
				{...crumbProps}
				{...(isTruncated && triggerProps)}
				{...dataAttrs({ truncated: isTruncated })}
				ref={triggerRef}
			>
				{isLink ? (
					<span className={styles.linkLabel}>{children}</span>
				) : (
					children
				)}
			</Crumb>
			<span aria-hidden="true" className={styles.separator}>
				{separator}
			</span>
			{isTruncated ? (
				<PositionedTooltip
					alignment={EAlignment.BOTTOM_LEFT}
					className={tooltipSurface}
					label={truncatedText}
				/>
			) : null}
		</Item>
	);
};

BreadcrumbItem.displayName = 'BreadcrumbItem';
