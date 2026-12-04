import type { PageServerLoad } from './$types';
import { getHistory } from '#lib/server/api.js';
import { renderMarkdown } from '#lib/server/markdown.js';
import { releasesUrl, type Product } from '#lib/releases.js';

const PRODUCTS: Product[] = ['desktop', 'mobile', 'ps5'];

export const load: PageServerLoad = async ({ url, fetch, setHeaders }) => {
	const q = url.searchParams.get('p');
	const product: Product = PRODUCTS.includes(q as Product) ? (q as Product) : 'desktop';
	const history = await getHistory(fetch, product);
	setHeaders({ 'Cache-Control': 'public, max-age=300' });
	return {
		product,
		releasesUrl: releasesUrl(product),
		releases: history.slice(0, 15).map((r) => ({
			version: r.version,
			publishedAt: r.publishedAt,
			url: r.url,
			// semantic-release repeats the version as the first heading; the page shows it already.
			html: renderMarkdown(r.notes.replace(/^#{1,3} \[?[\d.]+\]?.*\n+/, ''))
		}))
	};
};
