/* Shape of GET api.pulsardesk.com/status and helpers for the status page. */

export interface DayUp {
	date: string;
	uptime: number | null;
}

export interface StatusData {
	updatedAt: number;
	relay: {
		configured: boolean;
		online: boolean;
		checkedAt: number | null;
		latencyMs: number | null;
		version: string | null;
		uptimeSeconds: number | null;
		relayedSessions: number | null;
		bandwidth: { t: number; in: number; out: number }[];
		relayedToday: number;
		relayedThisMonth: number;
		/* Newer API fields; absent on an older API. */
		devicesOnline?: number | null;
		sessionCapKbps?: number | null;
		sessionCapBytes?: number | null;
		connectionsToday?: number;
		connectionsThisMonth?: number;
		uniqueDevicesToday?: number;
		uniqueDevicesThisMonth?: number;
		days: DayUp[];
	};
	api: { online: boolean; version: string | null; uptimeSeconds: number; days: DayUp[] };
}

export function unwrap(body: unknown): StatusData | null {
	const b = body as { result?: string; data?: StatusData } | null;
	return b && b.result === 'ok' && b.data?.relay ? b.data : null;
}

/** Average uptime over the days that have data, in percent (null when none). */
export function uptimePct(days: DayUp[]): number | null {
	const v = days.map((d) => d.uptime).filter((x): x is number => x !== null);
	if (!v.length) return null;
	const p = (v.reduce((a, b) => a + b, 0) / v.length) * 100;
	return p >= 99.995 ? 100 : Math.floor(p * 100) / 100;
}

/** Bar class for one day: '' ok, 'w' degraded, 'n' no data. */
export function dayClass(u: number | null): string {
	if (u === null) return 'n';
	return u >= 0.995 ? '' : 'w';
}

/** Bytes → [value, unit] with one decimal under 10. */
export function bytes(n: number): [string, string] {
	const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
	let i = 0;
	let v = n;
	while (v >= 1000 && i < units.length - 1) {
		v /= 1000;
		i++;
	}
	return [v < 10 && i > 0 ? v.toFixed(1) : String(Math.round(v)), units[i]];
}

export const mbps = (bps: number): number => bps / 1e6;

/** Chart geometry: viewBox 1000×220, y axis max rounded up to a nice step. */
export function chart(points: { t: number; in: number; out: number }[], now: number) {
	const span = 15 * 60;
	const maxV = Math.max(1, ...points.map((p) => Math.max(mbps(p.in), mbps(p.out))));
	const steps = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];
	const top = (steps.find((s) => s * 4 >= maxV) ?? Math.ceil(maxV / 4)) * 4;
	const x = (t: number) => Math.max(0, Math.min(1000, ((t - (now - span)) / span) * 1000));
	const y = (v: number) => 220 - (v / top) * 220;
	const line = (k: 'in' | 'out') => points.map((p) => `${x(p.t).toFixed(1)},${y(mbps(p[k])).toFixed(1)}`).join(' ');
	const last = points.at(-1);
	return {
		top,
		ticks: [0, 1, 2, 3, 4].map((i) => (top / 4) * (4 - i)),
		inLine: line('in'),
		outLine: line('out'),
		lastIn: last ? { x: x(last.t), y: y(mbps(last.in)) } : null,
		lastOut: last ? { x: x(last.t), y: y(mbps(last.out)) } : null
	};
}
