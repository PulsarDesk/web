<script lang="ts">
	import type { Snippet } from 'svelte';
	import { t } from '#lib/i18n/index.js';

	let {
		crumb,
		title,
		lede = '',
		ledeHtml = false,
		rings = false,
		style = '',
		children
	}: {
		crumb: string;
		title: string;
		lede?: string;
		ledeHtml?: boolean;
		rings?: boolean;
		style?: string;
		children?: Snippet;
	} = $props();
</script>

<section class="phero" {style}>
	{#if rings}
		<svg
			viewBox="0 0 1200 1200"
			fill="none"
			aria-hidden="true"
			style="position:absolute;right:-420px;top:-380px;width:1100px;pointer-events:none"
			><circle cx="600" cy="600" r="590" style="stroke:var(--accent)" opacity=".08" /><circle
				cx="600"
				cy="600"
				r="430"
				style="stroke:var(--accent)"
				opacity=".12"
			/><circle cx="600" cy="600" r="270" style="stroke:var(--cyan)" opacity=".18" /></svg
		>
	{/if}
	<div class="wrap">
		<nav class="crumbs" aria-label="Breadcrumb"><a href="/">{$t('nav.home')}</a>/<span>{crumb}</span></nav>
		<h1>{title}</h1>
		{#if lede}
			<p class="lede">
				{#if ledeHtml}{@html lede}{:else}{lede}{/if}
			</p>
		{/if}
		{@render children?.()}
	</div>
</section>
