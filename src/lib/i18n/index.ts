import { derived, writable } from 'svelte/store';
import { browser } from '$app/env';
import { DICTS } from './dicts';
import type { MessageKey } from './messages/en';
import { isLang, type Lang } from './negotiate';

export { isLang, pickLang, SUPPORTED, LANGS, type Lang } from './negotiate';
export type { MessageKey } from './messages/en';

export const COOKIE = 'pulsar-lang';

/** Current UI language. The server negotiates it per request (cookie, then
 *  Accept-Language, then EN) and +layout.svelte seeds this store from it. */
export const lang = writable<Lang>('en');

export type Vars = Record<string, string | number>;

/** Look up a key in a language, falling back to English, then to the key. */
export function translate(l: Lang, key: MessageKey, vars?: Vars): string {
	let s: string = DICTS[l][key] ?? DICTS.en[key] ?? key;
	if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
	return s;
}

/** Translator store: `$t('home.title1')`, `$t('dl.for', { os: 'Linux' })`. */
export const t = derived(lang, (l) => (key: MessageKey, vars?: Vars) => translate(l, key, vars));

/** Switch language: update the store, <html lang> and the cookie the server reads next. */
export function setLang(l: Lang): void {
	if (!isLang(l)) return;
	lang.set(l);
	if (browser) {
		document.documentElement.lang = l;
		document.cookie = `${COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
	}
}
