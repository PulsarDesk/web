<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import { lang, t, type MessageKey } from '#lib/i18n/index.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const TABS: [string, MessageKey][] = [
		['desktop', 'cl.desktop'],
		['mobile', 'cl.mobile'],
		['ps5', 'cl.ps5']
	];
	const fmt = (iso: string | null): string =>
		iso ? new Date(iso).toLocaleDateString($lang, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';
</script>

<Seo title={$t('meta.changelog.title')} description={$t('meta.changelog.desc')} path="/changelog" />

<PageHero crumb={$t('foot.changelog')} title={$t('cl.title')} lede={$t('cl.lede')}>
	<nav class="tabsb" aria-label={$t('cl.product')}>
		{#each TABS as [p, k] (p)}
			<a href="?p={p}" class:on={data.product === p} aria-current={data.product === p ? 'page' : undefined} data-sveltekit-noscroll
				>{$t(k)}</a
			>
		{/each}
	</nav>
</PageHero>

<div class="wrap" style="padding-bottom:96px">
	{#if data.releases.length === 0}
		<p class="err">{$t('cl.empty')} <a class="lnk" href={data.releasesUrl}>{$t('cl.openGithub')}</a></p>
	{/if}
	{#each data.releases as r, i (r.version)}
		<article class="rel">
			<div class="rel-m">
				<h2 class="v" style="font-size:26px">{r.version}</h2>
				<time class="mono" style="font-size:13px;color:var(--text-faint)" datetime={r.publishedAt}>{fmt(r.publishedAt)}</time>
				{#if i === 0}<span class="chip ok" style="align-self:flex-start"><span class="dot"></span>{$t('cl.latest')}</span>{/if}
				<a href={r.url} style="font-size:14px;color:var(--accent-ink);font-weight:600;margin-top:6px">{$t('common.onGithub')}</a>
			</div>
			<div class="notes" lang="en">{@html r.html}</div>
		</article>
	{/each}
	<div style="display:flex;justify-content:center;margin-top:32px"><a class="btn btn-g" href={data.releasesUrl}>{$t('cl.older')}</a></div>
</div>
