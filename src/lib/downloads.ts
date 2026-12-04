import { downloadHref, latestUrl, pick, sizeMB, type Latest, type Product } from './releases';

export type OsKey = 'windows' | 'macos' | 'linux' | 'android' | 'ios';

export const OS_NAMES: Record<OsKey, string> = {
	windows: 'Windows',
	macos: 'macOS',
	linux: 'Linux',
	android: 'Android',
	ios: 'iOS'
};

export interface DlLink {
	label: string;
	sub: string;
	href: string;
	mb: number | null;
}

function link(
	latest: Latest,
	apiBase: string | null,
	product: Product,
	os: string,
	arch: string,
	format: string | undefined,
	label: string,
	sub: string
): DlLink {
	const a = pick(latest[product].assets, os, arch, format);
	return {
		label,
		sub,
		href: downloadHref(apiBase, product, latest[product], os, arch, format),
		mb: a ? sizeMB(a.size) : null
	};
}

/** Main button + alternative for a detected OS. iOS has none. */
export function primaryFor(os: OsKey, latest: Latest, apiBase: string | null): { primary: DlLink; alt: DlLink | null } | null {
	const L = (p: Product, o: string, a: string, f: string | undefined, label: string, sub: string) =>
		link(latest, apiBase, p, o, a, f, label, sub);
	switch (os) {
		case 'windows':
			return {
				primary: L('desktop', 'windows', 'x64', 'exe', 'x64', 'setup.exe'),
				alt: L('desktop', 'windows', 'arm64', 'exe', 'ARM64', 'setup.exe')
			};
		case 'macos':
			return {
				primary: L('desktop', 'macos', 'arm64', 'dmg', 'Apple Silicon', '.dmg'),
				alt: L('desktop', 'macos', 'x64', 'dmg', 'Intel', '.dmg')
			};
		case 'linux':
			return {
				primary: L('desktop', 'linux', 'x64', 'appimage', 'AppImage', 'x64'),
				alt: L('desktop', 'linux', 'x64', 'deb', '.deb', 'x64')
			};
		case 'android':
			return { primary: L('mobile', 'android', 'universal', 'apk', 'APK', 'universal'), alt: null };
		default:
			return null;
	}
}

/** Every file group on the download page. */
export function allGroups(latest: Latest, apiBase: string | null) {
	const L = (p: Product, o: string, a: string, f: string | undefined, label: string, sub: string) =>
		link(latest, apiBase, p, o, a, f, label, sub);
	return {
		windows: [L('desktop', 'windows', 'x64', 'exe', 'x64', 'setup.exe'), L('desktop', 'windows', 'arm64', 'exe', 'ARM64', 'setup.exe')],
		macos: [L('desktop', 'macos', 'arm64', 'dmg', 'Apple Silicon', '.dmg'), L('desktop', 'macos', 'x64', 'dmg', 'Intel', '.dmg')],
		linux: [
			L('desktop', 'linux', 'x64', 'appimage', 'AppImage', 'x64'),
			L('desktop', 'linux', 'arm64', 'appimage', 'AppImage', 'arm64'),
			L('desktop', 'linux', 'x64', 'deb', '.deb', 'x64'),
			L('desktop', 'linux', 'arm64', 'deb', '.deb', 'arm64'),
			L('desktop', 'linux', 'x64', 'rpm', '.rpm', 'x64'),
			L('desktop', 'linux', 'arm64', 'rpm', '.rpm', 'arm64')
		],
		opi5: [L('desktop', 'opi5', 'arm64', 'deb', '.deb', 'arm64')],
		android: [L('mobile', 'android', 'universal', 'apk', 'APK', '')],
		ps5: [
			L('ps5', 'ps5', 'ps5', 'installer-online', '', 'pulsar-app-installer-online.elf'),
			L('ps5', 'ps5', 'ps5', 'installer-offline', '', 'pulsar-app-installer-offline.elf')
		],
		desktopAll: latest.desktop.version ? latest.desktop.url : latestUrl('desktop'),
		ps5All: latest.ps5.version ? latest.ps5.url : latestUrl('ps5')
	};
}
