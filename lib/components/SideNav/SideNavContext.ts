import { createContext, useContext } from 'react';

import type { RailVariants } from './SideNav.css';

/** Which layout the rail is drawn in: `'textIcon'` or `'iconOnly'`. */
export type SideNavType = NonNullable<RailVariants['type']>;

export const SideNavContext = createContext<SideNavType>('textIcon');

/** Reads the layout set by the nearest `SideNav`. */
export const useSideNavType = () => useContext(SideNavContext);

/** True once the rail has changed layout since it was first drawn. */
export const SideNavSwitchedContext = createContext(false);

/**
 * Whether the rail has changed layout since it was first drawn. A label drawn
 * after a switch fades in; one on the first paint is simply there.
 */
export const useSideNavSwitched = () => useContext(SideNavSwitchedContext);

/** False inside a closed section, at any depth. */
export const SideNavShownContext = createContext(true);

/** Whether the rows here are shown, or hidden inside a closed section. */
export const useSideNavShown = () => useContext(SideNavShownContext);

/** True for the rows of a collapsible section. */
export const SideNavNestedContext = createContext(false);

/** Whether the row here sits inside a collapsible section. */
export const useSideNavNested = () => useContext(SideNavNestedContext);
