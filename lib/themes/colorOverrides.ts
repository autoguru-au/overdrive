/**
 * `makeColorOverrideStyles` on a path that imports only the theme, not the
 * components. Import it from here in a vanilla-extract `.css.ts` file, where
 * every style file the import reaches lands in your CSS: through the main entry
 * that would be the CSS of every component.
 *
 * It runs colour maths, so call it at build time or on the server, not in
 * browser code.
 */
export { makeColorOverrideStyles } from '../components/OverdriveProvider/useColorOverrides';
