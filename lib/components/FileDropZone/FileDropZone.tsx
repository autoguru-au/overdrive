import {
	AlertCircleIcon,
	ProhibitIcon,
	UploadSimpleIcon,
} from '@autoguru/icons';
import type { ClassValue } from 'clsx';
import React, {
	useId,
	useRef,
	useState,
	type ChangeEventHandler,
	type DragEventHandler,
	type FunctionComponent,
	type ReactNode,
} from 'react';
import {
	isFileDropItem,
	mergeProps,
	useDrop,
	type DragTypes,
	type DropEvent,
} from 'react-aria';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './FileDropZone.css';

export interface FileDropZoneProps extends TestIdProp {
	/**
	 * Called with the files the user dropped or picked, after filtering by
	 * `accept`, and with only the first of them unless `multiple` is set.
	 *
	 * It is called with an empty array when files arrived and none passed
	 * `accept`. That is how a wrong file type is reported: set `isInvalid` and
	 * an `errorMessage` in response. Size limits and any other rule are the
	 * caller's to check on the files it receives.
	 *
	 * It is not called for a drop that holds no files, such as a folder or
	 * dragged text.
	 */
	onFiles: (files: File[]) => void;
	/**
	 * The file types to let through, in the same tokens as the native
	 * `accept` attribute: an extension (`.csv`), a MIME type (`text/csv`) or a
	 * MIME wildcard (`image/*`). Matching ignores case. Without it every file
	 * passes.
	 *
	 * List both the extension and the MIME type where you can: operating
	 * systems disagree on the MIME type of the same file.
	 *
	 * A drag is shown as rejected only when every token is a MIME type,
	 * because a browser reveals the type of a dragged file but not its name
	 * until it is dropped. Safari reveals neither, and Firefox may withhold
	 * the type, so there a drag shows as valid. The files are filtered on the
	 * drop either way.
	 */
	accept?: string[];
	/**
	 * Lets the user pick or drop more than one file. Without it only the first
	 * accepted file is passed to `onFiles`.
	 * @default false
	 */
	multiple?: boolean;
	/**
	 * Disables the browse button and stops the zone accepting drops. A file
	 * dropped on it is refused: the browser does not open it, and a drop
	 * target around the zone does not receive it.
	 * @default false
	 */
	isDisabled?: boolean;
	/**
	 * Shows `errorMessage` and marks the zone as holding an error. It does
	 * nothing without `errorMessage`: the message is what is announced, and
	 * an error is never shown by colour alone. It does nothing while
	 * `isDisabled` is set either.
	 * @default false
	 */
	isInvalid?: boolean;
	/**
	 * The zone's visible title and the accessible name of its group, for
	 * example the translated "Drag and drop your fleet list here".
	 */
	heading: ReactNode;
	/**
	 * Supporting copy under the heading, usually the accepted types and the
	 * size limit. Format sizes with `Intl.NumberFormat` before passing them
	 * in. It becomes the browse button's accessible description.
	 */
	description?: ReactNode;
	/**
	 * The label of the button that opens the system file picker. It is the
	 * keyboard and screen-reader path, so it is required.
	 */
	browseLabel: string;
	/**
	 * The error to show while `isInvalid` is set. It is announced politely
	 * when it appears and joins the browse button's accessible description.
	 * A message identical to the one already showing is not announced again.
	 * Room for two lines is reserved under the button, so a message of up to
	 * two lines moves nothing. A longer one makes the zone taller.
	 */
	errorMessage?: ReactNode;
	/** Additional class names merged after the component's own styles. */
	className?: ClassValue;
}

type DragState = 'idle' | 'valid' | 'rejected';

const isExtension = (token: string) => token.startsWith('.');

const toTokens = (accept: string[] = []) =>
	accept.map((token) => token.trim().toLowerCase()).filter(Boolean);

/** Whether a file passes the `accept` tokens, by name and by MIME type. */
const isAccepted = (file: File, tokens: string[]) => {
	if (tokens.length === 0) return true;

	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();

	return tokens.some((token) => {
		if (isExtension(token)) return name.endsWith(token);
		if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
		return type === token;
	});
};

/** What Firefox may call every dragged file until it is dropped. */
const UNKNOWN_FILE_TYPE = 'application/x-moz-file';

/**
 * Whether anything in a drag could pass the `accept` tokens. Only MIME types
 * are known while dragging, and not in every browser, so neither an extension
 * token nor a file of unknown type can rule a drag out.
 */
const couldAccept = (types: DragTypes, tokens: string[]) =>
	tokens.length === 0 ||
	types.has(UNKNOWN_FILE_TYPE) ||
	tokens.some((token) => isExtension(token) || types.has(token));

/**
 * A target for choosing files, by dropping them on it or by browsing for them.
 *
 * The browse button is the whole path for keyboard and screen-reader users: it
 * opens the system file picker through a hidden native file input. Dragging
 * files onto the zone is an enhancement on top of it, and the zone itself is
 * not a button.
 *
 * The component filters by `accept` and nothing else. It holds no files, no
 * progress and no copy of its own: every string arrives through props, and the
 * caller decides what an error says.
 *
 * @example
 * <FileDropZone
 *   heading={t('upload.heading')}
 *   description={t('upload.description', { limit: formattedLimit })}
 *   browseLabel={t('upload.browse')}
 *   accept={['.csv', 'text/csv']}
 *   isInvalid={Boolean(error)}
 *   errorMessage={error}
 *   onFiles={handleFiles}
 * />
 */
export const FileDropZone: FunctionComponent<FileDropZoneProps> = ({
	onFiles,
	accept,
	multiple = false,
	isDisabled = false,
	isInvalid = false,
	heading,
	description,
	browseLabel,
	errorMessage,
	className,
	testId,
}) => {
	const id = useId();
	const headingId = `${id}-heading`;
	const descriptionId = `${id}-description`;
	const errorId = `${id}-error`;

	const zoneRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	// What is known about the drag in progress. `useDrop` does not say
	// whether a drag holds files, and reports its types only through
	// `getDropOperation`, so both answers are kept here.
	const drag = useRef({ hasFiles: false, isRejected: false });
	const [dragState, setDragState] = useState<DragState>('idle');

	const tokens = toTokens(accept);
	// A disabled zone shows no error, as a disabled field shows no hint: the
	// user cannot act on it there.
	const showError = !isDisabled && isInvalid && Boolean(errorMessage);

	const deliver = (files: File[]) => {
		const accepted = files.filter((file) => isAccepted(file, tokens));
		onFiles(multiple ? accepted : accepted.slice(0, 1));
	};

	const onDrop = async (event: DropEvent) => {
		// a drop the zone refused: it is disabled, or the drag held no files
		if (isDisabled || event.dropOperation === 'cancel') return;

		const dropped = event.items.filter((item) => isFileDropItem(item));
		// a folder is not a file, and says nothing about `accept`
		if (dropped.length === 0) return;

		deliver(await Promise.all(dropped.map((item) => item.getFile())));
	};

	const { dropProps } = useDrop({
		ref: zoneRef,
		getDropOperation: (types) => {
			// Text, links and other non-file drags are not for this zone. A
			// disabled zone keeps listening and refuses, because a drop that
			// nothing handles makes the browser open the file in the tab.
			if (isDisabled || !drag.current.hasFiles) return 'cancel';
			// A wrong type is still taken as a drop, so it can be reported
			// through `onFiles` rather than silently refused.
			drag.current.isRejected = !couldAccept(types, tokens);
			// Only ever a copy: answering "move" would tell the place the
			// file was dragged from that it may delete its original.
			return 'copy';
		},
		onDropEnter: () =>
			setDragState(drag.current.isRejected ? 'rejected' : 'valid'),
		onDropExit: () => setDragState('idle'),
		onDrop,
	});

	// `useDrop` asks `getDropOperation` from inside its drag enter and drag
	// over handlers. These two run either side of them, so the flag is only
	// ever set while a native file drag is being handled, and a keyboard drag
	// started elsewhere on the page never finds it left on.
	const noteFiles: DragEventHandler<HTMLElement> = (event) => {
		drag.current.hasFiles = event.dataTransfer.types.includes('Files');
	};
	const forgetFiles = () => {
		drag.current.hasFiles = false;
	};

	const onInputChange: ChangeEventHandler<HTMLInputElement> = (event) => {
		const input = event.currentTarget;
		// eslint-disable-next-line unicorn/prefer-spread -- the build target does not down-level FileList iteration, so spreading one fails typecheck.
		const files = Array.from(input.files ?? []);
		// cleared so that picking the same file again still fires a change
		input.value = '';
		if (files.length > 0) deliver(files);
	};

	const { Component: Root, componentProps: rootProps } = useBox({
		...mergeProps(
			{ onDragEnter: noteFiles, onDragOver: noteFiles },
			dropProps,
			{ onDragEnter: forgetFiles, onDragOver: forgetFiles },
		),
		// `useDrop` adds an empty click handler for touch drags of its own,
		// which this zone refuses. Left on, it has screen readers call the
		// zone clickable.
		onClick: undefined,
		...dataAttrs({
			disabled: isDisabled,
			invalid: showError,
			// a zone disabled part-way through a drag shows no drag state
			dragState:
				isDisabled || dragState === 'idle' ? undefined : dragState,
		}),
		className: [styles.root, className],
		odComponent: 'file-drop-zone',
		testId,
		role: 'group',
		'aria-labelledby': headingId,
	});

	const describedBy =
		[description ? descriptionId : null, showError ? errorId : null]
			.filter(Boolean)
			.join(' ') || undefined;

	return (
		<Root {...rootProps} ref={zoneRef}>
			<div className={styles.content}>
				<span className={styles.iconSlot}>
					{/* `Icon` sizes itself with classes outside the cascade
					    layers, which would beat the size set here. `100%` is
					    not one of its sizes, so it applies none. */}
					<Icon
						icon={UploadSimpleIcon}
						size="100%"
						className={styles.idleIcon}
					/>
					<Icon
						icon={ProhibitIcon}
						size="100%"
						className={styles.rejectedIcon}
					/>
				</span>
				<Text
					id={headingId}
					display="block"
					size={styles.HEADING_TEXT_SIZE}
					weight="semiBold"
					color="primary"
					className={styles.copy}
				>
					{heading}
				</Text>
				{description ? (
					<Text
						id={descriptionId}
						display="block"
						size={styles.BODY_TEXT_SIZE}
						color="secondary"
						className={[styles.copy, styles.description]}
					>
						{description}
					</Text>
				) : null}
				<Button
					className={styles.browse}
					disabled={isDisabled}
					aria-describedby={describedBy}
					onClick={() => inputRef.current?.click()}
				>
					{browseLabel}
				</Button>
			</div>
			<VisuallyHidden as="span">
				<input
					ref={inputRef}
					type="file"
					accept={tokens.length > 0 ? tokens.join(',') : undefined}
					multiple={multiple}
					disabled={isDisabled}
					// The browse button is the control: the input stays out of
					// the tab order and the accessibility tree.
					tabIndex={-1}
					aria-hidden
					onChange={onInputChange}
				/>
			</VisuallyHidden>
			<Text
				id={errorId}
				display="block"
				size={styles.BODY_TEXT_SIZE}
				color="alertForeground"
				className={styles.error}
				// Always mounted, so a message arriving is a change inside a
				// live region and is announced.
				aria-live="polite"
			>
				{showError ? (
					<>
						<Icon
							icon={AlertCircleIcon}
							size="100%"
							display="inlineBlock"
							className={styles.errorIcon}
						/>
						<span>{errorMessage}</span>
					</>
				) : null}
			</Text>
		</Root>
	);
};

FileDropZone.displayName = 'FileDropZone';
