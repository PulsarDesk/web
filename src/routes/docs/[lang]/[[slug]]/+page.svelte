<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import Ico from '#lib/site/Ico.svelte';
	import { DOC_GROUPS, DOC_SLUGS, docPath } from '#lib/docs.js';
	import { GH_WEB } from '#lib/site/links.js';
	import { t } from '#lib/i18n/index.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let q = $state('');
	let navOpen = $state(false);
	let active = $state(0);
	let searchEl: HTMLInputElement | undefined = $state();

	const titleOf = (slug: string) => data.index.find((p) => p.slug === slug)?.title ?? slug;
	const pos = $derived(DOC_SLUGS.indexOf(data.doc.slug));
	const prev = $derived(pos > 0 ? DOC_SLUGS[pos - 1] : null);
	const next = $derived(pos < DOC_SLUGS.length - 1 ? DOC_SLUGS[pos + 1] : null);
	const group = $derived(DOC_GROUPS.find((g) => g.slugs.includes(data.doc.slug))!);
	const untranslated = $derived(data.doc.contentLang !== data.lang);
	const editUrl = $derived(`${GH_WEB}/edit/main/src/docs/${data.doc.contentLang}/${data.doc.slug}.md`);

	const results = $derived.by(() => {
		const s = q.trim().toLowerCase();
		if (s.length < 2) return [];
		const words = s.split(/\s+/);
		return data.index
			.map((p) => {
				const title = p.title.toLowerCase();
				const body = p.text.toLowerCase();
				let score = 0;
				for (const w of words) {
					if (title.includes(w)) score += 5;
					if (p.toc.some((h) => h.toLowerCase().includes(w))) score += 3;
					if (body.includes(w)) score += 1;
					else if (!title.includes(w)) return null;
				}
				const at = body.indexOf(words[0]);
				const snippet = at >= 0 ? p.text.slice(Math.max(0, at - 40), at + 80) : '';
				return { slug: p.slug, title: p.title, snippet, score };
			})
			.filter((x): x is NonNullable<typeof x> => x !== null)
			.sort((a, b) => b.score - a.score)
			.slice(0, 8);
	});

	function onKey(e: KeyboardEvent): void {
		const target = e.target as HTMLElement | null;
		if (e.key === '/' && target?.tagName !== 'INPUT' && target?.tagName !== 'TEXTAREA') {
			e.preventDefault();
			searchEl?.focus();
		}
	}

	function onSearchKey(e: KeyboardEvent): void {
		if (!results.length) return;
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			active = (active + 1) % results.length;
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			active = (active - 1 + results.length) % results.length;
		} else if (e.key === 'Enter') {
			e.preventDefault();
			location.assign(docPath(data.lang, results[active].slug));
		} else if (e.key === 'Escape') q = '';
	}

	$effect(() => {
		void data.doc.slug;
		navOpen = false;
		q = '';
	});
	$effect(() => {
		void q;
		active = 0;
	});
</script>

<svelte:window onkeydown={onKey} />

<Seo
	title="{data.doc.title} — {$t('meta.docs.title')}"
	description={data.doc.text.slice(0, 155)}
	path={docPath(data.lang, data.doc.slug)}
	alternates={data.alternates}
/>

<div class="docs">
	<aside class="dside" class:open={navOpen} aria-label={$t('nav.docs')}>
		<div class="dsearch" role="search">
			<Ico name="search" size={16} />
			<label for="dq" class="sr-only">{$t('docs.search')}</label>
			<input
				id="dq"
				bind:this={searchEl}
				bind:value={q}
				onkeydown={onSearchKey}
				type="search"
				autocomplete="off"
				placeholder={$t('docs.search')}
				aria-controls="dres"
				style="border:0;outline:0;background:transparent;font:inherit;color:var(--text);width:100%;min-width:0"
			/><kbd aria-hidden="true">/</kbd>
		</div>
		{#if q.trim().length >= 2}
			<div class="dres" id="dres" role="listbox" aria-label={$t('docs.search')}>
				{#each results as r, i (r.slug)}
					<a href={docPath(data.lang, r.slug)} role="option" aria-selected={i === active} class:on={i === active}
						><b>{r.title}</b>{#if r.snippet}<small>…{r.snippet}…</small>{/if}</a
					>
				{:else}
					<small style="padding:8px 10px;color:var(--text-faint)">{$t('docs.noResults')}</small>
				{/each}
			</div>
		{/if}
		<button type="button" class="dmenu" aria-expanded={navOpen} aria-controls="dnav" onclick={() => (navOpen = !navOpen)}
			>{$t(group.key)}<Ico name="chev" size={14} width={2} /></button
		>
		<nav class="dnav" id="dnav" style="display:flex;flex-direction:column;gap:20px" aria-label={$t('docs.sections')}>
			{#each DOC_GROUPS as g (g.key)}
				<div>
					<h5>{$t(g.key)}</h5>
					{#each g.slugs as s (s)}
						<a href={docPath(data.lang, s)} class:on={s === data.doc.slug} aria-current={s === data.doc.slug ? 'page' : undefined}>{titleOf(s)}</a>
					{/each}
				</div>
			{/each}
		</nav>
	</aside>

	<div class="dmain">
		{#if untranslated}
			<div class="untr" role="note">
				<Ico name="info" size={16} /><span style="flex:1 1 240px">{$t('docs.untr')}</span><a
					href="/docs/{data.lang}/contribute"
					style="font-weight:600;text-decoration:underline">{$t('docs.help')}</a
				>
			</div>
		{/if}
		<span class="crumbs"><a href="/docs/{data.lang}">{$t('nav.docs')}</a> / {$t(group.key)}{#if data.doc.slug !== 'index'}&nbsp;/ {data.doc.title}{/if}</span>
		<article class="prose" lang={data.doc.contentLang}>
			{@html data.doc.html}
		</article>
		<div class="pn" style="max-width:720px">
			{#if prev}<a href={docPath(data.lang, prev)}><small>← {$t('docs.prev')}</small><b>{titleOf(prev)}</b></a>{:else}<span></span>{/if}
			{#if next}<a href={docPath(data.lang, next)} style="text-align:right"><small>{$t('docs.next')} →</small><b>{titleOf(next)}</b></a>{/if}
		</div>
		<a href={editUrl} class="mono" style="font-size:13px;color:var(--text-faint)">{$t('docs.edit')}</a>
	</div>

	{#if data.doc.toc.length > 1}
		<nav class="dtoc" aria-label={$t('docs.toc')}>
			<h5>{$t('docs.toc')}</h5>
			{#each data.doc.toc as h (h.id)}<a href="#{h.id}">{h.text}</a>{/each}
		</nav>
	{/if}
</div>
