<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import { GH_ORG, LINK_VARS } from '#lib/site/links.js';
	import { t } from '#lib/i18n/index.js';
</script>

<Seo title={$t('meta.security.title')} description={$t('meta.security.desc')} path="/security" />

<PageHero crumb={$t('nav.security')} title={$t('secp.title')} lede={$t('secp.lede')} />

<section class="sec" aria-labelledby="h1s">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('secp.idx1')}</span><h2 id="h1s" style="font-size:40px">{$t('secp.h1')}</h2></div>
			<p>{$t('secp.p1')}</p>
		</div>
		<div class="steps" style="grid-template-columns:repeat(4,minmax(0,1fr))">
			{#each [['secp.s1', 'secp.s1p'], ['secp.s2', 'secp.s2p'], ['secp.s3', 'secp.s3p'], ['secp.s4', 'secp.s4p']] as const as [h, p], i (h)}
				<div><span class="stepn">{i + 1}</span><h3 style="font-size:20px">{$t(h)}</h3><p style="color:var(--text-muted)">{$t(p)}</p></div>
			{/each}
		</div>
	</div>
</section>

<section class="sec" style="background:var(--bg-tint)" aria-labelledby="h2s">
	<div class="wrap">
		<div class="sec2">
			<div style="display:flex;flex-direction:column;gap:16px">
				<span class="idx">{$t('secp.idx2')}</span><h2 id="h2s" style="font-size:40px">{$t('secp.h2')}</h2>
				<p style="font-size:17px;color:var(--text-muted)">{$t('secp.p2')}</p>
				<a class="btn btn-g" href="/privacy" style="align-self:flex-start">{$t('secp.sees')}</a>
			</div>
			<div class="two">
				<div class="col-yes">
					<span class="eyebrow">{$t('secp.needs')}</span>
					{#each ['secp.need1', 'secp.need2', 'secp.need3'] as const as k (k)}<div class="li"><span class="ck">•</span><span>{$t(k)}</span></div>{/each}
				</div>
				<div class="col-no">
					<span class="eyebrow">{$t('secp.cant')}</span>
					{#each ['secp.cant1', 'secp.cant2', 'secp.cant3'] as const as k (k)}<div class="li"><span style="color:var(--text-faint)">×</span><span>{$t(k)}</span></div>{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<section class="sec" aria-labelledby="h3s">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('secp.idx3')}</span><h2 id="h3s" style="font-size:40px">{$t('secp.h3')}</h2></div>
			<p>{$t('secp.p3')}</p>
		</div>
		<div class="kv">
			<div><h3>{$t('secp.otp')}</h3><p>{$t('secp.otpP')}</p></div>
			<div><h3>{$t('secp.fixed')}</h3><p>{$t('secp.fixedP')}</p></div>
			<div><h3>{$t('secp.allow')}</h3><p>{$t('secp.allowP')}</p></div>
			<div><h3>{$t('secp.trusted')}</h3><p>{$t('secp.trustedP')}</p></div>
			<div style="border-bottom:0"><h3>{$t('secp.unattended')}</h3><p>{$t('secp.unattendedP')}</p></div>
			<div style="border-bottom:0"><h3>{$t('secp.totp')} <span class="chip">TOTP</span></h3><p>{$t('secp.totpP')}</p></div>
		</div>
	</div>
</section>

<section class="sec" style="border-bottom:0" aria-labelledby="h4s">
	<div class="wrap">
		<div class="two">
			<div class="tile" style="gap:14px;padding:32px">
				<span class="idx">{$t('secp.idx4')}</span><h2 id="h4s" style="font-size:32px">{$t('secp.h4')}</h2>
				<p>{$t('secp.p4')}</p>
				<a class="btn btn-g" href={GH_ORG} style="align-self:flex-start">{$t('secp.read')}</a>
			</div>
			<div class="tile a" style="gap:14px;padding:32px;background:var(--bg-tint)">
				<span class="idx">{$t('secp.idx5')}</span><h3 style="font-size:24px">{$t('secp.h5')}</h3>
				<p>{@html $t('secp.p5Html', LINK_VARS)}</p>
			</div>
		</div>
	</div>
</section>
