import { CheckIcon, CopyIcon } from '@autoguru/icons';
import React, {
	useEffect,
	useRef,
	useState,
	type FunctionComponent,
} from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Button, calcIconSize, type ButtonProps } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './CopyButton.css';

/** How long the copied state stays on show before the button reverts, in milliseconds. */
export const COPIED_STATE_DURATION = 2000;

/**
 * VoiceOver skips a live-region message identical to the last one from the same
 * region, even when the region was emptied in between. A trailing no-break
 * space on every second message makes each one differ; it is not read aloud.
 */
const NO_BREAK_SPACE = '\u00A0';

/** The button sizes a copy button is drawn at. */
export type CopyButtonSize = Extract<
	NonNullable<ButtonProps['size']>,
	'small' | 'medium'
>;

/** Whether the label is the accessible name only, or the visible text too. */
export type CopyButtonVariant = 'icon' | 'text';

export interface CopyButtonProps extends TestIdProp {
	/**
	 * The text written to the clipboard when the button is pressed. The
	 * confirmation belongs to the value that was written: if `value` changes
	 * while it is on show, the button goes back to rest.
	 */
	value: string;
	/**
	 * Names the action, in the user's language. Say what is copied — the
	 * equivalent of "Copy API key" rather than a bare "Copy" — so several copy
	 * buttons on one page can be told apart. It is the accessible name of the
	 * `icon` variant and the visible text of the `text` variant.
	 */
	label: string;
	/**
	 * The confirmation, in the user's language — the equivalent of "Copied".
	 * Announced politely to assistive technology after a successful copy, and
	 * shown in place of `label` in the `text` variant until the button reverts.
	 */
	copiedLabel: string;
	/**
	 * Called when a press settles, with whether its write to the clipboard
	 * succeeded. The component shows no failure message of its own: on `false`
	 * (permission denied, or no clipboard in an insecure context) raise a toast
	 * or an alert with your own translated message. A press overtaken by a
	 * later one reports nothing; the later press does. A press still reports
	 * if the button has unmounted by the time its write settles.
	 */
	onCopy?: (ok: boolean) => void;
	/**
	 * The size of the underlying `Button`. The `icon` variant is a fixed square
	 * of this size.
	 * @default 'medium'
	 */
	size?: CopyButtonSize;
	/**
	 * `icon` draws an icon-only button named by `label`; `text` draws the icon
	 * with the label beside it, reserving the width of the longer of `label` and
	 * `copiedLabel` so the button never changes size. A text label never
	 * wraps: in a container too narrow for it, it truncates.
	 * @default 'icon'
	 */
	variant?: CopyButtonVariant;
}

/**
 * Copies a string to the clipboard and confirms it, without moving anything
 * around it.
 *
 * The button holds its box in both states: the `icon` variant swaps one icon
 * for another in a fixed square, and the `text` variant stacks both labels in
 * one cell and shows one at a time. The confirmation is announced through a
 * polite live region that is always mounted, and the button reverts after
 * two seconds.
 *
 * All copy is the caller's: there is no built-in text. A failed copy is reported
 * through `onCopy(false)` for the caller to surface.
 *
 * The clipboard is only touched inside the press handler, so the component is
 * safe to render on the server. Writing needs a secure context (`https:` or
 * `localhost`).
 *
 * @example
 * <CopyButton
 *   value={apiKey}
 *   label={t('copyApiKey')}
 *   copiedLabel={t('copied')}
 *   onCopy={(ok) => !ok && toast.danger(t('copyFailed'))}
 * />
 */
export const CopyButton: FunctionComponent<CopyButtonProps> = ({
	value,
	label,
	copiedLabel,
	onCopy,
	size = 'medium',
	variant = 'icon',
	testId,
}) => {
	// The value a confirmation is on show for, if one is.
	const [copiedValue, setCopiedValue] = useState<string | null>(null);
	// Counts confirmations put on show, so a repeat one differs from the last.
	const [copyCount, setCopyCount] = useState(0);
	// The value as of the last commit, so a write that settles after `value`
	// moved on can tell its confirmation will never be shown.
	const latestValue = useRef(value);
	const latestPress = useRef(0);
	const revertTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
	// Moves on each time the button unmounts or is hidden by an `Activity`.
	// Only the cleanup writes it, so a press never waits on an effect to run.
	const lifetime = useRef(0);

	useEffect(
		() => () => {
			lifetime.current += 1;
			// Part-way through a confirmation: drop it along with its revert,
			// so a button that is shown again comes back at rest.
			clearTimeout(revertTimer.current);
			setCopiedValue(null);
		},
		[],
	);

	useEffect(() => {
		latestValue.current = value;
	});

	// Only the value that was written is confirmed. Once `value` moves on,
	// the confirmation is dropped for good: it does not come back if the old
	// value does.
	const isCopied = copiedValue === value;
	if (copiedValue !== null && !isCopied) setCopiedValue(null);

	const handleClick = async () => {
		latestPress.current += 1;
		const press = latestPress.current;
		const pressedIn = lifetime.current;
		let ok = true;

		try {
			// Rejects when permission is denied, and throws when there is no
			// clipboard at all (an insecure context): both are a failed copy.
			await navigator.clipboard.writeText(value);
		} catch {
			ok = false;
		}

		// Overtaken by a later press while the write was pending: that press
		// reports the outcome, so a slow failure cannot undo a later success.
		if (press !== latestPress.current) return;

		// Unmounted or hidden while the write was pending: there is nothing
		// left to confirm, but the caller still hears the outcome.
		if (pressedIn === lifetime.current) {
			// The revert restarts here, not in an effect: a revert about to
			// fire is cancelled before it can land on top of this result.
			clearTimeout(revertTimer.current);

			if (ok) {
				revertTimer.current = setTimeout(
					() => setCopiedValue(null),
					COPIED_STATE_DURATION,
				);
				// A confirmation that is never shown must not move the marker,
				// or the next shown one could repeat the last announced text.
				if (value === latestValue.current) {
					setCopyCount((count) => count + 1);
				}
			}

			setCopiedValue(ok ? value : null);
		}

		onCopy?.(ok);
	};

	// VoiceOver skips a message identical to the last one from the same region,
	// so every other confirmation carries a trailing no-break space.
	const repeatMarker = copyCount % 2 === 0 ? NO_BREAK_SPACE : '';
	const announcement = isCopied ? copiedLabel + repeatMarker : '';

	const { Component: Root, componentProps: rootProps } = useBox({
		as: 'span',
		className: styles.root,
		odComponent: 'copy-button',
		testId,
		...dataAttrs({ copied: isCopied }),
	});

	const icon = isCopied ? CheckIcon : CopyIcon;

	return (
		<Root {...rootProps}>
			{/*
			 * `withDoubleClicks`: copying is idempotent, so the button must
			 * stay pressable while the confirmation is on show.
			 */}
			{variant === 'text' ? (
				<Button
					size={size}
					variant="secondary"
					withDoubleClicks
					onClick={handleClick}
				>
					<Icon icon={icon} size={calcIconSize(size)} />
					<span className={styles.labels}>
						<span
							aria-hidden={isCopied || undefined}
							className={styles.idleLabel}
						>
							{label}
						</span>
						<span
							aria-hidden={!isCopied || undefined}
							className={styles.copiedLabel}
						>
							{copiedLabel}
						</span>
					</span>
				</Button>
			) : (
				<Button
					aria-label={label}
					minimal
					size={size}
					variant="secondary"
					withDoubleClicks
					onClick={handleClick}
				>
					<Icon icon={icon} />
				</Button>
			)}
			{/*
			 * The live region sits outside the button — a button's children are
			 * presentational, so a region inside one is not reliably announced —
			 * and is always mounted, so assistive technology is already
			 * watching it when the message arrives.
			 */}
			<VisuallyHidden as="span">
				<span role="status">{announcement}</span>
			</VisuallyHidden>
		</Root>
	);
};

CopyButton.displayName = 'CopyButton';
