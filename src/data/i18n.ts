export type Locale = 'vi' | 'en';

export interface NavItem {
	key: 'home' | 'mjt-box' | 'docs' | 'about';
	label: string;
	href: string;
}

export const NAV_ITEMS: Record<Locale, NavItem[]> = {
	vi: [
		{ key: 'home', label: 'Tổng quan', href: '/' },
		{ key: 'mjt-box', label: 'MJT Box', href: '/mjt-box/' },
		{ key: 'docs', label: 'Tài liệu', href: '/docs/' },
		{ key: 'about', label: 'Về dự án', href: '/about/' },
	],
	en: [
		{ key: 'home', label: 'Overview', href: '/en/' },
		{ key: 'mjt-box', label: 'MJT Box', href: '/en/mjt-box/' },
		{ key: 'docs', label: 'Docs', href: '/en/docs/' },
		{ key: 'about', label: 'About', href: '/en/about/' },
	],
};

export function detectLocaleFromPath(pathname: string): Locale {
	return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'vi';
}

export function getAlternateLocaleUrl(pathname: string, targetLocale: Locale): string {
	let clean = pathname || '/';
	if (!clean.startsWith('/')) clean = '/' + clean;
	if (!clean.endsWith('/')) clean = clean + '/';

	const currentlyEn = clean === '/en/' || clean.startsWith('/en/');
	if (targetLocale === 'en') {
		if (currentlyEn) return clean;
		return clean === '/' ? '/en/' : `/en${clean}`;
	}
	if (!currentlyEn) return clean;
	const stripped = clean.replace(/^\/en/, '');
	return stripped === '' ? '/' : stripped;
}
