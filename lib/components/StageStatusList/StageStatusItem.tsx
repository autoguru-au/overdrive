import { CheckIcon, type IconType, XIcon } from '@autoguru/icons';
import React, { type FunctionComponent, type ReactNode, useState } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';
import { ProgressSpinner } from '../ProgressSpinner/ProgressSpinner';
import { Text } from '../Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

import * as styles from './StageStatusList.css';

/** Where a stage is up to. */
export type StageStatus = NonNullable<
	styles.StyledStageStatusMarkerProps['status']
>;

export interface StageStatusItemProps extends TestIdProp {
	/**
	 * Where the stage is up to. It picks the marker: a tinted tick for
	 * `complete`, Overdrive's `ProgressSpinner` on a solid disc for
	 * `inProgress`, a hollow ring for `waiting` and a solid cross for
	 * `error`. A stage still `waiting` is set in the secondary text colour.
	 */
	status: StageStatus;
	/**
	 * The stage's name. It wraps onto more lines when it is too long for the
	 * row.
	 */
	label: ReactNode;
	/**
	 * A secondary line under the label, such as a count or what went wrong.
	 * One line is always reserved for it, so a short detail that arrives with
	 * a change of status moves nothing. A detail longer than one line wraps
	 * and makes the stage taller, so keep it short where the list must not
	 * move. Format numbers before passing them in, for example with
	 * `Intl.NumberFormat`.
	 *
	 * A change to the detail is announced along with the rest of the stage,
	 * so do not use it for text that ticks, such as a running count.
	 */
	detail?: ReactNode;
	/**
	 * The status in words, for example the translated equivalent of
	 * "Complete" or "In progress". It is not drawn: it is the text assistive
	 * technology reads in place of the marker, and what is announced, after the
	 * label, when the status changes.
	 */
	statusLabel: string;
}

/** The glyph inside a filled marker. The other two markers hold no icon. */
const STATUS_ICON: Partial<Record<StageStatus, IconType>> = {
	complete: CheckIcon,
	error: XIcon,
};

/**
 * One stage in a `StageStatusList`: its status marker, its name and an
 * optional line of detail. A rail joins it to the stage after it, and fills
 * once the stage is complete.
 *
 * The marker is decorative. The status reaches assistive technology as
 * `statusLabel`, in words, so meaning never rests on the marker's colour or
 * shape alone.
 *
 * The stage is atomic for assistive technology, so that a change to any of
 * its text is read out as the whole stage — label, status, then detail — and
 * a listener hears which stage moved on and not a bare "Complete".
 */
export const StageStatusItem: FunctionComponent<StageStatusItemProps> = ({
	status,
	label,
	detail,
	statusLabel,
	testId,
}) => {
	// The markers a list is first drawn with are simply there. Only a marker
	// that replaces another arrives.
	const [firstStatus] = useState(status);
	const [hasChanged, setHasChanged] = useState(false);
	if (!hasChanged && status !== firstStatus) setHasChanged(true);

	const icon = STATUS_ICON[status];

	const { Component: Item, componentProps: itemProps } = useBox({
		as: 'li',
		'aria-atomic': true,
		className: styles.item,
		odComponent: 'stage-status-item',
		testId,
		...dataAttrs({ status }),
	});

	return (
		<Item {...itemProps}>
			<div aria-hidden className={styles.markerBox}>
				<span
					className={styles.marker({ entering: hasChanged, status })}
					key={status}
				>
					{status === 'inProgress' ? (
						<ProgressSpinner colour="light" />
					) : null}
					{icon ? (
						<Icon
							className={
								status === 'complete' ? styles.tick : undefined
							}
							icon={icon}
							size="small"
						/>
					) : null}
				</span>
			</div>
			<Text
				breakWord
				className={styles.label}
				color={status === 'waiting' ? 'secondary' : 'primary'}
				display="block"
				size="4"
				weight="medium"
			>
				{label}
			</Text>
			<VisuallyHidden as="span">{statusLabel}</VisuallyHidden>
			<Text
				breakWord
				className={styles.detail}
				color={status === 'error' ? 'alertText' : 'secondary'}
				display="block"
				size="3"
			>
				{detail}
			</Text>
		</Item>
	);
};

StageStatusItem.displayName = 'StageStatusItem';
