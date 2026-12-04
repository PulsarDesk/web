import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

/** /docs → /docs/<negotiated language>/ */
export const load: PageServerLoad = ({ locals }) => {
	redirect(302, `/docs/${locals.lang}`);
};
