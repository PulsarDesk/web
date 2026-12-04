import type { RequestHandler } from './$types';
import { SITE_URL } from '#lib/site/seo.js';
import { DOC_SLUGS, docPath } from '#lib/docs.js';
import { SUPPORTED } from '#lib/i18n/negotiate.js';

const PAGES = ['/', '/features', '/security', '/self-host', '/compare', '/download', '/changelog', '/faq', '/status', '/privacy'];

export const GET: RequestHandler = () => {
	const docs = SUPPORTED.flatMap((l) => DOC_SLUGS.map((s) => docPath(l, s)));
	const urls = [...PAGES, ...docs]
		.map((p) => `\t<url><loc>${SITE_URL}${p === '/' ? '' : p}</loc></url>`)
		.join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' }
	});
};
