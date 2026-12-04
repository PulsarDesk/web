/* Comparison table data. Every competitor cell carries the vendor page it comes from.
   Cells stay in English on every language (they quote the vendors' own pages).
   `better: true` marks a cell where that app is ahead of Pulsar.
   Re-check every cell before changing AS_OF. */

import type { MessageKey } from '#lib/i18n/index.js';

export const AS_OF = '2026-12';

export const APPS = ['parsec', 'teamviewer', 'anydesk', 'rustdesk', 'moonlight'] as const;
export type App = (typeof APPS)[number];
export const APP_NAMES: Record<App, string> = {
	parsec: 'Parsec',
	teamviewer: 'TeamViewer',
	anydesk: 'AnyDesk',
	rustdesk: 'RustDesk',
	moonlight: 'Moonlight'
};

export interface Cell {
	text: string;
	src: string;
	better?: boolean;
}

export type RowKey =
	| 'personal'
	| 'openSource'
	| 'account'
	| 'selfHost'
	| 'e2e'
	| 'fps'
	| 'hdr'
	| 'av1'
	| 'controllers'
	| 'platforms'
	| 'telemetry'
	| 'noPorts'
	| 'purpose'
	| 'lossRecovery'
	| 'dualsense'
	| 'upscaling'
	| 'console';

export const ROWS: { key: RowKey; label: MessageKey; us: MessageKey; cells: Record<App, Cell> }[] = [
	{
		key: 'personal',
		label: 'cmp.r.personal',
		us: 'cmp.us.personal',
		cells: {
			parsec: { text: 'Free for non-commercial use; paid plans add features', src: 'https://parsec.app/pricing' },
			teamviewer: {
				text: 'Free for personal use; flags suspected commercial use',
				src: 'https://www.teamviewer.com/en-us/global/support/knowledge-base/teamviewer-classic/licensing/personal-use/commercial-use-suspected/'
			},
			anydesk: { text: 'Free for personal use; commercial use is paid', src: 'https://anydesk.com/en/commercial-use' },
			rustdesk: { text: 'Free; paid Pro server', src: 'https://rustdesk.com/pricing/' },
			moonlight: { text: 'Free; no paid tiers', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'openSource',
		label: 'cmp.r.openSource',
		us: 'cmp.us.openSource',
		cells: {
			parsec: { text: 'No', src: 'https://parsec.app/pricing' },
			teamviewer: { text: 'No', src: 'https://www.teamviewer.com/en/pricing/' },
			anydesk: { text: 'No', src: 'https://anydesk.com/en/terms' },
			rustdesk: { text: 'Yes · AGPLv3 (Pro server closed)', src: 'https://github.com/rustdesk/rustdesk' },
			moonlight: { text: 'Yes · GPLv3 (Sunshine host too)', src: 'https://github.com/moonlight-stream/moonlight-qt' }
		}
	},
	{
		key: 'account',
		label: 'cmp.r.account',
		us: 'cmp.us.account',
		cells: {
			parsec: { text: 'Yes', src: 'https://support.parsec.app/hc/en-us/articles/32361325090836-Sign-Up' },
			teamviewer: {
				text: 'Yes, to connect out',
				src: 'https://www.teamviewer.com/en/global/support/knowledge-base/teamviewer-remote/account/account-verification-requirement/'
			},
			anydesk: { text: 'No (optional)', src: 'https://support.anydesk.com/docs/creating-and-using-an-anydesk-account' },
			rustdesk: {
				text: 'On the public server, to connect out; not on your own server',
				src: 'https://github.com/rustdesk/rustdesk/wiki/Login-required-for-public-server'
			},
			moonlight: { text: 'No (Sunshine host has a local login)', src: 'https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html' }
		}
	},
	{
		key: 'selfHost',
		label: 'cmp.r.selfHost',
		us: 'cmp.us.selfHost',
		cells: {
			parsec: { text: 'Relay on the Enterprise plan', src: 'https://parsec.app/pricing' },
			teamviewer: {
				text: 'No',
				src: 'https://www.teamviewer.com/en/global/support/knowledge-base/teamviewer-tensor/what-is-teamviewer-tensor/'
			},
			anydesk: { text: 'Paid on-premises edition', src: 'https://support.anydesk.com/docs/on-premises' },
			rustdesk: { text: 'Yes · free server', src: 'https://rustdesk.com/docs/en/' },
			moonlight: { text: 'Port forwarding, IPv6 or a VPN', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'e2e',
		label: 'cmp.r.e2e',
		us: 'cmp.us.e2e',
		cells: {
			parsec: { text: 'Yes (vendor claim)', src: 'https://parsec.app/security' },
			teamviewer: {
				text: 'Yes (vendor claim)',
				src: 'https://www.teamviewer.com/en/global/support/knowledge-base/teamviewer-remote/security/security-statement/'
			},
			anydesk: { text: 'TLS-encrypted; no end-to-end claim found', src: 'https://support.anydesk.com/docs/security-tips' },
			rustdesk: { text: 'Yes, except direct-IP mode', src: 'https://rustdesk.com/docs/en/' },
			moonlight: { text: 'Optional; off by default on LAN (Sunshine)', src: 'https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html' }
		}
	},
	{
		key: 'fps',
		label: 'cmp.r.fps',
		us: 'cmp.us.fps',
		cells: {
			parsec: { text: '60 fps listed', src: 'https://parsec.app/pricing' },
			teamviewer: {
				text: 'Not stated',
				src: 'https://www.teamviewer.com/en-us/global/support/knowledge-base/teamviewer-remote/remote-control/remote-session-toolbar/'
			},
			anydesk: { text: 'Up to 60 fps', src: 'https://anydesk.com/en/performance' },
			rustdesk: {
				text: 'Up to 120 fps (setting)',
				src: 'https://rustdesk.com/docs/en/self-host/client-configuration/advanced-settings/'
			},
			moonlight: { text: 'Up to 120 fps', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'hdr',
		label: 'cmp.r.hdr',
		us: 'cmp.us.hdr',
		cells: {
			parsec: {
				text: 'Experimental 10-bit colour; no HDR',
				src: 'https://support.parsec.app/hc/en-us/articles/32381785123860-Improve-Stream-Quality-and-Color-Accuracy'
			},
			teamviewer: {
				text: 'Not stated',
				src: 'https://www.teamviewer.com/en-us/global/support/knowledge-base/teamviewer-remote/remote-control/remote-session-toolbar/'
			},
			anydesk: { text: 'Not stated', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Not stated', src: 'https://rustdesk.com/docs/en/' },
			moonlight: { text: 'Yes (4K HDR)', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'av1',
		label: 'cmp.r.av1',
		us: 'cmp.us.av1',
		cells: {
			parsec: {
				text: 'Not stated (H.264, H.265)',
				src: 'https://support.parsec.app/hc/en-us/articles/32381785123860-Improve-Stream-Quality-and-Color-Accuracy'
			},
			teamviewer: {
				text: 'Not stated',
				src: 'https://www.teamviewer.com/en/global/support/knowledge-base/teamviewer-remote/security/security-statement/'
			},
			anydesk: { text: 'Not stated (own codec)', src: 'https://anydesk.com/en/performance' },
			rustdesk: { text: 'Yes (software)', src: 'https://rustdesk.com/docs/en/' },
			moonlight: { text: 'Yes (with Sunshine)', src: 'https://github.com/moonlight-stream/moonlight-qt' }
		}
	},
	{
		key: 'controllers',
		label: 'cmp.r.controllers',
		us: 'cmp.us.controllers',
		cells: {
			parsec: { text: 'Yes, all plans', src: 'https://parsec.app/pricing' },
			teamviewer: {
				text: 'Not stated',
				src: 'https://www.teamviewer.com/en-us/global/support/knowledge-base/teamviewer-remote/remote-control/remote-session-toolbar/'
			},
			anydesk: { text: 'Not stated', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Not stated', src: 'https://rustdesk.com/docs/en/' },
			moonlight: { text: 'Up to 16, force feedback, motion', src: 'https://github.com/moonlight-stream/moonlight-qt' }
		}
	},
	{
		key: 'platforms',
		label: 'cmp.r.platforms',
		us: 'cmp.us.platforms',
		cells: {
			parsec: { text: 'Host: Windows, macOS. Client: also Linux, Android, web', src: 'https://parsec.app/downloads' },
			teamviewer: {
				text: 'Windows, macOS, Linux, ChromeOS, Android, iOS',
				src: 'https://www.teamviewer.com/en/download/',
				better: true
			},
			anydesk: {
				text: 'Windows, macOS, Linux, Android, iOS, ChromeOS',
				src: 'https://support.anydesk.com/docs/supported-operating-systems',
				better: true
			},
			rustdesk: { text: 'Windows, macOS, Linux, Android, iOS, web', src: 'https://rustdesk.com/docs/en/', better: true },
			moonlight: { text: 'Client: Windows, macOS, Linux, Android, iOS, Apple TV and more. Host (Sunshine): Windows, macOS, Linux', src: 'https://moonlight-stream.org/', better: true }
		}
	},
	{
		key: 'telemetry',
		label: 'cmp.r.telemetry',
		us: 'cmp.us.telemetry',
		cells: {
			parsec: { text: "Covered by Unity's privacy policy", src: 'https://unity.com/legal/privacy-policy' },
			teamviewer: {
				text: 'Analyses usage and connection data',
				src: 'https://www.teamviewer.com/en/legal/privacy-and-cookies/'
			},
			anydesk: { text: 'Usage data with opt-in', src: 'https://anydesk.com/en/privacy' },
			rustdesk: { text: 'Processes app and session stats', src: 'https://rustdesk.com/privacy.html' },
			moonlight: { text: 'Not stated', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'noPorts',
		label: 'cmp.r.noPorts',
		us: 'cmp.us.noPorts',
		cells: {
			parsec: { text: 'Peer-to-peer on all plans; relay only on Enterprise', src: 'https://parsec.app/pricing' },
			teamviewer: { text: 'Yes; method not stated', src: 'https://www.teamviewer.com/en/products/remote/' },
			anydesk: { text: 'Not stated', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Yes · hole punching, then relay', src: 'https://github.com/rustdesk/rustdesk' },
			moonlight: { text: 'No · port forwarding, IPv6 or a VPN', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'purpose',
		label: 'cmp.r.purpose',
		us: 'cmp.us.purpose',
		cells: {
			parsec: { text: 'Both', src: 'https://parsec.app/features' },
			teamviewer: { text: 'Remote support', src: 'https://www.teamviewer.com/en/products/remote/' },
			anydesk: { text: 'Remote desktop', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Remote desktop', src: 'https://github.com/rustdesk/rustdesk' },
			moonlight: { text: 'Game streaming', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'lossRecovery',
		label: 'cmp.r.lossRecovery',
		us: 'cmp.us.lossRecovery',
		cells: {
			parsec: { text: 'Not stated', src: 'https://parsec.app/features' },
			teamviewer: { text: 'Not stated', src: 'https://www.teamviewer.com/en/products/remote/' },
			anydesk: { text: 'Not stated', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Not stated', src: 'https://github.com/rustdesk/rustdesk' },
			moonlight: { text: 'Not stated', src: 'https://github.com/moonlight-stream/moonlight-docs/wiki/Frequently-Asked-Questions' }
		}
	},
	{
		key: 'dualsense',
		label: 'cmp.r.dualsense',
		us: 'cmp.us.dualsense',
		cells: {
			parsec: { text: 'Gamepads; DualSense features not stated', src: 'https://parsec.app/pricing' },
			teamviewer: { text: 'Not stated', src: 'https://www.teamviewer.com/en/products/remote/' },
			anydesk: { text: 'Not stated', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Not stated', src: 'https://github.com/rustdesk/rustdesk' },
			moonlight: { text: 'DualSense emulation with Sunshine; Windows needs a separately licensed driver', src: 'https://github.com/LizardByte/Sunshine' }
		}
	},
	{
		key: 'upscaling',
		label: 'cmp.r.upscaling',
		us: 'cmp.us.upscaling',
		cells: {
			parsec: { text: 'Not stated', src: 'https://parsec.app/features' },
			teamviewer: { text: 'Not stated', src: 'https://www.teamviewer.com/en/products/remote/' },
			anydesk: { text: 'Not stated', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Not stated', src: 'https://github.com/rustdesk/rustdesk' },
			moonlight: { text: 'Not stated', src: 'https://moonlight-stream.org/' }
		}
	},
	{
		key: 'console',
		label: 'cmp.r.console',
		us: 'cmp.us.console',
		cells: {
			parsec: { text: 'Not stated', src: 'https://parsec.app/features' },
			teamviewer: { text: 'No', src: 'https://www.teamviewer.com/en/products/remote/' },
			anydesk: { text: 'Not stated', src: 'https://anydesk.com/en/features' },
			rustdesk: { text: 'Not stated', src: 'https://github.com/rustdesk/rustdesk' },
			moonlight: { text: 'Client on Xbox; homebrew ports', src: 'https://moonlight-stream.org/', better: true }
		}
	}
];

const ORDER: RowKey[] = [
	'personal',
	'openSource',
	'account',
	'noPorts',
	'selfHost',
	'e2e',
	'purpose',
	'fps',
	'lossRecovery',
	'hdr',
	'av1',
	'upscaling',
	'controllers',
	'dualsense',
	'platforms',
	'console',
	'telemetry'
];
ROWS.sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key));

/** Rows shown in the short table on the home page. */
export const HOME_ROWS: RowKey[] = ['personal', 'openSource', 'noPorts', 'purpose', 'e2e', 'lossRecovery'];

/** Footnote number for a cell (1-based, row-major), used to link to the sources list. */
export function footnote(rowIndex: number, appIndex: number): number {
	return rowIndex * APPS.length + appIndex + 1;
}
