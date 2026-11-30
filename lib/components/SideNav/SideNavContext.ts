import { createContext, useContext } from 'react';

import type { RailVariants } from './SideNav.css';

/** Which layout the rail is drawn in: `'textIcon'` or `'iconOnly'`. */
export type SideNavType = NonNullable<RailVariants['type']>;

export const SideNavContext = createContext<SideNavType>('textIcon');

/** Reads the layout set by the nearest `SideNav`. */
export const useSideNavType = () => useContext(SideNavContext);
