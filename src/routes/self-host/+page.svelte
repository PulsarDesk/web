<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import CodeBlock from '#lib/site/CodeBlock.svelte';
	import { LINK_VARS } from '#lib/site/links.js';
	import { lang, t } from '#lib/i18n/index.js';

	const DOCKER = 'docker run -d --name pulsar-relay \\\n  --restart unless-stopped \\\n  -p 21116:21116/udp \\\n  ghcr.io/pulsardesk/relay';
</script>

<Seo title={$t('meta.selfhost.title')} description={$t('meta.selfhost.desc')} path="/self-host" />

<PageHero crumb={$t('nav.selfhost')} title={$t('sh.title')} lede={$t('sh.lede')} rings>
	<div class="cta-row">
		<a class="btn btn-p btn-lg" href="/docs/{$lang}/self-host">{$t('sh.guide')}</a><a class="btn btn-g btn-lg" href="/status">{$t('sh.status')}</a>
	</div>
</PageHero>

<section class="sec" aria-labelledby="w-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('sh.idx1')}</span><h2 id="w-h" style="font-size:40px">{$t('sh.h1')}</h2></div>
			<p>{$t('sh.p1')}</p>
		</div>
		<div class="two">
			<div class="tile" style="gap:16px;padding:28px">
				<div style="display:flex;justify-content:space-between;align-items:center"><h3 style="font-size:24px">{$t('sh.docker')}</h3><span class="chip">{$t('sh.server')}</span></div>
				<p>{$t('sh.dockerP')}</p>
				<CodeBlock code={DOCKER} />
			</div>
			<div class="tile" style="gap:16px;padding:28px">
				<div style="display:flex;justify-content:space-between;align-items:center"><h3 style="font-size:24px">{$t('sh.app')}</h3><span class="chip">{$t('sh.anyPc')}</span></div>
				<p>{$t('sh.appP')}</p>
				<CodeBlock code="pulsar --relay" />
			</div>
		</div>
	</div>
</section>

<section class="sec" style="background:var(--bg-tint)" aria-labelledby="p-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('sh.idx2')}</span><h2 id="p-h" style="font-size:40px">{$t('sh.h2')}</h2></div>
			<p>{$t('sh.p2')}</p>
		</div>
		<div class="steps">
			<div><span class="stepn">1</span><h3 style="font-size:20px">{$t('sh.s1')}</h3><p style="color:var(--text-muted)">{@html $t('sh.s1pHtml')}</p></div>
			<div><span class="stepn">2</span><h3 style="font-size:20px">{$t('sh.s2')}</h3><p style="color:var(--text-muted)">{$t('sh.s2p')}</p></div>
			<div><span class="stepn">3</span><h3 style="font-size:20px">{$t('sh.s3')}</h3><div class="field" style="color:var(--text);font-size:14px">your-server:21116</div></div>
		</div>
	</div>
</section>

<section class="sec" style="border-bottom:0" aria-label={$t('sh.f3')}>
	<div class="wrap">
		<div class="grid3">
			<div class="tile"><span class="ico mono" style="font-size:11px" aria-hidden="true">E2E</span><h3>{$t('sh.f1')}</h3><p>{$t('sh.f1p')}</p></div>
			<div class="tile"><span class="ico mono" style="font-size:12px" aria-hidden="true">⇢</span><h3>{$t('sh.f2')}</h3><p>{$t('sh.f2p')}</p></div>
			<div class="tile a"><span class="ico mono" style="font-size:12px" aria-hidden="true">?</span><h3>{$t('sh.f3')}</h3><p>{@html $t('sh.f3pHtml', LINK_VARS)}</p></div>
		</div>
	</div>
</section>
