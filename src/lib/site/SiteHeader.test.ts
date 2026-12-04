import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { get } from 'svelte/store';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { lang } from '#lib/i18n/index.js';
import SiteHeader from './SiteHeader.svelte';

vi.mock('$app/state', () => ({ page: { url: new URL('https://pulsardesk.com/features') } }));

beforeEach(() => lang.set('tr'));

describe('SiteHeader', () => {
	it('shows the nav in the current language and marks the current page', () => {
		render(SiteHeader);
		const nav = screen.getAllByRole('navigation')[0];
		const link = within(nav).getByRole('link', { name: 'Özellikler' });
		expect(link).toHaveAttribute('aria-current', 'page');
		expect(screen.getByRole('button', { name: /Dil: Türkçe/ })).toHaveTextContent('TR');
	});

	it('opens the language menu with all four languages', async () => {
		render(SiteHeader);
		await fireEvent.click(screen.getByRole('button', { name: /Dil/ }));
		const menu = screen.getByRole('menu');
		for (const name of ['English', 'Türkçe', 'Қазақша', 'Русский']) expect(within(menu).getByText(name)).toBeInTheDocument();
	});

	it('switches language from the menu', async () => {
		render(SiteHeader);
		await fireEvent.click(screen.getByRole('button', { name: /Dil/ }));
		await fireEvent.click(screen.getByText('English'));
		expect(get(lang)).toBe('en');
		expect(screen.getAllByText('Features')[0]).toBeInTheDocument();
		expect(document.cookie).toContain('pulsar-lang=en');
	});

	it('toggles the mobile menu', async () => {
		render(SiteHeader);
		const btn = screen.getByRole('button', { name: 'Menüyü aç' });
		await fireEvent.click(btn);
		expect(btn).toHaveAttribute('aria-expanded', 'true');
		expect(document.getElementById('mnav')).toHaveClass('open');
	});
});
