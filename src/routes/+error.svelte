<script lang="ts">
	import { page } from '$app/state';
	import { t } from '#lib/i18n/index.js';
</script>

<svelte:head><title>{page.status === 404 ? $t('meta.notfound.title') : `${page.status} — Pulsar`}</title></svelte:head>

<section class="phero" style="border-bottom:0;min-height:50vh">
	<div class="wrap">
		<span class="eyebrow">{page.status}</span>
		<h1>{page.status === 404 ? $t('nf.title') : page.error?.message}</h1>
		<p class="lede">{$t('nf.p')}</p>
		<div class="cta-row"><a class="btn btn-p btn-lg" href="/">{$t('nf.home')}</a><a class="btn btn-g btn-lg" href="/docs">{$t('nav.docs')}</a></div>
	</div>
</section>
