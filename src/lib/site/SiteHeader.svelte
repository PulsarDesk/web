<script lang="ts">
	import { page } from '$app/state';
	import Mark from './Mark.svelte';
	import Ico from './Ico.svelte';
	import { GH_ORG } from './links';
	import { LANGS, lang, setLang, t, type Lang } from '#lib/i18n/index.js';
	import { theme, toggleTheme } from '#lib/theme.js';
	import type { MessageKey } from '#lib/i18n/index.js';

	const NAV: { href: string; key: MessageKey }[] = [
		{ href: '/features', key: 'nav.features' },
		{ href: '/security', key: 'nav.security' },
		{ href: '/self-host', key: 'nav.selfhost' },
		{ href: '/compare', key: 'nav.compare' },
		{ href: '/docs', key: 'nav.docs' }
	];

	let langOpen = $state(false);
	let menuOpen = $state(false);

	const path = $derived(page.url.pathname);
	const isOn = (href: string): boolean => path === href || path.startsWith(href + '/');
	const current = $derived(LANGS.find((l) => l.code === $lang) ?? LANGS[0]);

	function pick(e: MouseEvent, code: Lang): void {
		e.preventDefault();
		setLang(code);
		langOpen = false;
		// Docs pages live under /docs/<lang>/ — follow the language there.
		const m = path.match(/^\/docs\/(en|tr|kk|ru)(\/.*)?$/);
		if (m) location.assign(`/docs/${code}${m[2] ?? ''}`);
	}

	$effect(() => {
		void path;
		menuOpen = false;
		langOpen = false;
	});
</script>

<svelte:document
	onclick={() => (langOpen = false)}
	onkeydown={(e) => {
		if (e.key === 'Escape') {
			langOpen = false;
			menuOpen = false;
		}
	}}
/>

<a class="skip" href="#content">{$t('nav.skip')}</a>
<header class="hdr">
	<div class="wrap">
		<a href="/" class="brand" aria-label={$t('nav.home')}>
			<Mark />
			Pulsar
			<span class="chip warn" style="padding:4px 7px;font-size:11px">{$t('nav.alpha')}</span>
		</a>
		<nav class="nav" aria-label={$t('nav.main')}>
			{#each NAV as n (n.href)}
				<a href={n.href} class:on={isOn(n.href)} aria-current={isOn(n.href) ? 'page' : undefined}>{$t(n.key)}</a>
			{/each}
		</nav>
		<div class="hdr-r">
			<a class="ib hide-s" href={GH_ORG} aria-label={$t('nav.github')}><Ico name="github" /></a>
			<div style="position:relative">
				<button
					type="button"
					class="lang"
					aria-label="{$t('nav.language')}: {current.name}"
					aria-haspopup="menu"
					aria-expanded={langOpen}
					onclick={(e) => {
						e.stopPropagation();
						langOpen = !langOpen;
					}}
				>
					<Ico name="globe" size={15} />{current.code.toUpperCase()}
					<Ico name="chev" size={12} width={2} />
				</button>
				{#if langOpen}
					<div class="langm" role="menu" aria-label={$t('nav.language')}>
						{#each LANGS as l (l.code)}
							<a
								href="?lang={l.code}"
								role="menuitemradio"
								aria-checked={l.code === $lang}
								class:on={l.code === $lang}
								lang={l.code}
								onclick={(e) => pick(e, l.code)}>{l.name}<small>{l.code.toUpperCase()}</small></a
							>
						{/each}
					</div>
				{/if}
			</div>
			<button
				type="button"
				class="ib hide-s"
				aria-label={$theme === 'dark' ? $t('nav.themeLight') : $t('nav.themeDark')}
				onclick={toggleTheme}
			>
				<Ico name={$theme === 'dark' ? 'sun' : 'moon'} size={17} />
			</button>
			<a class="btn btn-p hide-s" href="/download" style="min-height:40px;padding:0 16px">{$t('nav.download')}</a>
			<button
				type="button"
				class="ib menu"
				aria-label={menuOpen ? $t('nav.menuClose') : $t('nav.menuOpen')}
				aria-expanded={menuOpen}
				aria-controls="mnav"
				onclick={() => (menuOpen = !menuOpen)}
			>
				<Ico name={menuOpen ? 'close' : 'menu'} width={2} />
			</button>
		</div>
	</div>
	<nav id="mnav" class="mnav" class:open={menuOpen} aria-label={$t('nav.main')}>
		<div class="wrap">
			{#each NAV as n (n.href)}
				<a href={n.href} class:on={isOn(n.href)}>{$t(n.key)}</a>
			{/each}
			<a href="/download" class:on={isOn('/download')}>{$t('nav.download')}</a>
			<div class="row">
				<a class="ib" href={GH_ORG} aria-label={$t('nav.github')}><Ico name="github" /></a>
				<button
					type="button"
					class="ib"
					aria-label={$theme === 'dark' ? $t('nav.themeLight') : $t('nav.themeDark')}
					onclick={toggleTheme}
				>
					<Ico name={$theme === 'dark' ? 'sun' : 'moon'} size={17} />
				</button>
			</div>
		</div>
	</nav>
</header>
