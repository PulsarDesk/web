/* Release data shared by the server loaders and the pages.
   The API (api.pulsardesk.com, PulsarDesk/api) is the primary source; when it is down the
   server falls back to the GitHub API and classifies the files with the same rules
   (keep RULES in step with AssetClassifier in the api repo). */

export type Product = 'desktop' | 'mobile' | 'ps5';

export const REPOS: Record<Product, string> = {
	desktop: 'PulsarDesk/pulsar-desktop',
	mobile: 'PulsarDesk/pulsar-mobile',
	ps5: 'PulsarDesk/pulsar-embedded'
};

export const releasesUrl = (p: Product): string => `https://github.com/${REPOS[p]}/releases`;
export const latestUrl = (p: Product): string => `https://github.com/${REPOS[p]}/releases/latest`;

export interface Asset {
	name: string;
	size: number;
	url: string;
	os: string;
	arch: string;
	format: string;
}

export interface Release {
	version: string | null;
	publishedAt: string | null;
	url: string;
	notes: string;
	assets: Asset[];
}

export type Latest = Record<Product, Release>;

const RULES: { product: Product; re: RegExp; os: string; arch: string; format: string }[] = [
	{ product: 'desktop', re: /^Pulsar-Setup_.+_x64\.exe$/, os: 'windows', arch: 'x64', format: 'exe' },
	{ product: 'desktop', re: /^Pulsar-Setup_.+_arm64\.exe$/, os: 'windows', arch: 'arm64', format: 'exe' },
	{ product: 'desktop', re: /_aarch64\.dmg$/, os: 'macos', arch: 'arm64', format: 'dmg' },
	{ product: 'desktop', re: /_x64\.dmg$/, os: 'macos', arch: 'x64', format: 'dmg' },
	{ product: 'desktop', re: /_amd64\.AppImage$/, os: 'linux', arch: 'x64', format: 'appimage' },
	{ product: 'desktop', re: /_amd64\.deb$/, os: 'linux', arch: 'x64', format: 'deb' },
	{ product: 'desktop', re: /\.x86_64\.rpm$/, os: 'linux', arch: 'x64', format: 'rpm' },
	{ product: 'desktop', re: /_aarch64\.AppImage$/, os: 'linux', arch: 'arm64', format: 'appimage' },
	{ product: 'desktop', re: /^(?!.*_opi5_).*_arm64\.deb$/, os: 'linux', arch: 'arm64', format: 'deb' },
	{ product: 'desktop', re: /\.aarch64\.rpm$/, os: 'linux', arch: 'arm64', format: 'rpm' },
	{ product: 'desktop', re: /_opi5_arm64\.deb$/, os: 'opi5', arch: 'arm64', format: 'deb' },
	{ product: 'mobile', re: /^(?!.*hostcontrol).*\.apk$/i, os: 'android', arch: 'universal', format: 'apk' },
	{ product: 'ps5', re: /^pulsar-app-installer-online\.elf$/, os: 'ps5', arch: 'ps5', format: 'installer-online' },
	{ product: 'ps5', re: /^pulsar-app-installer-offline\.elf$/, os: 'ps5', arch: 'ps5', format: 'installer-offline' },
	{ product: 'ps5', re: /^host\.elf$/, os: 'ps5', arch: 'ps5', format: 'host-elf' },
	{ product: 'ps5', re: /^pulsar-ps5-.+\.zip$/, os: 'ps5', arch: 'ps5', format: 'zip' }
];

/** Classify GitHub release files; unknown files are dropped. Sorted by rule order. */
export function classify(product: Product, files: { name: string; size: number; browser_download_url: string }[]): Asset[] {
	const out: { i: number; a: Asset }[] = [];
	for (const f of files) {
		const i = RULES.findIndex((r) => r.product === product && r.re.test(f.name));
		if (i < 0) continue;
		const r = RULES[i];
		out.push({ i, a: { name: f.name, size: f.size, url: f.browser_download_url, os: r.os, arch: r.arch, format: r.format } });
	}
	return out.sort((x, y) => x.i - y.i).map((x) => x.a);
}

export function pick(assets: Asset[], os: string, arch: string, format?: string): Asset | undefined {
	return assets.find((a) => a.os === os && a.arch === arch && (!format || a.format === format));
}

export const emptyRelease = (p: Product): Release => ({
	version: null,
	publishedAt: null,
	url: latestUrl(p),
	notes: '',
	assets: []
});

/** Download link for one file. Through the API (it redirects to GitHub and counts the
 *  download as a per-day total) when the API answered; else straight to GitHub. */
export function downloadHref(
	apiBase: string | null,
	product: Product,
	release: Release,
	os: string,
	arch: string,
	format?: string
): string {
	const a = pick(release.assets, os, arch, format);
	if (apiBase && a) return `${apiBase}/download/${product}/${os}/${arch}${format ? `?format=${format}` : ''}`;
	return a?.url ?? latestUrl(product);
}

export const sizeMB = (bytes: number): number => Math.round(bytes / 1024 / 1024);
