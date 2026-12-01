import { createContext } from 'react';

import type { DescriptionListVariants } from './DescriptionList.css';

/** The list's `size`, so each item sets its type with `typography()`. */
export const DescriptionListContext =
	createContext<NonNullable<DescriptionListVariants['size']>>('standard');
