import { ArrowLeftIcon, ArrowRightIcon } from '@autoguru/icons';
import { invariant } from '@autoguru/utilities';
import React, {
	Children,
	type FunctionComponent,
	createContext,
	isValidElement,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useRef,
	useState,
} from 'react';
import flattenChildren from 'react-keyed-flatten-children';

import { textStyles } from '../../styles/typography';
import type { TestIdProp } from '../../types';
import { animate, ownerWindow, useEventCallback } from '../../utils';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';

import * as styles from './TabList.css';
import { TabsContext } from './Tabs';

export interface TabListProps extends TestIdProp {
	/**
	 * Whether tabs stretch to fill the container, every tab the same width.
	 *
	 * Defaults to `false`, except on `appearance="segmented"`, where it defaults to
	 * `true`: segments share the bar evenly and no segment shrinks past its own label,
	 * so a bar too narrow for its labels scrolls rather than clipping one. Pass
	 * `stretch={false}` on `segmented` to size each segment to its own label instead,
	 * so the bar hugs its tabs.
	 *
	 * Cannot be combined with `scrollable`.
	 */
	stretch?: boolean;
	/** Enable horizontal scrolling with navigation buttons. Cannot be combined with `stretch`, nor with `appearance="segmented"`. */
	scrollable?: boolean;
	/** The list's `Tab` elements. */
	children?: ReactNode;
	/**
	 * Language content override. `next` and `prev` are the accessible names of
	 * the scroll buttons a `scrollable` list shows when its tabs overflow.
	 */
	lang?: Partial<TabListTextContent>;
}

const defaultEnglish = {
	next: 'scroll tabs right',
	prev: 'scroll tabs left',
} as const;

export type TabListTextContent = Record<keyof typeof defaultEnglish, string>;

const handledKeys = new Set(['ArrowRight', 'ArrowLeft', 'Home', 'End']);
const keyMovement = { ArrowRight: 1, ArrowLeft: -1 } as const;

export const TabListContext = createContext<number | null>(null);

export const TabList: FunctionComponent<TabListProps> = ({
	children,
	stretch,
	scrollable = false,
	lang,
	testId,
}) => {
	invariant(
		!(stretch && scrollable),
		'Tabs: `stretch={true}` and `scrollable={true}` cannot be used at the same time.',
	);

	const wrapperRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLDivElement>(null);

	const tabsContext = useContext(TabsContext);
	invariant(
		tabsContext !== null,
		'This tablist isnt nested beneath <Tabs />',
	);
	const { appearance, activeIndex, onChange } = tabsContext;

	const isSegmented = appearance === 'segmented';
	const isStretched = stretch ?? isSegmented;

	invariant(
		!(scrollable && isSegmented),
		'Tabs: `scrollable={true}` cannot be used with `appearance="segmented"`.',
	);

	const tabs = Children.map(flattenChildren(children), (child, index) => {
		if (!isValidElement(child)) return null;

		return (
			<TabListContext.Provider value={index}>
				{child}
			</TabListContext.Provider>
		);
	});

	const [displayScroll, setDisplayScroll] = useState({
		start: false,
		end: false,
	});

	const updateScrollButtonState = useEventCallback(() => {
		if (scrollable) {
			const { scrollWidth, clientWidth, scrollLeft } =
				wrapperRef.current!;
			const showStartScroll = scrollLeft > 1;
			const showEndScroll = scrollLeft < scrollWidth - clientWidth - 1;

			if (
				showStartScroll !== displayScroll.start ||
				showEndScroll !== displayScroll.end
			) {
				setDisplayScroll({
					start: showStartScroll,
					end: showEndScroll,
				});
			}
		}
	});

	const handleOnScroll = useCallback(() => {
		updateScrollButtonState();
	}, []);

	const scrollToItem = (delta: number) => {
		if (wrapperRef.current) {
			const scrollValue = wrapperRef.current.scrollLeft + delta;
			animate(wrapperRef.current, 'scrollLeft', scrollValue, 300);
		}
	};

	const handleStartButton = () =>
		scrollToItem(-wrapperRef.current!.clientWidth!);
	const handleEndButton = () =>
		scrollToItem(wrapperRef.current!.clientWidth!);

	const handleKeyDown = useCallback(
		(event: React.KeyboardEvent) => {
			const key = event.key;
			const tabListRef = innerRef.current;

			if (!tabListRef || !handledKeys.has(key)) return;
			event.preventDefault();

			const tabCount = tabsContext.getTabCount();

			if (tabCount === 0) return;

			let nextIndex = activeIndex ?? 0;

			if (key in keyMovement) {
				nextIndex =
					((activeIndex ?? 0) + keyMovement[key] + tabCount) %
					tabCount;
			} else if (key === 'Home') {
				nextIndex = 0;
			} else if (key === 'End') {
				nextIndex = tabCount - 1;
			}

			if (nextIndex !== activeIndex) {
				onChange?.(nextIndex);
				// Focus and scroll after the frame to allow DOM updates to flush
				requestAnimationFrame(() => {
					const el = tabsContext.getTab(nextIndex);
					el?.focus();
					el?.scrollIntoView({
						block: 'nearest',
						inline: 'nearest',
					});
				});
			}
		},
		[activeIndex, onChange, tabsContext],
	);

	useEffect(() => {
		const win = ownerWindow(wrapperRef.current!);
		const handleResize = () => {
			updateScrollButtonState();
		};

		win.addEventListener('resize', handleResize, { passive: true });

		return () => {
			win.removeEventListener('resize', handleResize);
		};
	}, []);

	useEffect(() => {
		updateScrollButtonState();
	}, [children, updateScrollButtonState]);

	const shouldShowScrollButtons =
		scrollable && (displayScroll.start || displayScroll.end);

	return (
		<Box
			alignItems="center"
			odComponent="tab-list"
			testId={testId}
			className={[
				styles.styledTabList({ appearance, scroll: scrollable }),
				isStretched && isSegmented && styles.stretchedSegments,
			]}
		>
			{shouldShowScrollButtons ? (
				<Button
					minimal
					rounded
					withDoubleClicks
					size="small"
					disabled={!displayScroll.start}
					onClick={handleStartButton}
					aria-label={lang?.prev ?? defaultEnglish.prev}
				>
					<Icon icon={ArrowLeftIcon} />
				</Button>
			) : null}
			<Box
				ref={wrapperRef}
				className={[scrollable && styles.listWrapperScroll]}
				onScroll={handleOnScroll}
			>
				<Box
					ref={innerRef}
					display={isStretched || isSegmented ? 'flex' : 'block'}
					flexWrap="nowrap"
					width="full"
					role="tablist"
					aria-orientation="horizontal"
					onKeyDown={handleKeyDown}
					className={textStyles({ noWrap: true })}
				>
					{tabs}
				</Box>
			</Box>
			{shouldShowScrollButtons ? (
				<Button
					minimal
					rounded
					withDoubleClicks
					size="small"
					disabled={!displayScroll.end}
					onClick={handleEndButton}
					aria-label={lang?.next ?? defaultEnglish.next}
				>
					<Icon icon={ArrowRightIcon} />
				</Button>
			) : null}
		</Box>
	);
};

TabList.displayName = 'TabList';
