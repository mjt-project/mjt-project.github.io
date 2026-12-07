/// <reference types="astro/client" />

interface Window {
	__mjtThemeBound?: boolean;
	StarlightThemeProvider?: {
		updatePickers?: (theme?: string) => void;
	};
}
