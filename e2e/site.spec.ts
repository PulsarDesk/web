import { expect, test } from '@playwright/test';

const PAGES = ['/', '/features', '/security', '/self-host', '/compare', '/download', '/changelog', '/faq', '/status', '/privacy', '/docs/en'];

test.describe('every page', () => {
	for (const path of PAGES) {
		test(`${path} renders with one h1, header, footer and no console errors`, async ({ page }) => {
			const errors: string[] = [];
			page.on('pageerror', (e) => errors.push(String(e)));
			const res = await page.goto(path);
			expect(res?.status()).toBe(200);
			await expect(page.locator('h1')).toHaveCount(1);
			await expect(page.locator('header.hdr')).toBeVisible();
			await expect(page.locator('footer.ftr')).toContainText('𐱅𐰇𐰼𐰛');
			expect(errors).toEqual([]);
		});
	}

	test('no horizontal overflow on a phone', async ({ browser }) => {
		const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
		const page = await ctx.newPage();
		for (const path of PAGES) {
			await page.goto(path);
			const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
			expect(over, path).toBeLessThanOrEqual(0);
		}
		await ctx.close();
	});
});

test.describe('language', () => {
	test('a Turkish browser gets Turkish', async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
		await expect(page.locator('h1')).toContainText('Uzak masaüstü');
	});

	test.describe('other browsers', () => {
		test.use({ locale: 'de-DE' });
		test('fall back to English', async ({ page }) => {
			await page.goto('/');
			await expect(page.locator('html')).toHaveAttribute('lang', 'en');
			await expect(page.locator('h1')).toContainText('Remote desktop');
		});
	});

	test('the menu switches language and remembers it', async ({ page }) => {
		await page.goto('/features');
		await page.getByRole('button', { name: /Dil/ }).click();
		await page.getByRole('menuitemradio', { name: /Русский/ }).click();
		await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
		await page.reload();
		await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
	});

	test('?lang= works without JavaScript', async ({ browser }) => {
		const ctx = await browser.newContext({ javaScriptEnabled: false, locale: 'en-US' });
		const page = await ctx.newPage();
		await page.goto('/?lang=kk');
		await expect(page).toHaveURL(/\/$/);
		await expect(page.locator('html')).toHaveAttribute('lang', 'kk');
		await ctx.close();
	});
});

test.describe('theme', () => {
	test('the toggle switches to dark and persists', async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'light' });
		await page.goto('/');
		await page.getByRole('button', { name: 'Koyu temaya geç' }).click();
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
		await page.reload();
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	});
});

test.describe('download', () => {
	test('Windows gets the Windows installer first', async ({ browser }) => {
		const ctx = await browser.newContext({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0', locale: 'en-US' });
		const page = await ctx.newPage();
		await page.goto('/download');
		await expect(page.getByTestId('dl-primary')).toHaveAttribute('href', /(windows\/x64|Setup_.*_x64\.exe|releases\/latest)/);
		await expect(page.locator('#ps5')).toBeVisible();
		await ctx.close();
	});

	test('a Mac gets the dmg first', async ({ browser }) => {
		const ctx = await browser.newContext({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) Safari/605.1.15', locale: 'en-US' });
		const page = await ctx.newPage();
		await page.goto('/download');
		await expect(page.getByTestId('dl-primary')).toHaveAttribute('href', /(macos\/arm64|aarch64\.dmg|releases\/latest)/);
		await ctx.close();
	});

	test('iPhone is told there is no iOS app', async ({ browser }) => {
		const ctx = await browser.newContext({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', locale: 'en-US' });
		const page = await ctx.newPage();
		await page.goto('/download');
		await expect(page.getByTestId('dl-primary')).toHaveCount(0);
		await expect(page.getByText('There is no iOS app')).toBeVisible();
		await ctx.close();
	});
});

test.describe('docs', () => {
	test('/docs goes to the language home', async ({ page }) => {
		await page.goto('/docs');
		await expect(page).toHaveURL(/\/docs\/tr$/);
	});

	test('search finds a page', async ({ page }) => {
		await page.goto('/docs/en', { waitUntil: 'networkidle' });
		await page.keyboard.press('/');
		await expect(page.locator('#dq')).toBeFocused();
		await page.keyboard.type('docker');
		await expect(page.locator('#dres a').first()).toContainText(/relay/i);
	});

	test('a page has prev/next links and a table of contents', async ({ page }) => {
		await page.goto('/docs/en/self-host');
		await expect(page.locator('.pn a')).toHaveCount(2);
		await expect(page.locator('.prose .callout.warn')).toBeVisible();
		await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', 'https://pulsardesk.com/docs/en/self-host');
	});

	test('unknown pages 404', async ({ page }) => {
		const res = await page.goto('/docs/en/nope');
		expect(res?.status()).toBe(404);
	});
});

test.describe('seo', () => {
	test('pages have a canonical URL and Open Graph image', async ({ page }) => {
		await page.goto('/security');
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://pulsardesk.com/security');
		await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://pulsardesk.com/og.png');
	});

	test('the sitemap lists pages and docs', async ({ request }) => {
		const body = await (await request.get('/sitemap.xml')).text();
		expect(body).toContain('<loc>https://pulsardesk.com/compare</loc>');
		expect(body).toContain('<loc>https://pulsardesk.com/docs/kk/self-host</loc>');
	});
});

test.describe('compare', () => {
	test('every other-app cell links to a source', async ({ page }) => {
		await page.goto('/compare');
		const cells = page.locator('tbody td:not(.us)');
		const n = await cells.count();
		expect(n).toBe(85);
		await expect(page.getByTestId('under-the-hood').locator('h3')).toHaveCount(8);
		for (let i = 0; i < n; i++) await expect(cells.nth(i).locator('a.src')).toHaveAttribute('href', /^https:\/\//);
	});
});
