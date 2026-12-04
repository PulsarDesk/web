<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/hanken-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import '@fontsource/noto-sans-old-turkic/400.css';
	import '../app.css';
	import SiteHeader from '#lib/site/SiteHeader.svelte';
	import SiteFooter from '#lib/site/SiteFooter.svelte';
	import { lang } from '#lib/i18n/index.js';
	import { initTheme } from '#lib/theme.js';
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { LayoutData } from './$types';

	let { children, data }: { children: Snippet; data: LayoutData } = $props();

	// Seed the store from the server-negotiated language before the first render so the
	// server and hydration renders agree. Later changes go through setLang.
	// svelte-ignore state_referenced_locally
	lang.set(data.lang);

	onMount(() => {
		initTheme();
	});
</script>

<div class="pd">
	<SiteHeader />
	<main id="content">
		{@render children()}
	</main>
	<SiteFooter />
</div>
