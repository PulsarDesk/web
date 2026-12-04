import { describe, expect, it } from 'vitest';
import { classify, downloadHref, emptyRelease, pick, type Release } from './releases';

const gh = (name: string) => ({ name, size: 1_000_000, browser_download_url: `https://github.com/x/${name}` });
const DESKTOP = [
	'Pulsar-Setup_0.40.0_x64.exe',
	'Pulsar-Setup_0.40.0_arm64.exe',
	'Pulsar_0.40.0_x64-setup.exe',
	'Pulsar_0.40.0_aarch64.dmg',
	'Pulsar_0.40.0_x64.dmg',
	'Pulsar_0.40.0_amd64.AppImage',
	'Pulsar_0.40.0_amd64.deb',
	'Pulsar-0.40.0-1.x86_64.rpm',
	'Pulsar_0.40.0_aarch64.AppImage',
	'Pulsar_0.40.0_arm64.deb',
	'Pulsar-0.40.0-1.aarch64.rpm',
	'Pulsar_0.40.0_opi5_arm64.deb',
	'Pulsar_0.40.0_x64.dmg.sig',
	'latest.json'
].map(gh);

describe('classify', () => {
	it('maps the real desktop file names and drops the rest', () => {
		const a = classify('desktop', DESKTOP);
		expect(a).toHaveLength(11);
		expect(pick(a, 'windows', 'x64')?.name).toBe('Pulsar-Setup_0.40.0_x64.exe');
		expect(pick(a, 'linux', 'arm64', 'deb')?.name).toBe('Pulsar_0.40.0_arm64.deb');
		expect(pick(a, 'opi5', 'arm64')?.name).toBe('Pulsar_0.40.0_opi5_arm64.deb');
		expect(pick(a, 'macos', 'arm64')?.name).toBe('Pulsar_0.40.0_aarch64.dmg');
	});

	it('maps the APK and the PS5 files', () => {
		expect(classify('mobile', [gh('Pulsar-android.apk')])[0].os).toBe('android');
		const ps5 = classify('ps5', ['host.elf', 'pulsar-app-installer-online.elf', 'pulsar-ps5-v0.7.0.zip'].map(gh));
		expect(ps5.map((x) => x.format)).toEqual(['installer-online', 'host-elf', 'zip']);
	});
});

describe('downloadHref', () => {
	const rel: Release = { ...emptyRelease('desktop'), version: 'v0.40.0', assets: classify('desktop', DESKTOP) };

	it('goes through the API when it answered', () => {
		expect(downloadHref('https://api.pulsardesk.com', 'desktop', rel, 'windows', 'x64', 'exe')).toBe(
			'https://api.pulsardesk.com/download/desktop/windows/x64?format=exe'
		);
	});

	it('links GitHub directly without the API, and the releases page without a file', () => {
		expect(downloadHref(null, 'desktop', rel, 'windows', 'x64', 'exe')).toBe('https://github.com/x/Pulsar-Setup_0.40.0_x64.exe');
		expect(downloadHref('https://api.pulsardesk.com', 'desktop', emptyRelease('desktop'), 'windows', 'x64')).toBe(
			'https://github.com/PulsarDesk/pulsar-desktop/releases/latest'
		);
	});
});
