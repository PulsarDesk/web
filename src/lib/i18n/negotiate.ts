/* Server-safe language negotiation (no browser imports — used by hooks.server). */

export type Lang = 'en' | 'tr' | 'kk' | 'ru';

export const SUPPORTED: readonly Lang[] = ['en', 'tr', 'kk', 'ru'];

/** Language menu entries, in each language's own name. */
export const LANGS: { code: Lang; name: string }[] = [
	{ code: 'en', name: 'English' },
	{ code: 'tr', name: 'Türkçe' },
	{ code: 'kk', name: 'Қазақша' },
	{ code: 'ru', name: 'Русский' }
];

export function isLang(v: unknown): v is Lang {
	return (SUPPORTED as readonly string[]).includes(v as string);
}

/** Saved cookie wins; otherwise the first supported Accept-Language entry; EN default. */
export function pickLang(cookieValue: string | undefined, acceptLanguage: string | null): Lang {
	if (isLang(cookieValue)) return cookieValue;
	if (acceptLanguage) {
		for (const part of acceptLanguage.split(',')) {
			const base = part.split(';')[0].trim().toLowerCase().split('-')[0];
			if (isLang(base)) return base;
		}
	}
	return 'en';
}
