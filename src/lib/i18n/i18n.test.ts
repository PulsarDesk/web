import { get } from 'svelte/store';
import { afterEach, describe, expect, it } from 'vitest';
import { LANGS, lang, pickLang, setLang, t, translate, type Lang, type MessageKey } from '#lib/i18n/index.js';
import { DICTS } from './dicts';

const ALL: Lang[] = ['en', 'tr', 'kk', 'ru'];

afterEach(() => lang.set('en'));

describe('dictionaries', () => {
	it('cover exactly the four languages', () => {
		expect(Object.keys(DICTS).sort()).toEqual([...ALL].sort());
		expect(LANGS.map((l) => l.code).sort()).toEqual([...ALL].sort());
	});

	it.each(ALL)('%s only uses keys that exist in English', (code) => {
		const en = new Set(Object.keys(DICTS.en));
		for (const k of Object.keys(DICTS[code])) expect(en.has(k), `${code}:${k}`).toBe(true);
	});

	it.each(ALL)('%s has no empty values', (code) => {
		for (const [k, v] of Object.entries(DICTS[code])) expect(v, `${code}:${k}`).toBeTruthy();
	});

	it.each(['tr', 'kk', 'ru'] as Lang[])('%s translates almost every key', (code) => {
		const total = Object.keys(DICTS.en).length;
		expect(Object.keys(DICTS[code]).length / total).toBeGreaterThan(0.85);
	});

	it.each(ALL)('%s keeps every {placeholder} of the English string', (code) => {
		for (const [k, v] of Object.entries(DICTS[code])) {
			const need = (DICTS.en[k as MessageKey] ?? '').match(/\{[a-z]+\}/g) ?? [];
			for (const p of need) expect(v, `${code}:${k}`).toContain(p);
		}
	});
});

describe('translate', () => {
	it('falls back to English for a missing key', () => {
		expect(translate('kk', 'plat.windows')).toBe('Windows');
	});

	it('fills placeholders', () => {
		expect(translate('en', 'dl.for', { os: 'Linux' })).toBe('Pulsar for Linux');
		expect(translate('tr', 'dl.for', { os: 'Linux' })).toBe('Linux için Pulsar');
	});

	it('follows the lang store', () => {
		setLang('tr');
		expect(get(t)('nav.download')).toBe('İndir');
		setLang('ru');
		expect(get(t)('nav.download')).not.toBe('Download');
	});
});

describe('pickLang', () => {
	it('prefers the cookie, then Accept-Language, then English', () => {
		expect(pickLang('kk', 'tr-TR,tr;q=0.9')).toBe('kk');
		expect(pickLang(undefined, 'ru-RU,ru;q=0.9,en;q=0.8')).toBe('ru');
		expect(pickLang(undefined, 'de-DE,fr;q=0.9')).toBe('en');
		expect(pickLang('xx', null)).toBe('en');
	});
});
