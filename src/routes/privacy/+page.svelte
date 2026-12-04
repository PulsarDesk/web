<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import Callout from '#lib/site/Callout.svelte';
	import { LINK_VARS } from '#lib/site/links.js';
	import { lang, t } from '#lib/i18n/index.js';

	const UPDATED = '2026-12-05';
	const updated = $derived(new Date(UPDATED + 'T00:00:00Z').toLocaleDateString($lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }));
</script>

<Seo title={$t('meta.privacy.title')} description={$t('meta.privacy.desc')} path="/privacy" />

<PageHero crumb={$t('foot.privacy')} title={$t('pv.title')}>
	<p class="lede">{$t('pv.lede')} <span class="mono" style="font-size:14px;color:var(--text-faint)">{$t('pv.updated', { date: updated })}</span></p>
</PageHero>

<div class="wrap">
	<section class="grp" aria-labelledby="p1">
		<div class="grp-h"><span class="idx">01</span><h2 id="p1">{$t('pv.app')}</h2></div>
		<div class="two">
			<div class="col-no">
				<span class="eyebrow">{$t('pv.appNo')}</span>
				{#each ['pv.no1', 'pv.no2', 'pv.no3', 'pv.no4'] as const as k (k)}<div class="li"><span style="color:var(--text-faint)">×</span><span>{$t(k)}</span></div>{/each}
			</div>
			<div class="col-yes"><span class="eyebrow">{$t('pv.stays')}</span><p style="color:var(--text-muted)">{$t('pv.staysP')}</p></div>
		</div>
	</section>

	<section class="grp" aria-labelledby="p2">
		<div class="grp-h"><span class="idx">02</span><h2 id="p2">{$t('pv.relay')}</h2><p style="color:var(--text-muted)">{$t('pv.relaySub')}</p></div>
		<div style="display:flex;flex-direction:column;gap:16px">
			<div class="two">
				<div class="col-yes">
					<span class="eyebrow">{$t('pv.sees')}</span>
					{#each ['pv.see1', 'pv.see2', 'pv.see3'] as const as k (k)}<div class="li"><span class="ck">•</span><span>{$t(k)}</span></div>{/each}
				</div>
				<div class="col-no">
					<span class="eyebrow">{$t('pv.keeps')}</span>
					{#each ['pv.keep1', 'pv.keep2', 'pv.keep3'] as const as k (k)}<div class="li"><span style="color:var(--text-faint)">×</span><span>{$t(k)}</span></div>{/each}
				</div>
			</div>
			<Callout kind="note" title={$t('pv.numbers')}>{@html $t('pv.numbersHtml')}</Callout>
		</div>
	</section>

	<section class="grp" aria-labelledby="p3">
		<div class="grp-h"><span class="idx">03</span><h2 id="p3">{$t('pv.site')}</h2></div>
		<div class="kv">
			<div style="border-bottom:0"><h3>{$t('pv.noAnalytics')}</h3><p>{$t('pv.noAnalyticsP')}</p></div>
			<div style="border-bottom:0"><h3>{$t('pv.two')}</h3><p>{$t('pv.twoP')}</p></div>
		</div>
	</section>

	<section class="grp" aria-labelledby="p4">
		<div class="grp-h"><span class="idx">04</span><h2 id="p4">{$t('pv.q')}</h2></div>
		<p class="a" style="color:var(--text-muted);font-size:17px">{@html $t('pv.qHtml', LINK_VARS)}</p>
	</section>
</div>
