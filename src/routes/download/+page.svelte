<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import Callout from '#lib/site/Callout.svelte';
	import { PS5_GUIDE } from '#lib/site/links.js';
	import { t, type MessageKey } from '#lib/i18n/index.js';
	import { allGroups, OS_NAMES, primaryFor, type DlLink } from '#lib/downloads.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const osName = $derived(OS_NAMES[data.os]);
	const dl = $derived(primaryFor(data.os, data.latest, data.apiBase));
	const all = $derived(allGroups(data.latest, data.apiBase));
	const NOTE: Record<string, [MessageKey, MessageKey, MessageKey]> = {
		windows: ['dl.win.sub', 'dl.win.noteT', 'dl.win.note'],
		macos: ['dl.mac.sub', 'dl.mac.noteT', 'dl.mac.note'],
		linux: ['dl.linux.sub', 'dl.linux.noteT', 'dl.linux.note'],
		android: ['dl.android.sub', 'dl.android.noteT', 'dl.android.note']
	};
	const note = $derived(NOTE[data.os] ?? null);
	const mb = (l: DlLink) => (l.mb ? $t('dl.size', { mb: l.mb }) : '');
</script>

{#snippet files(list: DlLink[])}
	<div class="files">
		{#each list as f (f.href + f.label + f.sub)}
			<a href={f.href} title={mb(f)}>{f.label}<small>{f.sub}{f.mb ? ` · ${mb(f)}` : ''}</small></a>
		{/each}
	</div>
{/snippet}

<Seo title={$t('meta.download.title')} description={$t('meta.download.desc')} path="/download" />

<PageHero crumb={$t('nav.download')} title={$t('dl.page.title')} lede={$t('dl.page.lede')} rings style="border-bottom:0;padding-bottom:40px" />

<div class="wrap" style="display:flex;flex-direction:column;gap:56px;padding-bottom:96px">
	{#if dl && note}
		<div class="big">
			<div style="display:flex;flex-direction:column;gap:16px">
				<span class="chip acc" style="align-self:flex-start"><span class="dot"></span>{$t('dl.detectedChip', { os: osName })}</span>
				<h2 style="font-size:40px">{$t('dl.for', { os: osName })}</h2>
				<p style="color:var(--text-muted)">{$t(note[0])}</p>
				<div class="cta-row">
					<a class="btn btn-p btn-lg" href={dl.primary.href} data-testid="dl-primary">{$t('nav.download')} · {dl.primary.label} {dl.primary.sub}</a>
					{#if dl.alt}<a class="btn btn-g btn-lg" href={dl.alt.href}>{dl.alt.label} {dl.alt.sub}</a>{/if}
				</div>
				{#if (data.os === 'android' ? data.latest.mobile : data.latest.desktop).version}
					<span class="mono" style="font-size:13px;color:var(--text-faint)"
						>{$t('dl.version', { v: (data.os === 'android' ? data.latest.mobile : data.latest.desktop).version ?? '' })}{dl.primary.mb ? ` · ${mb(dl.primary)}` : ''}</span
					>
				{/if}
				<a href="#all" class="lnk" style="font-size:14.5px">{$t('dl.notYours')}</a>
			</div>
			<Callout kind="warn" title={$t(note[1])}>{$t(note[2])}</Callout>
		</div>
	{:else}
		<Callout title="iOS">{$t('dl.ios.sub')}</Callout>
	{/if}

	<section id="all" aria-labelledby="all-h" style="display:flex;flex-direction:column;gap:24px">
		<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap">
			<h2 id="all-h" style="font-size:34px">{$t('dl.every')}</h2>
			<a class="btn btn-g" href={all.desktopAll}>{$t('common.allFiles')}</a>
		</div>
		<div class="osgrid">
			<div class="os" id="windows"><span class="eyebrow">{$t('dl.cat.desktop')}</span><h3>Windows 10 / 11</h3>{@render files(all.windows)}</div>
			<div class="os" id="macos"><span class="eyebrow">{$t('dl.cat.desktop')}</span><h3>macOS</h3>{@render files(all.macos)}</div>
			<div class="os" id="linux"><span class="eyebrow">{$t('dl.cat.desktop')}</span><h3>Linux</h3>{@render files(all.linux)}</div>
			<div class="os" id="opi5"><span class="eyebrow">{$t('dl.cat.board')}</span><h3>Orange Pi 5</h3>{@render files(all.opi5)}</div>
			<div class="os" id="android">
				<span class="eyebrow">{$t('dl.cat.mobile')}</span><h3>Android</h3>
				<div class="files">
					<a href={all.android[0].href}>APK<small>{$t('dl.directDl')}{all.android[0].mb ? ` · ${mb(all.android[0])}` : ''}</small></a>
					<span class="soon">Google Play<small>{$t('common.comingSoon')}</small></span>
					<span class="soon">F-Droid<small>{$t('common.comingSoon')}</small></span>
				</div>
			</div>
			<div class="os" id="ps5">
				<span class="eyebrow">{$t('dl.cat.console')}</span><h3>PS5</h3>
				<p style="color:var(--text-muted);font-size:14.5px">{$t('dl.ps5.p')}</p>
				<div class="files">
					<a href={all.ps5[0].href}>{$t('dl.ps5.online')}<small>.elf</small></a>
					<a href={all.ps5[1].href}>{$t('dl.ps5.offline')}<small>.elf{all.ps5[1].mb ? ` · ${mb(all.ps5[1])}` : ''}</small></a>
					<a href={PS5_GUIDE}>{$t('dl.ps5.guide')}<small>↗</small></a>
				</div>
			</div>
		</div>
		<Callout title="iOS">{$t('dl.ios.p')}</Callout>
	</section>

	<section aria-labelledby="u-h" class="two">
		<div class="tile" style="gap:12px"><h3 id="u-h">{$t('dl.why.title')}</h3><p>{$t('dl.why.p')}</p></div>
		<div class="tile" style="gap:10px">
			<div class="li"><span class="mono" style="color:var(--accent-ink)">1</span><span><b>Windows</b> — {$t('dl.why.win')}</span></div>
			<div class="li"><span class="mono" style="color:var(--accent-ink)">2</span><span><b>macOS</b> — {$t('dl.why.mac')}</span></div>
		</div>
	</section>
</div>
