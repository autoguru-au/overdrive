import { UserIcon, type IconType } from '@autoguru/icons';
import { warning } from '@autoguru/utilities';
import React, { useEffect, useRef, useState, type RefObject } from 'react';

import type { TestIdProp } from '../../types';
import { isomorphicLayoutEffect } from '../../utils';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';
import { Text, type TextProps } from '../Text/Text';

import * as styles from './Avatar.css';
import type { AvatarVariants } from './Avatar.css';

/**
 * What an avatar can show, richest first: a profile image, initials, or an
 * icon.
 */
export type AvatarType = 'profilePic' | 'initials' | 'icon';

type AvatarSize = NonNullable<AvatarVariants['size']>;

export interface AvatarProps extends TestIdProp {
	/**
	 * The richest content the avatar may show. An avatar falls back from
	 * `profilePic` to `initials` to `icon` whenever the richer content is
	 * missing or the image fails to load, so the default suits most uses. Set
	 * `initials` or `icon` to skip the richer content even when it is supplied.
	 * @default 'profilePic'
	 */
	type?: AvatarType;
	/**
	 * The size of the avatar: a square of 24, 48 or 64 pixels.
	 * @default 'medium'
	 */
	size?: AvatarVariants['size'];
	/**
	 * The outline of the avatar.
	 * @default 'circle'
	 */
	shape?: AvatarVariants['shape'];
	/**
	 * Keeps clear space around the avatar: 8, 12 or 16 pixels, by size.
	 * @default false
	 */
	padded?: boolean;
	/**
	 * The initials to show, already worked out by the caller: one or two
	 * characters. The avatar never derives them from a name, because no rule
	 * for that is safe across languages. It never draws part of what it is
	 * given either: more than two characters do not fit the frame, so it
	 * shows the icon in their place.
	 */
	initials?: string;
	/**
	 * The icon to show when there is neither an image nor initials.
	 * @default UserIcon
	 */
	icon?: IconType;
	/** The URL of the image to show. */
	src?: string;
	/**
	 * The accessible name, such as the name of the person. Without one, or
	 * with a blank one, the avatar is decorative and hidden from assistive
	 * technology, which is right when the name is already written next to it.
	 */
	label?: string;
	/**
	 * Additional class names for the root, merged after the component's own
	 * styles. The root is the whole avatar, clear space included.
	 */
	className?: string;
}

type ImageStatus = 'loading' | 'loaded' | 'error';

/** How one showing of the image at one URL turned out. */
interface SettledImage {
	src: string;
	status: Exclude<ImageStatus, 'loading'>;
}

const settleAs =
	(src: SettledImage['src'], status: SettledImage['status']) =>
	(current: SettledImage | undefined): SettledImage =>
		current && current.src === src && current.status === status
			? current
			: { src, status };

/**
 * Follows the image at `src` from loading to loaded or failed. `src` is
 * undefined while the avatar shows no image.
 *
 * The status starts at loading on the server and on the client alike, so the
 * first client render matches the server render.
 */
const useImageStatus = (src: string | undefined) => {
	const imageRef = useRef<HTMLImageElement>(null);
	const [settled, setSettled] = useState<SettledImage>();

	// An outcome belongs to one showing of one image. Once that image is
	// replaced or taken away the outcome is forgotten, so the same URL coming
	// back is loaded and judged afresh.
	if (settled && settled.src !== src) setSettled(undefined);

	isomorphicLayoutEffect(() => {
		const image = imageRef.current;

		// An image can be complete before React hears of it: the browser
		// already holds it, or it settled in server-rendered markup before
		// React attached its handlers. Ask the image, before the browser
		// paints.
		if (!src || !image?.complete) return;

		// A width means the image loaded.
		if (image.naturalWidth > 0) {
			setSettled(settleAs(src, 'loaded'));
			return;
		}

		// No width means it failed, or it is an SVG that declares no size of
		// its own, and `decode()` tells those two apart.
		let stale = false;
		const settle = (status: SettledImage['status']) => () => {
			if (!stale) setSettled(settleAs(src, status));
		};

		image.decode().then(settle('loaded')).catch(settle('error'));

		return () => {
			stale = true;
		};
	}, [src]);

	const status: ImageStatus =
		settled && settled.src === src ? settled.status : 'loading';
	const settle = (outcome: SettledImage['status']) => () => {
		if (src) setSettled(settleAs(src, outcome));
	};

	return {
		imageRef,
		status,
		onLoad: settle('loaded'),
		onError: settle('error'),
	};
};

/**
 * Whether the loaded image at `src` has finished fading in and so covers the
 * fallback. Until it has, the fallback stays under it, so the frame is never
 * empty while the image fades in. An image that does not fade, because the
 * browser already held it or the reader asked for less motion, covers it at
 * once.
 */
const useImageCovers = (
	imageRef: RefObject<HTMLImageElement | null>,
	src: string | undefined,
	loaded: boolean,
) => {
	const [coveredSrc, setCoveredSrc] = useState<string>();
	const covers = loaded && coveredSrc === src;

	// Covering belongs to one load. An image that loads again, even from the
	// same URL, fades in again over the fallback.
	if (!loaded && coveredSrc !== undefined) setCoveredSrc(undefined);

	useEffect(() => {
		if (!loaded || covers) return;
		// A fade from an earlier load can end after this one starts.
		let stale = false;
		const cover = () => {
			if (!stale) setCoveredSrc(src);
		};
		const image = imageRef.current;
		const fade =
			typeof image?.getAnimations === 'function'
				? image
						.getAnimations()
						.find(
							(animation) =>
								animation instanceof CSSTransition &&
								animation.transitionProperty === 'opacity',
						)
				: undefined;

		if (fade) fade.finished.then(cover).catch(cover);
		else cover();

		return () => {
			stale = true;
		};
	}, [imageRef, src, loaded, covers]);

	return covers;
};

/**
 * The initials are about two fifths of the frame: 10, 18 and 24 pixels. Two
 * of the widest letters, or two full-width characters, then fit whole inside
 * every frame.
 */
const initialsSize: Record<AvatarSize, TextProps['size']> = {
	small: 'p4',
	medium: '5',
	large: 'h3',
};

/** The most characters an avatar draws. */
const MAX_INITIALS = 2;

/**
 * The initials as the avatar draws them, or nothing when there are too many
 * to draw whole. Characters are counted as a reader counts them, so a letter
 * with its accents, or a joined emoji, is one.
 */
const monogramOf = (initials = '') => {
	const text = initials.trim();
	const characters =
		typeof Intl.Segmenter === 'function'
			? [
					...new Intl.Segmenter(undefined, {
						granularity: 'grapheme',
					}).segment(text),
				]
			: [...text];
	const fits = characters.length <= MAX_INITIALS;

	warning(
		fits,
		'Avatar: `initials` takes one or two characters. Given more, the avatar shows its icon instead.',
	);

	return fits ? text : '';
};

/**
 * An avatar stands for a person, an organisation or an item: a profile image
 * where there is one, with initials and then an icon as its fallbacks.
 *
 * The avatar is a fixed square for its size, and the fallback and the image are
 * both laid over its frame. Neither takes part in layout, so an image that
 * loads, fails or changes repaints the frame and moves nothing.
 */
export const Avatar = ({
	type = 'profilePic',
	size = 'medium',
	shape = 'circle',
	padded = false,
	initials,
	icon = UserIcon,
	src,
	label,
	className,
	testId,
}: AvatarProps) => {
	const imageSrc = type === 'profilePic' && src ? src : undefined;
	const { imageRef, status, onLoad, onError } = useImageStatus(imageSrc);

	const showImage = Boolean(imageSrc) && status !== 'error';
	const imageCovers = useImageCovers(
		imageRef,
		imageSrc,
		showImage && status === 'loaded',
	);
	const showFallback = !showImage || !imageCovers;
	const monogram = type === 'icon' ? '' : monogramOf(initials);
	const showInitials = monogram !== '';
	const name = label?.trim();

	const { Component: Root, componentProps: rootProps } = useBox({
		as: 'span',
		className: [
			styles.root,
			padded ? styles.paddedSize[size] : styles.bareSize[size],
			className,
		],
		odComponent: 'avatar',
		testId,
		...dataAttrs({ imageState: imageSrc ? status : undefined }),
		...(name
			? { role: 'img', 'aria-label': name }
			: { 'aria-hidden': true }),
	});

	return (
		<Root {...rootProps}>
			<span className={styles.frame({ size, shape })}>
				{showFallback &&
					(showInitials ? (
						<Text
							className={styles.initials}
							color="secondary"
							size={initialsSize[size]}
							weight="semiBold"
						>
							{monogram}
						</Text>
					) : (
						// `Icon` sizes itself with classes outside the cascade
						// layers, which would beat the sizes here. `100%` is
						// not one of its sizes, so it applies none and these
						// take effect.
						<Icon
							className={styles.icon({ size })}
							icon={icon}
							size="100%"
						/>
					))}
				{showImage && (
					// The accessible name belongs to the root, which is the
					// same element whatever the avatar shows, so the image is
					// empty to assistive technology. An avatar is never the
					// main image of a page, so it loads lazily and is not
					// preloaded.
					<img
						key={imageSrc}
						ref={imageRef}
						alt=""
						className={styles.image({
							loaded: status === 'loaded',
						})}
						loading="lazy"
						src={imageSrc}
						onError={onError}
						onLoad={onLoad}
					/>
				)}
			</span>
		</Root>
	);
};

Avatar.displayName = 'Avatar';
