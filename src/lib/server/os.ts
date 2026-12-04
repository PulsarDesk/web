/** Visitor's platform from the User-Agent (and the Sec-CH-UA-Platform hint when sent). */
import type { OsKey } from '#lib/downloads.js';
export type { OsKey };

export function detectOs(ua: string, platformHint: string | null = null): OsKey {
	const hint = (platformHint ?? '').replace(/"/g, '').toLowerCase();
	if (hint === 'android' || /Android/i.test(ua)) return 'android';
	if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
	if (hint === 'windows' || /Windows|Win64|Win32/i.test(ua)) return 'windows';
	if (hint === 'macos' || /Macintosh|Mac OS X/i.test(ua)) return 'macos';
	if (hint === 'linux' || /Linux|X11|CrOS/i.test(ua)) return 'linux';
	return 'windows';
}
