/* Server-side data access: the Pulsar API first, GitHub as the fallback.
   Results are cached in the isolate so neither service is hit on every request. */

import { PULSAR_API } from '$app/env/private';
import { classify, emptyRelease, latestUrl, REPOS, type Latest, type Product, type Release } from '#lib/releases.js';

type Fetch = typeof fetch;

export const API_BASE: string = PULSAR_API;
const TTL = 5 * 60_000;
const PRODUCTS: Product[] = ['desktop', 'mobile', 'ps5'];

const cache = new Map<string, { at: number; value: unknown }>();

async function cached<T>(key: string, load: () => Promise<T | null>): Promise<T | null> {
	const hit = cache.get(key);
	if (hit && Date.now() - hit.at < TTL) return hit.value as T;
	const value = await load();
	if (value !== null) cache.set(key, { at: Date.now(), value });
	else if (hit) return hit.value as T; // stale beats nothing
	return value;
}

async function getJson(fetch: Fetch, url: string, ms = 4000): Promise<unknown | null> {
	try {
		const res = await fetch(url, {
			signal: AbortSignal.timeout(ms),
			headers: { Accept: 'application/json', 'User-Agent': 'pulsardesk-web' }
		});
		if (!res.ok) return null;
		return await res.json();
	} catch {
		return null;
	}
}

/** Unwrap Parsek's `{result:"ok", data}` envelope. */
function data<T>(body: unknown): T | null {
	if (body && typeof body === 'object' && (body as { result?: string }).result === 'ok') {
		return (body as { data: T }).data;
	}
	return null;
}

interface GhRelease {
	tag_name: string;
	published_at: string;
	html_url: string;
	body: string | null;
	prerelease: boolean;
	draft: boolean;
	assets: { name: string; size: number; browser_download_url: string }[];
}

const fromGithub = (p: Product, r: GhRelease): Release => ({
	version: r.tag_name,
	publishedAt: r.published_at,
	url: r.html_url,
	notes: r.body ?? '',
	assets: classify(p, r.assets)
});

export interface LatestResult {
	latest: Latest;
	/** API base when the API answered, so download links can go through it. */
	apiBase: string | null;
}

export async function getLatest(fetch: Fetch): Promise<LatestResult> {
	const viaApi = await cached('api:latest', async () => data<Latest>(await getJson(fetch, `${API_BASE}/releases/latest`)));
	if (viaApi && PRODUCTS.every((p) => viaApi[p])) {
		const latest = Object.fromEntries(
			PRODUCTS.map((p) => [p, viaApi[p].version ? { ...viaApi[p], url: viaApi[p].url ?? latestUrl(p) } : emptyRelease(p)])
		) as Latest;
		return { latest, apiBase: API_BASE };
	}
	const entries = await Promise.all(
		PRODUCTS.map(async (p) => {
			const r = await cached(`gh:latest:${p}`, async () => {
				const body = (await getJson(fetch, `https://api.github.com/repos/${REPOS[p]}/releases/latest`)) as GhRelease | null;
				return body?.tag_name ? fromGithub(p, body) : null;
			});
			return [p, r ?? emptyRelease(p)] as const;
		})
	);
	return { latest: Object.fromEntries(entries) as Latest, apiBase: null };
}

export async function getHistory(fetch: Fetch, p: Product): Promise<Release[]> {
	const viaApi = await cached(`api:hist:${p}`, async () => {
		const d = data<{ releases: (Release & { prerelease: boolean })[] }>(await getJson(fetch, `${API_BASE}/releases/${p}`));
		return d ? d.releases.filter((r) => !r.prerelease).map((r) => ({ ...r, assets: [] })) : null;
	});
	if (viaApi) return viaApi;
	const gh = await cached(`gh:hist:${p}`, async () => {
		const body = (await getJson(fetch, `https://api.github.com/repos/${REPOS[p]}/releases?per_page=20`)) as GhRelease[] | null;
		return Array.isArray(body) ? body.filter((r) => !r.draft && !r.prerelease).map((r) => fromGithub(p, r)) : null;
	});
	return gh ?? [];
}

/** For tests. */
export function _clearCache(): void {
	cache.clear();
}
