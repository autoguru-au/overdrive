export const isChromatic = (): boolean =>
	typeof globalThis !== 'undefined' &&
	/chromatic=true/.test(globalThis.location.href);
