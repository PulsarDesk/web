import type { PageServerLoad } from './$types';
import { getLatest } from '#lib/server/api.js';
import { detectOs } from '#lib/server/os.js';

export const load: PageServerLoad = async ({ request, fetch }) => {
	const { latest, apiBase } = await getLatest(fetch);
	return {
		os: detectOs(request.headers.get('user-agent') ?? '', request.headers.get('sec-ch-ua-platform')),
		latest,
		apiBase
	};
};
