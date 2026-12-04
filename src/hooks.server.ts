import type { Handle } from '@sveltejs/kit/hooks';
import { redirect } from '@sveltejs/kit';
import { isLang, pickLang } from '#lib/i18n/negotiate.js';

const YEAR = 60 * 60 * 24 * 365;

export const handle: Handle = async ({ event, resolve }) => {
	// `?lang=xx` (the language menu without JavaScript): remember it, then drop the param.
	const q = event.url.searchParams.get('lang');
	if (q !== null && event.request.method === 'GET') {
		if (isLang(q)) event.cookies.set('pulsar-lang', q, { path: '/', maxAge: YEAR, sameSite: 'lax', httpOnly: false });
		const clean = new URL(event.url);
		clean.searchParams.delete('lang');
		redirect(303, clean.pathname + clean.search);
	}

	event.locals.lang = pickLang(event.cookies.get('pulsar-lang'), event.request.headers.get('accept-language'));
	// Docs URLs carry the language (/docs/<lang>/…): the page and the site chrome follow it.
	const docLang = event.url.pathname.match(/^\/docs\/([a-z]{2})(\/|$)/)?.[1];
	if (isLang(docLang) && docLang !== event.locals.lang) {
		event.locals.lang = docLang;
		event.cookies.set('pulsar-lang', docLang, { path: '/', maxAge: YEAR, sameSite: 'lax', httpOnly: false });
	}
	const res = await resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.lang)
	});
	res.headers.set('Vary', 'Cookie, Accept-Language');
	res.headers.set('X-Content-Type-Options', 'nosniff');
	res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	return res;
};
