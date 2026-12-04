import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { docIndex, getDoc, translatedLangs } from '#lib/server/docs.js';
import { DOC_SLUGS, docPath } from '#lib/docs.js';
import { isLang, translate } from '#lib/i18n/index.js';

export const load: PageServerLoad = ({ params, locals, setHeaders }) => {
	if (!isLang(params.lang)) {
		// /docs/install → /docs/<lang>/install
		if (DOC_SLUGS.includes(params.lang)) redirect(302, docPath(locals.lang, params.lang));
		error(404, 'Not found');
	}
	const lang = params.lang;
	const slug = params.slug ?? 'index';
	if (slug === 'index' && params.slug) redirect(301, docPath(lang, 'index'));
	const labels = {
		NOTE: translate(lang, 'common.note'),
		WARNING: translate(lang, 'common.warning'),
		EXPERIMENTAL: translate(lang, 'common.experimental')
	};
	const doc = getDoc(lang, slug, labels);
	if (!doc) error(404, 'Not found');
	setHeaders({ 'Cache-Control': 'public, max-age=600' });
	const alternates = Object.fromEntries(translatedLangs(slug).map((l) => [l, docPath(l, slug)]));
	return { lang, doc, index: docIndex(lang, labels), alternates };
};
