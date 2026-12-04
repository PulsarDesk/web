import type { PageServerLoad } from './$types';
import { API_BASE } from '#lib/server/api.js';
import { unwrap } from '#lib/status.js';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
	setHeaders({ 'Cache-Control': 'no-store' });
	let status = null;
	try {
		const res = await fetch(`${API_BASE}/status`, { signal: AbortSignal.timeout(3000) });
		if (res.ok) status = unwrap(await res.json());
	} catch {
		/* shown as "not answering" */
	}
	return { apiBase: API_BASE, status };
};
