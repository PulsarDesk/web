<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import CompareTable from '#lib/site/CompareTable.svelte';
	import { APPS, APP_NAMES, ROWS } from '#lib/compare.js';
	import { GH_WEB } from '#lib/site/links.js';
	import { t } from '#lib/i18n/index.js';

	const UH = ['proto', 'capture', 'fec', 'adapt', 'direct', 'pake', 'pad', 'coop'] as const;
	const sources = [...new Set(ROWS.flatMap((r) => APPS.map((a) => r.cells[a].src)))];
	const owner = (src: string): string => APPS.map((a) => APP_NAMES[a]).find((n) => src.toLowerCase().includes(n.toLowerCase())) ?? (src.includes('unity.com') ? 'Parsec (Unity)' : src.toLowerCase().includes('lizardbyte') ? 'Sunshine (Moonlight host)' : '');
</script>

<Seo title={$t('meta.compare.title')} description={$t('meta.compare.desc')} path="/compare" />

<PageHero crumb={$t('nav.compare')} title={$t('cmp.page.title')} lede={$t('cmp.page.lede')} />

<section class="sec" aria-labelledby="huh">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('cmp.uh.idx')}</span><h2 id="huh" style="font-size:40px">{$t('cmp.uh.title')}</h2></div>
			<p>{$t('cmp.uh.p')}</p>
		</div>
		<div class="uh" data-testid="under-the-hood">
			{#each UH as k (k)}
				<div><h3>{$t(`cmp.uh.${k}`)}</h3><p>{$t(`cmp.uh.${k}P`)}</p></div>
			{/each}
		</div>
	</div>
</section>

<section class="sec" style="padding-top:56px;border-bottom:0">
	<div class="wrap">
		<CompareTable />
		<div class="two" style="margin-top:40px">
			<div class="tile" style="gap:12px">
				<span class="eyebrow">{$t('common.sourcesTitle')}</span>
				<ol class="srcs">
					{#each sources as s (s)}<li><a href={s} rel="noopener nofollow external">{owner(s)} — {s.replace(/^https:\/\//, '')}</a></li>{/each}
				</ol>
			</div>
			<div class="tile" style="gap:12px;background:var(--bg-tint)">
				<span class="eyebrow">{$t('cmp.fairTitle')}</span>
				<p>{$t('cmp.fairP')}</p>
				<a class="btn btn-g" href="{GH_WEB}/issues/new" style="align-self:flex-start">{$t('cmp.report')}</a>
			</div>
		</div>
	</div>
</section>
